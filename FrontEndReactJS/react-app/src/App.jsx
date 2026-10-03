import { Routes, Route } from "react-router";
import "./App.css";
import MainLayout from "./layouts/MainLayout";
import HomeView from "./pages/HomeView";
import FooterView from "./pages/FooterView";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomeView />} />
        <Route path="/footer" element={<FooterView />} />
      </Route>
    </Routes>
  );
}

export default App;
