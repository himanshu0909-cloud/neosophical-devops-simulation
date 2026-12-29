# DevOps Simulation — Task Manager API

A containerised Task Management REST API built with Node.js, Express and PostgreSQL. This project demonstrates application deployment, CI automation, monitoring, troubleshooting, recovery and infrastructure planning.

## Technology Stack

- Node.js 24
- Express.js
- PostgreSQL 17
- Docker and Docker Compose
- GitHub Actions
- Node.js Test Runner
- Bash and JavaScript monitoring scripts

## Architecture

The application runs as an API container connected to a PostgreSQL container through Docker Compose.

- API service: Port 3000
- PostgreSQL: Internal container port 5432
- Persistent database volume: postgres_data
- Health checks: API and database

See `infrastructure/architecture.md` for the proposed five-application, two-server infrastructure design.

## Features

- Create, retrieve, update and delete tasks.
- Database-backed persistence.
- Separate liveness and database readiness endpoints.
- Graceful application shutdown.
- Container health checks.
- Automated integration tests.
- CI workflow for testing and Docker image building.
- Monitoring and load-testing scripts.

## Prerequisites

- Docker Desktop with WSL 2 integration, or Docker Engine.
- Docker Compose.
- Git.

## Setup

1. Clone the repository.
2. Create your local environment file:

   `cp .env.example .env`

3. Update the database password in `.env`.
4. Start the application:

   `docker compose up -d --build`

5. Check running containers:

   `docker compose ps`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /health | Application liveness |
| GET | /ready | Database readiness |
| POST | /api/tasks | Create a task |
| GET | /api/tasks | List tasks |
| PATCH | /api/tasks/:id | Update task completion |
| DELETE | /api/tasks/:id | Delete a task |

## Testing

Run the integration tests:

`npm test`

The integration test validates health, readiness and the complete task CRUD lifecycle.

## Monitoring

Run:

`bash monitoring/check.sh`

This checks application health, database readiness, container status and resource usage.

Run the load test:

`node monitoring/load-test.js`

A local test of 100 health-check requests with concurrency 10 completed successfully, with zero failed requests. Measured throughput was approximately 537.63 requests/second and p95 latency was 32.27 ms. These are local test results, not a production capacity benchmark.

## Troubleshooting and Recovery

The database failure scenario was tested by stopping the database container.

- The liveness endpoint remained available.
- The readiness endpoint returned HTTP 503 while the database was unavailable.
- After restarting PostgreSQL, readiness returned HTTP 200.

See `docs/troubleshooting.md` for the failure, recovery and validation details.

## CI/CD

The GitHub Actions workflow in `.github/workflows/ci.yml` runs on pushes and pull requests to the main branch.

It provisions PostgreSQL, installs dependencies, initialises the database schema, starts the API, checks readiness, executes tests and builds the Docker image.

## Security Considerations

- Actual environment credentials are excluded through `.gitignore`.
- `.env.example` contains placeholders only.
- The Docker image runs as a non-root user.
- Helmet provides HTTP security headers.
- Database access uses environment-based configuration.
- Production deployments should use managed secrets and restricted network access.

## Infrastructure Planning

The infrastructure proposal distributes five independent applications across two Linux servers, using reverse proxy routing, containerisation, monitoring, persistent storage and recovery planning.

See `infrastructure/architecture.md`.

## Live Deployment

- Hosting platform: Render (free-tier sandbox deployment).
- Public API: https://neosophical-devops-simulation.onrender.com
- Health endpoint: https://neosophical-devops-simulation.onrender.com/health
- Database readiness: https://neosophical-devops-simulation.onrender.com/ready

The free-tier service may spin down after inactivity, so the first request can take longer. This is a demonstration deployment, not production hosting.

## Infrastructure Diagram

See `infrastructure/architecture-diagram.md` for the Mermaid architecture diagram and `infrastructure/architecture.md` for the detailed infrastructure design.

## Limitations

- The application is a demonstration environment, not a production deployment.
- The five-application, two-server architecture is a proposed design, not an implemented deployment.
- The load test is a small local benchmark.
- Production use would require HTTPS, managed secrets, backup automation, alerting and tested failover.

## Author

Himanshu Bhilware
