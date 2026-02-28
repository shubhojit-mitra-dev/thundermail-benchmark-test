# ThunderMail Benchmark Tests

This directory contains benchmark tests comparing the deployed ThunderMail service (on Vercel) vs a locally running instance.

## Files

- `index.js` - Original test file for deployed service
- `local-test.js` - Test file for local service only
- `benchmark.js` - Comprehensive benchmark comparing both services
- `benchmark.md` - Generated benchmark results (created after running tests)

## Prerequisites

1. **Local ThunderMail Service Running**
   ```bash
   cd ~/Desktop/thundermail-web
   pnpm install
   pnpm dev
   ```
   The service should be running on `http://localhost:3000`

2. **Valid API Key**
   - Ensure you have a valid API key created from the ThunderMail dashboard
   - The key is already configured in the test files

## Quick Start

### 1. Start Local Service (Terminal 1)
```bash
./start-local-service.sh
```
Or manually:
```bash
cd ~/Desktop/thundermail-web
pnpm dev
```

### 2. Run Benchmark (Terminal 2)
```bash
./run-benchmark.sh
```

This will:
1. Check if local service is running
2. Send 10 emails through the deployed service
3. Send 10 emails through the local service
4. Compare performance metrics
5. Generate a detailed `benchmark.md` report

## Individual Tests

### Test Deployed Service Only
```bash
node index.js
```

### Test Local Service Only
```bash
node local-test.js
```

### Run Full Benchmark Manually
```bash
node benchmark.js
```

## What Gets Measured

- **Success Rate** - Percentage of successfully sent emails
- **Average Response Time** - Mean API response time
- **Min/Max Response Time** - Fastest and slowest responses
- **Median Response Time** - Middle value of all response times

## Expected Results

The benchmark will show which architecture performs better:
- **Deployed (Vercel)** - Production environment with edge functions
- **Local** - Development environment running on your machine

Results are saved to `benchmark.md` with detailed analysis and winner determination.
