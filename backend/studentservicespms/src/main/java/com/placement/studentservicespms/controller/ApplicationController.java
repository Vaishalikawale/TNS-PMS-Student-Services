package com.placement.studentservicespms.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.placement.studentservicespms.entity.Application;
import com.placement.studentservicespms.entity.Company;
import com.placement.studentservicespms.entity.Notification;
import com.placement.studentservicespms.entity.Student;
import com.placement.studentservicespms.repository.ApplicationRepository;
import com.placement.studentservicespms.repository.CompanyRepository;
import com.placement.studentservicespms.repository.NotificationRepository;
import com.placement.studentservicespms.repository.StudentRepository;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/applications")
public class ApplicationController {

    @Autowired
    private ApplicationRepository repo;

    @Autowired
    private StudentRepository studentRepo;

    @Autowired
    private CompanyRepository companyRepo;

    @Autowired
    private NotificationRepository notificationRepo;

    @PostMapping
    public Application applyCompany(@RequestBody Application application) {

        Student student = studentRepo.findById(application.getStudentId()).orElse(null);

        Company company = companyRepo.findById(application.getCompanyId()).orElse(null);

        application.setAppliedDate(LocalDate.now());

        if (student != null && company != null) {

            String eligibility = company.getEligibility();

            double requiredCgpa = 7.0;

            if (eligibility != null && !eligibility.isEmpty()) {
                eligibility = eligibility.replaceAll("[^0-9.]", "");
                requiredCgpa = Double.parseDouble(eligibility);
            }

            if (student.getCgpa() >= requiredCgpa) {

                application.setStatus("APPROVED");

                Notification notification = new Notification();

                notification.setTitle("Application Approved");

                notification.setMessage(
                        "You are eligible for "
                                + company.getCompanyName()
                );

                notificationRepo.save(notification);

            } else {

                application.setStatus("REJECTED");

                Notification notification = new Notification();

                notification.setTitle("Application Rejected");

                notification.setMessage(
                        "You are not eligible for "
                                + company.getCompanyName()
                );

                notificationRepo.save(notification);
            }

        } else {
            application.setStatus("PENDING");
        }

        return repo.save(application);
    }

    @GetMapping
    public List<Application> getApplications() {
        return repo.findAll();
    }

    @PutMapping("/{id}/status")
    public Application updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        Application application = repo.findById(id).orElse(null);

        if (application != null) {
            application.setStatus(status);
            return repo.save(application);
        }

        return null;
    }
}