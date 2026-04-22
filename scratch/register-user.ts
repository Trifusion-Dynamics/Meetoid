import "dotenv/config";
import { auth } from "../src/lib/auth";

// Hardcode for debug
process.env.DATABASE_URL = "postgresql://neondb_owner:npg_85LbznOHysGf@ep-spring-bread-a4rxnow9-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require";

async function registerUser() {
  try {
    const user = await auth.api.signUpEmail({
      body: {
        email: "test@example.com",
        password: "Password123!",
        name: "Test User",
      },
    });
    console.log("User registered successfully:", user);
  } catch (error) {
    console.error("Failed to register user:", error);
  }
}

registerUser();
