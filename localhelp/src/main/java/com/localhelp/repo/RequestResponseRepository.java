package com.localhelp.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.localhelp.model.HelpRequest;
import com.localhelp.model.RequestResponse;
import com.localhelp.model.User;
public interface RequestResponseRepository
extends JpaRepository<RequestResponse, Long> {
	int countByResponderId(Long userId);
	
	@Query("""
		    SELECT r
		    FROM RequestResponse r
		    WHERE r.responder.id = :userId
		    AND r.status IN ('ACCEPTED', 'REJECTED')
		    ORDER BY r.createdAt DESC
		""")
		List<RequestResponse> findResponderNotifications(
		        @Param("userId") Long userId
		);

// Inbox for request owner
	@Query("""
		    SELECT r FROM RequestResponse r
		    WHERE r.request.user.id = :userId
		      AND r.status = 'PENDING'
		    ORDER BY r.createdAt DESC
		""")
		List<RequestResponse> findInboxResponses(@Param("userId") Long userId);

// Count unseen responses
@Query("""
SELECT COUNT(r) FROM RequestResponse r
WHERE r.request.user.id = :userId AND r.seen = false
""")
long countUnseenResponsesForUser(@Param("userId") Long userId);

// Responses for one request
List<RequestResponse> findByRequestId(Long requestId);

@Modifying(clearAutomatically = true, flushAutomatically = true)
@Query("""
UPDATE RequestResponse r SET r.seen = true
WHERE r.request.id = :requestId
""")
void markResponsesAsSeen(@Param("requestId") Long requestId);

@Modifying(clearAutomatically = true, flushAutomatically = true)
@Query("""
UPDATE RequestResponse r SET r.status = :status
WHERE r.id = :responseId
""")
void updateResponseStatus(
@Param("responseId") Long responseId,
@Param("status") String status
);

boolean existsByRequestAndResponder(
HelpRequest request,
User responder
);

}