let boton = document.getElementById("Enviar");

boton.addEventListener("click", function() {
  let puntaje = 0;

  if (document.getElementById("p1-3").checked) {
    puntaje++;
  }
  if (document.getElementById("p2-1").checked) {
    puntaje++;
  }
  if (document.getElementById("p3-2").checked) {
    puntaje++;
  }
  if (document.getElementById("p4-1").checked) {
    puntaje++;
  }
  if (document.getElementById("p5-1").checked) {
    puntaje++;
  }
  if (document.getElementById("p6-1").checked) {
    puntaje++;
  }
  if (document.getElementById("p7-4").checked) {
    puntaje++;
  }
  if (document.getElementById("p8-1").checked) {
    puntaje++;
  }
  if (document.getElementById("p9-2").checked) {
    puntaje++;
  }
  if (document.getElementById("p10-3").checked) {
    puntaje++;
  }


  localStorage.setItem("total", puntaje);
  alert("A continuación se verán los resultados");
  window.location.href = "../index/index2.html";
});