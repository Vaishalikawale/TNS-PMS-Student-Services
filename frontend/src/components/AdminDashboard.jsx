function AdminDashboard() {
  return (
    <div className="container mt-4">
      <div className="card p-4 shadow">
        <h2>Admin Dashboard</h2>

        <div className="row mt-3">
          <div className="col-md-3">
            <div className="card p-3 text-center">
              <h5>Students</h5>
              <p>Manage students</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card p-3 text-center">
              <h5>Companies</h5>
              <p>Manage companies</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card p-3 text-center">
              <h5>Applications</h5>
              <p>View applications</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card p-3 text-center">
              <h5>Notifications</h5>
              <p>Send updates</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;