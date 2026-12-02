const inputLitri = document.getElementById("litri");
const inputKm = document.getElementById("km");
const eroareLitri = document.getElementById("eroare-litri");
const eroareKm = document.getElementById("eroare-km");
const rezultat = document.getElementById("rezultat");
const consumText = document.getElementById("consum");
const verdictText = document.getElementById("verdict");

function arataEroare(input, mesaj) {
  input.classList.add("error");
  mesaj.style.display = "block";
}
function ascundeEroare(input, mesaj) {
  input.classList.remove("error");
  mesaj.style.display = "none";
}
document.getElementById("calculeaza").addEventListener("click", function () {
  const litri = parseFloat(inputLitri.value);
  const km = parseFloat(inputKm.value);
  let ok = true;
  if (isNaN(litri) || litri < 1 || litri > 200) {
    arataEroare(inputLitri, eroareLitri);
    ok = false;
  } else {
    ascundeEroare(inputLitri, eroareLitri);
  }
  if (isNaN(km) || km < 10 || km > 5000) {
    arataEroare(inputKm, eroareKm);
    ok = false;
  } else {
    ascundeEroare(inputKm, eroareKm);
  }
  if (!ok) {
    rezultat.style.display = "none";
    return;
  }
  });
  