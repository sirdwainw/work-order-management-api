import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const signToken = (user) => {
  return jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role: user.role,
    },
    env.jwtSecret,
    { expiresIn: "7d" }
  );
};
