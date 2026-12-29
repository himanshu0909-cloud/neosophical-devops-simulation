#!/usr/bin/env bash

set -u

echo "======================================"
echo " NEOSOPHICAL DEVOPS - SYSTEM MONITOR"
echo "======================================"
echo "Timestamp: $(date -Is)"
echo

echo "[1] API HEALTH"
if curl -fsS http://localhost:3000/health; then
    echo
    echo "API: HEALTHY"
else
    echo "API: UNHEALTHY"
fi

echo
echo "[2] DATABASE READINESS"
if curl -fsS http://localhost:3000/ready; then
    echo
    echo "DATABASE: READY"
else
    echo "DATABASE: NOT READY"
fi

echo
echo "[3] CONTAINER STATUS"
docker compose ps

echo
echo "[4] RESOURCE USAGE"
docker stats --no-stream \
    --format "table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.MemPerc}}"

echo
echo "======================================"
echo " MONITORING CHECK COMPLETED"
echo "======================================"
