# ✅ ThunderMail Benchmark Setup Complete

## What Was Created

### Test Files
1. **`local-test.js`** (2.3K)
   - Tests local ThunderMail service only
   - Sends 10 emails through `http://localhost:3000`

2. **`benchmark.js`** (7.5K)
   - Comprehensive benchmark comparing deployed vs local
   - Sends 10 emails through each service
   - Generates detailed markdown report with statistics

### Helper Scripts
3. **`start-local-service.sh`** (212 bytes)
   - Quick script to start the local ThunderMail service
   - Runs `pnpm dev` in the thundermail-web directory

4. **`run-benchmark.sh`** (980 bytes)
   - Automated benchmark runner
   - Checks if local service is running
   - Executes benchmark and reports results

### Documentation
5. **`README.md`** (2.0K)
   - Complete guide on running the tests
   - Explains what gets measured
   - Quick start instructions

## How to Run

### Step 1: Start Local Service
Open a terminal and run:
```bash
cd ~/Desktop/test/thundermail-test
./start-local-service.sh
```

Wait for the service to start (you'll see "Ready" message).

### Step 2: Run Benchmark
Open a **second terminal** and run:
```bash
cd ~/Desktop/test/thundermail-test
./run-benchmark.sh
```

### Step 3: View Results
After completion, check:
```bash
cat benchmark.md
```

## What Gets Tested

The benchmark compares:

### Deployed Service (Vercel)
- URL: `https://thundermail.vercel.app/api/v1/emails`
- Production environment
- Edge functions
- Global CDN

### Local Service
- URL: `http://localhost:3000/api/v1/emails`
- Development environment
- Running on your machine
- Direct API access (no Vercel overhead)

## Metrics Measured

- ✅ **Success Rate** - % of emails sent successfully
- ⏱️ **Average Response Time** - Mean API latency
- 🚀 **Min/Max Response Time** - Performance range
- 📊 **Median Response Time** - Typical performance

## Expected Outcome

The benchmark will determine:
1. Which architecture is faster
2. Which has better reliability
3. Performance differences in real-world scenarios
4. Whether local direct API calls beat deployed edge functions

Results are saved to `benchmark.md` with:
- Detailed comparison table
- Individual request logs
- Performance analysis
- Winner determination

---

**Ready to test!** 🚀

Run `./start-local-service.sh` in one terminal, then `./run-benchmark.sh` in another.
