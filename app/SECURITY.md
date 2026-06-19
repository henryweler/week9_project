# SECURITY.md

## OWASP A07 – Identification and Authentication Failures

Authentication is implemented using Auth.js. User sessions are managed securely through the authentication library instead of custom authentication code. This reduces the risk of insecure session handling and credential management vulnerabilities.

## OWASP A05 – Security Misconfiguration

The application is deployed through Vercel using HTTPS by default. Environment variables such as AUTH_SECRET are stored securely and are not committed to the GitHub repository. This reduces exposure of sensitive credentials and configuration data.

# Week 9: Authentication, Security, and Performance

## Authentication

Auth.js (NextAuth v5) was implemented using a credentials provider. Users can sign in through a login form, and authenticated sessions are maintained securely using server-side session management.

## Protected Route

A protected route was created to restrict access to authenticated users only. Unauthenticated visitors are redirected to the login page before accessing protected content.

## Security Improvements

Two OWASP Top 10 mitigations were implemented:

* A07: Identification and Authentication Failures through Auth.js authentication and secure session handling.
* A05: Security Misconfiguration through secure environment variables and HTTPS deployment on Vercel.

## Performance Improvements

A Lighthouse audit was performed to evaluate Performance, Accessibility, Best Practices, and SEO scores. Performance optimization efforts included reducing unnecessary client-side work and leveraging Next.js optimizations. Vercel Analytics and Speed Insights were enabled to monitor real-world application performance.

# SECURITY.md

## OWASP A03 – Injection

This project uses Prisma ORM for database access. Prisma automatically parameterizes database queries and helps prevent SQL injection attacks. No unsafe raw SQL queries are used in the application.

## OWASP A07 – Identification and Authentication Failures

Authentication is handled through Auth.js. User sessions are managed securely and protected routes require authentication before access is granted. This helps prevent unauthorized access to protected resources.
