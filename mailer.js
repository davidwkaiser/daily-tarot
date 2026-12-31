    const { BirdClient } = await import("@messagebird/sdk");
    const apiKey = process.env.BIRD_API_KEY || "";
    const bird = new BirdClient({ apiKey: apiKey });

export const mailer = {
  async sendWithBird(output, email) {

    const text = 'Your card is '
    + output.card.name
    + output.text + '!\n\n'
    + output.card.keywords.join('\n');

    const msg = await bird.email.send({
      from: { email: "onboarding@messagebird.dev", name: "Bird" },
      to: [email],
      subject: "Your Daily Tarot Card",
      html: `<div>${text}</div>`
    });
    console.log("Bird email sent:", msg);
  }
};
