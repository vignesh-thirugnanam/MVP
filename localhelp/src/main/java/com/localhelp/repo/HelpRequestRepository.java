package com.localhelp.repo;

import com.localhelp.model.HelpRequest;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface HelpRequestRepository extends JpaRepository<HelpRequest, Long> {
	
	
	int countByUserIdAndDeletedFalse(Long userId);

    /* =====================================================
       ✅ MY REQUESTS (EXCLUDES DELETED)
       ===================================================== */
    List<HelpRequest> findByUserIdAndDeletedFalseOrderByCreatedAtDesc(Long userId);

    /* =====================================================
       ✅ COMMUNITY FEED (EXCLUDES DELETED)
       ===================================================== */
    @Query("""
        SELECT r FROM HelpRequest r
        WHERE r.deleted = false
        ORDER BY r.createdAt DESC
    """)
    List<HelpRequest> findAllActive();
}
