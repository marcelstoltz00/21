# 04 - Gateway & Routing (Traefik)

Traefik acts as the "Intelligent Edge Router". All traffic from the outside world hits Traefik first, and Traefik decides where to send it based on the URL.

## 1. Traefik Setup (`/infra/traefik/`)
The Traefik configuration is split into:
- `traefik.yml`: Defines the main entry points (Port 80/443) and how it acquires SSL certs.
- `dynamic.yml`: Defines middlewares (like rate limiting, auth) and internal dashboards.
*(Reasoning: Traefik reads Docker labels dynamically. You don't need to edit Nginx config files every time you add a container. Traefik auto-discovers containers and wires them up instantly).*

## 2. Subdomain Mapping
We use a root domain with subdomains to logically separate the architecture for the end user:
- `timetable.domain.com` -> Routs to the Next.js Frontend container.
- `api.timetable.domain.com` -> Routes to the Nest.js Backend container.
- `s3.internal` -> MinIO (Internal only, not exposed via Traefik).
*(Reasoning: Placing APIs and Web instances on different subdomains prevents cookie collisions and keeps the API isolated if we want to build mobile apps later).*

## 3. Blue-Green Deployment Logic
To achieve zero-downtime code updates, we use Blue-Green logic:
1. Two application stacks exist in the system architecture: `app-blue` and `app-green`.
2. Traefik points to `app-blue`.
3. A new version of the code is downloaded into `app-green`.
4. Traefik is told to switch traffic to `app-green`.
*(Reasoning: If you just restart a container, the app is offline for ~10 seconds while it boots. Blue-Green ensures the new code is fully booted and healthy before the router switches user traffic to it, meaning the user never sees a "Site Offline" page).*

## 4. SSL Management
Traefik handles Let's Encrypt certificates automatically via `tlsChallenge`.
*(Reasoning: Instead of manually renewing certs every 3 months via bash scripts, Traefik natively asks Let's Encrypt for a cert on the fly when a user requests a route, keeping security totally automated).*

## 5. Visibility
The Traefik Dashboard is accessible at `proxy.timetable.domain.com`, protected by basic authentication. *(Reasoning: Essential for runtime debugging to see exactly how requests are being routed during a crisis).*
