/* Fiche d'évaluation individuelle – repères de construction et savoir-faire techniques.
   Chaque critère : on coche ce qui est observé, et on évalue la maîtrise (toile d'araignée). */
window.FE_FICHES = {
  "p10": {
    titre: "10 m precision pistol",
    categories: [
      { nom: "Markers for building the stance", court: "Building", items: [
        { l: "Alignment relative to the target", a: "Alignment", o: ["Careful", "Brief", "Not done"] },
        { l: "General look of the stance", a: "Look", o: ["Upright", "Arched", "Leaning back"] },
        { l: "Stance style", a: "Style", o: ["Side-on", "Seven-eighths", "Three-quarters"] },
        { l: "Foot spacing", a: "Feet", o: ["Narrow", "Medium", "Wide"] },
        { l: "Checking the axes (feet, hips, shoulders)", a: "Axes", o: ["Stacked", "One rotation", "Two rotations"] },
        { l: "Pelvic balance", a: "Pelvis", o: ["Retroverted", "Balanced", "Anteverted"] },
        { l: "Head position", a: "Head", o: ["Upright", "Forward", "Resting", "Leaning back"] },
        { l: "Shoulder position", a: "Shoulders", o: ["Rear low", "Rear high", "Front low", "Front high"] }
      ]},
      { nom: "Markers for technical skills", court: "Skills", items: [
        { l: "Checking the grip", a: "Grip", o: ["Yes", "Partial", "No"] },
        { l: "Wrist lock", a: "Wrist", o: ["Axis low", "Axis with support", "Axis high", "No"] },
        { l: "Taking the sight line", a: "Sight line", o: ["Nothing moves", "The head moves", "Wrist contraction"] },
        { l: "Settling (pause with the arm up)", a: "Settling", o: ["Long", "Medium", "No"] },
        { l: "Approaching the target", a: "Approach", o: ["From above", "Up and down", "Direct", "Steady"] },
        { l: "Index finger action (visible movement or not)", a: "Index finger", o: ["Smooth", "Sharp", "Action-reaction type"] },
        { l: "Aiming-release coordination (fairly quick, or priority to aiming)", a: "Coordination", o: ["Under 5 s", "About 8 s", "Over 11 s"] },
        { l: "Follow-through at and after the shot (the actions begun before the shot continue after it)", a: "Follow-through", o: ["Yes", "Partial", "No"] }
      ]}
    ]
  },
  "c10": {
    titre: "10 m standing rifle",
    categories: [
      { nom: "Markers for building the stance", court: "Building", items: [
        { l: "Alignment relative to the target", a: "Alignment", o: ["Careful", "Brief", "Not done"] },
        { l: "General look of the stance", a: "Look", o: ["Upright", "Arched", "Leaning back"] },
        { l: "Rifle position relative to the torso", a: "Rifle / torso", o: ["Low", "Medium", "High"] },
        { l: "Head position on the cheek piece", a: "Head", o: ["Upright", "Tilted", "Very tilted"] },
        { l: "Foot spacing", a: "Feet", o: ["Narrow", "Medium", "Wide"] },
        { l: "Checking the axes (feet, hips, shoulders)", a: "Axes", o: ["Stacked", "One rotation", "Two rotations"] },
        { l: "Wrist / supporting hand angle under the fore-end", a: "Supporting hand", o: ["Aligned", "Slight angle", "Large angle"] },
        { l: "Pelvis orientation relative to the target axis", a: "Orientation", o: ["In line", "Open", "Very open"] },
        { l: "Pelvic balance", a: "Pelvis", o: ["Retroverted", "Balanced", "Anteverted"] },
        { l: "Shoulder position", a: "Shoulders", o: ["Forward", "Rear low", "Rear high", "Front low"] }
      ]},
      { nom: "Markers for technical skills", court: "Skills", items: [
        { l: "Checking the shouldering (visually, rifle resting on the shooting table or tripod)", a: "Shouldering", o: ["Yes", "Partial", "No"] },
        { l: "Checking the position of the supporting hand under the fore-end", a: "Supporting hand", o: ["Yes", "Partial", "No"] },
        { l: "Pre-aiming (settling phase, head up)", a: "Pre-aiming", o: ["Yes", "Partial", "No"] },
        { l: "Placing the head on the cheek piece / sight line (the rifle stays steady as the head comes down)", a: "Placing the head", o: ["Yes", "Partial", "No"] },
        { l: "Index finger action (visible movement or not)", a: "Index finger", o: ["Smooth", "Sharp", "Action-reaction type"] },
        { l: "Aiming-release coordination (fairly quick, or priority to aiming)", a: "Coordination", o: ["Under 7 s", "About 10 s", "Over 13 s"] },
        { l: "Follow-through at and after the shot (the actions begun before the shot continue after it)", a: "Follow-through", o: ["Yes", "Partial", "No"] }
      ]}
    ]
  }
};
window.FE_NIVEAUX = ["Not assessed", "To work on", "In progress", "Acquired", "Mastered"];
