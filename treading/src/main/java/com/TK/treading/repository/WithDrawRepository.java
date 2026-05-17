package com.TK.treading.repository;

import com.TK.treading.model.WithDraw;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WithDrawRepository extends JpaRepository<WithDraw,Long> {
    List<WithDraw> findByUserId(Long userId);
}
