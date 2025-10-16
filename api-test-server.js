const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

// Configuration
const config = {
  quiltt: {
    authUrl: 'https://auth.quiltt.io/v1',
    apiUrl: 'https://api.quiltt.io/v1',
    apiKey: 'qltt_077b5e92d45431b8ea19d48aab0dcd906205550dfc1a283e339d3a087b5d4ac1e4056c62f'
  },
  pave: {
    baseUrl: 'https://api.pave.dev/v1',
    apiKey: 'LZ3woxEZmIpEqxVllg52VZv7m1xsaTAU',
    webhookUrl: 'https://api-dev.earlypay.io/api/v1/pave/webhook'
  },
  payarc: {
    baseUrl: 'https://testapi.payarc.net',
    clientId: 'PEkwDzW3YWDz4jWY',
    apiKey: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImZiODEzODMzZDVkMzc4ZjU4NDUxYjhiYzk5MTRjMTg5In0.eyJhdWQiOiI0ODk3IiwianRpIjoiMzQ1MThkYjRjOWMyYmZkODQwOTM2NDUwMTdmNzNjOTAwN2M4Y2Q0MGM3ODYzZGMyYjY0OTQxYjQ3NTAxNDAwNmY3YzBhYmZkNjQyZjQ3Y2UiLCJpYXQiOjE3NTYyMjQwNjAsIm5iZiI6MTc1NjIyNDA2MCwiZXhwIjoxOTEzOTA0MDYwLCJzdWIiOiI4NTI2OTExIiwic2NvcGVzIjoiKiJ9.i-LV342wLFOPlmSNWYrqavK166wz2mjrB4ZMCua-8EbKmax092uGkABI9EXE-r9SX8dhxiClx1t7Qd3b0PT0_OjtML7G88d9qm8bHYegv1AVApaPZXUGW4OFq1H43LAi9_wQvtcVnSIbhkUqAC5mnFMIpLtvjlpuFNbAL5-9Yga99i85Odd61FwMktFmicV4vWhOy-Q-3nreLkbVz-j6EB3NEzokNXaau7xod45NpL8HROPAB7zicvuOczNc9uF2k5FD3EdMykpmoZe_ZeZU5cmoJoktbV59HLgxjDVDPhOIzODrvW6dxmRMC6TwCrS5MLdpg06gJMIdtF-0CRNecmSBVVI09tSxsdA78rJJP-93dxyKcSzRhCD5ZbYfcKkqxxbnluU_sbew2iofZDdNytYujGeCP4l6bekcSVl4MFFWetyNyhnPFoSHD9rE-R3snI1WSM6btkMQphnCp_GmDPtR6C4jY6nSDcjiXC0ZfIHI8WTqoT4Ax3vBTPBY2G8Du8NakErlwbkB8TtvH5ngKuazuw1mScdgTd3Q-P3SEF98k6qOyzYpG_Fu6UOoLrGnamrgDvd2pfLdU1F0EzEif2jWz0_hKWPd_WWZodIvdf6Bz66IP-LirJ9NaDQBOLjbAtmwUjKBandEvXv6k0z3zMuqj1q30ONdW-PKL3M_Y5Q'
  }
};

// ============ QUILTT API ENDPOINTS ============

