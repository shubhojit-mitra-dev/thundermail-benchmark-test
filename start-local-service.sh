#!/bin/bash

echo "Starting ThunderMail local service..."
echo ""
echo "Service will be available at: http://localhost:3000"
echo "Press Ctrl+C to stop the service"
echo ""

cd ~/Desktop/thundermail-web
pnpm dev
