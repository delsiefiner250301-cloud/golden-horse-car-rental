exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");

    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    const text =
      `🚗 New Booking!\n\n` +
      `👤 Name: ${body.name}\n` +
      `📞 Phone: ${body.phone}\n` +
      `📍 Pickup: ${body.pickup}\n` +
      `📅 Pickup Date: ${body.pickup_date}\n` +
      `📅 Return Date: ${body.return_date}\n` +
      `🚘 Car: ${body.car_type}\n` +
      `📝 Note: ${body.note || "-"}`;

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
      }),
    });

    if (!res.ok) throw new Error("Telegram API failed");

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ ok: false, error: err.message }) };
  }
};
