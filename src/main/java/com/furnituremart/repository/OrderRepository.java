package com.furnituremart.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.furnituremart.model.OrderItem;

public interface OrderRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findByUserId(Long userId);
}
