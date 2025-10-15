import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import type { Prize } from "../types";
import { PrizeTypeEnum, StatusEnum } from "../types";
import { getPrizeById, createPrize, updatePrize } from "../api/prizeApi";

export default function PrizeFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const [prize, setPrize] = useState<Prize>({
    id: 0,
    name: "",
    imageUrl: "",
    percentage: 0,
    prizeType: PrizeTypeEnum.MANUAL,
    status: StatusEnum.ACTIVE,
  });

  // 🔹 Fetch Prize (for Edit)
  useEffect(() => {
    if (isEdit) {
      const fetchPrize = async () => {
        try {
          setLoading(true);
          const data = await getPrizeById(Number(id));
          setPrize(data);
        } catch {
          toast.error("Failed to load prize details");
        } finally {
          setLoading(false);
        }
      };
      fetchPrize();
    }
  }, [id, isEdit]);

  // 🔹 Handle Input Change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setPrize({
      ...prize,
      [name]: name === "percentage" ? Number(value) : value,
    });
  };

  // 🔹 Handle Image Upload Preview
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPrize({ ...prize, imageUrl });
    }
  };

  // 🔹 Submit Form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (isEdit) {
        await updatePrize(prize.id, prize);
        toast.success("🎉 Prize updated successfully!");
      } else {
        await createPrize(prize);
        toast.success("✅ Prize created successfully!");
      }
      navigate("/prizes");
    } catch (err: any) {
      toast.error(err.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-screen bg-gray-100 dark:bg-gray-950 transition-colors duration-300">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2">
              {isEdit ? "✏️ Edit Prize" : "🎁 Create New Prize"}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 space-y-6 transition-all duration-200">
              {/* Prize Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Prize Name
                </label>
                <input
                  name="name"
                  value={prize.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg
                  focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                  dark:bg-gray-800 dark:text-gray-100 transition-all duration-200"
                  placeholder="Enter prize name"
                  required
                />
              </div>

              {/* Image Upload with Preview */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Prize Image
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="block w-full text-sm text-gray-700 dark:text-gray-300 file:mr-3 file:py-2 file:px-4
                    file:rounded-md file:border-0 file:text-sm file:font-medium
                    file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100
                    dark:file:bg-gray-700 dark:file:text-gray-100"
                  />
                </div>
                {prize.imageUrl && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 flex justify-center">
                    <img
                      src={prize.imageUrl}
                      alt="Prize Preview"
                      className="h-28 rounded-xl object-cover border dark:border-gray-700 shadow-md"
                    />
                  </motion.div>
                )}
              </div>

              {/* Prize Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Prize Type
                </label>
                <select
                  name="prizeType"
                  value={prize.prizeType}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg
                  focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                  dark:bg-gray-800 dark:text-gray-100 transition-all duration-200">
                  {Object.values(PrizeTypeEnum).map((pt) => (
                    <option key={pt} value={pt}>
                      {pt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Percentage — hide when Manual */}
              {prize.prizeType !== PrizeTypeEnum.MANUAL && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Winning Percentage
                  </label>
                  <input
                    type="number"
                    name="percentage"
                    value={prize.percentage}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg
                    focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                    dark:bg-gray-800 dark:text-gray-100 transition-all duration-200"
                    min={0}
                    max={100}
                    required={prize.prizeType !== PrizeTypeEnum.MANUAL}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Enter a number between 0 and 100
                  </p>
                </motion.div>
              )}

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Status
                </label>
                <select
                  name="status"
                  value={prize.status}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg
                  focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                  dark:bg-gray-800 dark:text-gray-100 transition-all duration-200">
                  {Object.values(StatusEnum).map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => navigate("/prizes")}
                  className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200
                  hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-150">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className={`px-5 py-2 rounded-lg font-medium text-white transition-all duration-150 ${
                    loading
                      ? "bg-blue-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 active:scale-95"
                  }`}>
                  {loading
                    ? "Saving..."
                    : isEdit
                    ? "Update Prize"
                    : "Create Prize"}
                </button>
              </div>
            </form>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
