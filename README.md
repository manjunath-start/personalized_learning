# Autonomous Learning

Autonomous Learning is an intelligent, voice-enabled learning platform that provides personalized educational experiences through AI companions. The platform combines cutting-edge technologies to deliver interactive, real-time learning experiences across various subjects.

## ✨ Features

### Core Learning Experience
- 🎙️ **AI-Powered Voice Companions**: Interactive tutors using Vapi.ai for natural voice interactions
- 📚 **Personalized Learning Paths**: Customized educational journeys based on user goals and progress
- 🔄 **Real-time Collaboration**: Interactive learning sessions with live updates and feedback
- 📊 **Progress Analytics**: Detailed tracking and visualization of learning metrics

### User Experience
- 👤 **Personalized Dashboards**: Customizable user profiles with learning history and achievements
- 🔍 **Advanced Search**: Intelligent search across learning materials and companions
- 📱 **Responsive Design**: Seamless experience across desktop and mobile devices
- 🎨 **Theme Support**: Light and dark mode with system preference detection

### Engagement & Management
- 💬 **Interactive Sessions**: Real-time chat and voice interactions with AI companions
- 📅 **Session History**: Track and revisit past learning sessions
- 🔖 **Bookmarking**: Save important content for quick access
- 🏆 **Achievements & Rewards**: Gamification elements to enhance motivation

### Administration
- 👥 **User Management**: Comprehensive user profiles and access control
- 💳 **Subscription Tiers**: Multiple membership levels with different features
- 🔒 **Secure Authentication**: Powered by Kinde with social login options
- 📈 **Usage Analytics**: Monitor platform engagement and user progress

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15.3.2 with App Router
- **Language**: TypeScript 5.0+
- **UI Components**: Radix UI Primitives
- **Styling**: 
  - Tailwind CSS 4.0+
  - Class Variance Authority (CVA)
  - Tailwind Merge
- **State Management**:
  - React Context API
  - React Hook Form for forms
  - Zod for schema validation
- **Animation**: Framer Motion 12.0+
- **Icons**:
  - Lucide Icons
  - Tabler Icons
  - Radix Icons

### Backend & Database
- **Backend**: Convex
- **Database**: Convex
- **Real-time**: WebSockets for live updates
- **API**: Type-safe API routes with Next.js

### AI & Integrations
- **Voice AI**: Vapi.ai integration
- **Authentication**: Kinde (with social logins)
- **Payments**: Kinde Billing
- **Analytics**: Custom event tracking

### Development Tools
- **Package Manager**: npm
- **Linting**: ESLint with Next.js config
- **Formatting**: Prettier
- **Type Checking**: TypeScript
- **Build Tool**: Turbopack (in development)

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm 9.0+ or yarn 1.22+
- Convex account and project
- Kinde account for authentication and billing
- Vapi.ai account for voice AI

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/autonomous-learning.git
   cd autonomous-learning
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory with the following:
   ```env
   # ================
   # Core Configuration
   # ================
   NODE_ENV=development
   NEXT_PUBLIC_APP_URL=http://localhost:3000

   # ================
   # Convex
   # ================
   CONVEX_DEPLOYMENT=your_convex_deployment
   NEXT_PUBLIC_CONVEX_URL=your_convex_url
   NEXT_PUBLIC_CONVEX_HTTP_URL=your_convex_http_url

   # ================
   # Authentication (Kinde)
   # ================
   KINDE_CLIENT_ID=your_kinde_client_id
   KINDE_CLIENT_SECRET=your_kinde_client_secret
   KINDE_ISSUER_URL=your_kinde_issuer_url
   NEXT_PUBLIC_KINDE_ISSUER_URL=your_kinde_issuer_url
   KINDE_SITE_URL=http://localhost:3000
   KINDE_POST_LOGOUT_REDIRECT_URL=http://localhost:3000
   KINDE_POST_LOGIN_REDIRECT_URL=http://localhost:3000/dashboard
   NEXT_PUBLIC_KINDE_CONNECTION_EMAIL_CODE=your_kinde_email_connection
   NEXT_PUBLIC_KINDE_CONNECTION_GOOGLE=your_kinde_google_connection

   # ================
   # Voice AI (Vapi)
   # ================
   NEXT_PUBLIC_VAPI_WEB_TOKEN=your_vapi_web_token
   VAPI_SECRET_KEY=your_vapi_secret_key
   ```

4. Initialize Convex:
   ```bash
   npx convex dev
   ```

5. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚀 AWS ECS Fargate Deployment

### Prerequisites for AWS Deployment

