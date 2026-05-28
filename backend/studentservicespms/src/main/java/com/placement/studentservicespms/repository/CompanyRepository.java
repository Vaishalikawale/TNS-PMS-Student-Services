package com.placement.studentservicespms.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placement.studentservicespms.entity.Company;

public interface CompanyRepository extends JpaRepository<Company, Long> {
}