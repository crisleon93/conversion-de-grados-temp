function convertirTemperatura() {
  let c = parseFloat(document.getElementById("centigrados").value);
  if (isNaN(c)) {
    document.getElementById("resultadoTemp").innerText = "Ingrese un valor válido";
    return;
  }
  let f = (c * 9 / 5) + 32;
  document.getElementById("resultadoTemp").innerText = f.toFixed(1) + " GF";
}

function convertirMedidas() {
  let cm = parseFloat(document.getElementById("centimetros").value);
  if (isNaN(cm)) {
    document.getElementById("resultadoMedida").innerText = "Ingrese un valor válido";
    return;
  }
  let m = cm / 100;
  document.getElementById("resultadoMedida").innerText = m.toFixed(2) + " M";
}
