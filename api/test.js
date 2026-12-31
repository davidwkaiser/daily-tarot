import { BirdClient } from "@messagebird/sdk";

const apiKey = process.env.BIRD_API_KEY || "";

const bird = new BirdClient({ apiKey: apiKey });

const msg = await bird.email.send({
  from: { email: "onboarding@messagebird.dev", name: "Bird" },
  to: ["davidwkaiser@yahoo.com"],
  subject: "Hello from Bird",
  html: "<p>My first Bird email.</p>",
});

console.log(msg.id, msg.status);