// Test Quiltt - Get Profile
app.get('/api/test/quiltt/profile', async (req, res) => {
  try {
    const response = await axios.get(`${config.quiltt.apiUrl}/users/profile`, {
      headers: {
        'Authorization': `Bearer ${config.quiltt.apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data || error.message
    });
  }
});

// Test Quiltt - List Connections
app.get('/api/test/quiltt/connections', async (req, res) => {
  try {
    const response = await axios.get(`${config.quiltt.apiUrl}/connections`, {
      headers: {
        'Authorization': `Bearer ${config.quiltt.apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data || error.message
    });
  }
});

// Test Quiltt - List Accounts
app.get('/api/test/quiltt/accounts', async (req, res) => {
  try {
    const response = await axios.get(`${config.quiltt.apiUrl}/accounts`, {
      headers: {
        'Authorization': `Bearer ${config.quiltt.apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data || error.message
    });
  }
});

// ============ PAVE API ENDPOINTS ============

// Test Pave - Get User Info
app.get('/api/test/pave/user', async (req, res) => {
  try {
    const response = await axios.get(`${config.pave.baseUrl}/user`, {
      headers: {
        'Authorization': `Bearer ${config.pave.apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data || error.message
    });
  }
});

// Test Pave - List Income Verifications
app.get('/api/test/pave/income-verifications', async (req, res) => {
  try {
    const response = await axios.get(`${config.pave.baseUrl}/income-verifications`, {
      headers: {
        'Authorization': `Bearer ${config.pave.apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data || error.message
    });
  }
});

// Test Pave - Create Income Verification Link
app.post('/api/test/pave/create-link', async (req, res) => {
  try {
    const response = await axios.post(
      `${config.pave.baseUrl}/links`,
      {
        user_id: req.body.user_id || 'test_user',
        redirect_url: req.body.redirect_url || 'https://example.com/callback'
      },
      {
        headers: {
          'Authorization': `Bearer ${config.pave.apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );
    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data || error.message
    });
  }
});

// ============ PAYARC API ENDPOINTS ============

// Test Payarc - Get Account Info
app.get('/api/test/payarc/account', async (req, res) => {
  try {
    const response = await axios.get(`${config.payarc.baseUrl}/v1/account`, {
      headers: {
        'Authorization': `Bearer ${config.payarc.apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data || error.message
    });
  }
});

// Test Payarc - List Charges
app.get('/api/test/payarc/charges', async (req, res) => {
  try {
    const response = await axios.get(`${config.payarc.baseUrl}/v1/charges`, {
      headers: {
        'Authorization': `Bearer ${config.payarc.apiKey}`,
        'Content-Type': 'application/json'
      },
      params: {
        limit: req.query.limit || 10
      }
    });
    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data || error.message
    });
  }
});

// Test Payarc - Create Test Charge
app.post('/api/test/payarc/create-charge', async (req, res) => {
  try {
    const response = await axios.post(
      `${config.payarc.baseUrl}/v1/charges`,
      {
        amount: req.body.amount || 100, // Amount in cents
        currency: req.body.currency || 'USD',
        source: req.body.source || 'tok_test_visa', // Test token
        description: req.body.description || 'Test charge'
      },
      {
        headers: {
          'Authorization': `Bearer ${config.payarc.apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );
    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data || error.message
    });
  }
});

// Test Payarc - List Customers
app.get('/api/test/payarc/customers', async (req, res) => {
  try {
    const response = await axios.get(`${config.payarc.baseUrl}/v1/customers`, {
      headers: {
        'Authorization': `Bearer ${config.payarc.apiKey}`,
        'Content-Type': 'application/json'
      },
      params: {
        limit: req.query.limit || 10
      }
    });
    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data || error.message
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'API test server is running' });
});

// List all available test endpoints
app.get('/', (req, res) => {
  res.json({
    message: 'API Test Server',
    endpoints: {
      health: 'GET /health',
      quiltt: {
        profile: 'GET /api/test/quiltt/profile',
        connections: 'GET /api/test/quiltt/connections',
        accounts: 'GET /api/test/quiltt/accounts'
      },
      pave: {
        user: 'GET /api/test/pave/user',
        incomeVerifications: 'GET /api/test/pave/income-verifications',
        createLink: 'POST /api/test/pave/create-link'
      },
      payarc: {
        account: 'GET /api/test/payarc/account',
        charges: 'GET /api/test/payarc/charges',
        createCharge: 'POST /api/test/payarc/create-charge',
        customers: 'GET /api/test/payarc/customers'
      }
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API test server running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to see all available endpoints`);
});
