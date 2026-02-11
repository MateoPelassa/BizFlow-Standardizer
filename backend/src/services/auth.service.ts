import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { generateId } from "../utils/id.js";
import { store } from "./store.js";
import { Role, User } from "../types.js";

export class AuthService {
  async register(name: string, email: string, password: string, role: Role = "user") {
    const exists = Array.from(store.users.values()).find((user) => user.email === email);
    if (exists) throw new Error("Email already registered");

    const passwordHash = await bcrypt.hash(password, 10);
    const user: User = {
      id: generateId(),
      name,
      email,
      passwordHash,
      role,
      createdAt: new Date().toISOString()
    };
    store.users.set(user.id, user);
    return this.signToken(user);
  }

  async login(email: string, password: string) {
    const user = Array.from(store.users.values()).find((item) => item.email === email);
    if (!user) throw new Error("Invalid credentials");

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new Error("Invalid credentials");

    return this.signToken(user);
  }

  signToken(user: User) {
    const token = jwt.sign({ sub: user.id, role: user.role, email: user.email }, env.jwtSecret, {
      expiresIn: "8h"
    });

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    };
  }
}
