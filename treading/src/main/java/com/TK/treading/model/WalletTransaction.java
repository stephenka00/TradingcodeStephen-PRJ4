package com.TK.treading.model;

import com.TK.treading.domain.WalletTransactionType;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
public class WalletTransaction {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @ManyToOne
    private Wallet wallet;

    private WalletTransactionType type;

    private LocalDateTime date;

    private String transferId;

    private String purpose;

    private Long amount;

}
