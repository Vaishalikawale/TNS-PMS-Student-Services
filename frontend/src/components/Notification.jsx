import { useEffect, useState } from "react";
import axios from "axios";

function Notification() {

  const [notifications, setNotifications] = useState([]);

  const [newNotification, setNewNotification] = useState({
    title: "",
    message: ""
  });

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/notifications"
      );

      setNotifications(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setNewNotification({
      ...newNotification,
      [e.target.name]: e.target.value
    });
  };

  const addNotification = async () => {
    try {
      await axios.post(
        "http://localhost:8080/notifications",
        newNotification
      );

      alert("Notification Added");

      setNewNotification({
        title: "",
        message: ""
      });

      fetchNotifications();
    } catch (error) {
      console.log(error);
      alert("Notification Failed");
    }
  };

  const getIcon = (title) => {
    if (title.includes("Approved")) return "✅";
    if (title.includes("Rejected")) return "❌";
    return "🔔";
  };

  const getColor = (title) => {
    if (title.includes("Approved")) return "bg-success";
    if (title.includes("Rejected")) return "bg-danger";
    return "bg-primary";
  };

  return (
    <div className="container mt-5">

      <div className="card border-0 shadow-lg rounded-4 p-4 mb-5">

        <h2 className="text-center fw-bold mb-4">
          Add Notification
        </h2>

        <input
          type="text"
          name="title"
          placeholder="Enter Title"
          className="form-control mb-3"
          value={newNotification.title}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Enter Message"
          className="form-control mb-3"
          rows="4"
          value={newNotification.message}
          onChange={handleChange}
        />

        <button
          className="btn btn-primary fw-bold"
          onClick={addNotification}
        >
          Add Notification
        </button>

      </div>

      <h2 className="text-center fw-bold mb-4">
        Notifications
      </h2>

      {notifications.map((notification) => (

        <div
          key={notification.id}
          className="card shadow border-0 mb-4 rounded-4"
        >

          <div className="card-body p-4">

            <div className="d-flex align-items-center mb-3">

              <div
                className={`${getColor(notification.title)} text-white rounded-circle d-flex justify-content-center align-items-center`}
                style={{
                  width: "55px",
                  height: "55px",
                  fontSize: "25px"
                }}
              >
                {getIcon(notification.title)}
              </div>

              <div className="ms-3">

                <h4 className="fw-bold mb-0">
                  {notification.title}
                </h4>

                <small className="text-muted">
                  Placement Notification
                </small>

              </div>

            </div>

            <div className="bg-light p-3 rounded-3">

              <p className="mb-0">
                {notification.message}
              </p>

            </div>

          </div>

        </div>
      ))}

    </div>
  );
}

export default Notification;