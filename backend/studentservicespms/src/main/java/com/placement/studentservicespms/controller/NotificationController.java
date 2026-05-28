package com.placement.studentservicespms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.placement.studentservicespms.entity.Notification;
import com.placement.studentservicespms.repository.NotificationRepository;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/notifications")
public class NotificationController {

    @Autowired
    private NotificationRepository repo;

    @PostMapping
    public Notification addNotification(
            @RequestBody Notification notification) {

        return repo.save(notification);
    }

    @GetMapping
    public List<Notification> getNotifications() {

        return repo.findAll();
    }
}