import passport from "passport";
import { OIDCStrategy, IProfile } from "passport-azure-ad";

passport.serializeUser((user: any, done) => done(null, user));
passport.deserializeUser((user: any, done) => done(null, user));

passport.use(
  new OIDCStrategy(
    {
      identityMetadata: `https://login.microsoftonline.com/${process.env.TENANT_ID}/v2.0/.well-known/openid-configuration`,
      clientID: process.env.CLIENT_ID!,
      clientSecret: process.env.CLIENT_SECRET!,
      responseType: "code",
      responseMode: "query",
      redirectUrl: process.env.CALLBACK_URL!,
      allowHttpForRedirectUrl: true,
      scope: ["openid", "profile", "email"],

      passReqToCallback: false,
    },
    (
      iss: string,
      sub: string,
      profile: IProfile,
      accessToken: string,
      refreshToken: string,
      done: Function
    ) => {
      if (!profile) {
        return done(new Error("No profile found"), null);
      }

      return done(null, profile);
    }
  )
);

export default passport;
