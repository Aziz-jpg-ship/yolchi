# Yo'lchi — sayohat rejalashtiruvchi

O'zbekiston bo'ylab sayohat rejasini tuzish uchun oddiy sayt (HTML, CSS, JavaScript).

## Imkoniyatlar
- 8 ta joy: qidiruv, tur bo'yicha filtr, narx bo'yicha tartiblash
- Rejaga qo'shish, kunlarni o'zgartirish, xarajatni avtomatik hisoblash
- Byudjet kiritish: qancha qolgani yoki oshib ketgani ko'rsatiladi
- Rejani nusxalash, tungi rejim
- Reja brauzerda (localStorage) saqlanadi

## Ishga tushirish
Oddiy usul: `index.html` faylini brauzerda oching (zipni avval chiqarib oling).

Docker bilan:
```
docker compose up --build
```
So'ng brauzerda http://localhost:8080 manzilini oching.

## Fayllar
- `index.html` — sahifa tuzilmasi
- `style.css` — dizayn
- `app.js` — joylar ro'yxati va barcha funksiyalar
- `images/` — joylar rasmlari (SVG)
- `Dockerfile`, `compose.yaml`, `nginx.conf`, `.dockerignore` — Docker sozlamalari

## Qo'shimcha imkoniyatlar (yangi versiya)
- "Batafsil" oynasi: ko'rish kerak joylar, qachon va qanday borish, maslahat
- Fasl bo'yicha filtr, "Menga qaysi joy mos?" bo'limi va ko'p so'raladigan savollar
- Rejada joylarni ↑↓ bilan tartiblash, kunlar bo'yicha yo'l, byudjet chizig'i
- Xabarlar (toast), rejani tozalashda tasdiq, matnni nusxalash
