# Bilimyo'l — Vercel'ga joylashtirish (deploy) yo'riqnomasi

## 1. Loyihani GitHub'ga yuklash
1. github.com'da yangi repository yarating (masalan `bilimyol`)
2. Shu papkadagi barcha fayllarni (`index.html`, `api/notify.js`, `vercel.json`) o'sha repoga yuklang

## 2. Vercel'ga ulash
1. https://vercel.com ga kirib, GitHub orqali ro'yxatdan o'ting (bepul)
2. "Add New Project" tugmasini bosing
3. GitHub repongizni tanlang va "Import" qiling
4. "Deploy" tugmasini bosing — birinchi marta xato chiqishi mumkin, bu normal (token hali yo'q)

## 3. Bot tokenini xavfsiz saqlash (ENG MUHIM QADAM)
1. Vercel loyihangiz sahifasida **Settings → Environment Variables** ga o'ting
2. Quyidagi ikkita o'zgaruvchini qo'shing:

   | Name | Value |
   |------|-------|
   | `TELEGRAM_BOT_TOKEN` | `8813310918:AAEPKnYD400ofK1K5S-GDlV6MEzXYlpftFM` |
   | `TELEGRAM_CHAT_ID` | `7392980329` |

3. Har ikkalasini ham saqlang (Save)
4. **Deployments** bo'limiga qaytib, oxirgi deploy'ni "Redeploy" qiling (token ishlashi uchun shart)

## 4. Tayyor!
Endi saytingiz `https://your-project-name.vercel.app` manzilida ishlaydi.
Forma to'ldirilganda, xabar avtomatik Telegram botingizga (sizning shaxsiy chatingizga) keladi.

---

### Muhim eslatma
Bot tokenini hech qachon ochiq joyga (masalan GitHub'da ommaviy repo, frontend kodida) qo'ymang —
faqat Vercel Environment Variables ichida saqlang, chunki u yerda xavfsiz turadi va kodga chiqmaydi.

### Agar muammo chiqsa
- Forma "Xatolik yuz berdi" desa — Environment Variables to'g'ri kiritilganini va Redeploy qilinganini tekshiring
- Vercel'dagi **Deployments → [oxirgi deploy] → Functions → api/notify** bo'limidan xato loglarini ko'rishingiz mumkin
