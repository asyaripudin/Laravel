import { Routes, Route } from "react-router";
import "./App.css";
import MainLayout from "./layouts/MainLayout";
import HomeView from "./pages/HomeView";
import FooterView from "./pages/FooterView";
import EmployeeListView from "./pages/EmployeeListView";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomeView />} />
        <Route path="/karyawan-list" element={<EmployeeListView />} />
        <Route path="/footer" element={<FooterView />} />
      </Route>
    </Routes>
  );
}

export default App;
