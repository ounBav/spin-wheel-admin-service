import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import type { Appearance } from "../types";
import { BackgroundTypeEnum } from "../types";
import { createOrUpdateAppearance, getApearance } from "../api/apearance";

export default function AppearancePage() {
  const [appearance, setAppearance] = useState<Appearance | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [backgroundPreview, setBackgroundPreview] = useState<string | null>(
    null
  );

  useEffect(() => {
    const fetchAppearance = async () => {
      try {
        setLoading(true);
        const data = await getApearance();
        setAppearance(data);
        setLogoPreview(data.logoUrl || null);
        setBackgroundPreview(data.background || null);
      } catch (err: any) {
        setError("Failed to load configuration.");
      } finally {
        setLoading(false);
      }
    };
    fetchAppearance();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    if (!appearance) return;
    const { name, value } = e.target;
    setAppearance({ ...appearance, [name]: value });

    if (name === "logoUrl") setLogoPreview(value);
    if (name === "background") setBackgroundPreview(value);
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "logo" | "background"
  ) => {
    if (!appearance || !e.target.files?.[0]) return;
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      if (type === "logo") {
        setLogoPreview(reader.result as string);
        setAppearance({ ...appearance, logoUrl: reader.result as string });
      } else {
        setBackgroundPreview(reader.result as string);
        setAppearance({ ...appearance, background: reader.result as string });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appearance) return;

    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      await createOrUpdateAppearance(appearance);
      setSuccess("Appearance saved successfully!");
    } catch (err: any) {
      setError(err.message || "Failed to save appearance.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6 text-gray-700">Loading...</div>;

  return (
    <div className="flex h-screen w-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col relative">
        <Navbar />

        {/* Live Background Preview */}
        {appearance?.backgroundType === BackgroundTypeEnum.COLOR && (
          <div
            className="absolute inset-0 z-0 opacity-20"
            style={{ backgroundColor: backgroundPreview || "#ffffff" }}
          />
        )}
        {appearance?.backgroundType === BackgroundTypeEnum.IMAGE &&
          backgroundPreview && (
            <img
              src={backgroundPreview}
              alt="Background Preview"
              className="absolute inset-0 z-0 w-full h-full object-cover opacity-20"
            />
          )}

        <main className="flex-1 p-6 overflow-y-auto z-10">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
              {appearance?.id ? "Edit Appearance" : "Create Appearance"}
            </h2>

            {error && (
              <div className="mb-4 p-3 text-red-700 bg-red-100 rounded">
                {error}
              </div>
            )}
            {success && (
              <div className="mb-4 p-3 text-green-700 bg-green-100 rounded">
                {success}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl space-y-6">
              {/* Logo Upload */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold text-gray-700 dark:text-gray-300">
                  Logo
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, "logo")}
                    className="border rounded p-2 cursor-pointer"
                  />
                  {logoPreview && (
                    <img
                      src={logoPreview}
                      alt="Logo Preview"
                      className="w-24 h-24 object-contain rounded border shadow"
                    />
                  )}
                </div>
              </div>

              {/* Background Type Selector */}
              <div>
                <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-300">
                  Background Type
                </label>
                <select
                  name="backgroundType"
                  value={appearance?.backgroundType || BackgroundTypeEnum.COLOR}
                  onChange={handleChange}
                  className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white">
                  {Object.values(BackgroundTypeEnum).map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Background Input (dynamic) */}
              {appearance?.backgroundType === BackgroundTypeEnum.COLOR ? (
                <div>
                  <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-300">
                    Background Color
                  </label>
                  <input
                    type="color"
                    name="background"
                    value={appearance.background || "#ffffff"}
                    onChange={handleChange}
                    className="w-full h-12 border rounded cursor-pointer"
                  />
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <label className="block font-semibold text-gray-700 dark:text-gray-300">
                    Background Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, "background")}
                    className="w-full border rounded p-2 cursor-pointer"
                  />
                  {backgroundPreview && (
                    <img
                      src={backgroundPreview}
                      alt="Background Preview"
                      className="w-full h-64 object-cover rounded shadow"
                    />
                  )}
                </div>
              )}

              {/* First and Second Color Pickers */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-300">
                    Primary Color
                  </label>
                  <input
                    type="color"
                    name="firstColor"
                    value={appearance?.firstColor || "#ffffff"}
                    onChange={handleChange}
                    className="w-full h-12 border rounded cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-300">
                    Secondary Color
                  </label>
                  <input
                    type="color"
                    name="secondColor"
                    value={appearance?.secondColor || "#ffffff"}
                    onChange={handleChange}
                    className="w-full h-12 border rounded cursor-pointer"
                  />
                </div>
              </div>

              {/* Save Button */}
              <button
                type="submit"
                disabled={saving}
                className={`w-full py-3 text-white font-semibold rounded transition ${
                  saving
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}>
                {saving
                  ? "Saving..."
                  : appearance?.id
                  ? "Update Appearance"
                  : "Create Appearance"}
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
