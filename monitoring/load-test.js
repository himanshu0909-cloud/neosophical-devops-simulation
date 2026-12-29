const BASE_URL = 'http://localhost:3000/health';

const TOTAL_REQUESTS = 100;
const CONCURRENCY = 10;

async function runLoadTest() {
  const results = [];
  let completed = 0;

  const startTime = Date.now();

  async function worker() {
    while (true) {
      const requestNumber = completed++;

      if (requestNumber >= TOTAL_REQUESTS) return;

      const start = performance.now();

      try {
        const response = await fetch(BASE_URL);
        const duration = performance.now() - start;

        results.push({
          success: response.ok,
          duration
        });
      } catch {
        results.push({
          success: false,
          duration: 0
        });
      }
    }
  }

  await Promise.all(
    Array.from({ length: CONCURRENCY }, () => worker())
  );

  const elapsed = (Date.now() - startTime) / 1000;
  const successful = results.filter(r => r.success).length;
  const failed = TOTAL_REQUESTS - successful;

  const latencies = results
    .filter(r => r.success)
    .map(r => r.duration)
    .sort((a, b) => a - b);

  const average = latencies.length
    ? latencies.reduce((sum, value) => sum + value, 0) / latencies.length
    : 0;

  const p95 = latencies.length
    ? latencies[Math.ceil(latencies.length * 0.95) - 1]
    : 0;

  console.log('\n===== LOAD TEST RESULTS =====');
  console.log(`Total requests: ${TOTAL_REQUESTS}`);
  console.log(`Concurrency: ${CONCURRENCY}`);
  console.log(`Successful: ${successful}`);
  console.log(`Failed: ${failed}`);
  console.log(`Total time: ${elapsed.toFixed(2)} seconds`);
  console.log(`Requests/second: ${(TOTAL_REQUESTS / elapsed).toFixed(2)}`);
  console.log(`Average latency: ${average.toFixed(2)} ms`);
  console.log(`95th percentile latency: ${p95.toFixed(2)} ms`);
}

runLoadTest();
