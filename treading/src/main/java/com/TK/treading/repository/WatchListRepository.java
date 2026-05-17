package com.TK.treading.repository;

import com.TK.treading.model.WatchList;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WatchListRepository extends JpaRepository<WatchList,Long> {

    WatchList findByUserId(Long userId);

}
