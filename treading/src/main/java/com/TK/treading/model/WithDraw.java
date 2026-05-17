package com.TK.treading.model;

import com.TK.treading.domain.WithDrawStatus;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
public class WithDraw {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;


    private WithDrawStatus status;

    @ManyToOne
    private User user;

    private LocalDateTime date=LocalDateTime.now();
    private Long amount;
}
