// ====================================
// ============ 1-masala ==============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali bir son kiritadi. Agar son 10 ga teng bo'lsa, "To'g'ri son!" deb alert chiqaring, aks holda "Boshqa son kiritdingiz!" deb alert chiqaring.


// Tushuntirish
// 10 вЂ“ sehrli son! рџЋ‰ Foydalanuvchi 10 kiritadimi yoki yoвЂ™qmi, tekshiramiz. == bilan tenglikni sinab koвЂ™ring.

// Input: 10
// Output: alert("To'g'ri son!")
// Input: 7
// Output: alert("Boshqa son kiritdingiz!")

// Qani bir kod yozingchi рџ‘Ђ


// let number = +prompt("Son kiriting!")
// if (number == 10) {
//     alert("Тугри сон")

// } else {
//     alert("Бошка сон киритдинг")
// }

// ====================================
// ============ 2-masala ==============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali "ha" yoki "yo'q" deb kiritadi. Agar "ha" kiritilgan bo'lsa, "Ruxsat bor!" deb alert chiqaring, aks holda "Ruxsat yo'q!" deb alert chiqaring.

// Tushuntirish
// Xuddi ota-onangdan ruxsat soвЂ™ragandek! рџ„ "ha" desa, yashaymiz, "yoвЂ™q" desa, xafa boвЂ™lamiz. Stringlarni === bilan tekshir.

// Input: "ha"
// Output: alert("Ruxsat bor!")
// Input: "yo'q"
// Output: alert("Ruxsat yo'q!")

// Qani bir kod yozingchi рџ‘Ђlet answer = prompt("Yes or no?")
// let answer = prompt("Yes or no?")
// if (answer == "Yes") {
//     alert("Рухсат бор")
// } else {
//     alert("Рухсат йук")
// }


// ====================================
// ============ 3-masala ==============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali bir son kiritadi. Agar son 0 dan katta va 100 dan kichik bo'lsa, "Yaxshi diapazon!" deb alert chiqaring, aks holda "Diapazon tashqarisida!" deb alert chiqaring.

// Tushuntirish
// Bu xuddi termometr oвЂ™qishdek! рџЊЎпёЏ 0 va 100 oraligвЂ™ida boвЂ™lsa, hamma narsa zoвЂ™r, aks holda muammo! && operatorini sinab koвЂ™ramiz.

// Input: 50
// Output: alert("Yaxshi diapazon!")
// Input: 150
// Output: alert("Diapazon tashqarisida!")

// Qani bir kod yozingchi рџ‘Ђ


// let number = +prompt("Son kiriting!")
// if (number > 0 && number < 100) {
//     alert("Яхши диапазон")
// } else {
//     alert("Диапазон ташкарисида")
// }

// ====================================
// ============ 4-masala ==============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali bir so'z kiritadi. Agar so'z uzunligi 5 dan katta bo'lsa, "Uzoq so'z!" deb alert chiqaring, aks holda "Qisqa so'z!" deb alert chiqaring.

// Tushuntirish
// SoвЂ™zlarning uzunligini oвЂ™lchaymiz! рџ“Џ Agar soвЂ™z uzun boвЂ™lsa, faxrlanamiz, qisqa boвЂ™lsa, qisqartirib yubormaymiz! length va > ishlatamiz.

// Input: "salom"
// Output: alert("Qisqa so'z!")
// Input: "javascript"
// Output: alert("Uzoq so'z!")

// Qani bir kod yozingchi рџ‘Ђ

// let text = prompt("Суз киритинг!")
// if (text.length >= 5) {
//     alert("Узун суз")
// } else {
//     alert("Киска суз")
// }

// ====================================
// ============ 6-masala ==============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali bir son kiritadi. Agar son 0 bo'lsa, "Nol kiritdingiz!" deb alert chiqaring, aks holda "Nol emas!" deb alert chiqaring.

// Tushuntirish
// Nol вЂ“ bu xuddi boвЂ™sh choвЂ™ntakdek! рџ… Uni alohida tekshirish kerak. === bilan aniq tenglikni sinab koвЂ™ramiz.

// Input: 0
// Output: alert("Nol kiritdingiz!")
// Input: 5
// Output: alert("Nol emas!")

// Qani bir kod yozingchi рџ‘Ђ

// let number = +prompt("Сон киритинг!")
// if (number == 0) {
//     alert("Ноль киритдингиз")
// } else {
//     alert("Ноль эмас")
// }

// ====================================
// ============ 7-masala =============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali bir so'z kiritadi. Agar so'z "salom" bo'lsa, "Salom, dunyo!" deb alert chiqaring, aks holda "Boshqa so'z kiritdingiz!" deb alert chiqaring.

// Tushuntirish
// "Salom" desa, dunyoni quchoqlaymiz! рџЊЌ Aks holda, biroz xafa boвЂ™lamiz. === bilan soвЂ™zni aniq tekshir.

// Input: "salom"
// Output: alert("Salom, dunyo!")
// Input: "hello"
// Output: alert("Boshqa so'z kiritdingiz!")

// Qani bir kod yozingchi рџ‘Ђ

// let word = prompt("Суз киритинг!")
// if (word == ("Salom")) {
//     alert("Салом Дунё!")
// } else {
//     alert("Бошка суз киритдингиз!")
// }


// ====================================
// ============ 8-masala =============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali ikkita son kiritadi. Agar birinchi son ikkinchisidan katta bo'lsa, "Birinchi son katta!" deb alert chiqaring, aks holda "Ikkichi son katta yoki teng!" deb alert chiqaring.

// Tushuntirish
// Sonlar oвЂ™rtasida musobaqa! рџЏ† Birinchi son ikkinchisini yengadimi, yoki yoвЂ™qmi? > bilan solishtiramiz.

// Input: 10, 5
// Output: alert("Birinchi son katta!")
// Input: 3, 7
// Output: alert("Ikkichi son katta yoki teng!")

// Qani bir kod yozingchi рџ‘Ђ

// let number1 = +prompt("Биринчи сонни киритинг!")
// let number2 = +prompt("Иккинчи сонни киритинг!")
// if (number1 > number2) {
//     alert("Биринчи сон катта!")
// } else {
//     alert("Иккинчи сон катта ёки тенг!")
// }

// ====================================
// ============ 9-masala =============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali yoshini va ismini kiritadi. Agar yosh 18 dan katta va ism "Ali" bo'lsa, "Xush kelibsiz, Ali!" deb alert chiqaring, aks holda "Kirish taqiqlanadi!" deb alert chiqaring.

// Tushuntirish
// Bu xuddi VIP klubga kirishdek! рџЋ Faqat Ali va 18+ yoshdagilar uchun. && operatorini sinab koвЂ™ramiz.

// Input: 20, "Ali"
// Output: alert("Xush kelibsiz, Ali!")
// Input: 15, "Vali"
// Output: alert("Kirish taqiqlanadi!")

// Qani bir kod yozingchi рџ‘Ђ


// let age = +prompt("Ёшингизни киритинг: ", 18)
// let name = prompt("Исмингизни киритинг: ", "Али")

// if(age >=18 && name == "Али") {
//     alert("Хуш келибсиз, Али!")
// }
// else {
//     alert("Кириш такикланади!")
// }
