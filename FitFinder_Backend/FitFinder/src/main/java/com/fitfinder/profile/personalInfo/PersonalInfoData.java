package com.fitfinder.profile.personalInfo;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@ToString
@NoArgsConstructor
@AllArgsConstructor
@Table(name="profile")
@Data
public class PersonalInfoData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long candidateId;

    private String gender;

    private String location;
    private String birthday;
    private String email;
    private String phone;
}