1. **AWS CLI** installed and configured
2. **Docker** installed locally
3. **AWS Account** with appropriate permissions
4. **Convex Production Deployment**
5. **Kinde Production Configuration**
6. **Vapi Production Setup**

### Step 1: Configure Convex for Production

1. **Deploy Convex to Production**:
   ```bash
   npx convex deploy --prod
   ```

2. **Get Production Convex URL**:
   - Note the production URL from Convex dashboard
   - Example: `https://your-deployment.convex.cloud`

### Step 2: Configure Kinde for Production

1. **Update Kinde Application Settings**:
   - Go to [Kinde Dashboard](https://autonomouslearning.kinde.com)
   - Navigate to Applications → Your App → Settings
   - Update Redirect URIs:
     - Add: `https://your-domain.com`
     - Add: `https://your-domain.com/api/auth/callback/kinde`
   - Update Logout URIs:
     - Add: `https://your-domain.com`
   - Update Allowed Origins:
     - Add: `https://your-domain.com`

2. **Configure Kinde Webhooks**:
   - Go to Webhooks in Kinde Dashboard
   - Add Webhook URL: `https://your-domain.com/api/auth/webhook/kinde`
   - Select Events: `user.created`, `user.updated`, `user.deleted`

### Step 3: Configure Vapi for Production

1. **Generate Production Web Token**:
   ```bash
   node generate-vapi-token.js
   ```

2. **Update Vapi Configuration**:
   - Use production domain in token restrictions
   - Update allowed origins to your production domain

### Step 4: AWS Infrastructure Setup

1. **Create ECR Repository**:
   ```bash
   aws ecr create-repository --repository-name autonomous-learning --region us-east-1
   ```

2. **Create ECS Cluster**:
   ```bash
   aws ecs create-cluster --cluster-name autonomous-learning-cluster --region us-east-1
   ```

3. **Create Secrets in AWS Secrets Manager**:
   ```bash
   # Convex URL
   aws secretsmanager create-secret \
     --name "autonomous-learning/convex-url" \
     --description "Convex production URL" \
     --secret-string "https://your-deployment.convex.cloud" \
     --region us-east-1

   # Kinde Configuration
   aws secretsmanager create-secret \
     --name "autonomous-learning/kinde-domain" \
     --description "Kinde domain" \
     --secret-string "https://autonomouslearning.kinde.com" \
     --region us-east-1

   aws secretsmanager create-secret \
     --name "autonomous-learning/kinde-client-id" \
     --description "Kinde client ID" \
     --secret-string "your-kinde-client-id" \
     --region us-east-1

   aws secretsmanager create-secret \
     --name "autonomous-learning/kinde-client-secret" \
     --description "Kinde client secret" \
     --secret-string "your-kinde-client-secret" \
     --region us-east-1

   # Vapi Configuration
   aws secretsmanager create-secret \
     --name "autonomous-learning/vapi-web-token" \
     --description "Vapi web token" \
     --secret-string "your-vapi-web-token" \
     --region us-east-1
   ```

### Step 5: Build and Deploy Docker Image

1. **Login to ECR**:
   ```bash
   npm run aws:login
   ```

2. **Build and Tag Image**:
   ```bash
   npm run aws:build
   docker tag autonomous-learning:latest YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/autonomous-learning:latest
   ```

3. **Push to ECR**:
   ```bash
   docker push YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/autonomous-learning:latest
   ```

### Step 6: Create ECS Task Definition

Create a task definition JSON file with the following structure:

```json
{
  "family": "autonomous-learning-task",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "executionRoleArn": "arn:aws:iam::YOUR_ACCOUNT_ID:role/ecsTaskExecutionRole",
  "containerDefinitions": [
    {
      "name": "autonomous-learning-container",
      "image": "YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/autonomous-learning:latest",
      "portMappings": [{"containerPort": 3000, "protocol": "tcp"}],
      "essential": true,
      "environment": [
        {"name": "NODE_ENV", "value": "production"},
        {"name": "PORT", "value": "3000"}
      ],
      "secrets": [
        {"name": "NEXT_PUBLIC_CONVEX_URL", "valueFrom": "arn:aws:secretsmanager:us-east-1:YOUR_ACCOUNT_ID:secret:autonomous-learning/convex-url"},
        {"name": "NEXT_PUBLIC_KINDE_DOMAIN", "valueFrom": "arn:aws:secretsmanager:us-east-1:YOUR_ACCOUNT_ID:secret:autonomous-learning/kinde-domain"},
        {"name": "NEXT_PUBLIC_KINDE_CLIENT_ID", "valueFrom": "arn:aws:secretsmanager:us-east-1:YOUR_ACCOUNT_ID:secret:autonomous-learning/kinde-client-id"},
        {"name": "KINDE_CLIENT_SECRET", "valueFrom": "arn:aws:secretsmanager:us-east-1:YOUR_ACCOUNT_ID:secret:autonomous-learning/kinde-client-secret"},
        {"name": "NEXT_PUBLIC_VAPI_WEB_TOKEN", "valueFrom": "arn:aws:secretsmanager:us-east-1:YOUR_ACCOUNT_ID:secret:autonomous-learning/vapi-web-token"}
      ],
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/autonomous-learning",
          "awslogs-region": "us-east-1",
          "awslogs-stream-prefix": "ecs"
        }
      }
    }
  ]
}
```

### Step 7: Deploy to ECS

1. **Register Task Definition**:
   ```bash
   aws ecs register-task-definition --cli-input-json file://task-definition.json
   ```

2. **Create ECS Service**:
   ```bash
   aws ecs create-service \
     --cluster autonomous-learning-cluster \
     --service-name autonomous-learning-service \
     --task-definition autonomous-learning-task \
     --desired-count 1 \
     --launch-type FARGATE \
     --network-configuration "awsvpcConfiguration={subnets=[subnet-12345,subnet-67890],securityGroups=[sg-12345],assignPublicIp=ENABLED}"
   ```

### Step 8: Set Up Load Balancer (Optional)

1. **Create Application Load Balancer**:
   ```bash
   aws elbv2 create-load-balancer \
     --name autonomous-learning-alb \
     --subnets subnet-12345 subnet-67890 \
     --security-groups sg-12345
   ```

2. **Create Target Group and Configure Health Checks**

### Environment Variables Summary

The following environment variables are required for production:

```env
# Convex
NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud

# Kinde
NEXT_PUBLIC_KINDE_DOMAIN=https://autonomouslearning.kinde.com
NEXT_PUBLIC_KINDE_CLIENT_ID=your-client-id
KINDE_CLIENT_SECRET=your-client-secret

# Vapi
NEXT_PUBLIC_VAPI_WEB_TOKEN=your-web-token
```

## 🏗️ Project Structure

```
autonomous-learning/
├── app/                    # App router
│   ├── (root)/             # Protected routes (authenticated users)
│   │   ├── companions/     # AI companion management
│   │   ├── dashboard/      # User dashboard
│   │   ├── history/        # Learning history
│   │   └── sessions/       # Learning sessions
│   │
│   ├── (website)/          # Marketing website
│   │   ├── privacy/        # Privacy policy
│   │   └── terms/          # Terms of service
│   │
│   ├── api/                # API routes
│   └── auth/               # Authentication pages
│
├── components/             # Reusable UI components
│   ├── ui/                 # Shadcn/ui components
│   ├── companion/          # Companion-related components
│   └── layout/             # Layout components
│
├── convex/                 # Backend with Convex
│   ├── _generated/         # Auto-generated types
│   ├── companions.ts       # Companion database logic
│   ├── users.ts            # User management
│   ├── sessions.ts         # Session handling
│   └── schema.ts           # Database schema
│
├── lib/                    # Utility functions
├── hooks/                  # Custom React hooks
├── types/                  # TypeScript type definitions
├── public/                 # Static assets
└── styles/                 # Global styles
```

## 🛠️ Development Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Create production build
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npx convex dev` - Start Convex development environment

## 🔧 Configuration

### Environment Variables

All environment variables should be set in `.env.local` (see Installation section). Never commit sensitive information to version control.

### Convex Setup

1. Sign up at [Convex](https://www.convex.dev/)
2. Create a new project
3. Run `npx convex dev` to set up your local development environment
4. Deploy your Convex backend with `npx convex deploy`

### Kinde Setup

1. Sign up at [Kinde](https://kinde.com/)
2. Create a new application
3. Configure your authentication settings
4. Configure your billing settings
5. Set up social logins (Google, etc.)
6. Add your Kinde credentials to `.env.local`

### Vapi.ai Integration

1. Sign up at [Vapi](https://www.vapi.ai/)
2. Create a new project
3. Get your API keys
4. Add Vapi credentials to `.env.local`

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure code is properly formatted with Prettier

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js** - The React Framework for the Web
- **Convex** - The fullstack TypeScript development platform
- **Vapi.ai** - Voice AI for natural conversations
- **Kinde** - Authentication and billing
- **Radix UI** - Unstyled, accessible components
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **Lucide & Tabler Icons** - Beautiful, consistent icons & Tabler