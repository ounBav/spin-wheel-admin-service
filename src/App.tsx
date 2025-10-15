import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import UsersPage from "./pages/UsersPage";
import RolesPage from "./pages/RolesPage";
import PrizesPage from "./pages/PrizesPage";
import ConfigurationPage from "./pages/ConfigurationPage";
import AppearancesPage from "./pages/AppearancesPage";
import UserFormPage from "./pages/UserFormPage";
import RoleFormPage from "./pages/RoleFormPage";
import PrizeFormPage from "./pages/PrizeFormPage";
import PrivateRoute from "./components/PrivateRoute";
import LoginPage from "./pages/LoginPage";
import UsersProfilePage from './pages/UserProfilePage';

export default function App() {
  return (
    <Routes>
       <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route path="/users" element={<UsersPage />} />
      <Route path="/users/:id/view" element={<UsersProfilePage />} />
      <Route path="/roles" element={<RolesPage />} />
      <Route path="/roles/new" element={<RoleFormPage />} />
      <Route path="/roles/:id/edit" element={<RoleFormPage />} />
      <Route path="/prizes" element={<PrizesPage />} />
      <Route path="/prizes/new" element={<PrizeFormPage />} />
      <Route path="/prizes/:id/edit" element={<PrizeFormPage />} />
      <Route path="/configuration" element={<ConfigurationPage />} />
      <Route path="/appearances" element={<AppearancesPage />} />
      <Route path="/users/new" element={<UserFormPage />} />
      <Route path="/users/:id/edit" element={<UserFormPage />} />
    </Routes>
  );
}
