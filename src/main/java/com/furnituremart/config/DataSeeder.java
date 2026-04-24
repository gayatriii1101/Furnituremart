package com.furnituremart.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.furnituremart.model.Product;
import com.furnituremart.repository.ProductRepository;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;

    public DataSeeder(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) {

        if (productRepository.count() == 0) {

            productRepository.save(new Product(
                    null,
                    "Luxury Velvet Sofa",
                    "Sofa",
                    "Premium 3-seater velvet sofa for modern living rooms.",
                    28999,
                    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
                    12
            ));

            productRepository.save(new Product(
                    null,
                    "Modern Dining Table",
                    "Table",
                    "Elegant wooden dining table for family dining spaces.",
                    34999,
                    "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=800&q=80",
                    8
            ));

            productRepository.save(new Product(
                    null,
                    "King Size Bed",
                    "Bed",
                    "Comfortable king size bed with premium finish.",
                    45999,
                    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
                    6
            ));

            productRepository.save(new Product(
                    null,
                    "Classic Wooden Chair",
                    "Chair",
                    "Stylish chair for study room, bedroom, or balcony.",
                    8999,
                    "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80",
                    15
            ));

            productRepository.save(new Product(
                    null,
                    "Minimal Coffee Table",
                    "Table",
                    "Modern coffee table for luxury living rooms.",
                    11999,
                    "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=800&q=80",
                    10
            ));

            productRepository.save(new Product(
                    null,
                    "Premium Office Chair",
                    "Chair",
                    "Ergonomic office chair with back support.",
                    12999,
                    "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=800&q=80",
                    20
            ));

            productRepository.save(new Product(
                    null,
                    "Luxury Recliner Sofa",
                    "Sofa",
                    "Comfortable recliner sofa for home theatre.",
                    52999,
                    "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=800&q=80",
                    5
            ));

            productRepository.save(new Product(
                    null,
                    "Modern Wardrobe",
                    "Wardrobe",
                    "Spacious wardrobe with premium wooden design.",
                    39999,
                    "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
                    7
            ));
        }
    }
}