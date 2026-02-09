import { Router } from "express";
import passport from "../config/passport";
import { getCurrentUser } from "../controllers/user.controller";

const router = Router();

router.get("/login", passport.authenticate("azuread-openidconnect"));

router.get(
  "/callback",
  passport.authenticate("azuread-openidconnect", {
    failureRedirect: "/auth/fail",
  }),
  (req, res) => {
    res.redirect(process.env.FRONTEND_URL!);
  }
);

// 🔥 clean controller usage
router.get("/me", getCurrentUser);

router.get("/logout", (req, res) => {
  req.logout(() => {
    res.redirect("/");
  });
});

export default router;
