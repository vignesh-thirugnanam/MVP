package com.localhelp.repo;

import com.localhelp.model.OfferHelp;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface OfferHelpRepository extends JpaRepository<OfferHelp, Long> {
	List<OfferHelp> findAllByOrderByCreatedAtDesc();
}