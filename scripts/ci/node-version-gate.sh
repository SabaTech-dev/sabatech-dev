#!/usr/bin/env bash
# Node.js version gate for deployment (>= 22.12.0).

set -e

GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

echo "📦 Check 1: Node.js version"
echo "Node version: $(node --version)"
if node -e 'process.exit(process.versions.node.localeCompare("22.12.0", "en", { numeric: true }) < 0 ? 1 : 0)'; then
    echo -e "${GREEN}✓ Node version compatible (>= 22.12.0)${NC}"
else
    echo -e "${RED}✗ Node version incompatible (required: >= 22.12.0)${NC}"
    exit 1
fi
