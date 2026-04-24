package com.furnituremart.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.furnituremart.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmailAndPassword(String email, String password);
    Optional<User> findByEmail(String email);
}
