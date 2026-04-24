# 04 - Gateway & Routing (Traefik)

Traefik acts as the intelligent edge router for the Timetable Scheduling System, handling SSL, subdomains, and Blue-Green deployment switching.

## 1. Traefik Setup (`/infra/traefik/`)
The Traefik configuration is split into:
- `traefik.yml`: Static configuration (entry points, providers).
- `dynamic.yml`: Middleware and dashboard settings.

## 2. Subdomain Mapping
We use a root domain with subdomains:
- `timetable.domain.com` -> Next.js Frontend
- `api.timetable.domain.com` -> Nest.js Backend
- `s3.internal` -> MinIO (Internal only, not exposed via Traefik per requirements)

## 3. Blue-Green Deployment Logic
To achieve zero-downtime updates:
1. Two application stacks are defined: `app-blue` and `app-green`.
2. Traefik labels determine which stack is currently "Live".
3. **CI/CD Step**: The deployment script updates the Docker labels on the target containers, and Traefik hot-reloads the route without dropping connections.

## 4. SSL Management
Traefik handles Let's Encrypt certificates automatically via the `httpChallenge` or `tlsChallenge`:
```yaml
certificatesResolvers:
  mytlschallenge:
    acme:
      email: your-email@domain.com
      storage: acme.json
      tlsChallenge: {}
```

## 5. Visibility
The Traefik Dashboard is accessible at `proxy.timetable.domain.com`, protected by basic authentication.
