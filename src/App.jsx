import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import JobListPage from "./pages/JobListPage.jsx";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export default function App() {
  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      
      <div className="container mx-auto p-6">
        <Routes>
          <Route path="/" element={<JobListPage />} />
        
        </Routes>
      </div>
    </Router>
  );
}
