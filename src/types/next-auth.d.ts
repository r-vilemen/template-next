import type { DefaultSession, User } from "@auth/core";
import type { JWT } from "@auth/core/jwt";

declare module "@auth/core/types" {
  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    id?: string;
  }
}

export type { JWT, User };
