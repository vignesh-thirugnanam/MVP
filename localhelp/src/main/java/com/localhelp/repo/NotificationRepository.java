package com.localhelp.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.localhelp.model.Notification;

public interface NotificationRepository
extends JpaRepository<Notification, Long> {

List<Notification> findByUserIdOrderByCreatedAtDesc(Long userId);

long countByUserIdAndSeenFalse(Long userId);
}
