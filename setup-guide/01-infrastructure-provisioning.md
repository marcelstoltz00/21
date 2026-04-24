# 01 - Infrastructure Provisioning

This guide outlines the steps to prepare a fresh Ubuntu 22.04 LTS server for the Timetable Scheduling System. The goal here is to establish a secure, reliable foundation before we deploy any data or application layers.

## 1. Server Requirements
- **OS**: Ubuntu 22.04 LTS *(Reasoning: Ubuntu LTS offers a stable, well-supported environment with long-term security updates, essential for a predictable production server.)*
- **User**: Non-root user with `sudo` privileges. *(Reasoning: Running as root opens the server to catastrophic accidental changes or exploits. A standard user with `sudo` adds a layer of intentionality to administrative actions.)*
- **Hardware**: Minimum 4GB RAM *(Reasoning: The Google OR-Tools CP-SAT solver we use in the FastAPI backend builds large in-memory models. Less than 4GB risks Out-Of-Memory (OOM) crashes during complex schedule computations.)*

## 2. Initial Hardening (Test First)
Before applying these hardening rules, write infrastructure tests (e.g., verifying expected closed ports) using an IAC testing tool. Ensure they fail before configuring the firewall.

Before installing services, secure the entry points. Security by default is critical for university infrastructure:
- **SSH Port Remapping**: Change from 22 to a custom port (e.g., 2222) in `/etc/ssh/sshd_config`. *(Reasoning: Automated botnets constantly scan and brute-force port 22. Moving the port drastically reduces "background noise" logs and automated attack attempts.)*
- **Key-only Auth**: Disable password authentication. *(Reasoning: Passwords can be guessed or leaked. SSH keys rely on asymmetric cryptography, making brute-forcing computationally impossible.)*
- **UFW (Uncomplicated Firewall)**:
  ```bash
  sudo ufw default deny incoming
  sudo ufw default allow outgoing
  sudo ufw allow 2222/tcp # SSH
  sudo ufw allow 80/tcp   # HTTP (Required for webhook/Certbot challenges)
  sudo ufw allow 443/tcp  # HTTPS (Required for secure app traffic)
  sudo ufw enable
  ```
  *(Reasoning: The firewall acts as the outer gate. By denying all incoming traffic by default, we ensure that accidentally exposing an internal container port won't make it publicly accessible unless explicitly whitelisted here.)*

## 3. Docker Engine Installation
Install Docker and Docker Compose (V2). We use containerization so that every environment (local, testing, production) runs exactly the same binary, eliminating "it works on my machine" bugs.

```bash
# Add Docker's official GPG key to verify package authenticity:
sudo apt-get update
sudo apt-get install ca-certificates curl gnupg
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

# Add the repository to Apt sources to pull the latest official engine:
echo \
  "deb [arch="$(dpkg --print-architecture)" signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  "$(. /etc/os-release && echo "$VERSION_CODENAME")" stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt-get update

# Install Docker components
sudo apt-get install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

## 4. Repository Preparation
Clone the university repository to the deployment home (e.g., `/opt/timetable-system`). *(Reasoning: Storing the code in `/opt` represents "optional" or third-party software in the Linux hierarchy, keeping it separated from user files and system binaries.)*

```bash
sudo mkdir -p /opt/timetable-system
sudo chown $USER:$USER /opt/timetable-system
git clone <uni-repo-url> /opt/timetable-system
```

This ensures that the `docker-compose` files located in `/infra/compose/` are ready to be executed in the next steps.
