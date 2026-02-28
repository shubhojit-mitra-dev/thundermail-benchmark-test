#!/bin/bash

echo "==================================="
echo "ThunderMail Benchmark Test Runner"
echo "==================================="
echo ""

# Check if local service is running
echo "Checking if local ThunderMail service is running..."
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ Local service is running on http://localhost:3000"
else
    echo "❌ Local service is NOT running!"
    echo ""
    echo "Please start the local service first:"
    echo "  cd ~/Desktop/thundermail-web"
    echo "  pnpm dev"
    echo ""
    exit 1
fi

echo ""
echo "Starting benchmark test..."
echo "This will send 10 emails through deployed service and 10 through local service"
echo "Total time: ~40 seconds"
echo ""

cd ~/Desktop/test/thundermail-test
node benchmark.js

echo ""
echo "==================================="
echo "Benchmark complete!"
echo "Results saved to: ~/Desktop/test/thundermail-test/benchmark.md"
echo "==================================="
