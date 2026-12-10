document.addEventListener('DOMContentLoaded', () => {

  /* ========================================================
     1. FILTROS INTERACTIVOS (Clasificación múltiple)
     ======================================================== */
  const chips = document.querySelectorAll('.chip, .big-option-card');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
    });
  });

  /* ========================================================
     2. SEGMENTO 1: Simulación Asistente de Ruta con IA
     ======================================================== */
  const btnAiRuta = document.getElementById('btn-ai-ruta');
  const feedbackRuta = document.getElementById('feedback-ruta');

  if (btnAiRuta && feedbackRuta) {
    btnAiRuta.addEventListener('click', () => {
      feedbackRuta.textContent = 'Analizando tu perfil con IA...';
      setTimeout(() => {
        feedbackRuta.textContent = '✔ Ruta actualizada: Si completas el módulo de Figma (4 h), tu compatibilidad subirá al 92%.';
      }, 600);
    });
  }

  /* ========================================================
     3. SEGMENTO 2: Simulación Explorador de Sectores con IA
     ======================================================== */
  const btnAiSector = document.getElementById('btn-ai-sector');
  const feedbackSector = document.getElementById('feedback-sector');

  if (btnAiSector && feedbackSector) {
    btnAiSector.addEventListener('click', () => {
      const origen = document.getElementById('sector-origen').selectedOptions[0].text;
      const habilidad = document.getElementById('habilidad-clave').selectedOptions[0].text;

      feedbackSector.textContent = 'Buscando sectores compatibles con IA...';
      setTimeout(() => {
        feedbackSector.textContent = `✔ IA encontró alta compatibilidad transfiriendo "${habilidad}" desde ${origen} hacia Tecnología y E-commerce.`;
      }, 600);
    });
  }

  /* ========================================================
     4. SEGMENTO 3: Asistente de Voz y Accesibilidad
     ======================================================== */
  const btnVoz = document.getElementById('btn-voz');
  const transcripcion = document.getElementById('transcripcion-voz');

  if (btnVoz && transcripcion) {
    let escuchando = false;

    btnVoz.addEventListener('click', () => {
      escuchando = !escuchando;
      btnVoz.classList.toggle('listening', escuchando);
      btnVoz.setAttribute('aria-pressed', escuchando);

      if (escuchando) {
        btnVoz.querySelector('.voice-text').textContent = 'Escuchando... (Presione para detener)';
        transcripcion.innerHTML = '<strong>Estado del micrófono:</strong> Escuchando su voz...';

        // Simulación de reconocimiento de voz tras 2 segundos
        setTimeout(() => {
          if (escuchando) {
            transcripcion.innerHTML = '<strong>Usted dijo:</strong> "Busco trabajo de ayudante de cocina en turno mañana cerca de mi casa." <br><strong>Asistente:</strong> Mostrando 1 trabajo cercano compatible abajo.';
            btnVoz.classList.remove('listening');
            btnVoz.querySelector('.voice-text').textContent = 'Presione aquí y hable';
            escuchando = false;
          }
        }, 2000);
      } else {
        btnVoz.querySelector('.voice-text').textContent = 'Presione aquí y hable';
        transcripcion.innerHTML = '<strong>Estado del micrófono:</strong> En espera. Presione el botón para comenzar.';
      }
    });
  }

  // Botón Agrandar letra (Diseño Inclusivo)
  const btnTextoGrande = document.getElementById('btn-texto-grande');
  if (btnTextoGrande) {
    btnTextoGrande.addEventListener('click', () => {
      document.body.classList.toggle('texto-grande');
      const activo = document.body.classList.contains('texto-grande');
      btnTextoGrande.textContent = activo ? 'Tamaño normal (A-)' : 'Agrandar letra (A+)';
    });
  }

  // Botón Escuchar instrucciones (Síntesis de voz del navegador)
  const btnLeer = document.getElementById('btn-leer-pantalla');
  if (btnLeer) {
    btnLeer.addEventListener('click', () => {
      const mensaje = 'Bienvenido al modo fácil. Presione el botón naranja del micrófono y diga qué trabajo busca.';
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const voz = new SpeechSynthesisUtterance(mensaje);
        voz.lang = 'es-PE';
        window.speechSynthesis.speak(voz);
      } else {
        alert(mensaje);
      }
    });
  }

  /* ========================================================
     5. FEEDBACK INMEDIATO EN BOTONES DE POSTULACIÓN
     ======================================================== */
  const actionButtons = document.querySelectorAll('.card-actions .btn-accent');
  actionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = '✔ Postulación enviada';
      btn.disabled = true;
      btn.style.opacity = '0.85';
    });
  });

});