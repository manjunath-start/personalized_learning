import { httpRouter } from "convex/server";
import { internal } from "./_generated/api";
import { httpAction } from "./_generated/server";
import { jwtVerify, createRemoteJWKSet } from "jose";

type KindeEventData = {
  user: {
    id: string;
    email: string;
    first_name?: string;
    last_name?: string | null;
    is_password_reset_requested: boolean;
    is_suspended: boolean;
    organizations: {
      code: string;
      permissions: string | null;
      roles: string | null;
    }[];
    phone?: string | null;
    image_url?: string | null;
  };
};

type KindeEvent = {
  type: string;
  data: KindeEventData;
};

const http = httpRouter();

const handleKindeWebhook = httpAction(async (ctx, request) => {
  console.log("=== WEBHOOK RECEIVED ===");
  console.log("Method:", request.method);
  console.log("URL:", request.url);
  console.log("Content-Type:", request.headers.get("content-type"));
  console.log("Authorization:", request.headers.get("authorization"));
  console.log("User-Agent:", request.headers.get("user-agent"));
  console.log("Origin:", request.headers.get("origin"));
  console.log("Referer:", request.headers.get("referer"));
  
  // Simple test response first
  if (request.headers.get("content-type") === "application/jwt") {
    console.log("✅ JWT content type detected");
  } else {
    console.log("❌ Not JWT content type");
  }
  
  const event = await validateKindeRequest(request);
  if (!event) {
    console.error("Invalid webhook request");
    return new Response("Invalid request", { status: 400 });
  }
  
  console.log("Valid event received:", event.type, event.data.user.id);

  switch (event.type) {
    case "user.created":
      console.log("Creating user:", event.data.user.id, event.data.user.email);
      await ctx.runMutation(internal.users.create, {
        kindeId: event.data.user.id,
        email: event.data.user.email,
        firstName: event.data.user.first_name || "",
        lastName: event.data.user.last_name || "",
        imageUrl: event.data.user.image_url || ""
      });
      console.log("User created successfully");
      break;
    case "user.updated":
      console.log("Updating user:", event.data.user.id);
      const existingUserOnUpdate = await ctx.runQuery(
        internal.users.getByKindeId,
        { kindeId: event.data.user.id }
      );

      if (existingUserOnUpdate) {
        await ctx.runMutation(internal.users.updateByKindeId, {
          kindeId: event.data.user.id,
          email: event.data.user.email,
          firstName: event.data.user.first_name || "",
          lastName: event.data.user.last_name || "",
          imageUrl: event.data.user.image_url || ""
        });
        console.log("User updated successfully");
      } else {
        console.warn(
          `No user found to update with kindeId ${event.data.user.id}.`
        );
      }
      break;
    case "user.deleted":
      const userToDelete = await ctx.runQuery(internal.users.getByKindeId, {
        kindeId: event.data.user.id,
      });

      if (userToDelete) {
        await ctx.runMutation(internal.users.deleteByKindeId, {
          kindeId: event.data.user.id,
        });
      } else {
        console.warn(
          `No user found to delete with kindeId ${event.data.user.id}.`
        );
      }
      break;
    default:
      console.warn(`Unhandled event type: ${event.type}`);
  }

  return new Response(null, { status: 200 });
});

// ===== JWT Validation =====
async function validateKindeRequest(request: Request): Promise<KindeEvent | null> {
  try {
    const contentType = request.headers.get("content-type");
    console.log("Content-Type:", contentType);
    
    if (contentType !== "application/jwt") {
      console.error("Invalid Content-Type. Expected application/jwt, got:", contentType);
      return null;
    }

    const token = await request.text(); // JWT is sent as raw text in the body.
    console.log("JWT token length:", token.length);
    
    const JWKS_URL = `${process.env.KINDE_ISSUER_URL}/.well-known/jwks.json`;
    console.log("JWKS URL:", JWKS_URL);
    const JWKS = createRemoteJWKSet(new URL(JWKS_URL));

    const { payload } = await jwtVerify(token, JWKS);
    console.log("JWT payload:", payload);

    // Ensure payload contains the expected properties
    if (
      typeof payload === "object" &&
      payload !== null &&
      "type" in payload &&
      "data" in payload
    ) {
      return {
        type: payload.type as string,
        data: payload.data as KindeEventData,
      };
    } else {
      console.error("Payload does not match the expected structure");
      return null;
    }
  } catch (error) {
    console.error("JWT verification failed", error);
    return null;
  }
}

// Test route to verify HTTP routes work
http.route({
  path: "/test",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    return new Response("HTTP routes are working!", { status: 200 });
  }),
});

http.route({
  path: "/kinde",
  method: "POST",
  handler: handleKindeWebhook,
});

export default http;