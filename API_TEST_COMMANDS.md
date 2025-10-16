# API Test Commands

## Setup

```bash
npm install
npm start
```

The server will start on http://localhost:3000

## Test Endpoints with cURL

### Quiltt API Tests

```bash
# Get Profile
curl http://localhost:3000/api/test/quiltt/profile

# List Connections
curl http://localhost:3000/api/test/quiltt/connections

# List Accounts
curl http://localhost:3000/api/test/quiltt/accounts
```

### Pave API Tests

```bash
# Get User Info
curl http://localhost:3000/api/test/pave/user

# List Income Verifications
curl http://localhost:3000/api/test/pave/income-verifications

# Create Income Verification Link
curl -X POST http://localhost:3000/api/test/pave/create-link \
  -H "Content-Type: application/json" \
  -d '{"user_id": "test_user_123", "redirect_url": "https://example.com/callback"}'
```

### Payarc API Tests

```bash
# Get Account Info
curl http://localhost:3000/api/test/payarc/account

# List Charges
curl http://localhost:3000/api/test/payarc/charges

# List Charges with limit
curl "http://localhost:3000/api/test/payarc/charges?limit=5"

# Create Test Charge
curl -X POST http://localhost:3000/api/test/payarc/create-charge \
  -H "Content-Type: application/json" \
  -d '{"amount": 1000, "currency": "USD", "description": "Test charge from API"}'

# List Customers
curl http://localhost:3000/api/test/payarc/customers
```

### Health Check

```bash
# Check server status
curl http://localhost:3000/health

# List all available endpoints
curl http://localhost:3000/
```

## Testing with Browser

You can also test GET endpoints directly in your browser:

- http://localhost:3000/ - See all available endpoints
- http://localhost:3000/health - Health check
- http://localhost:3000/api/test/quiltt/profile
- http://localhost:3000/api/test/quiltt/connections
- http://localhost:3000/api/test/pave/user
- http://localhost:3000/api/test/payarc/account
- http://localhost:3000/api/test/payarc/charges

## Using Postman or Thunder Client

Import these endpoints into your API client:

1. GET http://localhost:3000/api/test/quiltt/profile
2. GET http://localhost:3000/api/test/quiltt/connections
3. GET http://localhost:3000/api/test/quiltt/accounts
4. GET http://localhost:3000/api/test/pave/user
5. GET http://localhost:3000/api/test/pave/income-verifications
6. POST http://localhost:3000/api/test/pave/create-link
7. GET http://localhost:3000/api/test/payarc/account
8. GET http://localhost:3000/api/test/payarc/charges
9. POST http://localhost:3000/api/test/payarc/create-charge
10. GET http://localhost:3000/api/test/payarc/customers

## Security Warning

⚠️ **IMPORTANT**: The API keys in this project are exposed. You should:
1. Move them to a `.env` file
2. Add `.env` to `.gitignore`
3. Regenerate all API keys immediately if they were committed to version control
