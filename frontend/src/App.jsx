import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import AdminPage from "./components/AdminPage";
import VendorPage from "./components/VendorPage";
import CustomerPage from "./components/CustomerPage";

export default function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <Routes>
      {!token && <Route path="*" element={<Login />} />}

      {token && role === "Admin" && (
        <>
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/admin" />} />
        </>
      )}

      {token && role === "Vendor" && (
        <>
          <Route path="/vendor" element={<VendorPage />} />
          <Route path="*" element={<Navigate to="/vendor" />} />
        </>
      )}

      {token && role === "Customer" && (
        <>
          <Route path="/customer" element={<CustomerPage />} />
          <Route path="*" element={<Navigate to="/customer" />} />
        </>
      )}
    </Routes>
  );
}