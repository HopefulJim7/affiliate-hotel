import type { DefaultSession } from "next-auth";
import type { IUser } from "@/models/User";

type UserRole = IUser["role"];

declare module "next-auth" {
  interface User {
    role?: UserRole;
  }

  interface Session {
    user?: NonNullable<DefaultSession["user"]> & {
      id?: string;
      role?: UserRole;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: UserRole;
  }
}
