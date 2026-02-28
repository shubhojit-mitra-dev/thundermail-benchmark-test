const API_URL = 'https://thundermail.vercel.app/api/v1/emails';
const API_KEY = 'tim_29e94c96de6458bfa507e8e116f87447'

async function sendEmail(emailNumber) {
  const startTime = Date.now();
  console.log(`[${new Date().toISOString()}] Email ${emailNumber}: Sending...`);
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'mitrashubhojit2005@gmail.com', // Replace with your linked Gmail
        to: 'raghavtd11@gmail.com', // Replace with recipient email
        subject: `Test Email ${emailNumber} - ${new Date().toISOString()}`,
        text: `This is test email number ${emailNumber} sent at ${new Date().toISOString()}`
      })
    });
    
    const data = await response.json();
    const duration = Date.now() - startTime;
    
    if (response.ok) {
      console.log(`[${new Date().toISOString()}] Email ${emailNumber}: SUCCESS (${duration}ms) - ID: ${data.id}`);
    } else {
      console.log(`[${new Date().toISOString()}] Email ${emailNumber}: FAILED (${duration}ms) - ${data.message}`);
    }
    
    return { emailNumber, success: response.ok, duration, data };
  } catch (error) {
    const duration = Date.now() - startTime;
    console.log(`[${new Date().toISOString()}] Email ${emailNumber}: ERROR (${duration}ms) - ${error.message}`);
    return { emailNumber, success: false, duration, error: error.message };
  }
}

async function runTest() {
  console.log('=== ThunderMail Scale Test ===');
  console.log('Sending 10 emails, 1 every 2 seconds\n');
  
  const results = [];
  
  for (let i = 1; i <= 10; i++) {
    // Send email without waiting for response
    sendEmail(i).then(result => results.push(result));
    
    // Wait 2 seconds before next email (except after the last one)
    if (i < 10) {
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  // Wait for all emails to complete (max 30 seconds)
  console.log('\nWaiting for all emails to complete...\n');
  await new Promise(resolve => setTimeout(resolve, 30000));
  
  // Print summary
  console.log('\n=== Test Summary ===');
  console.log(`Total emails sent: ${results.length}`);
  console.log(`Successful: ${results.filter(r => r.success).length}`);
  console.log(`Failed: ${results.filter(r => !r.success).length}`);
  console.log(`Average response time: ${Math.round(results.reduce((sum, r) => sum + r.duration, 0) / results.length)}ms`);
}

runTest();
