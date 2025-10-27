document.getElementById("btnVerificar").addEventListener("click", () => {
  let correctas = 0;
  const preguntas = document.querySelectorAll(".pregunta");
  let todasContestadas = true;

  // Verificar si todas las preguntas tienen respuesta
  preguntas.forEach(preg => {
    const seleccion = preg.querySelector("input[type='radio']:checked");
    if (!seleccion) {
      todasContestadas = false;
    }
  });

  // Si hay preguntas sin contestar, mostrar alerta y salir sin marcar nada
  if (!todasContestadas) {
    alert("⚠️ Por favor, responde todas las preguntas antes de revisar tu puntaje.");
    return; // No continúa con la corrección
  }

  // Si todas están respondidas, ahora sí revisar respuestas
  preguntas.forEach(preg => {
    const correcta = preg.getAttribute("data-correcta");
    const seleccion = preg.querySelector("input[type='radio']:checked");

    preg.classList.remove("correcta", "incorrecta");

    if (seleccion.value === correcta) {
      correctas++;
      preg.classList.add("correcta");
    } else {
      preg.classList.add("incorrecta");
    }
  });

  // Mostrar puntaje
  alert(`✅ Tu puntaje: ${correctas} / ${preguntas.length}`);
});

document.getElementById("btnReiniciar").addEventListener("click", () => {
  const radios = document.querySelectorAll("input[type='radio']");
  radios.forEach(r => r.checked = false);

  const preguntas = document.querySelectorAll(".pregunta");
  preguntas.forEach(p => p.classList.remove("correcta", "incorrecta"));

  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("btnReiniciar").addEventListener("click", () => {
  const radios = document.querySelectorAll("input[type='radio']");
  radios.forEach(r => r.checked = false);

  const preguntas = document.querySelectorAll(".pregunta");
  preguntas.forEach(p => p.classList.remove("correcta", "incorrecta", "sin-contestar"));

  const mensaje = document.getElementById("mensaje");
  mensaje.classList.add("oculto");

  window.scrollTo({ top: 0, behavior: "smooth" });
});
