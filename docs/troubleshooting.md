# Troubleshooting and Recovery Report

## 1. Simulated Database Failure

The PostgreSQL container was intentionally stopped using:

    docker compose stop db

## 2. Observed Results

| Check | Result | Interpretation |
|---|---|---|
| API liveness | HTTP 200 | API remained operational |
| API readiness | HTTP 503 | Database unavailable |
| PostgreSQL | Stopped | Database failure confirmed |

## 3. Recovery Procedure

The database was restarted using:

    docker compose start db

Service status was inspected using:

    docker compose ps

Database readiness was verified using:

    curl -i http://localhost:3000/ready

## 4. Recovery Result

HTTP 200 OK

Database status: connected.

## 5. Recovery Validation

- PostgreSQL restarted successfully.
- Database connectivity was restored.
- API readiness returned HTTP 200.
- Persistent database volume was preserved.
- No application rebuild was required.

## 6. Rollback Strategy

If a new application deployment causes failures:

1. Stop the affected application deployment.
2. Restore the previous known-good application image.
3. Preserve the persistent database volume.
4. Restart the application.
5. Verify liveness, readiness and integration tests.
6. Investigate the failed release before redeployment.

Database schema changes require tested migrations and backups.

## 7. Lessons Learned

- Liveness and readiness detect different failure conditions.
- Container health checks identify unhealthy services.
- Persistent volumes protect data across container restarts.
- Logs and monitoring support fault diagnosis.
- Recovery must be verified through automated checks.
