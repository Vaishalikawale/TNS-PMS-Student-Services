package com.placement.studentservicespms.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.placement.studentservicespms.entity.Student;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    Student findByEmail(String email);

    Student findByEmailAndPassword(
            String email,
            String password
    );
}