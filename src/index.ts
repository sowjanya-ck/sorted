import "dotenv/config";
import express from "express";

const { WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_VERIFY_TOKEN } = process.env;
const whatsappConfigured = Boolean(WHATSAPP_TOKEN && WHATSAPP_PHONE_NUMBER_ID && WHATSAPP_VERIFY_TOKEN);

const app = express();
app.use(express.json());

// Smoke test — confirms the server, TypeScript, and Express setup all work.
app.get("/", (_req, res) => {
  res.send("Sorted is alive.");
});

if (whatsappConfigured) {
  // Meta calls this once, on save, to confirm you control this endpoint.
  app.get("/webhook", (req, res) => {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === WHATSAPP_VERIFY_TOKEN) {
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);
    }
  });

  // Phase 0 "hello world": echo back whatever the user sends.
  // Replace this with the router (src/core/router.ts) once the core engine exists.
  app.post("/webhook", async (req, res) => {
    res.sendStatus(200); // ack immediately — Meta retries if you don't respond fast

    const entry = req.body?.entry?.[0];
    const change = entry?.changes?.[0]?.value;
    const message = change?.messages?.[0];
    if (!message) return; // delivery receipts etc. also land here — ignore those

    const from = message.from; // the user's WhatsApp number
    const text = message.text?.body;
    if (text) {
      await sendText(from, `You said: ${text}`);
    }
  });
} else {
  console.log(
    "WhatsApp env vars not set yet — running with just the '/' smoke-test route. " +
      "Fill in WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_VERIFY_TOKEN in .env once you have a Meta app."
  );
}

async function sendText(to: string, body: string) {
  await fetch(`https://graph.facebook.com/v20.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${WHATSAPP_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      text: { body },
    }),
  });
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Sorted server listening on port ${PORT}`));
