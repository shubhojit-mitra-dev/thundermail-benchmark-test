import fs from 'node:fs';

const DEPLOYED_URL = 'https://thundermail.vercel.app/api/v1/emails';
const LOCAL_URL = 'http://localhost:3000/api/v1/emails';
const API_KEY = 'tim_29e94c96de6458bfa507e8e116f87447';
const NUM_EMAILS = 10;
const DELAY_MS = 2000;

async function sendEmail(url, emailNumber, label) {
  const startTime = Date.now();
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'mitrashubhojit2005@gmail.com',
        to: 'raghavtd11@gmail.com',
        subject: `Benchmark ${label} Email ${emailNumber}`,
        text: `Benchmark test email ${emailNumber} from ${label}`
      })
    });
    
    const data = await response.json();
    const duration = Date.now() - startTime;
    
    return { 
      emailNumber, 
      success: response.ok, 
      duration, 
      status: response.status,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    const duration = Date.now() - startTime;
    return { 
      emailNumber, 
      success: false, 
      duration, 
      error: error.message,
      timestamp: new Date().toISOString()
    };
  }
}

async function runBenchmark(url, label) {
  console.log(`\n=== Running ${label} Benchmark ===`);
  const results = [];
  
  for (let i = 1; i <= NUM_EMAILS; i++) {
    console.log(`${label}: Sending email ${i}/${NUM_EMAILS}...`);
    const result = await sendEmail(url, i, label);
    results.push(result);
    console.log(`${label}: Email ${i} - ${result.success ? 'SUCCESS' : 'FAILED'} (${result.duration}ms)`);
    
    if (i < NUM_EMAILS) {
      await new Promise(resolve => setTimeout(resolve, DELAY_MS));
    }
  }
  
  return results;
}

function calculateStats(results) {
  const successful = results.filter(r => r.success);
  const failed = results.filter(r => !r.success);
  const durations = results.map(r => r.duration);
  
  return {
    total: results.length,
    successful: successful.length,
    failed: failed.length,
    successRate: ((successful.length / results.length) * 100).toFixed(2),
    avgDuration: Math.round(durations.reduce((a, b) => a + b, 0) / durations.length),
    minDuration: Math.min(...durations),
    maxDuration: Math.max(...durations),
    medianDuration: durations.sort((a, b) => a - b)[Math.floor(durations.length / 2)]
  };
}

