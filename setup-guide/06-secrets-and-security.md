# 06 - Secrets & Security

Securing a university project is vital, especially when handling user data and schedules.

## 1. Secret Management (Infisical / HashiCorp Vault)
We recommend centralized secret management to keep secrets out of the codebase.
- **Why**: Avoids the "missing .env" problem and prevents leaking passwords.
- **Flow**:
  1. Secrets are stored securely in a central manager.
  2. The CI/CD pipeline fetches secrets during build/deploy.
  3. Docker containers are supplied with the necessary `.env` values dynamically.

## 2. Server Hardening
- **Automated Ban Lists**: Use **Fail2Ban** to monitor SSH and Traefik logs, automatically banning IPs with suspicious behavior.
- **Certificate-only Auth**: SSH passwords must be disabled.
- **Container Isolation**: Application containers run as non-root users where possible, ensuring minimal privileges.

## 3. Auditability
For the Capstone demo, examiners can be shown the "Secrets" dashboard in GitHub or your chosen Secret Manager to demonstrate production-grade security practices.
