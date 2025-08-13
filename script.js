let step = 1;

// Şifrelenmiş kodlar (siteye gösterilecek)
const kodlar = [
  "EDVOLBRUXC",          // 1. adım: Başlıyoruz (Sezar)
  "TGVzbi1qOGo3cg==",   // 2. adım: Kanal ismi (Base64)
  "YVZQBA",             // 3. adım: Limon Sözü (ROT13 örnek)
  "4B 55 52 42 41 47 41",    // 4. adım: Kurbağa (ROT13 veya başka)
  "01001111 01011001 01010101 01001110 00100000 01010011 01001111 01001110 01010101", // 5. adım: Oyun Sonu (Binary)
  "Son adım için link burda!" // 6. adım: Link
];

// Kullanıcının çözmesi gereken cevaplar
const cevaplar = [
  "Basliyoruz",
  "Give Link",
  "Limon",
  "Kurbaga",
  "Oyun Sonu",
  "Son Link"  // 6. adımın doğru cevabı
];

// İlk kodu göster
document.getElementById("kod").textContent = kodlar[0];

document.getElementById("gonder").addEventListener("click", function() {
  let cevap = document.getElementById("cevap").value.trim();

  if (cevap.toLowerCase() === cevaplar[step - 1].toLowerCase()) {
    alert("Doğru! Devam ediyorsun.");
    step++;
    document.getElementById("cevap").value = "";

    if (step <= kodlar.length) {
      document.getElementById("kod").textContent = kodlar[step - 1];
      document.getElementById("adim").innerHTML = `${step}. adım: Kod halini çöz ve yaz.`;

      // 6. adımda link ver
      if(step === 6){
        document.getElementById("kod").innerHTML = `<a href="https://youtube.com/shorts/KBW3IiZF2ck?si=Qf4qJcB_m5ipZAjJ" target="_blank">Tıkla ve son videoyu izle!</a>`;
      }

    } else {
      document.getElementById("kod").textContent = "";
      document.getElementById("adim").innerHTML = "Tebrikler! Tüm adımları tamamladınız 🎉";
    }
  } else {
    alert("Yanlış! Tekrar deneyin.");
  }
});
