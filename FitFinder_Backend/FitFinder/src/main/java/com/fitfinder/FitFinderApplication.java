package com.fitfinder;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class FitFinderApplication {

	public static void main(String[] args) {
		SpringApplication.run(FitFinderApplication.class, args);
		System.out.println("url="+System.getenv("DATASOURCE_URL"));
	}

}
