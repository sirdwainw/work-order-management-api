import bcrypt from "bcryptjs";
import store from "./store.js";
import { nextId } from "../utils/id.js";

export const seedAdmin = async () => {
  const alreadyHasAdmin = store.users.some((u) => u.role === "admin");
  if (alreadyHasAdmin) return;

  const passwordHash = await bcrypt.hash("Admin123!", 10);

  store.users.push({
    id: nextId(store, "userId"),
    username: "admin",
    email: "admin@local.test",
    passwordHash,
    role: "admin",
    createdAt: new Date().toISOString(),
  });

  console.log("✅ Seeded admin user: admin@local.test / Admin123!");
};
export default seedAdmin;