package com.localhelp.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.localhelp.model.RequestResponse;
import com.localhelp.repo.RequestResponseRepository;

@Service
public class ResponseService {

    private final RequestResponseRepository repo;

    public ResponseService(RequestResponseRepository repo) {
        this.repo = repo;
    }

    @Transactional
    public List<RequestResponse> getAndMarkResponses(
            Long requestId,
            boolean markSeen
    ) {
        if (markSeen) {
            repo.markResponsesAsSeen(requestId);
        }
        return repo.findByRequestId(requestId);
    }
}
