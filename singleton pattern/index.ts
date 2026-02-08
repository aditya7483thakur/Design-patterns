// BAD Singleton Implementation - Demonstrates Race Condition Issue

class DatabaseConnection {
  private static instance: DatabaseConnection | null = null;
  private connectionId: number;
  private static instanceCount = 0;

  // Simulating expensive async initialization (like connecting to a database)
  private constructor() {
    DatabaseConnection.instanceCount++;
    this.connectionId = DatabaseConnection.instanceCount;
    console.log(`🔧 Creating NEW database connection #${this.connectionId}`);
  }

  // BAD: This async getInstance has a race condition!
  public static async getInstance(): Promise<DatabaseConnection> {
    if (!DatabaseConnection.instance) {
      console.log(`⏳ Instance is null, starting to create one...`);

      // Simulate async database connection delay
      await new Promise((resolve) => setTimeout(resolve, 100));

      // By the time we get here, another call might have also passed the null check!
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  public query(sql: string): void {
    console.log(`📊 Connection #${this.connectionId} executing: ${sql}`);
  }

  public getConnectionId(): number {
    return this.connectionId;
  }
}

// Demonstrate the race condition issue
async function demonstrateBadSingleton() {
  console.log("=".repeat(60));
  console.log("BAD SINGLETON DEMO - Watch multiple instances get created!");
  console.log("=".repeat(60));
  console.log();

  // Simulate multiple parts of the app trying to get the database connection simultaneously
  console.log(
    "🚀 Three different parts of the app requesting DB connection at the SAME time...\n",
  );

  const [conn1, conn2, conn3] = await Promise.all([
    DatabaseConnection.getInstance(),
    DatabaseConnection.getInstance(),
    DatabaseConnection.getInstance(),
  ]);

  console.log();
  console.log("=".repeat(60));
  console.log("RESULTS - Are they the same instance?");
  console.log("=".repeat(60));

  console.log(`Connection 1 ID: ${conn1.getConnectionId()}`);
  console.log(`Connection 2 ID: ${conn2.getConnectionId()}`);
  console.log(`Connection 3 ID: ${conn3.getConnectionId()}`);

  console.log();
  console.log(`conn1 === conn2? ${conn1 === conn2}`);
  console.log(`conn2 === conn3? ${conn2 === conn3}`);
  console.log(`conn1 === conn3? ${conn1 === conn3}`);

  console.log();
  if (conn1 !== conn2 || conn2 !== conn3) {
    console.log("❌ SINGLETON BROKEN! Multiple instances were created!");
    console.log(
      "   This wastes resources and can cause data inconsistency issues.",
    );
  } else {
    console.log(
      "✅ Same instance (got lucky this time, but the bug still exists!)",
    );
  }
}

// ✅ FIXED Singleton Implementation - Uses Promise Lock

class DatabaseConnectionFixed {
  private static instance: DatabaseConnectionFixed | null = null;
  private static instancePromise: Promise<DatabaseConnectionFixed> | null =
    null; // 🔑 THE FIX!
  private connectionId: number;
  private static instanceCount = 0;

  private constructor() {
    DatabaseConnectionFixed.instanceCount++;
    this.connectionId = DatabaseConnectionFixed.instanceCount;
    console.log(`🔧 Creating NEW database connection #${this.connectionId}`);
  }

  // ✅ GOOD: Store the Promise itself, not just the instance
  public static getInstance(): Promise<DatabaseConnectionFixed> {
    if (!DatabaseConnectionFixed.instancePromise) {
      console.log(`⏳ Instance is null, starting to create one...`);

      // Store the PROMISE immediately - all subsequent calls will wait on THIS promise
      DatabaseConnectionFixed.instancePromise = (async () => {
        await new Promise((resolve) => setTimeout(resolve, 100));
        DatabaseConnectionFixed.instance = new DatabaseConnectionFixed();
        return DatabaseConnectionFixed.instance;
      })();
    }
    return DatabaseConnectionFixed.instancePromise;
  }

  public query(sql: string): void {
    console.log(`📊 Connection #${this.connectionId} executing: ${sql}`);
  }

  public getConnectionId(): number {
    return this.connectionId;
  }
}

// Demonstrate BOTH versions
async function demonstrateBoth() {
  // BAD VERSION
  console.log("=".repeat(60));
  console.log("❌ BAD SINGLETON - Watch multiple instances get created!");
  console.log("=".repeat(60));
  console.log();
  console.log("🚀 Three requests at the SAME time...\n");

  const [bad1, bad2, bad3] = await Promise.all([
    DatabaseConnection.getInstance(),
    DatabaseConnection.getInstance(),
    DatabaseConnection.getInstance(),
  ]);

  console.log();
  console.log(`Connection 1 ID: ${bad1.getConnectionId()}`);
  console.log(`Connection 2 ID: ${bad2.getConnectionId()}`);
  console.log(`Connection 3 ID: ${bad3.getConnectionId()}`);
  console.log(
    `All same instance? ${bad1 === bad2 && bad2 === bad3 ? "✅ YES" : "❌ NO - BROKEN!"}`,
  );

  // FIXED VERSION
  console.log();
  console.log("=".repeat(60));
  console.log("✅ FIXED SINGLETON - All get the same instance!");
  console.log("=".repeat(60));
  console.log();
  console.log("🚀 Three requests at the SAME time...\n");

  const [good1, good2, good3] = await Promise.all([
    DatabaseConnectionFixed.getInstance(),
    DatabaseConnectionFixed.getInstance(),
    DatabaseConnectionFixed.getInstance(),
  ]);

  console.log();
  console.log(`Connection 1 ID: ${good1.getConnectionId()}`);
  console.log(`Connection 2 ID: ${good2.getConnectionId()}`);
  console.log(`Connection 3 ID: ${good3.getConnectionId()}`);
  console.log(
    `All same instance? ${good1 === good2 && good2 === good3 ? "✅ YES - FIXED!" : "❌ NO"}`,
  );
}

demonstrateBoth();
