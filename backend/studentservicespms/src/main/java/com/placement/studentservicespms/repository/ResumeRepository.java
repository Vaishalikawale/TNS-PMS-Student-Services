package com.placement.studentservicespms.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placement.studentservicespms.entity.Resume;

public interface ResumeRepository extends JpaRepository<Resume, Long> {
}
