import { useState } from "react";
import axios from "axios";

function Login() {

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async () => {

        try {

            const response = await axios.post(
                "http://localhost:8080/students/login",
                loginData
            );

         if (response.data.trim() === "Login Success") {

    localStorage.setItem("studentLogin", "true");

    localStorage.setItem("studentEmail", loginData.email);

    alert("Login Successful");

    window.location.href = "/dashboard";

} else {

    alert("Invalid Credentials");
}

        } catch (error) {

            console.log(error);

            alert("Login Failed");
        }
    };

    return (

        <div className="container mt-4">

            <div className="card p-4 shadow">

                <h2 className="mb-4">
                    Student Login
                </h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    className="form-control mb-3"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    className="form-control mb-3"
                    onChange={handleChange}
                />

                <button
                    className="btn btn-success"
                    onClick={handleLogin}
                >
                    Login
                </button>
                <p className="mt-3">
  New student? <a href="/register">Register here</a>
</p>

            </div>

        </div>
    );
}

export default Login;