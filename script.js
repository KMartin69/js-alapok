"use strict";
// console.log("Sikeres összekötés ✅");

// // alapvető operátorok
// const now = 2026;
// const eletkorDavid = now - 2009
// const eletkorTalaber =now - 2009

// console.log(eletkorDavid)
// console.log(eletkorTalaber)
// console.log(eletkorDavid * 2, eletkorTalaber / 10, 2**3)

// const vezeteknev = "Bellai"
// const keresztnev = "Talabér"
// console.log(vezeteknev + keresztnev)
// console.log(vezeteknev + " " + keresztnev)

// let x = 10 + 5;

// // x = x + 10

// x += 10;
// x*=4

// x++;
// x--;
// console.log(x)

// console.log(eletkorDavid >= eletkorTalaber)

// const keresztnev = "Balázs";
// const foglalkozásSzeretne = "Kezdő programozó";

// const foglalkozasjelenleg = "Kezdő kábeldugdosó";
// const SzuletesiEv = 2009;
// const ev = 2026;

// const balazs =
//   keresztnev +
//   " Vagyok, " +
//   (ev - SzuletesiEv) +
//   " éves " +
//   foglalkozásSzeretne +
//   " szeretnek lenni!";
// console.log(balazs)

// const bekertev = "1991";
// console.log(bekertev + 18);

// const SzuletesiEv = Number(bekertev);
// console.log(SzuletesiEv + 18);

// console.log(Number("Talabér"));
// console.log(typeof SzuletesiEv);

// console.log("Én " + 23 + " éves vagyok");

// console.log("23" - "10" - 3);
// console.log("Talabér"-"Olivér")

// console.log("23" * "2");
// console.log("24" / "2");

// console.log(Boolean(1));
// console.log(Boolean(undefined));
// console.log(Boolean({}));
// console.log(Boolean(""));
// console.log(Boolean(Number("Talabér")));

// const kor = 18;

// if (kor === 18) console.log("Most lettél nagykorú!");
// console.log(18===18)
// console.log(18==18)
// console.log(18==="18")
// console.log(18=="18")

// const kedvenc = Number(prompt("Mi a kedvenc számod?"));
// console.log(kedvenc, typeof kedvenc);
// if (kedvenc === 23) {
//     console.log("A 23 egy nagyszerű szám!");
// } else if (kedvenc === 7){
//     console.log("A 7 is egy nagyszerű szám!");
// } else if (kedvenc === 27){
//     console.log("A 27 a legjobb szám!");
// } else{
//     console.log("Más számot választottál!");
// }
// if (kedvenc !== 27){
//     console.log("Miért nem a 27-et választottad?");
// }

// const age = 16;
// const a = age >= 20;
// const b = age < 20;

// console.log(a);
// console.log(b);

// logikai operatorok

// console.log(!a);
// console.log(a && b);
// console.log(a || b);
// console.log(!a && b);
// console.log(a && !b);

// const HasDriversLicense = true;
// const HasGoodVision = true;
// const IsTired = false;

// const shouldDrive = HasDriversLicense && HasGoodVision && !IsTired;

// if (shouldDrive) {
//     console.log("David is able to drive!");
// } else{
//     console.log("Someone else should drive...");
// }

// const day = "Hétfő";

// switch (day) {
//   case "Hétfő":
//     console.log("Ma van a hét első napja! Dupla TJ");
//     break;
//   case "Kedd":
//     console.log("Ma van a hét második napja! Dupla adatbázis");
//     break;
//   case "Szerda":
//     console.log("Ma van a hét harmadik napja! Fizika első");
//     break;
//   case "Csütörtök":
//     console.log("Ma van a hét negyedik napja! Dupla magyar");
//     break;
//   case "Péntek":
//     console.log("Kis szombat");
//     break;
//   case "Szombat":
//   case "Vasárnap":
//     console.log("Hétvége");
//     break;
//   default:
//     console.log("Nem érvényes nap!");
// }

// const age = 23;
// age >= 18
//   ? console.log("David can start drinking and driving 🚗")
//   : console.log("David is too young. Wait a few years ⏳");

//   const drink = age >= 18 ? "wine 🍷" : "water 💧";

//   console.log(drink);
// }
// const SzuletesiEv = 2002;
// if (SzuletesiEv > 2000){
//   let szazad=20;
// } else{
//   let szazad = 21;
//   console.log("${szazadban} században született")
// }

// let HasDriversLicense = false;
// const passtest = true;

// if (passtest){
//     HasDriversLicense = true
// }
// if (HasDriversLicense){
//   console.log("Vezethetek")
// }

// const interface = "Hangkártya";
// const private = 23;

// function logger() {
//   console.log("A nevem Talabér")
// }

// logger()
// logger()
// logger()

// function fruitProcessor(apples, oranges) {
// console.log(apples, oranges);
//   const juice = "gyümölcslé ${apples} db almábol ${oranges} db narancsbol";
//   return juice;
// }

// const applejuice = fruitProcessor(5, 0);
// console.log(applejuice);

// const appleorangejuice = fruitProcessor(2,4)
// console.log(appleorangejuice)
// console.log(calcAge3)
// Függvénydeklaráció
// function calcAge1(birthyear) {
//   return 2026 - birthyear;
// }

// const age1 = calcAge1(1999);
// console.log(age1);

// const calcAge2 = function (birthyear) {
//   return 2026 - birthyear;
// };
// const age2 = calcAge2(1999);
// console.log(age2);

// const calcAge3 = (birthyear) => 2026 - birthyear;
// const age3 = calcAge3(1999);
// console.log(age3);

// const yearsUntilRetirement = (birthyear) => {
//   const age = 2026 - birthyear;
//   const retirement = 65 - age;
//   return retirement;
// }
// console.log(yearsUntilRetirement(1999))

// console.log(NameAndYearsUntilRetirement(2009, "Talabér"));

// function MultiplyByFour(fruit) {
//   return fruit * 4;
// }

// function fruitProcessor(apples, oranges) {
//   const applePieces = MultiplyByFour(apples);
//   const orangePieces = MultiplyByFour(oranges);
//   const juice = `Gyümölcslé ${applePieces} almadarabból ${orangePieces} naracsdarabból.`;
//   return juice;
// }
// console.log(fruitProcessor(2, 3));

// const calcAge = function (birthyear) {
//   return 2026 - birthyear;
// };

// const NameAndYearsUntilRetirement = (birthyear, firstname) => {
//   const age = calcAge(birthyear);
//   const retirement = 65 - age;

//   if (retirement < 0) {
//     console.log(`${firstname} ${retirement} év mulva mehet nyugdijba`);
//     return retirement;
//   } else {
//     console.log(' ${firstname} már elérte a nyugdíjkorhatárt');
//     return -1;
//   }
// };
// console.log(NameAndYearsUntilRetirement(2009, "Talabér"));
// console.log(NameAndYearsUntilRetirement(1950, "David"));
// console.log(NameAndYearsUntilRetirement(1990, "Balázs"));

const friends = ["Tóbiás", "Tekla", "Talabér","Frédi","Balázs","Teofil", "Ungi Tamás TanárÚr"];
console.log(friends);

console.log(friends[0]);