import { useState } from "react";
import axios from "axios";

function Register() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
    year: "",
    branch: "",
    cgpa: "",
    password: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const registerStudent = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:8080/students/register", {
      ...student,
      year: parseInt(student.year),
      cgpa: parseFloat(student.cgpa)
    });

    alert("Registration Successful");
    window.location.href = "/";
  };

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow">
        <h2>Student Register</h2>

        <form onSubmit={registerStudent}>
          <input name="name" placeholder="Name" className="form-control mb-3" onChange={handleChange} />
          <input name="email" placeholder="Email" className="form-control mb-3" onChange={handleChange} />
          <input name="course" placeholder="Course" className="form-control mb-3" onChange={handleChange} />
          <input name="year" placeholder="Year" className="form-control mb-3" onChange={handleChange} />
          <input name="branch" placeholder="Branch" className="form-control mb-3" onChange={handleChange} />
          <input name="cgpa" placeholder="CGPA" className="form-control mb-3" onChange={handleChange} />
          <input type="password" name="password" placeholder="Password" className="form-control mb-3" onChange={handleChange} />

          <button className="btn btn-primary" type="submit">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;