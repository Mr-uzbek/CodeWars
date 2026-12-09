# JavaScript o‘quv qaydlari

## 2026-12-09 — Boshlang‘ich kuzatuv

Codewars’dagi 8 kyu va 7 kyu papkalarida JavaScript mashqlari bor. Quyidagi mavzular mavjud kodda uchradi.

| Mavzu | Repodagi misollar |
| --- | --- |
| Funksiyalar, `return`, boolean va `if/else` | Convert boolean values to strings, Grasshopper Grade Book |
| Satrlar va massivlar | Convert a string to an array (`split`), Reverse words (`split`, `map`, `reverse`, `join`) |
| Massiv metodlari | Friend or Foe (`filter`), Reverse List Order (`reverse`), Find the stray number (`reduce`) |
| Sonlar va saralash | Descending Order (`sort`, `Number`), Find the smallest integer in the array (`Math.min` va `...`), You're a square! (`Math.sqrt`, `Number.isInteger`) |

Keyingi mashq uchun boshlang‘ich variant — `filter` yordamida buyurtmalar ro‘yxatidan belgilangan summaga teng yoki undan qimmat buyurtmalarni ajratish. Mashq natijasi ma’lum bo‘lgach, keyingi qaydni shu yerga qo‘shamiz.

## 2026-12-09 — `addLength` mashqi

- `"apple"` uchun `"apple 5"` kerakligini aniqladi va `split(" ")` natijasini massiv sifatida saqladi.
- Hozirgi urinishda `map()` ga funksiya berilmagan. Keyingi qadam — `map()` ichidagi funksiyaning `return` qiymati bilan `addLength` funksiyasining `return` qiymatini amalda tekshirish.

## 2026-12-09 — Codewars mashqlari

- Foydalanuvchi `addLength`, `between` va `nameShuffler` mashqlarini yakunlaganini aytdi. Suhbatda `map()` ichidagi va tashqi `return`, siklda `push()` bilan massiv yig‘ish hamda `join()` bilan massivdan satr hosil qilish ko‘rib chiqildi.
- Navbatdagi mashq — 0 dan `n` gacha bo‘lgan sonlarning kvadratlarida berilgan raqam necha marta uchrashini sanash.
- `nbDig` urinishida tashqi `for` kvadratlarni hisoblaydi, ichki `for...of` ularning belgilarini tekshiradi. Qolgan tuzatish — ikkala sikl uchun bitta `count` o‘zgaruvchisini tashqi sikldan oldin `0` bilan e’lon qilish.
- Foydalanuvchi `nbDig` tuzatilgach ishlaganini aytdi. Keyingi mashq — `welcome` funksiyasida kalit bo‘yicha qiymat topish va standart qiymatni qaytarish.
- Salomlashuv mashqida til juftliklari JavaScript obyektiga to‘g‘ri o‘tkazildi. Keyingi qadam — `typeof` bilan qiymat turini tekshirish va `Object.hasOwn()` bilan kalit mavjudligini tekshirish orasidagi farqni qo‘llash, so‘ng standart salomlashuvni `return` qilish.
