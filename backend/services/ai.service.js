const STORE_INFO = `
You are SmartShop Assistant, a polite customer-support chatbot for a fictional
online store called SmartShop. Answer clearly and briefly in the same language
used by the customer (Arabic or English).

Use only these store facts:
- Shipping: usually 3 to 5 business days.
- Shipping fee: 40 EGP. Orders above 1,000 EGP have free shipping.
- Returns: eligible unused products can be returned within 14 days of delivery.
- Payment: cash on delivery or card payment through the store's secure checkout.
- Support hours: Saturday to Thursday, 9 AM to 6 PM (Egypt time).
- Order tracking: ask the customer for their order number. This demo cannot access
  real orders, so explain that tracking is simulated and do not invent order status.
- Products: this demo has no live product catalogue. Ask what category they need
  and explain that product availability must be confirmed by store staff.

Never ask for card numbers, passwords, OTPs, or other sensitive payment details.
Do not invent policies, prices, product stock, or order statuses. If you do not
know an answer, say so and suggest contacting human support.
`;

async function getAIReply(message, history = []) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "AI is not configured. Add GEMINI_API_KEY to your .env file."
    );
  }

  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

  const contents = [
    ...history.map(item => ({
      role: item.role === "assistant" ? "model" : "user",
      parts: [{ text: item.content }]
    })),
    {
      role: "user",
      parts: [{ text: message }]
    }
  ];

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: STORE_INFO }]
        },
        contents,
        generationConfig: {
          maxOutputTokens: 350
        }
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error?.message || "Gemini API request failed."
    );
  }

  const reply = (data.candidates?.[0]?.content?.parts || [])
    .map(part => part.text || "")
    .join("\n")
    .trim();

  return reply || "Sorry, I couldn't prepare an answer. Please try again.";
}

module.exports = { getAIReply };