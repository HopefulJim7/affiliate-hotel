// @ts-ignore
const { MongoClient } = require("mongodb");
// @ts-ignore
const bcrypt = require("bcrypt");
// @ts-ignore
require("dotenv").config({ path: ".env.local" });

const uri = process.env.MONGODB_URI!;
const client = new MongoClient(uri);

async function seedAdmin() {
  try {
    await client.connect();
    const db = client.db();
    const users = db.collection("users");

    const email = "jimhope091@gmail.com";
    const password = "secure123";
    const name = "Jim Hope";

    const existing = await users.findOne({ email });
    if (existing) {
      console.log("⚠️ Admin already exists.");
      return;
    }

    const hashed = await bcrypt.hash(password, 10);

    const result = await users.insertOne({
      email,
      password: hashed,
      name,
      role: "admin",
      image: "",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    console.log("✅ Admin seeded:", result.insertedId);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
  } finally {
    await client.close();
  }
}

seedAdmin();