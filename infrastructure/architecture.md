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
