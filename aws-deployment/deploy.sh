#!/bin/bash

# AWS ECS Deployment Script for Autonomous Learning
# Make sure to set your AWS credentials and region

set -e

# Configuration
AWS_REGION="us-east-1"
AWS_ACCOUNT_ID="YOUR_ACCOUNT_ID"
ECR_REPOSITORY="autonomous-learning"
ECS_CLUSTER="autonomous-learning-cluster"
ECS_SERVICE="autonomous-learning-service"
ECS_TASK_DEFINITION="autonomous-learning"

echo "🚀 Starting deployment of Autonomous Learning to AWS ECS..."

# Step 1: Build and push Docker image to ECR
echo "📦 Building and pushing Docker image to ECR..."

# Login to ECR
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

# Create ECR repository if it doesn't exist
aws ecr describe-repositories --repository-names $ECR_REPOSITORY --region $AWS_REGION || \
aws ecr create-repository --repository-name $ECR_REPOSITORY --region $AWS_REGION

# Build Docker image
docker build -t $ECR_REPOSITORY .

# Tag image
docker tag $ECR_REPOSITORY:latest $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY:latest

# Push image
docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY:latest

echo "✅ Docker image pushed successfully!"

# Step 2: Update ECS service
echo "🔄 Updating ECS service..."

# Update service to force new deployment
aws ecs update-service \
  --cluster $ECS_CLUSTER \
  --service $ECS_SERVICE \
  --force-new-deployment \
  --region $AWS_REGION

echo "✅ ECS service updated!"

# Step 3: Wait for deployment to complete
echo "⏳ Waiting for deployment to complete..."

aws ecs wait services-stable \
  --cluster $ECS_CLUSTER \
  --services $ECS_SERVICE \
  --region $AWS_REGION

echo "🎉 Deployment completed successfully!"

# Step 4: Get service URL
echo "🌐 Getting service URL..."
ALB_DNS=$(aws elbv2 describe-load-balancers --names autonomous-learning-alb --region $AWS_REGION --query 'LoadBalancers[0].DNSName' --output text)
echo "Your application is available at: http://$ALB_DNS"
