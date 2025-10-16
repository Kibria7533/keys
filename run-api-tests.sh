#!/bin/bash

# API Test Runner - Bash Script
# Usage: ./run-api-tests.sh [interval_seconds] [max_runs]

# Configuration
BASE_URL="http://localhost:3000"
INTERVAL=${1:-5}  # Default 5 seconds
MAX_RUNS=${2:-0}  # Default 0 (infinite)

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
GRAY='\033[0;90m'
RESET='\033[0m'

# Counters
run_count=0
total_success=0
total_failed=0

# Function to print with timestamp
log() {
    local color=$1
    local message=$2
    echo -e "${GRAY}[$(date +'%H:%M:%S')]${RESET} ${color}${message}${RESET}"
}

# Function to test an endpoint
test_endpoint() {
    local method=$1
    local path=$2
    local description=$3
    local data=$4

    local start_time=$(date +%s%N)

    if [ "$method" == "GET" ]; then
        response=$(curl -s -w "\n%{http_code}" "${BASE_URL}${path}" 2>&1)
    else
        response=$(curl -s -w "\n%{http_code}" -X POST "${BASE_URL}${path}" \
            -H "Content-Type: application/json" \
            -d "$data" 2>&1)
    fi

    local end_time=$(date +%s%N)
    local duration=$(( (end_time - start_time) / 1000000 ))

    http_code=$(echo "$response" | tail -n1)
    body=$(echo "$response" | head -n-1)

    # Check if request was successful
    if [[ $http_code -ge 200 && $http_code -lt 300 ]]; then
        # Check if response contains success field
        if echo "$body" | grep -q '"success":false'; then
            echo -e "  ${RED}✗${RESET} $description (${duration}ms) - API Error"
            echo "$body" | grep -o '"error":{[^}]*}' | head -1
            ((total_failed++))
            return 1
        else
            echo -e "  ${GREEN}✓${RESET} $description (${duration}ms)"
            ((total_success++))
            return 0
        fi
    else
        echo -e "  ${RED}✗${RESET} $description (${duration}ms) - HTTP $http_code"
        ((total_failed++))
        return 1
    fi
}

# Function to run all tests
run_all_tests() {
    ((run_count++))

    echo ""
    log "${CYAN}" "============================================================"
    log "${CYAN}" "Test Run #${run_count} - $(date +'%Y-%m-%d %H:%M:%S')"
    log "${CYAN}" "============================================================"

    local run_success=0
    local run_failed=0

    # Quiltt API Tests
    log "${BLUE}" ""
    log "${BLUE}" "📊 Testing Quiltt API..."
    test_endpoint "GET" "/api/test/quiltt/profile" "Get Profile"
    test_endpoint "GET" "/api/test/quiltt/connections" "List Connections"
    test_endpoint "GET" "/api/test/quiltt/accounts" "List Accounts"

    # Pave API Tests
    log "${BLUE}" ""
    log "${BLUE}" "💰 Testing Pave API..."
    test_endpoint "GET" "/api/test/pave/user" "Get User Info"
    test_endpoint "GET" "/api/test/pave/income-verifications" "List Income Verifications"
    test_endpoint "POST" "/api/test/pave/create-link" "Create Verification Link" \
        '{"user_id":"test_user_'$(date +%s)'","redirect_url":"https://example.com/callback"}'

    # Payarc API Tests
    log "${BLUE}" ""
    log "${BLUE}" "💳 Testing Payarc API..."
    test_endpoint "GET" "/api/test/payarc/account" "Get Account Info"
    test_endpoint "GET" "/api/test/payarc/charges" "List Charges"
    test_endpoint "GET" "/api/test/payarc/customers" "List Customers"

    # Summary
    echo ""
    log "${GRAY}" "────────────────────────────────────────────────────────────"
    echo -e "${GRAY}[$(date +'%H:%M:%S')]${RESET} Summary: ${GREEN}${total_success} passed${RESET}, ${RED}${total_failed} failed${RESET}"
    log "${GRAY}" "────────────────────────────────────────────────────────────"
}

# Handle Ctrl+C
cleanup() {
    echo ""
    log "${YELLOW}" ""
    log "${YELLOW}" "🛑 Test runner stopped"
    log "${CYAN}" "Total runs: ${run_count}"
    echo -e "${GRAY}[$(date +'%H:%M:%S')]${RESET} Total passed: ${GREEN}${total_success}${RESET}"
    echo -e "${GRAY}[$(date +'%H:%M:%S')]${RESET} Total failed: ${RED}${total_failed}${RESET}"
    exit 0
}

trap cleanup SIGINT SIGTERM

# Main execution
main() {
    log "${CYAN}" "🚀 API Test Runner Started"
    log "${CYAN}" "Server: ${BASE_URL}"
    log "${CYAN}" "Interval: ${INTERVAL} seconds"
    if [ $MAX_RUNS -eq 0 ]; then
        log "${CYAN}" "Max Runs: Infinite"
    else
        log "${CYAN}" "Max Runs: ${MAX_RUNS}"
    fi
    log "${YELLOW}" ""
    log "${YELLOW}" "Press Ctrl+C to stop"

    # Run tests immediately
    run_all_tests

    # Continue running tests at intervals
    while true; do
        if [ $MAX_RUNS -gt 0 ] && [ $run_count -ge $MAX_RUNS ]; then
            log "${GREEN}" ""
            log "${GREEN}" "✅ Completed ${MAX_RUNS} test runs"
            exit 0
        fi

        sleep $INTERVAL
        run_all_tests
    done
}

# Check if server is running
check_server() {
    if ! curl -s "${BASE_URL}/health" > /dev/null 2>&1; then
        log "${RED}" "❌ Error: Cannot connect to ${BASE_URL}"
        log "${YELLOW}" "Make sure the API server is running with: node api-test-server.js"
        exit 1
    fi
}

# Show usage
if [ "$1" == "--help" ] || [ "$1" == "-h" ]; then
    echo "Usage: $0 [interval_seconds] [max_runs]"
    echo ""
    echo "Arguments:"
    echo "  interval_seconds  Time between test runs in seconds (default: 5)"
    echo "  max_runs          Maximum number of runs, 0 for infinite (default: 0)"
    echo ""
    echo "Examples:"
    echo "  $0                # Run every 5 seconds indefinitely"
    echo "  $0 10             # Run every 10 seconds"
    echo "  $0 3 20           # Run every 3 seconds, 20 times total"
    echo ""
    exit 0
fi

# Check server and start
check_server
main