function generateMarkdown(deployedStats, localStats, deployedResults, localResults) {
  const timestamp = new Date().toISOString();
  
  return `# ThunderMail Benchmark Results

**Test Date:** ${timestamp}  
**Test Configuration:** ${NUM_EMAILS} emails, ${DELAY_MS}ms delay between requests

## Summary

| Metric | Deployed (Vercel) | Local | Winner |
|--------|-------------------|-------|--------|
| Success Rate | ${deployedStats.successRate}% | ${localStats.successRate}% | ${deployedStats.successRate >= localStats.successRate ? '🏆 Deployed' : '🏆 Local'} |
| Avg Response Time | ${deployedStats.avgDuration}ms | ${localStats.avgDuration}ms | ${deployedStats.avgDuration <= localStats.avgDuration ? '🏆 Deployed' : '🏆 Local'} |
| Min Response Time | ${deployedStats.minDuration}ms | ${localStats.minDuration}ms | ${deployedStats.minDuration <= localStats.minDuration ? '🏆 Deployed' : '🏆 Local'} |
| Max Response Time | ${deployedStats.maxDuration}ms | ${localStats.maxDuration}ms | ${deployedStats.maxDuration <= localStats.maxDuration ? '🏆 Deployed' : '🏆 Local'} |
| Median Response Time | ${deployedStats.medianDuration}ms | ${localStats.medianDuration}ms | ${deployedStats.medianDuration <= localStats.medianDuration ? '🏆 Deployed' : '🏆 Local'} |

## Deployed Service (Vercel)

- **Total Requests:** ${deployedStats.total}
- **Successful:** ${deployedStats.successful}
- **Failed:** ${deployedStats.failed}
- **Success Rate:** ${deployedStats.successRate}%
- **Average Response Time:** ${deployedStats.avgDuration}ms
- **Min Response Time:** ${deployedStats.minDuration}ms
- **Max Response Time:** ${deployedStats.maxDuration}ms
- **Median Response Time:** ${deployedStats.medianDuration}ms

### Detailed Results

| Email # | Status | Duration (ms) | Timestamp |
|---------|--------|---------------|-----------|
${deployedResults.map(r => `| ${r.emailNumber} | ${r.success ? '✅ Success' : '❌ Failed'} | ${r.duration} | ${r.timestamp} |`).join('\n')}

## Local Service

- **Total Requests:** ${localStats.total}
- **Successful:** ${localStats.successful}
- **Failed:** ${localStats.failed}
- **Success Rate:** ${localStats.successRate}%
- **Average Response Time:** ${localStats.avgDuration}ms
- **Min Response Time:** ${localStats.minDuration}ms
- **Max Response Time:** ${localStats.maxDuration}ms
- **Median Response Time:** ${localStats.medianDuration}ms

### Detailed Results

| Email # | Status | Duration (ms) | Timestamp |
|---------|--------|---------------|-----------|
${localResults.map(r => `| ${r.emailNumber} | ${r.success ? '✅ Success' : '❌ Failed'} | ${r.duration} | ${r.timestamp} |`).join('\n')}

## Analysis

### Performance Comparison

${localStats.avgDuration < deployedStats.avgDuration 
  ? `The local service is **${((deployedStats.avgDuration - localStats.avgDuration) / deployedStats.avgDuration * 100).toFixed(2)}% faster** on average than the deployed service.`
  : `The deployed service is **${((localStats.avgDuration - deployedStats.avgDuration) / localStats.avgDuration * 100).toFixed(2)}% faster** on average than the local service.`
}

### Reliability Comparison

${localStats.successRate > deployedStats.successRate
  ? `The local service has a **${(localStats.successRate - deployedStats.successRate).toFixed(2)}% higher** success rate.`
  : localStats.successRate < deployedStats.successRate
  ? `The deployed service has a **${(deployedStats.successRate - localStats.successRate).toFixed(2)}% higher** success rate.`
  : 'Both services have the same success rate.'
}

## Conclusion

${localStats.avgDuration < deployedStats.avgDuration && localStats.successRate >= deployedStats.successRate
  ? '**Winner: Local Service** - Better performance and equal or better reliability.'
  : deployedStats.avgDuration < localStats.avgDuration && deployedStats.successRate >= localStats.successRate
  ? '**Winner: Deployed Service** - Better performance and equal or better reliability.'
  : '**Mixed Results** - Each service has its advantages. Consider your specific requirements.'
}

---
*Generated by ThunderMail Benchmark Tool*
`;
}

async function main() {
  console.log('=== ThunderMail Benchmark Test ===');
  console.log(`Testing ${NUM_EMAILS} emails with ${DELAY_MS}ms delay\n`);
  
  const deployedResults = await runBenchmark(DEPLOYED_URL, 'Deployed');
  const localResults = await runBenchmark(LOCAL_URL, 'Local');
  
  const deployedStats = calculateStats(deployedResults);
  const localStats = calculateStats(localResults);
  
  console.log('\n=== Final Results ===');
  console.log('\nDeployed Service:');
  console.log(`  Success Rate: ${deployedStats.successRate}%`);
  console.log(`  Avg Response: ${deployedStats.avgDuration}ms`);
  
  console.log('\nLocal Service:');
  console.log(`  Success Rate: ${localStats.successRate}%`);
  console.log(`  Avg Response: ${localStats.avgDuration}ms`);
  
  const markdown = generateMarkdown(deployedStats, localStats, deployedResults, localResults);
  fs.writeFileSync('/home/blackknight05/Desktop/test/thundermail-test/benchmark.md', markdown);
  
  console.log('\n✅ Benchmark results saved to benchmark.md');
}

main();
