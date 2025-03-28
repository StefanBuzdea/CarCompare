package com.carcompare.carcomparebackend.repository;

import com.carcompare.carcomparebackend.model.ContactMessage;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContactMessageRepository extends JpaRepository<ContactMessage, Integer> {
}
