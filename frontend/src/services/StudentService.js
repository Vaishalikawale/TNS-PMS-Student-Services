import axios from "axios";

const API_URL = "http://localhost:8080/students";

export const addStudent = async (student) => {

    return await axios.post(
        `${API_URL}/register`,
        student
    );
};

export const getStudents = async () => {

    return await axios.get(API_URL);
};