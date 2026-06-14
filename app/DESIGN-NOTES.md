# Design Notes

## Week 9: Authentication, Security, and Performance

### Authentication

This project uses Auth.js to provide secure user authentication and session management. A protected dashboard route requires users to sign in before accessing protected content.

### Protected Route

The dashboard page is protected using server-side authentication checks. Unauthorized users are redirected to the login page.

### Security

Two OWASP Top 10 mitigations were implemented:

* A07 Identification and Authentication Failures
* A05 Security Misconfiguration

Authentication is handled through Auth.js rather than custom authentication code, reducing the risk of insecure session management.

Sensitive configuration values such as AUTH_SECRET are stored in environment variables and are not committed to source control.

### Performance

Lighthouse audits will be used to evaluate:

* Performance
* Accessibility
* Best Practices
* SEO

Performance improvements focus on maintaining a lightweight interface and minimizing unnecessary rendering.

### Deployment

The application is intended to be deployed on Vercel using HTTPS and modern server-side rendering provided by Next.js.

