// api/notify.js
// Bu fayl serverda ishlaydi, bot tokeni hech qachon brauzerga chiqmaydi.

export default async function handler(req, res) {
  // Faqat POST so'rovlarga ruxsat
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, phone, level } = req.body;

  // Oddiy validatsiya
  if (!name || !phone) {
    return res.status(400).json({ error: 'Ism va telefon raqam kerak' });
  }

  // Environment variable'lardan o'qiladi (Vercel dashboard'da sozlanadi)
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

  if (!BOT_TOKEN || !CHAT_ID) {
    return res.status(500).json({ error: 'Server sozlanmagan' });
  }

  const text =
    `📩 Yangi ro'yxatdan o'tish!\n\n` +
    `👤 Ism: ${name}\n` +
    `📞 Telefon: ${phone}\n` +
    `🎓 Daraja: ${level || 'Ko\'rsatilmagan'}\n` +
    `🕒 Vaqt: ${new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' })}`;

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: text,
      }),
    });

    const tgData = await tgRes.json();

    if (!tgData.ok) {
      console.error('Telegram error:', tgData);
      return res.status(500).json({ error: 'Telegramga yuborib bo\'lmadi' });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Server error:', err);
    return res.status(500).json({ error: 'Server xatosi' });
  }
}
