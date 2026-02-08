// Chain of Responsibility Pattern
// Each handler either handles the request or passes it to the next handler

interface Request {
  user?: string;
  body?: { size: number };
}

abstract class Handler {
  private next: Handler | null = null;

  setNext(handler: Handler): Handler {
    this.next = handler;
    return handler;
  }

  handle(req: Request): void {
    // ✅ FIX: Check if next exists before calling
    if (this.next) {
      this.next.handle(req);
    } else {
      console.log("✅ Request passed all handlers successfully!");
    }
  }
}

class AuthHandler extends Handler {
  handle(req: Request): void {
    console.log("🔐 AuthHandler: Checking authentication...");
    if (!req.user) {
      throw new Error("❌ Unauthenticated - No user provided");
    }
    console.log(`   ✓ User "${req.user}" is authenticated`);
    super.handle(req);
  }
}

class AuthorizationHandler extends Handler {
  handle(req: Request): void {
    console.log("🛡️  AuthorizationHandler: Checking authorization...");
    if (req.user !== "Admin") {
      throw new Error(`❌ Unauthorized - "${req.user}" is not an Admin`);
    }
    console.log(`   ✓ User "${req.user}" is authorized`);
    super.handle(req);
  }
}

class PayloadHandler extends Handler {
  handle(req: Request): void {
    console.log("📦 PayloadHandler: Checking payload size...");
    if (req.body && req.body.size > 1024) {
      throw new Error(
        `❌ Payload too large: ${req.body.size} bytes (max: 1024)`,
      );
    }
    console.log(`   ✓ Payload size OK: ${req.body?.size ?? 0} bytes`);
    super.handle(req);
  }
}

// Build the chain
const auth = new AuthHandler();
const authorisation = new AuthorizationHandler();
const payload = new PayloadHandler();

auth.setNext(authorisation).setNext(payload);

// Test cases
console.log("=".repeat(50));
console.log("TEST 1: Valid Admin request");
console.log("=".repeat(50));
try {
  auth.handle({ user: "Admin", body: { size: 500 } });
} catch (e: any) {
  console.log(e.message);
}

console.log("\n" + "=".repeat(50));
console.log("TEST 2: No user (should fail at AuthHandler)");
console.log("=".repeat(50));
try {
  auth.handle({ body: { size: 100 } });
} catch (e: any) {
  console.log(e.message);
}

console.log("\n" + "=".repeat(50));
console.log("TEST 3: Non-admin user (should fail at AuthorizationHandler)");
console.log("=".repeat(50));
try {
  auth.handle({ user: "Guest", body: { size: 100 } });
} catch (e: any) {
  console.log(e.message);
}

console.log("\n" + "=".repeat(50));
console.log("TEST 4: Payload too large (should fail at PayloadHandler)");
console.log("=".repeat(50));
try {
  auth.handle({ user: "Admin", body: { size: 2000 } });
} catch (e: any) {
  console.log(e.message);
}
