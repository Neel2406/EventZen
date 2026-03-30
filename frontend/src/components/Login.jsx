import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
  try {
    const res = await axios.post("http://localhost:5000/login", {
      email,
      password
    });

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);

    if (res.data.role === "Admin") navigate("/admin");
    if (res.data.role === "Vendor") navigate("/vendor");
    if (res.data.role === "Customer") navigate("/customer");

  } catch (err) {
    console.log(err.response?.data || err.message); 
    alert("Login failed");
  }
};
  return (
    <div className="container">
      <h1>EventZen Login</h1>
      <div className="card">
        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button onClick={login}>Login</button>
      </div>
    </div>
  );
}