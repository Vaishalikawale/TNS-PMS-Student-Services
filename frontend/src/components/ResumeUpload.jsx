import { useState } from "react";
import axios from "axios";

function ResumeUpload() {
  const [file, setFile] = useState(null);

  const uploadResume = async () => {
    if (!file) {
      alert("Please select a resume first");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);

      await axios.post(
        "http://localhost:8080/resume/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Resume Uploaded Successfully");
    } catch (error) {
      console.log(error);
      alert("Resume Upload Failed");
    }
  };

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow">
        <h2>Resume Upload</h2>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          className="form-control mb-3"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          className="btn btn-primary"
          onClick={uploadResume}
        >
          Upload Resume
        </button>
      </div>
    </div>
  );
}

export default ResumeUpload;