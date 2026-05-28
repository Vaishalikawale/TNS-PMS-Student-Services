import { useEffect, useState } from "react";
import axios from "axios";

function ApplicationList() {

  const [applications, setApplications] = useState([]);

  useEffect(() => {

    fetchApplications();

  }, []);

  const fetchApplications = async () => {

    const response = await axios.get(
      "http://localhost:8080/applications"
    );

    setApplications(response.data);
  };

  const updateStatus = async (id, status) => {

    await axios.put(
      `http://localhost:8080/applications/${id}/status?status=${status}`
    );

    fetchApplications();
  };

  return (

    <div className="container mt-5">

      <h2 className="text-center mb-4 fw-bold">
        Placement Applications
      </h2>

      <div className="row">

        {applications.map((app) => (

          <div
            className="col-md-6 mb-4"
            key={app.id}
          >

            <div className="card shadow border-0 p-4">

              <h5 className="fw-bold text-primary">
                Application #{app.id}
              </h5>

              <p>
                <strong>Student ID:</strong>
                {" "}
                {app.studentId}
              </p>

              <p>
                <strong>Company ID:</strong>
                {" "}
                {app.companyId}
              </p>

              <p>

                <strong>Status:</strong>

                {" "}

                <span
                  className={
                    app.status === "SELECTED"
                      ? "badge bg-success"
                      : app.status === "REJECTED"
                      ? "badge bg-danger"
                      : "badge bg-warning text-dark"
                  }
                >
                  {app.status}
                </span>

              </p>

              <div className="mt-3">

                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() =>
                    updateStatus(app.id, "SELECTED")
                  }
                >
                  Select
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    updateStatus(app.id, "REJECTED")
                  }
                >
                  Reject
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ApplicationList;