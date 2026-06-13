//1 deklarasi fungsi
// function tambah(nilaiA, nilaiB){
//    console.log(nilaiA + nilaiB) tanpa return
//    return nilaiA + nilaiB 
// }

//tambah(10,5) untuk tanpa return

// const hasilPertambahan = tambah(10, 5)

// console.log(hasilPertambahan)

//2
// function sayHi(nama){
//     return `hello ${nama}`
// }

// const namaRizal = sayHi(`rizal`)
// const namaNia = sayHi(`nia`)

// console.log(namaRizal)

//3
// function sayHi(nama){
//     return `hello ${nama}`
// }

// const greetingRizal = sayHi(`rizal`)
// const greetingNia = sayHi(`nia`)

// console.log(namaRizal)
// console.log(namaNia)


//4 (function ekspresi -> buat function di dalam variable)

// const perkalian = (nilaiA, nilaiB) => {
//     return nilaiA * nilaiB
// }  //versi singkat yang gabisa saat digunakan di deklarasi fungsi


// const perkalian =
// (nilaiA, nilaiB) => nilaiA * nilaiB;

// const hasilPerkalian = perkalian (2, 2);

// console.log(hasilPerkalian)


//5 function matematika, sisanya bebas

//1 penjumlahan
function tambah(nilaiA, nilaiB){
   return nilaiA + nilaiB
}
const hasilPertambahan = tambah(16, 4)
console.log(hasilPertambahan)

//2 pengurangan
function kurang(nilaiA, nilaiB){
   return nilaiA - nilaiB 
}
const hasilPengurangan = kurang(20, 6)

console.log(hasilPengurangan)

//3 pembagian

const pembagian =
(nilaiA, nilaiB) => nilaiA / nilaiB;

const hasilPembagian = pembagian (10, 10);

console.log(hasilPembagian)


//4 perkalian dengan angka 5
function kaliLima(nilaiA, nilaiB){
   return nilaiA * nilaiB * 5 
}
const hasilKaliLima = kaliLima(2, 3)

console.log(hasilKaliLima) 

//5 sisa bagi (modulus) dengan angka 5
function sisaBagiLima(nilai){
   return nilai % 5 
}
const hasilSisaBagi = sisaBagiLima(17)

console.log(hasilSisaBagi) 

//bebas
//1 menyapa dengan nama
function sapa(nama){
   console.log("Halo " + nama + ", selamat pagi!")
}
sapa("Nia")

//2 menggabungkan dua kalimat
function gabungKalimat(kataDepan, kataBelakang){
   return kataDepan + " " + kataBelakang
}
const hasilGabung = gabungKalimat("Saya suka", "belajar koding")
console.log(hasilGabung)

//3 mengecek panjang teks
const cekPanjangTeks = (teks) => teks.length;

const panjangTeks = cekPanjangTeks("JavaScript");

console.log(panjangTeks)

//4 mengubah ke huruf besar semua
function hurufBesar(teks){
   return teks.toUpperCase()
}
const hasilBesar = hurufBesar("belajar fungsi")

console.log(hasilBesar)

//5 memotong kalimat
const potongKalimat = (kalimat, jumlahKata) => kalimat.split(" ").slice(0, jumlahKata).join(" ");

const hasilPotong = potongKalimat("Saya sedang belajar membuat fungsi", 3);

console.log(hasilPotong)


