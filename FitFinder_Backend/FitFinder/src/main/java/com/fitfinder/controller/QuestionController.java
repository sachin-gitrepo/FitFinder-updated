package com.fitfinder.controller;

import com.fitfinder.model.question;
import com.fitfinder.repository.questionRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    @Autowired
    private questionRepo questionRepo;

    @GetMapping
    public List<question>  getAll(){
        return questionRepo.findAll();
    }
}
