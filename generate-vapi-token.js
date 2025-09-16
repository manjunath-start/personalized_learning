const jwt = require('jsonwebtoken');

// Your Vapi credentials (get these from Vapi dashboard)
const ORG_ID = '23765381-ac2d-4cca-b0fc-3ccc7043fab3';
const PRIVATE_KEY = '20aefa10-be96-4f10-938f-b897e28a525e';

// Define the payload for web client
const payload = {
  orgId: ORG_ID,
  token: {
    tag: "public", // Use "public" for web client
    restrictions: {
      allowedOrigins: [
        "http://localhost:3000", 
        "https://your-production-domain.com",
        "https://autonomous-learning-alb-123456789.us-east-1.elb.amazonaws.com"
      ],
      // allowedAssistantIds: ["your-assistant-id"], // Optional: restrict to specific assistants
    },
  },
};

// Define token options
const options = {
  expiresIn: "3600s", // Token expires in 1 hour (3600 seconds) - Vapi limit
};

// Generate the token
const token = jwt.sign(payload, PRIVATE_KEY, options);

console.log("Generated Vapi WEB_TOKEN:");
console.log(token);
console.log("\nAdd this to your .env.local file:");
console.log(`NEXT_PUBLIC_VAPI_WEB_TOKEN=${token}`);
console.log("\nFor production, add this to AWS Secrets Manager:");
console.log(`aws secretsmanager create-secret --name "autonomous-learning/vapi-web-token" --secret-string "${token}"`);
console.log("\n⚠️  IMPORTANT: This token expires in 1 hour. For production, consider:");
console.log("   1. Setting up automatic token refresh");
console.log("   2. Using Vapi's server-side authentication");
console.log("   3. Implementing token rotation every 45 minutes");
