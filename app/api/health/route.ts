import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Basic health check
    const healthCheck = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV,
      services: {
        convex: process.env.NEXT_PUBLIC_CONVEX_URL ? 'configured' : 'missing',
        kinde: process.env.NEXT_PUBLIC_KINDE_DOMAIN ? 'configured' : 'missing',
        vapi: process.env.NEXT_PUBLIC_VAPI_WEB_TOKEN ? 'configured' : 'missing'
      }
    };

    return NextResponse.json(healthCheck, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { 
        status: 'unhealthy', 
        error: 'Health check failed',
        timestamp: new Date().toISOString()
      }, 
      { status: 500 }
    );
  }
}
