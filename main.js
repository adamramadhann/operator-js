// 🟢 TIPE DATA PRIMITIF
let namaUsaha = "Toko Sembako Bahagia"; // string (teks)
let jumlahPelanggan = 120;              // number (bilangan bulat)
let hargaBarang = 15.75;                // number (bilangan desimal)

console.log("Nama usaha:", namaUsaha);
console.log("Jumlah pelanggan:", jumlahPelanggan);
console.log("Harga barang:", hargaBarang);


// 🟣 TIPE DATA NON-PRIMITIF
// Array → menyimpan banyak data dalam satu variabel
const listBarang = ["Beras", "Gula", "Minyak Goreng"];

// Object → menyimpan data dalam bentuk pasangan key dan value
const detailBarang = {
  nama: "Beras Premium",
  satuan: "Kilogram",
  harga: 15000,
};

console.log("Nasi terbuat dari:", listBarang[0]);
console.log("Satuan beras adalah:", detailBarang.satuan);


// 🔢 OPERATOR ARITMATIKA
let angka1 = 5;
let angka2 = 10;

// Penjumlahan
let pertambahan = angka1 + angka2;
console.log(`Pertambahan angka ${angka1} dan ${angka2} adalah ${pertambahan}`);

// Modulus → sisa hasil bagi
let modulus = angka2 % angka1;
console.log(`Hasil modulus dari ${angka2} dan ${angka1} adalah ${modulus}`);

// Eksponen → pangkat
let eksponen = angka1 ** 2; // 5² = 25
console.log(`Hasil eksponen (pangkat kuadrat) dari ${angka1} adalah ${eksponen}`);


// 🧮 OPERATOR PENUGASAN (ASSIGNMENT)
let angkaPenugasan = 3;

angkaPenugasan = 4; // mengganti nilai
console.log(`Nilai saat ini: ${angkaPenugasan}`);

// Penugasan penjumlahan
angkaPenugasan += 6; // 4 + 6 = 10
console.log(`Setelah penjumlahan: ${angkaPenugasan}`);

// Penugasan pengurangan
angkaPenugasan -= 2; // 10 - 2 = 8
console.log(`Setelah pengurangan: ${angkaPenugasan}`);

// Penugasan pembagian
angkaPenugasan /= 2; // 8 / 2 = 4
console.log(`Setelah pembagian: ${angkaPenugasan}`);

// Penugasan eksponen (pangkat)
angkaPenugasan **= 2; // 4² = 16
console.log(`Setelah pangkat kuadrat: ${angkaPenugasan}`);

// Penugasan modulus
angkaPenugasan %= 10; // 16 % 10 = 6
console.log(`Setelah modulus: ${angkaPenugasan}`);

// Penugasan perkalian
angkaPenugasan *= 10; // 6 × 10 = 60
console.log(`Setelah perkalian: ${angkaPenugasan}`);


// 🧩 OPERASI STRING
let a = "ayam";
let b = "jago";

// Penggabungan string
let hasilOperasiString = a + b; // "ayamjago"
console.log("Gabungan tanpa spasi:", hasilOperasiString);

// Menambahkan spasi
hasilOperasiString = a + " " + b; // "ayam jago"
console.log("Gabungan dengan spasi:", hasilOperasiString);


// 💬 TEMPLATE LITERAL
let kegiatan = "belajar";
kegiatan = "main game";

const description = `Kegiatan saya adalah ${kegiatan}`;
console.log(description);


// ❓ OPERATOR KONDISIONAL (TERNARY)
let umur = 20;
let deskripsiKondisional = (umur > 17) ? "Sudah remaja" : "Masih bocah bau kencur";
console.log(deskripsiKondisional);


// ⚖️ OPERATOR PERBANDINGAN
// Menghasilkan nilai boolean (true / false)

let hasilPerbandingan = 5 == "5"; // true → hanya membandingkan nilai
console.log("5 == '5' →", hasilPerbandingan);

hasilPerbandingan = 5 === "5"; // false → membandingkan nilai dan tipe data
console.log("5 === '5' →", hasilPerbandingan);

hasilPerbandingan = 3 != "3"; // false → karena nilainya sama
console.log("3 != '3' →", hasilPerbandingan);

hasilPerbandingan = 3 !== "3"; // true → tipe datanya berbeda
console.log("3 !== '3' →", hasilPerbandingan);


// 🧠 OPERATOR LOGIKA
// Digunakan untuk menggabungkan beberapa kondisi perbandingan

let hasilPerbandinganLogika = (3 > 2) && (5 < 6); 
// true && true → hasilnya true
console.log("Hasil logika AND:", hasilPerbandinganLogika);

hasilPerbandinganLogika = (3 == 3) || (9 !== "9"); 
// true || true → hasilnya true
console.log("Hasil logika OR:", hasilPerbandinganLogika);

hasilPerbandinganLogika = !(5 > 3); 
// !(true) → false
console.log("Hasil logika NOT:", hasilPerbandinganLogika);


// ✅ OPERATOR KONDISIONAL (TERNARY)
// Operator ternary digunakan untuk membuat percabangan singkat (pengganti if/else)

// Contoh: jika kondisi benar → ambil nilai setelah tanda "?", 
// jika salah → ambil nilai setelah tanda ":"

let nilai = 80;

// Mengecek apakah nilai lebih besar dari 90
// Karena 80 tidak lebih besar dari 90, maka hasilnya akan mengambil bagian "else"
let hasilKondisional = (nilai > 90)
  ? "Nilai lebih besar dari 90"   // kondisi true
  : "Nilai tidak lebih besar dari 90"; // kondisi false

console.log(hasilKondisional);
