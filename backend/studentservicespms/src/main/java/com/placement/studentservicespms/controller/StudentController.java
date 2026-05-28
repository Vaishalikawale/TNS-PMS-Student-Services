package com.placement.studentservicespms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.placement.studentservicespms.entity.Student;
import com.placement.studentservicespms.repository.StudentRepository;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/students")
public class StudentController {
    
    @Autowired
    private StudentRepository repo;

    @Autowired
    private StudentRepository studentRepository;

    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @PostMapping
    public Student createStudent(@RequestBody Student student) {
        return studentRepository.save(student);
    }

    @DeleteMapping("/{id}")
    public String deleteStudent(@PathVariable Long id) {
        studentRepository.deleteById(id);
        return "Student deleted successfully";
    }
    @PostMapping("/login")
public String loginStudent(@RequestBody Student student) {

    Student existingStudent =
            repo.findByEmail(student.getEmail());

    if(existingStudent != null &&
       existingStudent.getPassword()
               .equals(student.getPassword())) {

        return "Login Success";
    }

    return "Invalid Email or Password";
}

@PostMapping("/register")
public Student registerStudent(
        @RequestBody Student student) {

    return repo.save(student);
}

}