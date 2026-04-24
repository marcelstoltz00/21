# 01 - Infrastructure Provisioning

This guide outlines the steps to prepare a fresh Ubuntu 22.04 LTS server for the Timetable Scheduling System.

## 1. Server Requirements
- **OS**: Ubuntu 22.04 LTS
- **User**: Non-root user with `sudo` privileges.
- **Hardware**: Minimum 4GB RAM (Google OR-Tools solver can be memory-intensive).

## 2. Initial Hardening (Test First)
Before applying these hardening rules, write infrastructure tests (e.g., verifying expected closed ports) using an IAC testing tool. Ensure they fail before configuring the firewall.
Before installing services, secure the entry points:
- **SSH Port Remapping**: Change from 22 to a custom port (e.g., 2222) in `/etc/ssh/sshd_config`.
- **Key-only Auth**: Disable password authentication.
- **UFW (Uncomplicated Firewall)**:
  ```bash
  sudo ufw default deny incoming
  sudo ufw default allow outgoing
  sudo ufw allow 2222/tcp # SSH
  sudo ufw allow 80/tcp   # HTTP
  sudo ufw allow 443/tcp  # HTTPS
  sudo ufw enable
  ```

## 3. Docker Engine Installation
Install Docker and Docker Compose (V2):
```bash
# Add Docker's official GPG key:
sudo apt-get update
sudo apt-get install ca-certificates curl gnupg
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

# Add the repository to Apt sources:
echo \
  "deb [arch="$(dpkg --print-architecture)" signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  "$(. /etc/os-release && echo "$VERSION_CODENAME")" stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt-get update

sudo apt-get install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

## 4. Repository Preparation
Clone the university repository to the deployment home (e.g., `/opt/timetable-system`):
```bash
sudo mkdir -p /opt/timetable-system
sudo chown $USER:$USER /opt/timetable-system
git clone <uni-repo-url> /opt/timetable-system
```

This ensures that the `docker-compose` files located in `/infra/compose/` are ready to be executed in the next steps.
