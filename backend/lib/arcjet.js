import arcjet, { tokenBucket, shield, detectBot } from "@arcjet/node";
import "dotenv/config";

// Inint arcjet

export const aj = arcjet({
  key: process.env.ARCJET_KEY,
  characteristics: ["ip.src"],
  rules: [
    // shield from SQL injection, xss, csrf attacks
    shield({ mode: "LIVE" }),
    detectBot({
      mode: "LIVE",
      // Block all bots except search engines
      allow: [
        "CATEGORY:SEARCH_ENGINE",
        // see the full list at arcjet.com
      ],
    }),

    // rate limiting
    tokenBucket({
      mode: "LIVE",
      refillRate: 5,
      interval: 10,
      capacity: 10,
    }),
  ],
});
