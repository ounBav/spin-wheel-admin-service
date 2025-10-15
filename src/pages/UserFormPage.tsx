import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { type User, StatusEnum } from "../types";
import {
  createUser,
  updateUser,
  getUserById,
  type CreateUserDto,
  type UpdateUserDto,
} from "../api/userApi";

// ✅ Reusable Input Component
interface FormInputProps {
  label: string;
  name: string;
  value: string;
  type?: string;
  placeholder?: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
}

const FormInput = ({
  label,
  name,
  value,
  type = "text",
  placeholder,
  onChange,
}: FormInputProps) => (
  <div className="flex flex-col mb-4">
    {label && (
      <label
        htmlFor={name}
        className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
        {label}
      </label>
    )}
    <input
      id={name}
      type={type}
      name={name}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      className="w-full p-3 border border-gray-300 rounded-lg
                 bg-white text-gray-800
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:placeholder-gray-400
                 transition duration-200"
    />
  </div>
);

export default function UserFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [user, setUser] = useState<User>({
    id: 0,
    name: "",
    username: "",
    email: "",
    status: StatusEnum.ACTIVE,
  });
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ✅ Fetch user details if editing
  useEffect(() => {
    if (isEdit) {
      const fetchUser = async () => {
        try {
          setLoading(true);
          const data = await getUserById(Number(id));
          setUser(data);
        } catch (err: any) {
          setError("Failed to load user details");
        } finally {
          setLoading(false);
        }
      };
      fetchUser();
    }
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isEdit) {
        // ✅ Update existing user
        const dto: UpdateUserDto = {
          name: user.name,
          username: user.username,
          email: user.email,
          status: user.status,
          roleId: 1,
        };
        await updateUser(Number(id), dto);
      } else {
        // ✅ Create new user
        const dto: CreateUserDto = {
          username: user.username,
          name: user.name,
          email: user.email,
          password,
          roleId: 1,
          status: user.status,
        };
        await createUser(dto);
      }
      navigate("/users");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="w-full mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 transition">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center justify-between">
              {isEdit ? "Edit User" : "Create User"}
              <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                Manage user account details
              </span>
            </h2>

            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 border border-red-200 rounded-lg">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="Full Name"
                  name="name"
                  value={user.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                />
                <FormInput
                  label="Username"
                  name="username"
                  value={user.username}
                  onChange={handleChange}
                  placeholder="Enter username"
                />
                <FormInput
                  label="Email Address"
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="user@example.com"
                />
                {!isEdit && (
                  <FormInput
                    label="Password"
                    name="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                  />
                )}
              </div>

              {/* Status Dropdown */}
              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                  Status
                </label>
                <select
                  name="status"
                  value={user.status}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg
               bg-white text-gray-800
               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
               dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:placeholder-gray-400
               transition duration-200">
                  {Object.values(StatusEnum).map((s) => (
                    <option
                      key={s}
                      value={s}
                      className="bg-white text-gray-800 dark:bg-gray-800 dark:text-white">
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-lg shadow hover:shadow-lg hover:scale-[1.02] transition-all duration-200 disabled:opacity-60">
                  {loading
                    ? "Saving..."
                    : isEdit
                    ? "Update User"
                    : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
