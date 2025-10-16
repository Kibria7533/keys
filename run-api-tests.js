const axios = require('axios');

// Configuration
const config = {
  baseUrl: 'http://localhost:3000',
  interval: 5000, // Interval between test runs in milliseconds (5 seconds)
  maxRuns: null, // Set to a number to limit runs, null for infinite
  showFullResponse: false, // Set to true to see full API responses

  // Enable/disable specific API tests
  enabledTests: {
    quiltt: true,
    pave: true,
    payarc: true
  }
};

// Test counters
let runCount = 0;
let successCount = 0;
let failureCount = 0;

// ANSI color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m'
};

// Log with timestamp
function log(message, color = colors.reset) {
  const timestamp = new Date().toLocaleTimeString();
  console.log(`${colors.gray}[${timestamp}]${colors.reset} ${color}${message}${colors.reset}`);
}

// Test an endpoint
async function testEndpoint(method, path, data = null, description = '') {
  try {
    const url = `${config.baseUrl}${path}`;
    const options = {
      method,
      url,
      timeout: 10000,
      ...(data && { data })
    };

    const startTime = Date.now();
    const response = await axios(options);
    const duration = Date.now() - startTime;

    const status = response.data.success !== false ? 'SUCCESS' : 'FAILED';
    const statusColor = status === 'SUCCESS' ? colors.green : colors.red;

    log(`  ${statusColor}✓${colors.reset} ${description} (${duration}ms)`, colors.reset);

    if (config.showFullResponse) {
      console.log(`    Response: ${JSON.stringify(response.data, null, 2)}`);
    } else if (response.data.error) {
      console.log(`    ${colors.yellow}Error: ${JSON.stringify(response.data.error)}${colors.reset}`);
    }

    if (status === 'SUCCESS') {
      successCount++;
      return true;
    } else {
      failureCount++;
      return false;
    }
  } catch (error) {
    const duration = Date.now() - Date.now();
    log(`  ${colors.red}✗${colors.reset} ${description} - ${error.message}`, colors.reset);

    if (error.response?.data) {
      console.log(`    ${colors.yellow}Error: ${JSON.stringify(error.response.data)}${colors.reset}`);
    }

    failureCount++;
    return false;
  }
}

// Run all tests
async function runAllTests() {
  runCount++;
  log(`\n${'='.repeat(60)}`, colors.cyan);
  log(`Test Run #${runCount}`, colors.bright + colors.cyan);
  log(`${'='.repeat(60)}`, colors.cyan);

  const testResults = {
    quiltt: [],
    pave: [],
    payarc: []
  };

  // Quiltt API Tests
  if (config.enabledTests.quiltt) {
    log('\n📊 Testing Quiltt API...', colors.blue);
    testResults.quiltt.push(
      await testEndpoint('GET', '/api/test/quiltt/profile', null, 'Get Profile')
    );
    testResults.quiltt.push(
      await testEndpoint('GET', '/api/test/quiltt/connections', null, 'List Connections')
    );
    testResults.quiltt.push(
      await testEndpoint('GET', '/api/test/quiltt/accounts', null, 'List Accounts')
    );
  }

  // Pave API Tests
  if (config.enabledTests.pave) {
    log('\n💰 Testing Pave API...', colors.blue);
    testResults.pave.push(
      await testEndpoint('GET', '/api/test/pave/user', null, 'Get User Info')
    );
    testResults.pave.push(
      await testEndpoint('GET', '/api/test/pave/income-verifications', null, 'List Income Verifications')
    );
    testResults.pave.push(
      await testEndpoint('POST', '/api/test/pave/create-link', {
        user_id: 'test_user_' + Date.now(),
        redirect_url: 'https://example.com/callback'
      }, 'Create Verification Link')
    );
  }

  // Payarc API Tests
  if (config.enabledTests.payarc) {
    log('\n💳 Testing Payarc API...', colors.blue);
    testResults.payarc.push(
      await testEndpoint('GET', '/api/test/payarc/account', null, 'Get Account Info')
    );
    testResults.payarc.push(
      await testEndpoint('GET', '/api/test/payarc/charges', null, 'List Charges')
    );
    testResults.payarc.push(
      await testEndpoint('GET', '/api/test/payarc/customers', null, 'List Customers')
    );
    // Uncomment to test charge creation (will create actual test charges)
    // testResults.payarc.push(
    //   await testEndpoint('POST', '/api/test/payarc/create-charge', {
    //     amount: 100,
    //     currency: 'USD',
    //     description: 'Automated test charge'
    //   }, 'Create Test Charge')
    // );
  }

  // Summary
  log(`\n${'─'.repeat(60)}`, colors.gray);
  log(`Summary: ${colors.green}${successCount} passed${colors.reset}, ${colors.red}${failureCount} failed${colors.reset}`, colors.reset);
  log(`${'─'.repeat(60)}`, colors.gray);
}

// Main execution loop
async function main() {
  log('🚀 API Test Runner Started', colors.bright + colors.cyan);
  log(`Server: ${config.baseUrl}`, colors.cyan);
  log(`Interval: ${config.interval}ms`, colors.cyan);
  log(`Max Runs: ${config.maxRuns || 'Infinite'}`, colors.cyan);
  log(`\nPress Ctrl+C to stop\n`, colors.yellow);

  // Run tests immediately
  await runAllTests();

  // Set up interval for repeated tests
  const intervalId = setInterval(async () => {
    if (config.maxRuns && runCount >= config.maxRuns) {
      log(`\n✅ Completed ${config.maxRuns} test runs`, colors.green);
      clearInterval(intervalId);
      process.exit(0);
    }

    await runAllTests();
  }, config.interval);

  // Handle Ctrl+C gracefully
  process.on('SIGINT', () => {
    log(`\n\n🛑 Test runner stopped`, colors.yellow);
    log(`Total runs: ${runCount}`, colors.cyan);
    log(`Total passed: ${colors.green}${successCount}${colors.reset}`, colors.reset);
    log(`Total failed: ${colors.red}${failureCount}${colors.reset}`, colors.reset);
    clearInterval(intervalId);
    process.exit(0);
  });
}

// Start the test runner
main().catch(error => {
  log(`Fatal error: ${error.message}`, colors.red);
  process.exit(1);
});
