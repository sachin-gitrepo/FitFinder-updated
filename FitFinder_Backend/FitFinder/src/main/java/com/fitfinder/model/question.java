package com.fitfinder.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.*;

@Entity
@Table(name = "Questions")
@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class question {

    @Id
    private Long id;

    @Column(name="question_text")
    private String questionText;

    @Column(name="option_a")
    private String optionA;

    @Column(name="option_b")
    private String optionB;

    @Column(name="option_c")
    private String optionC;

    @Column(name="option_d")
    private String optionD;

    @Column(name="correct_index")
    private Integer correctIndex;

}
