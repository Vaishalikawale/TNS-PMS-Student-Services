package com.placement.studentservicespms.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placement.studentservicespms.entity.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
}