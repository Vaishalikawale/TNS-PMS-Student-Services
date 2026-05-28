import { useEffect, useState } from "react";
import axios from "axios";

function Company() {

  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/companies"
      );

      setCompanies(response.data);

    } catch (error) {
      console.log(error);
      alert("Failed To Load Companies");
    }
  };

  const applyCompany = async (companyId) => {
    try {
      const email = localStorage.getItem("studentEmail");

      if (!email) {
        alert("Please login again");
        window.location.href = "/";
        return;
      }

      const studentResponse = await axios.get(
        "http://localhost:8080/students"
      );

      const loggedStudent = studentResponse.data.find(
        (student) => student.email === email
      );

      if (!loggedStudent) {
        alert("Student Not Found");
        return;
      }

      const application = {
        studentId: loggedStudent.id,
        companyId: companyId
      };

      const response = await axios.post(
        "http://localhost:8080/applications",
        application
      );

      alert("Application Status: " + response.data.status);

    } catch (error) {
      console.log(error);
      alert("Application Failed");
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center fw-bold mb-5">
        Available Companies
      </h2>

      <div className="row">

        {companies.map((company) => (

          <div
            className="col-md-4 mb-4"
            key={company.id}
          >

            <div className="card shadow border-0 h-100 text-center p-4">

              <h3 className="fw-bold text-primary">
                {company.companyName}
              </h3>

              <hr />

              <p>
                <strong>Role:</strong>{" "}
                {company.jobRole || "Software Engineer"}
              </p>

              <p>
                <strong>Package:</strong>{" "}
                {company.packageAmount || "6"} LPA
              </p>

              <p>
                <strong>Eligibility:</strong>{" "}
                {company.eligibility || "7 CGPA"}
              </p>

              <button
                className="btn btn-success mt-3"
                onClick={() => applyCompany(company.id)}
              >
                Apply Now
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Company;