package com.furnituremart.controller;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.furnituremart.model.CartItem;
import com.furnituremart.model.OrderItem;
import com.furnituremart.repository.CartRepository;
import com.furnituremart.repository.OrderRepository;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin("*")
public class OrderController {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;

    public OrderController(OrderRepository orderRepository, CartRepository cartRepository) {
        this.orderRepository = orderRepository;
        this.cartRepository = cartRepository;
    }

    @PostMapping("/place/{userId}")
    public String placeOrder(@PathVariable Long userId) {
        List<CartItem> cartItems = cartRepository.findByUserId(userId);

        if (cartItems.isEmpty()) {
            return "Cart is empty";
        }

        for (CartItem item : cartItems) {
            OrderItem order = new OrderItem();
            order.setUserId(userId);
            order.setProductName(item.getProductName());
            order.setQuantity(item.getQuantity());
            order.setTotalPrice(item.getPrice() * item.getQuantity());
            order.setOrderDate(LocalDateTime.now());

            orderRepository.save(order);
            cartRepository.delete(item);
        }

        return "Order placed successfully";
    }

    @GetMapping("/{userId}")
    public List<OrderItem> getOrders(@PathVariable Long userId) {
        return orderRepository.findByUserId(userId);
    }
}
