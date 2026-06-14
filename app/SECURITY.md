# SECURITY.md

## OWASP A07 – Identification and Authentication Failures

Authentication is implemented using Auth.js. User sessions are managed securely through the authentication library instead of custom authentication code. This reduces the risk of insecure session handling and credential management vulnerabilities.

## OWASP A05 – Security Misconfiguration

The application is deployed through Vercel using HTTPS by default. Environment variables such as AUTH_SECRET are stored securely and are not committed to the GitHub repository. This reduces exposure of sensitive credentials and configuration data.

