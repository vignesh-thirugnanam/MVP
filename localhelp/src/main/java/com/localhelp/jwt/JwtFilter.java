package com.localhelp.jwt;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;

public class JwtFilter implements Filter {

    private final JwtUtil jwtUtil;

    public JwtFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    public void doFilter(
            ServletRequest request,
            ServletResponse response,
            FilterChain chain
    ) throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        String path = req.getRequestURI();

        // PUBLIC ENDPOINTS (NO JWT REQUIRED)
        if (
            path.equals("/api/auth/login") ||
            path.equals("/api/auth/signin") ||
            path.equals("/api/admin/login") ||
            path.equals("/api/admin/signin")
        ) {
            chain.doFilter(request, response);
            return;
        }

        //  JWT REQUIRED FOR ALL OTHER REQUESTS
        String authHeader = req.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            ((HttpServletResponse) response)
                    .sendError(HttpServletResponse.SC_UNAUTHORIZED,
                               "Missing or invalid Authorization header");
            return;
        }

        try {
            String token = authHeader.substring(7);
            String email=jwtUtil.extractEmail(token);
            jwtUtil.validateToken(token);
            req.setAttribute("email", email);
            chain.doFilter(request, response);
        } catch (Exception e) {
            ((HttpServletResponse) response)
                    .sendError(HttpServletResponse.SC_UNAUTHORIZED,
                               "Invalid token");
        }
    }
}