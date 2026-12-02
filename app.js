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
  const valoare = litri / km * 100;
  const consum = valoare.toFixed(1);
  rezultat.classList.remove("mic", "normal", "mare");
  let verdict;
  if (valoare < 6) {
    verdict = "Consum mic";
    rezultat.classList.add("mic");
  } else if (valoare < 9) {
    verdict = "Consum normal";
    rezultat.classList.add("normal");
  } else {
    verdict = "Consum mare: veniți la service";
    rezultat.classList.add("mare");
  }
  consumText.textContent = "Consum: " + consum + " litri la 100 km";
  verdictText.textContent = verdict;
  rezultat.style.display = "block";
});
document.getElementById("sterge").addEventListener("click", function () {
  inputLitri.value = "";
  inputKm.value = "";
  ascundeEroare(inputLitri, eroareLitri);
  ascundeEroare(inputKm, eroareKm);
  rezultat.style.display = "none";
  });