// 1. Daftar mata uang
const CURRENCIES = [
  { code: "USD", name: "US Dollar",        cc: "us" },
  { code: "IDR", name: "Rupiah",           cc: "id" },
  { code: "EUR", name: "Euro",             cc: "eu" },
  { code: "JPY", name: "Yen Jepang",       cc: "jp" },
  { code: "GBP", name: "Pound Sterling",   cc: "gb" },
  { code: "SGD", name: "Dolar Singapura",  cc: "sg" },
  { code: "MYR", name: "Ringgit Malaysia", cc: "my" },
  { code: "AUD", name: "Dolar Australia",  cc: "au" },
  { code: "SAR", name: "Riyal Saudi",      cc: "sa" },
  { code: "CNY", name: "Yuan China",       cc: "cn" }
];

// 2. Rate cadangan (dipakai kalau API gagal / offline), dibandingkan dengan 1 USD
const FALLBACK = {
  USD: 1,
  IDR: 15600,
  EUR: 0.92,
  JPY: 150,
  GBP: 0.79,
  SGD: 1.34,
  MYR: 4.7,
  AUD: 1.52,
  SAR: 3.75,
  CNY: 7.2
};

// Rate yang dipakai aplikasi, awalnya salinan dari cadangan
let rates = { ...FALLBACK };

// 3. Ambil semua elemen HTML
const fromSelect  = document.getElementById("from");
const toSelect    = document.getElementById("to");
const amountInput = document.getElementById("amount");
const resultEl    = document.getElementById("result");
const rateEl      = document.getElementById("rate");
const flagFrom    = document.getElementById("flagFrom");
const flagTo      = document.getElementById("flagTo");
const swapBtn     = document.getElementById("swap");
const statusEl    = document.getElementById("status");

// 4. Isi dropdown
CURRENCIES.forEach(function (c) {
  fromSelect.add(new Option(c.code + " - " + c.name, c.code));
  toSelect.add(new Option(c.code + " - " + c.name, c.code));
});

// 5. Pilihan awal
fromSelect.value = "USD";
toSelect.value = "IDR";

// 6. Alamat gambar bendera
function flagUrl(code) {
  const currency = CURRENCIES.find(function (c) {
    return c.code === code;
  });
  return "https://flagcdn.com/w40/" + currency.cc + ".png";
}

// 7. Hitung dan tampilkan hasil
// Format konsisten (id-ID):
//   - hasil: selalu 2 desimal, mis. "IDR 1.809.898,07"
//   - rate: selalu 4 desimal, mis. "1 USD = 18.098,9807 IDR"
function convert() {
  const from = fromSelect.value;
  const to   = toSelect.value;
  const amount = parseFloat(amountInput.value) || 0;

  flagFrom.src = flagUrl(from);
  flagTo.src   = flagUrl(to);

  const rate = rates[to] / rates[from];
  const hasil = amount * rate;

  resultEl.textContent = to + " " + hasil.toLocaleString("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  rateEl.textContent = "1 " + from + " = " + rate.toLocaleString("id-ID", {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4
  }) + " " + to;
}

// 8. Jalankan convert() saat user mengubah sesuatu
amountInput.addEventListener("input", convert);
fromSelect.addEventListener("change", convert);
toSelect.addEventListener("change", convert);

// 9. Tombol swap
swapBtn.addEventListener("click", function () {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
  convert();
});

// Ambil rate terbaru dari API (gratis, tanpa key)
// https://open.er-api.com/v6/latest/USD
async function loadRates() {
  statusEl.textContent = "Memuat rate terbaru...";

  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!response.ok) throw new Error("Gagal: " + response.status);

    const data = await response.json();

    CURRENCIES.forEach(function (c) {
      if (data.rates[c.code]) {
        rates[c.code] = data.rates[c.code];
      }
    });

    statusEl.textContent = "Rate real-time, diperbarui " + new Date().toLocaleTimeString("id-ID");
  } catch (error) {
    // Offline / API gagal: tetap bisa dipakai dengan rate cadangan
    rates = { ...FALLBACK };
    statusEl.textContent = "Gagal ambil rate terbaru, memakai rate perkiraan.";
  }

  convert();
}

// 11. Tombol perbarui rate
document.getElementById("refresh").addEventListener("click", loadRates);

// 10. Jalankan sekali saat halaman dibuka
convert();
loadRates();

// 12. Daftarkan Service Worker (PWA / offline) — hanya kalau browser mendukung.
// Di dalam Capacitor (WebView Android) pendaftaran ini aman diabaikan
// kalau tidak didukung; aplikasi tetap jalan normal.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {
      // Abaikan: tanpa service worker pun aplikasi tetap berfungsi,
      // hanya saja tidak ada cache offline dari service worker.
    });
  });
}
