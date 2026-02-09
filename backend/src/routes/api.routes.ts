import { Router } from "express";
import { isAuthenticated } from "../middleware/isAuthenticated";

const router = Router();

router.get("/data", isAuthenticated, (req, res) => {
  res.json({ message: "Secure data" });
});

export default router;
