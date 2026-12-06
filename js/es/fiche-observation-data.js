/* Fiche d'observation pistolet – contenu des trois fiches (10 m précision, 10 m fiche rapide, 25 m vitesse).
   type : "choix" (cases à cocher), "texte" (réponse libre), "temps" (durées en secondes) */
window.FO_FICHES = {
  "10m": {
    titre: "Pistola de precisión 10 m",
    sousTitre: "Pistola de precisión de pie",
    categories: [
      { nom: "Posición", items: [
        { l: "Aspecto general de la posición", o: ["Recto", "Arqueado", "Inclinado hacia atrás"] },
        { l: "Estilo de posición", o: ["De perfil", "7/8", "3/4"] },
        { l: "Separación de los pies", o: ["Media", "Ancho", "Estrecho"] },
        { l: "Equilibrio de la pelvis", o: ["En retroversión", "Equilibrado", "En anteversión"] },
        { l: "Ejes de pies, caderas, hombros", o: ["Apilado", "1 giro", "2 giros"] },
        { l: "Posición del hombro trasero", o: ["Bajo", "Alto"] },
        { l: "Posición del hombro delantero", o: ["Bajo", "Alto"] },
        { l: "La posición de la cabeza", o: ["Recto", "Inclinado", "Inclinado hacia atrás"] },
        { l: "Tomar el arma", o: ["Académico y aplicado", "Aproximado"] },
        { l: "Presión de la empuñadura", o: ["Intenso", "Firme", "Relajado"] },
        { l: "Bloqueo muñeca / brazo", o: ["Eje bajo", "Eje alto", "Ninguno"] },
        { l: "Posición del dedo en la cola del disparador", o: ["Académico", "Bajo", "Otro (precisar)"] },
        { l: "Estabilidad", o: ["Bien", "Balanceo del cuerpo", "Mueve el brazo", "Mueve el punto de mira"] }
      ]},
      { nom: "Puntería", items: [
        { l: "Asentamiento (pausa con el brazo arriba), pistola tranquila", o: ["No mucho", "Media", "Largo"] },
        { l: "La llegada al blanco", o: ["Directo (ataque)", "Desde arriba", "Regularidad del gesto"] },
        { l: "Tomar la línea de mira", o: ["Nada se mueve", "Movimiento de la cabeza", "Contracción de la muñeca"] }
      ]},
      { nom: "Disparo", items: [
        { l: "Recorrer el segundo tiempo", o: ["Abajo, a 45°", "Por arriba / en la bajada", "Por debajo"] },
        { l: "Acción del índice", o: ["Progresivo", "Nítido", "Acción-reacción"] },
        { l: "Reacción del arma en la salida", o: ["Sistemático", "A veces", "Ninguno"] }
      ]},
      { nom: "Coordinación", items: [
        { l: "Coordinación disparo-puntería", o: ["0 a 5 segundos", "6 a 9 segundos", "10 segundos o más"] },
        { l: "Seguimiento en la salida y después", o: ["Sí", "A medio camino", "No"] }
      ]},
      { nom: "Táctica", items: [
        { l: "Organización del puesto (lata de balines, destornillador, botella de agua…)", o: ["Bien", "Un poco", "Ninguno"] },
        { l: "Calentamiento físico y específico", o: ["Sí", "No"] },
        { l: "Pausas durante la sesión o el match", t: "texte" },
        { l: "Respeto de las reglas de seguridad (orientación del arma, bandera…)", t: "texte" }
      ]},
      { nom: "Secuencia de tiro", items: [
        { l: "Regularidad de la fase de tiro: arranque del brazo → salida del disparo", t: "temps" }
      ]},
      { nom: "Material", items: [
        { l: "Ajuste de la pistola", o: ["No", "Empuñadura", "Contrapeso", "Otro (precisar)"] },
        { l: "Reglaje del disparador", o: ["Primer tiempo largo / corto", "Segundo tiempo seco", "Holgura"] },
        { l: "Reglaje alza / punto de mira", o: ["Punto de mira fino / ancho", "Anchura de la muesca, rendijas de luz"] }
      ]},
      { nom: "Varios e intercambios", items: [
        { l: "Nivel de blanco de color", t: "texte" },
        { l: "Nivel de competición", t: "texte" },
        { l: "Puntuación habitual en match / puntuación durante la observación", t: "texte" },
        { l: "Entrar en la zona de puntería", t: "texte" },
        { l: "Percepción del margen blanco", t: "texte" },
        { l: "Otro", t: "texte" }
      ]}
    ]
  },
  "10m-rapide": {
    titre: "Pistola 10 m · ficha rápida",
    sousTitre: "Pistola de precisión de pie · lo esencial en 18 criterios",
    categories: [
      { nom: "Posición", items: [
        { l: "Separación de los pies", o: ["Media", "Ancho", "Estrecho"] },
        { l: "Equilibrio de la pelvis", o: ["En retroversión", "Equilibrado", "En anteversión"] },
        { l: "Ejes de pies, caderas, hombros", o: ["Apilado", "1 giro", "2 giros"] },
        { l: "Posición del hombro trasero", o: ["Bajo", "Alto"] },
        { l: "Posición del hombro delantero", o: ["Bajo", "Alto"] },
        { l: "La posición de la cabeza", o: ["Recto", "Inclinado", "Inclinado hacia atrás"] },
        { l: "Aspecto general de la posición", o: ["Recto", "Arqueado", "Inclinado hacia atrás"] },
        { l: "Estilo de posición", o: ["De perfil", "7/8", "3/4"] },
        { l: "Bloqueo de la muñeca", o: ["Eje bajo", "Eje alto", "Ninguno"] }
      ]},
      { nom: "Puntería", items: [
        { l: "Tomar la línea de mira", o: ["Nada se mueve", "Movimiento de la cabeza", "Contracción de la muñeca"] },
        { l: "Asentamiento (pausa con el brazo arriba)", o: ["No mucho", "Media", "Largo"] },
        { l: "La llegada al blanco", o: ["Directo (ataque)", "Desde arriba", "Regularidad del gesto"] }
      ]},
      { nom: "Disparo y coordinación", items: [
        { l: "Acción del índice", o: ["Progresivo", "Nítido", "Acción-reacción"] },
        { l: "Coordinación disparo-puntería", o: ["0 a 6 segundos", "7 a 9 segundos", "10 segundos o más"] },
        { l: "Seguimiento en la salida y después", o: ["Sí", "A medio camino", "No"] }
      ]},
      { nom: "Puesto de tiro y material", items: [
        { l: "Organización del puesto (lata de balines, destornillador, botella de agua…)", o: ["Bien", "Un poco", "Ninguno"] },
        { l: "Ajuste de la pistola", o: ["Sí", "A medio camino", "No"] }
      ]},
      { nom: "Puntuación", items: [
        { l: "Puntuación lograda durante la evaluación", t: "texte" }
      ]}
    ]
  },
  "25m": {
    titre: "Pistola tiro rápido 25 m",
    sousTitre: "Pistola de tiro rápido de pie",
    categories: [
      { nom: "Posición general", items: [
        { l: "Aspecto general de la posición", o: ["Recto", "Arqueado", "Inclinado hacia atrás"] },
        { l: "Estilo de posición", o: ["De perfil", "7/8", "3/4"] },
        { l: "Separación de los pies", o: ["Media", "Ancho", "Estrecho"] },
        { l: "Equilibrio de la pelvis", o: ["En retroversión", "Equilibrado", "En anteversión"] },
        { l: "Ejes de pies, caderas, hombros", o: ["Apilado", "1 giro", "2 giros"] },
        { l: "Posición del hombro trasero", o: ["Bajo", "Alto"] },
        { l: "Posición del hombro delantero", o: ["Bajo", "Alto"] },
        { l: "La posición de la cabeza", o: ["Recto", "Inclinado", "Inclinado hacia atrás"] },
        { l: "Tomar el arma", o: ["Académico y aplicado", "Aproximado"] },
        { l: "Presión de la empuñadura", o: ["Intenso", "Firme", "Relajado"] },
        { l: "Posición del dedo en la cola del disparador", o: ["Académico", "Bajo", "Otro (precisar)"] }
      ]},
      { nom: "Posición específica", items: [
        { l: "Estabilidad en posición de preparado", o: ["Bien", "Balanceo del cuerpo", "Mueve el brazo / el hombro", "Mueve la cabeza", "Mueve la muñeca"] },
        { l: "Reacción a la apertura del blanco / a la señal", o: ["Rápida", "Media", "Pánico / tarde"] },
        { l: "Subida del brazo en el movimiento de ataque", o: ["Recta y controlada", "Incontrolada (brazo lanzado)", "Lenta y regular"] },
        { l: "Bloqueo muñeca / brazo durante el ataque", o: ["Firme", "Flexible", "Ninguno"] }
      ]},
      { nom: "Puntería", items: [
        { l: "Llegada al blanco (prepuntería)", o: ["Directo (ataque)", "Desde arriba", "Regularidad del gesto"] },
        { l: "Toma en cuenta de la zona de puntería (preguntar y comprobar la desaceleración del brazo)", o: ["Parte baja del visuel / del blanco", "Parte baja del bastidor del blanco / suelo", "Otro"] },
        { l: "Seguimiento tras la salida", o: ["Bien", "Casi", "No"] },
        { l: "Mirada (preguntar y comprobar los movimientos de los ojos)", o: ["Fija en la zona del blanco", "Sigue al brazo"] }
      ]},
      { nom: "Disparo", items: [
        { l: "Recorrer el segundo tiempo", o: ["Abajo, a 45°", "Al subir el brazo", "En la zona de puntería"] },
        { l: "Salida del disparo", o: ["Al llegar a la zona de puntería", "Tras la puntería", "Forzado / tirón del disparador", "Fuera de tiempo"] },
        { l: "Reacción del arma en la salida", o: ["Bien controlado en el eje vertical", "Mal controlado"] },
        { l: "Retomar el segundo tiempo (3/7)", o: ["Arriba", "Abajo, a 45°", "Igual que en la 1.ª toma"] }
      ]},
      { nom: "Táctica", items: [
        { l: "Organización del puesto (caja de munición, destornillador, botella de agua…)", o: ["Bien", "Un poco", "Ninguno"] },
        { l: "Calentamiento físico y específico", o: ["Sí", "No"] },
        { l: "Pausas durante la sesión o el match", t: "texte" },
        { l: "Respeto de las reglas de seguridad (orientación del arma, bandera…)", t: "texte" }
      ]},
      { nom: "Secuencia de tiro", items: [
        { l: "Regularidad de la fase de tiro: arranque del brazo → salida del disparo", t: "temps" }
      ]},
      { nom: "Material", items: [
        { l: "Ajuste de la pistola", o: ["No", "Empuñadura", "Contrapeso", "Otro (precisar)"] },
        { l: "Reglaje del disparador", o: ["Primer tiempo largo / corto", "Segundo tiempo seco", "Holgura"] },
        { l: "Reglaje alza / punto de mira", o: ["Punto de mira fino / ancho", "Anchura de la muesca, rendijas de luz"] }
      ]},
      { nom: "Varios e intercambios", items: [
        { l: "Nivel de blanco de color", t: "texte" },
        { l: "Nivel de competición", t: "texte" },
        { l: "Puntuación habitual en match / puntuación durante la observación", t: "texte" },
        { l: "Entrar en la zona de puntería", t: "texte" },
        { l: "Percepción del margen blanco", t: "texte" },
        { l: "Otro", t: "texte" }
      ]}
    ]
  }
};
