# 06 - Secrets & Security

Securing a university project is vital, especially when handling user data, PII, and schedules. 

## 1. Secret Management (Infisical / HashiCorp Vault)
We avoid hardcoded `.env` files lying around the Linux filesystem. Instead, we use centralized secret management.

- **Why**: Developers constantly accidentally commit `.env` files into GitHub, leaking database passwords and API keys. Distributing secrets manually over Discord or email is also notoriously insecure.
- **Flow**:
  1. Secrets are stored securely in a central manager UI (like Infisical).
  2. The CI/CD pipeline dynamically injects these secrets into the build environment.
  3. Docker containers are supplied with the necessary environmental variables at runtime.
- *Reasoning*: If a developer leaves the team or an API key is compromised, we change it in ONE place (the secret manager), and on the next restart, the entire infrastructure gets the new secure key automatically.

## 2. Server Hardening
Even with the firewall up, we must assume attackers are trying to crack our server.

- **Automated Ban Lists**: We use **Fail2Ban** to monitor our logs.
  - *Reasoning*: If Fail2Ban sees the same IP address trying to guess our SSH password or hit our Traefik routes with known hacking payloads 5 times in a row, it automatically adds that IP to the firewall block list. It turns our defense from static to active.
- **Container Isolation**: Application containers run as non-root users where possible.
  - *Reasoning*: If a hacker finds a vulnerability in our Node.js code and breaks *into* the container, running as a non-root user ensures they are trapped inside the container and cannot escape sideways to access the underlying host Ubuntu server.

## 3. Auditability
For the Capstone demo, examiners can be shown the "Secrets" dashboard in GitHub or your chosen Secret Manager.
- *Reasoning*: Proving that you are adhering to modern DevSecOps standards (where secrets are visually totally excluded from the codebase) usually grants major bonus points in security modules.
