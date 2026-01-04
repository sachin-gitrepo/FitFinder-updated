package com.fitfinder.repository;

import com.fitfinder.model.question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface questionRepo extends JpaRepository<question,Long> {

}
