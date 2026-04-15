import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";

import AdminDashboard from "./components/AdminDashboard";

function App() {
  return (
    <div className="container-fluid min-vh-100 d-flex flex-column p-0">
      <Navbar />

      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard/>}/>
        </Routes>
      </div>

      
    </div>
  );
}

export default App;
