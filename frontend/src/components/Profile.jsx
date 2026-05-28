import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const email = localStorage.getItem("studentEmail");

    axios.get("http://localhost:8080/students")
      .then((response) => {
        const loggedStudent = response.data.find(
          (s) => s.email === email
        );
        setStudent(loggedStudent);
      })
      .catch((error) => console.log(error));
  }, []);

  if (!student) {
    return (
      <div className="text-center mt-5">
        <h4>Loading Profile...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden">

        <div className="bg-primary text-white text-center p-5">
          <h1 className="display-4">👤</h1>
          <h2 className="fw-bold">{student.name}</h2>
          <p className="mb-0">{student.email}</p>
        </div>

        <div className="card-body p-5">
          <h4 className="fw-bold mb-4 text-center">
            Academic Information
          </h4>

          <div className="row g-4 text-center">
            <div className="col-md-3">
              <div className="p-4 bg-light rounded-4 shadow-sm">
                <h6 className="text-muted">Course</h6>
                <h5 className="fw-bold text-primary">{student.course}</h5>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 bg-light rounded-4 shadow-sm">
                <h6 className="text-muted">Branch</h6>
                <h5 className="fw-bold text-success">{student.branch}</h5>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 bg-light rounded-4 shadow-sm">
                <h6 className="text-muted">Year</h6>
                <h5 className="fw-bold text-warning">{student.year}</h5>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 bg-light rounded-4 shadow-sm">
                <h6 className="text-muted">CGPA</h6>
                <h5 className="fw-bold text-danger">{student.cgpa}</h5>
              </div>
            </div>
          </div>

          <div className="text-center mt-5">
            <button
              className="btn btn-primary px-4 me-3"
              onClick={() => window.location.href = "/resume"}
            >
              Upload Resume
            </button>

            <button
              className="btn btn-success px-4"
              onClick={() => window.location.href = "/applications"}
            >
              View Applications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;