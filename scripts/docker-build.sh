#!/bin/bash

# Build Docker image
echo "Building Docker image..."
docker build -t pickleball-frontend:latest .

# Run with docker-compose
echo "Starting application with docker-compose..."
docker-compose up -d

echo "Application is running on http://localhost:3000"
echo "To stop: docker-compose down"
