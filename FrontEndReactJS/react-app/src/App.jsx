import { Routes, Route } from "react-router";
import "./App.css";
import MainLayout from "./layouts/MainLayout";
import AdminView from "./pages/AdminView";
import FooterView from "./pages/FooterView";
import EmployeeListView from "./pages/EmployeeListView";
import EmployeeDetailView from "./pages/EmployeeDetailView";
import EmployeeEditView from "./pages/EmployeeEditView";
import UserListView from "./pages/UserListView";
import UserDetailView from "./pages/UserDetailView";
import UserEditView from "./pages/UserEditView";
import UserProfileView from "./pages/UserProfileView";
import LoginView from "./pages/LoginView";
import StaffView from "./pages/StaffView";
import LogoutView from "./pages/LogoutView";
import RegisterView from "./pages/RegisterView";
import AboutView from "./pages/AboutView";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/add" element={<RegisterView />} />
        <Route path="/about" element={<AboutView />} />
        <Route path="/admin" element={<AdminView />} />
        <Route path="/staff" element={<StaffView />} />
        <Route path="/karyawans-list" element={<EmployeeListView />} />
        <Route path="/karyawans/:nik" element={<EmployeeDetailView />} />
        <Route path="/karyawans/:nik/edit" element={<EmployeeEditView />} />
        <Route path="/users-list" element={<UserListView />} />
        <Route path="/users/:id" element={<UserDetailView />} />
        <Route path="/users/:id/edit" element={<UserEditView />} />
        <Route path="/profile" element={<UserProfileView />} />
        <Route path="/footer" element={<FooterView />} />
        <Route path="/logout" element={<LogoutView />} />
      </Route>
      <Route path="/" element={<LoginView />} />
      <Route path="/register" element={<RegisterView />} />
    </Routes>
  );
}

export default App;
