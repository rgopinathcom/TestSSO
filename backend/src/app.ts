import express from "express";
import session from "express-session";
import passport from "./config/passport";
import authRoutes from "./routes/auth.routes";
import apiRoutes from "./routes/api.routes";

const app = express();

app.use(express.json());

app.use(
  session({
    secret: "secret",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/auth", authRoutes);
app.use("/api", apiRoutes);

export default app;
