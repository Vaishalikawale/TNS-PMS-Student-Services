import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Company from "./components/Company";
import ApplicationList from "./components/ApplicationList";
import ResumeUpload from "./components/ResumeUpload";
import Notification from "./components/Notification";
import AdminDashboard from "./components/AdminDashboard";
import AdminLogin from "./components/AdminLogin";
import ProtectedAdmin from "./components/ProtectedAdmin";
import Profile from "./components/Profile";
import Register from "./components/Register";

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/companies"
          element={<Company />}
        />

        <Route
          path="/applications"
          element={<ApplicationList />}
        />

        <Route
          path="/resume"
          element={<ResumeUpload />}
        />

        <Route
          path="/notifications"
          element={<Notification />}
        />

        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin"
          element={
            <ProtectedAdmin>
              <AdminDashboard />
            </ProtectedAdmin>
          }
        />
        <Route path="/profile" element={<Profile />} />
        <Route path="/register" element={<Register />} />

      </Routes>
      
    </BrowserRouter>
  );
}

export default App;