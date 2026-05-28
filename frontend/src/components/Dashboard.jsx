function Dashboard() {

  return (

    <div className="container mt-5">

      <div className="p-5 mb-4 bg-light rounded-4 shadow-sm text-center">

        <h1 className="fw-bold text-primary">
          Student Dashboard
        </h1>

        <p className="fs-5 text-muted">
          Welcome to Placement Management System
        </p>

      </div>

      <div className="row g-4">

        <div className="col-md-3">

          <div
            className="card border-0 shadow-lg p-4 text-center h-100"
            onClick={() =>
              window.location.href = "/profile"
            }
            style={{ cursor: "pointer" }}
          >

            <h2 className="text-primary">👤</h2>

            <h4 className="fw-bold">
              Profile
            </h4>

            <p className="text-muted">
              View student details
            </p>

          </div>

        </div>

        <div className="col-md-3">

          <div
            className="card border-0 shadow-lg p-4 text-center h-100"
            onClick={() =>
              window.location.href = "/resume"
            }
            style={{ cursor: "pointer" }}
          >

            <h2 className="text-success">📄</h2>

            <h4 className="fw-bold">
              Resume
            </h4>

            <p className="text-muted">
              Upload resume
            </p>

          </div>

        </div>

        <div className="col-md-3">

          <div
            className="card border-0 shadow-lg p-4 text-center h-100"
            onClick={() =>
              window.location.href = "/applications"
            }
            style={{ cursor: "pointer" }}
          >

            <h2 className="text-warning">📌</h2>

            <h4 className="fw-bold">
              Applications
            </h4>

            <p className="text-muted">
              Track placement status
            </p>

          </div>

        </div>

        <div className="col-md-3">

          <div
            className="card border-0 shadow-lg p-4 text-center h-100"
            onClick={() =>
              window.location.href = "/companies"
            }
            style={{ cursor: "pointer" }}
          >

            <h2 className="text-danger">🏢</h2>

            <h4 className="fw-bold">
              Companies
            </h4>

            <p className="text-muted">
              View available companies
            </p>

          </div>

        </div>

      </div>

      <div className="row mt-4">

        <div className="col-md-12">

          <div
            className="card border-0 shadow-lg p-4 text-center"
            onClick={() =>
              window.location.href = "/notifications"
            }
            style={{ cursor: "pointer" }}
          >

            <h2 className="text-info">🔔</h2>

            <h4 className="fw-bold">
              Notifications
            </h4>

            <p className="text-muted">
              Check latest placement updates
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;