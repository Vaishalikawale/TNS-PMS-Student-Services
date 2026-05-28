import { useState } from "react";
import { addStudent } from "../services/StudentService";

function AddStudent() {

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

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await addStudent(student);

            alert("Student Added Successfully");

        } catch (error) {

            console.log(error);

            alert("Error Adding Student");
        }
    };

    return (

        <div className="container mt-4">

            <div className="card p-4 shadow">

                <h2 className="mb-4">
                    Add Student
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        className="form-control mb-3"
                        onChange={handleChange}
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        className="form-control mb-3"
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="course"
                        placeholder="Enter Course"
                        className="form-control mb-3"
                        onChange={handleChange}
                    />

                    <input
    type="text"
    name="year"
    placeholder="Enter Year"
    className="form-control mb-3"
    value={student.year}
    onChange={(e) =>
        setStudent({
            ...student,
            year: e.target.value
        })
    }
/>

                    <input
                        type="text"
                        name="branch"
                        placeholder="Enter Branch"
                        className="form-control mb-3"
                        onChange={handleChange}
                    />
<input
    type="text"
    name="cgpa"
    placeholder="Enter CGPA"
    className="form-control mb-3"
    value={student.cgpa}
    onChange={(e) =>
        setStudent({
            ...student,
            cgpa: e.target.value
        })
    }
/>

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        className="form-control mb-3"
                        onChange={handleChange}
                    />

                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                        Add Student
                    </button>

                </form>

            </div>

        </div>
    );
}

export default AddStudent;