import { Request, Response } from "express";

export const getCurrentUser = (req: Request, res: Response) => {
  if (!req.isAuthenticated() || !req.user) {
    return res.status(401).json({ authenticated: false });
  }

  const authUser = req.user as any;
  const user = {
    name: authUser._json?.name || authUser._json?.preferred_username,
    email: authUser._json?.preferred_username,
    oid: authUser.id,
  };

  res.json({
    authenticated: true,
    user,
  });
};
