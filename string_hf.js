// 4. Olvass be egy mondatot és egy szót! Írasd ki, hogy a szó szerepel-e a mondatban!

const mondat = prompt("Adj meg egy mondatot:");
const szo = prompt("Adj meg egy szót:");

const benneVan = mondat.toLowerCase().includes(szo.toLowerCase());

if (benneVan)
{
  console.log("A szó szerepel a mondatban.");
} else 
{
  console.log("A szó nem szerepel a mondatban.");
}



//5. A beolvasott mondatról döntsd el, hogy az visszafelé is ugyanazt jelenti-e! (Az ”Indul
//a görög aludni”, vagy a ”Géza kék az ég” visszafelé olvasva is ugyanazt jelenti.) Ügyelj
//a mondatvégi írásjelekre, mivel azok a mondat elején nem szerepelnek.


const mondat2 = prompt("Adj meg egy mondatot:");

let tiszta = mondat2.toLowerCase();
tiszta = tiszta.split(" ").join("");

tiszta = tiszta.split(".").join("");
tiszta = tiszta.split(",").join("");
tiszta = tiszta.split("!").join("");
tiszta = tiszta.split("?").join("");

let forditott = "";
for (let i = tiszta.length - 1; i >= 0; i--) {
  forditott += tiszta[i];
}

if (tiszta === forditott) {
  console.log("ugyanaz.");
} else {
  console.log("Nem ugyan az");
}