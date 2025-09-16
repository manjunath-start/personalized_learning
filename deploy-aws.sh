#!/bin/bash

# AWS ECS Fargate Deployment Script for Autonomous Learning
# Make sure to set these variables before running

set -e

# Configuration
AWS_REGION="us-east-1"
AWS_ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
ECR_REPOSITORY="autonomous-learning"
ECS_CLUSTER="autonomous-learning-cluster"
ECS_SERVICE="autonomous-learning-service"
TASK_DEFINITION="autonomous-learning-task"

echo "🚀 Starting AWS ECS Fargate Deployment for Autonomous Learning"
echo "AWS Account ID: $AWS_ACCOUNT_ID"
echo "AWS Region: $AWS_REGION"

# Step 1: Login to ECR
echo "📦 Logging into ECR..."
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

# Step 2: Build Docker image
echo "🔨 Building Docker image..."
docker build -t $ECR_REPOSITORY .

# Step 3: Tag image for ECR
echo "🏷️ Tagging image for ECR..."
docker tag $ECR_REPOSITORY:latest $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY:latest

# Step 4: Push image to ECR
echo "⬆️ Pushing image to ECR..."
docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY:latest

# Step 5: Update ECS service
echo "🔄 Updating ECS service..."
aws ecs update-service \
  --cluster $ECS_CLUSTER \
  --service $ECS_SERVICE \
  --force-new-deployment \
  --region $AWS_REGION

echo "✅ Deployment completed successfully!"
echo "🌐 Your application should be available at your load balancer URL"
echo "📊 Monitor your service in the AWS ECS console"
