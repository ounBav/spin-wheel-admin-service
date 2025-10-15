import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import type { Configuration } from "../types";
import { OrientationTypeEnum } from "../types";
import { getConfiguration, createOrUpdateConfiguration } from "../api/configApi";

export default function ConfigurationPage() {
  const [config, setConfig] = useState<Configuration | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Fetch configuration on mount
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        setLoading(true);
        const data = await getConfiguration();
        setConfig(data);
      } catch (err: any) {
        setError("Failed to load configuration.");
      } finally {
        setLoading(false);
      }
    };
    fetchConfig();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    if (!config) return;
    const { name, value } = e.target;
    setConfig({
      ...config,
      [name]: name.includes("duration") ? Number(value) : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config) return;

    setError(null);
    setSuccess(null);
    setSaving(true);

    try {
      await createOrUpdateConfiguration(config);
      setSuccess("Configuration saved successfully!");
    } catch (err: any) {
      setError(err.message || "Failed to save configuration.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="flex h-screen w-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 transition">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
              {config?.id ? "Edit Configuration" : "Create Configuration"}
            </h2>

            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg">
                {error}
              </div>
            )}

            {success && (
              <div className="mb-4 p-3 bg-green-50 text-green-700 border border-green-200 rounded-lg">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Duration Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label
                    htmlFor="durationFrom"
                    className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Duration From (seconds)
                  </label>
                  <input
                    id="durationFrom"
                    type="number"
                    name="durationFrom"
                    value={config?.durationFrom || 0}
                    onChange={handleChange}
                    placeholder="Enter duration from"
                    className="w-full p-3 bg-white text-gray-900 dark:bg-gray-700 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="durationTo"
                    className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Duration To (seconds)
                  </label>
                  <input
                    id="durationTo"
                    type="number"
                    name="durationTo"
                    value={config?.durationTo || 0}
                    onChange={handleChange}
                    placeholder="Enter duration to"
                    className="w-full p-3 bg-white text-gray-900 dark:bg-gray-700 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
              </div>

              {/* Orientation Select */}
              <div className="flex flex-col">
                <label
                  htmlFor="orientationType"
                  className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1"
                >
                  Orientation Type
                </label>
                <select
                  id="orientationType"
                  name="orientationType"
                  value={config?.orientationType || OrientationTypeEnum.HORIZONTAL}
                  onChange={handleChange}
                  className="w-full p-3 bg-white text-gray-900 dark:bg-gray-700 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                >
                  {Object.values(OrientationTypeEnum).map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-lg shadow hover:shadow-lg hover:scale-[1.02] transition-all duration-200 disabled:opacity-60"
                >
                  {saving ? "Saving..." : config?.id ? "Update Configuration" : "Create Configuration"}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
