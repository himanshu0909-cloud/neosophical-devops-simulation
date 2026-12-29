# Infrastructure Architecture: Five Applications Across Two Servers

## 1. Objective

Deploy five independent applications across two Linux servers using Docker containers, reverse proxy routing, monitoring and persistent storage.

## 2. Proposed Architecture

### Server 1 — Application Server A

- Application 1 — Port 3001
- Application 2 — Port 3002
- Application 3 — Port 3003
- Nginx reverse proxy — Ports 80 and 443

### Server 2 — Application Server B

- Application 4 — Port 3004
- Application 5 — Port 3005
- Nginx reverse proxy — Ports 80 and 443

## 3. Traffic Flow

Users
  |
  v
DNS / Public Endpoint
  |
  v
HTTPS Reverse Proxy
  |
  +---- Server 1
  |       +---- Application 1
  |       +---- Application 2
  |       +---- Application 3
  |
  +---- Server 2
          +---- Application 4
          +---- Application 5

## 4. Deployment Strategy

- Package each application as an independent Docker image.
- Use Docker Compose to manage containers on each server.
- Configure Nginx as a reverse proxy.
- Use separate application ports internally.
- Use environment variables for configuration.
- Keep secrets outside source control.
- Configure automatic container restart policies.

## 5. Resource Allocation

Initial planning estimates per server:

| Resource | Proposed Allocation |
|---|---|
| CPU | 4 vCPUs |
| RAM | 8 GB |
| Storage | 50 GB SSD |
| Operating System | Ubuntu Server LTS |

Actual requirements must be validated through workload testing.

## 6. Networking and Security

- Expose only required public ports.
- Allow HTTPS traffic through port 443.
- Restrict SSH access to authorised IP addresses.
- Keep application containers on private Docker networks.
- Avoid exposing database ports publicly.
- Use TLS certificates for HTTPS.
- Apply least-privilege access.

## 7. Monitoring and Reliability

- Monitor CPU, memory and disk usage.
- Collect container and application logs.
- Configure health checks for all applications.
- Use persistent volumes for stateful services.
- Configure database backups and test restoration.
- Alert on application failures and resource exhaustion.

## 8. Scaling and Recovery

- Distribute applications according to resource consumption.
- Move workloads between servers when capacity requires it.
- Maintain versioned Docker images for rollback.
- Restore previous known-good images after failed deployments.
- Test backups and recovery procedures regularly.

## 9. Availability Considerations

Two servers provide workload distribution, but do not automatically guarantee high availability.

For production high availability, use redundant ingress, health-aware traffic routing, replicated data where appropriate, and tested failover procedures.

## 10. Conclusion

The proposed architecture separates five applications across two servers, provides centralised traffic routing, improves resource organisation and establishes a foundation for monitoring, security, scaling and recovery.

## 11. DNS, SSL and Traffic Management

- Register the application domain with a DNS provider.
- Configure DNS A or CNAME records to point to the public ingress endpoint.
- Use HTTPS with TLS certificates issued by a trusted certificate authority.
- Automate certificate renewal and monitor certificate expiry.
- Redirect HTTP traffic to HTTPS.
- Configure Nginx to route requests using domain names and upstream application services.

## 12. Secrets and Access Management

- Store database passwords, API keys and tokens in a dedicated secrets manager.
- Never commit secrets or production credentials to Git.
- Use separate credentials for each application and environment.
- Apply least-privilege permissions to service accounts.
- Restrict SSH access using approved IP addresses and key-based authentication.
- Rotate credentials periodically and immediately after suspected exposure.

## 13. Backup and Recovery Strategy

- Schedule daily database backups.
- Encrypt backups both in transit and at rest.
- Store backups separately from the application servers.
- Retain daily backups for 7 days and weekly backups for 4 weeks.
- Monitor backup job success and failure.
- Periodically restore backups into an isolated test environment.
- Document database restoration and application recovery procedures.

### Proposed Recovery Targets

These are initial planning targets and must be validated through recovery testing.

| Metric | Proposed Target |
|---|---|
| Recovery Point Objective (RPO) | 24 hours |
| Recovery Time Objective (RTO) | 4 hours |
| Database backup frequency | Daily |
| Daily backup retention | 7 days |
| Weekly backup retention | 4 weeks |

RPO represents the maximum acceptable data loss measured in time. RTO represents the target time to restore service.

## 14. Rollback Procedure

If a deployment introduces a critical failure:

1. Identify the failed deployment and inspect application logs.
2. Stop or disable the unhealthy application release.
3. Identify the last known-good Docker image tag or deployment commit.
4. Redeploy the previous known-good image.
5. Verify application health and database connectivity.
6. Run basic API tests.
7. Document the incident, cause and recovery actions.

Example rollback commands:

```bash
docker compose pull
docker compose up -d --no-deps api
docker compose ps
docker compose logs --tail=100 api
```

The commands must be executed using the previously selected known-good image version. Do not use an unpinned latest image for rollback.

Database schema changes must be backward-compatible or have a separate tested recovery plan.

## 15. Limitations

- The proposed architecture is a design, not a deployed five-application production environment.
- Backup retention and RPO/RTO values are proposed targets, not measured guarantees.
- Actual high availability requires redundant infrastructure and tested failover.
- Resource allocations must be validated using real workload measurements.
