package com.furnituremart.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.furnituremart.model.CartItem;

public interface CartRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByUserId(Long userId);
}