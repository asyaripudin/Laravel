import { Routes, Route } from "react-router";
import "./App.css";
import MainLayout from "./layouts/MainLayout";
import HomeView from "./pages/HomeView";
import FooterView from "./pages/FooterView";
import EmployeeListView from "./pages/EmployeeListView";
import EmployeeDetailView from "./pages/EmployeeDetailView";
import EmployeeEditView from "./pages/EmployeeEditView";
import UserListView from "./pages/UserListView";
import UserDetailView from "./pages/UserDetailView";
import UserEditView from "./pages/UserEditView";
import UserProfileView from "./pages/UserProfileView";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomeView />} />
        <Route path="/karyawans-list" element={<EmployeeListView />} />
        <Route path="/karyawans/:id" element={<EmployeeDetailView />} />
        <Route path="/karyawans/:id/edit" element={<EmployeeEditView />} />
        <Route path="/users-list" element={<UserListView />} />
        <Route path="/users/:id" element={<UserDetailView />} />
        <Route path="/users/:id/edit" element={<UserEditView />} />
        <Route path="/users/:id/profile" element={<UserProfileView />} />
        <Route path="/footer" element={<FooterView />} />
      </Route>
    </Routes>
  );
}

export default App;
