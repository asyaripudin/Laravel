import { BrowserRouter } from "react-router";
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { ToastContainer } from "react-toastify";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
    <ToastContainer position="top-right" theme="dark" autoClose="2000" />
  </BrowserRouter>,
)
