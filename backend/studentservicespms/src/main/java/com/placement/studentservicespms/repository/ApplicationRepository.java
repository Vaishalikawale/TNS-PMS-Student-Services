// ApplicationRepository.java
package com.placement.studentservicespms.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placement.studentservicespms.entity.Application;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
}