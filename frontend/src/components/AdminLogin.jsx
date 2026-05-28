import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setAdmin({
      ...admin,
      [e.target.name]: e.target.value
    });
  };

  const loginAdmin = (e) => {
    e.preventDefault();

    if (admin.username === "admin" && admin.password === "admin123") {

  localStorage.setItem("adminLogin", "true");

  alert("Admin Login Successful");

  navigate("/admin");

}else {
      alert("Invalid Admin Login");
    }
  };

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow">
        <h2>Admin Login</h2>

        <form onSubmit={loginAdmin}>
          <input
            type="text"
            name="username"
            placeholder="Admin Username"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Admin Password"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <button className="btn btn-dark" type="submit">
            Admin Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;