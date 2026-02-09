import "express-session";
import { Profile } from "passport-azure-ad";

declare global {
  namespace Express {
    interface User extends Profile {}

    interface Request {
      user?: User;
      isAuthenticated(): boolean;
      logout(callback: (err?: any) => void): void;
    }
  }
}

export {};
