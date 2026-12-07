import bcrypt from "bcrypt";
import { MongoClient } from "mongodb";
import { z } from "zod";

async function seedAdmin() {
  const uri = process.env.MONGODB_URI;
  const email = z.string().trim().email().parse(process.env.ADMIN_EMAIL);
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Administrator";
  if (!uri || !password || password.length < 12 || Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("Set MONGODB_URI and an ADMIN_PASSWORD with at least 12 characters and at most 72 bytes.");
  }

  const client = new MongoClient(uri);
  try {
    const users = client.db().collection("users");
    const existing = await users.findOne({ email });
    if (existing && existing.role !== "admin") {
      throw new Error("Choose an email address that is not already used by a client account.");
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const now = new Date();
    if (existing) {
      await users.updateOne({ _id: existing._id, role: "admin" }, { $set: { password: passwordHash, name, updatedAt: now } });
      console.log("Administrator password updated.");
    } else {
      await users.insertOne({ email, name, password: passwordHash, role: "admin", createdAt: now, updatedAt: now });
      console.log("Administrator account created.");
    }
  } finally {
    await client.close();
  }
}

seedAdmin().catch((error) => {
  console.error(error instanceof Error ? error.message : "Administrator setup failed.");
  process.exitCode = 1;
});
