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

import com.placement.studentservicespms.entity.Company;
import com.placement.studentservicespms.repository.CompanyRepository;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/companies")
public class CompanyController {

    @Autowired
    private CompanyRepository repo;

    @PostMapping
    public Company addCompany(@RequestBody Company company) {
        return repo.save(company);
    }

    @GetMapping
    public List<Company> getCompanies() {
        return repo.findAll();
    }

    @DeleteMapping("/{id}")
    public String deleteCompany(@PathVariable Long id) {
        repo.deleteById(id);
        return "Company deleted successfully";
    }
}