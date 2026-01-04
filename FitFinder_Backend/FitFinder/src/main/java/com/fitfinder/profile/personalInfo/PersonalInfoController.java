package com.fitfinder.profile.personalInfo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/profile")
public class PersonalInfoController {

    @Autowired
    private PersonalInfoRepositary repo;



    @PostMapping
    public PersonalInfoData save( @RequestBody PersonalInfoData data){
        //data.setId(id);
        return repo.save(data);
    }
}
