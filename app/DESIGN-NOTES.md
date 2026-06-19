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

## Week 10: Interactive Features

### Feature 1 – Theme Toggle

What it does:
Allows users to switch between light mode and dark mode and saves their preference using localStorage.

Why it matters:
Improves accessibility and user experience by letting users choose their preferred visual theme.

Events involved:
click

State to track:
Current theme value (light or dark)

### Feature 2 – Contact Form Validation

What it does:
Validates form fields before submission and displays either an error message or a success confirmation.

Why it matters:
Ensures users provide complete information before submission.

Events involved:
submit

State to track:
Form validation status and message output.

## Week 9: Authentication, Security, and Performance

This week authentication was added using Auth.js. A protected route was implemented to restrict access to authenticated users only.

Two OWASP Top 10 mitigations were applied. Prisma ORM was used to prevent SQL injection attacks through parameterized queries, and authentication controls were implemented using Auth.js to reduce identification and authentication failures.

Performance testing was performed using Lighthouse. Accessibility, SEO, Best Practices, and Performance metrics were reviewed and documented. Vercel Analytics and/or Speed Insights were enabled to monitor real-world application performance.
