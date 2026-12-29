# Five-Application, Two-Server Infrastructure Architecture

```mermaid
flowchart TB
    U[Users / Clients]
    DNS[DNS Provider]
    SSL[HTTPS / TLS]
    LB[Reverse Proxy / Load Balancer]

    U --> DNS
    DNS --> SSL
    SSL --> LB

    subgraph S1["Server 1"]
        A1["Application 1"]
        A2["Application 2"]
        A3["Application 3"]
        C1["Container Runtime"]
        A1 --> C1
        A2 --> C1
        A3 --> C1
    end

    subgraph S2["Server 2"]
        A4["Application 4"]
        A5["Application 5"]
        C2["Container Runtime"]
        A4 --> C2
        A5 --> C2
    end

    LB --> S1
    LB --> S2

    DB[(Managed Database / Persistent Storage)]
    S1 --> DB
    S2 --> DB

    MON[Centralized Monitoring and Logging]
    BACKUP[Encrypted Backups]
    REC[Recovery / Restore Process]

    S1 --> MON
    S2 --> MON
    DB --> BACKUP
    BACKUP --> REC

    SEC["Security: Firewall, IAM, Secrets Management, Network Segmentation"]
    SEC -.-> S1
    SEC -.-> S2
    SEC -.-> DB


```

## Architecture Notes

- DNS maps the application domain to the public entry point.
- HTTPS/TLS protects traffic between clients and the reverse proxy.
- The reverse proxy routes requests to five containerized applications across two servers.
- Applications use managed database services or isolated persistent storage.
- Firewall rules, IAM, network segmentation and secret management restrict access.
- Centralized monitoring collects health, resource and application logs.
- Encrypted backups support disaster recovery and restoration.

## Scaling and Availability

- Scale applications horizontally by adding container replicas.
- Distribute traffic through the reverse proxy.
- Monitor CPU, memory, latency and error rates.
- Two servers do not automatically guarantee high availability.
- Use tested backups, documented recovery procedures and defined RPO/RTO targets.
