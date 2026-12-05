/* Fiche d'observation pistolet – contenu des trois fiches (10 m précision, 10 m fiche rapide, 25 m vitesse).
   type : "choix" (cases à cocher), "texte" (réponse libre), "temps" (durées en secondes) */
window.FO_FICHES = {
  "10m": {
    titre: "10 m precision pistol",
    sousTitre: "Standing precision pistol",
    categories: [
      { nom: "Stance", items: [
        { l: "General look of the stance", o: ["Upright", "Arched", "Leaning back"] },
        { l: "Stance style", o: ["Side-on", "7/8", "3/4"] },
        { l: "Foot spacing", o: ["Medium", "Wide", "Narrow"] },
        { l: "Pelvic balance", o: ["Retroverted", "Balanced", "Anteverted"] },
        { l: "Feet, hips, shoulders axes", o: ["Stacked", "1 twist", "2 twists"] },
        { l: "Rear shoulder position", o: ["Low", "High"] },
        { l: "Front shoulder position", o: ["Low", "High"] },
        { l: "Head position", o: ["Upright", "Tilted", "Leaning back"] },
        { l: "Taking hold of the gun", o: ["Academic and applied", "Approximate"] },
        { l: "Grip pressure", o: ["Intense", "Firm", "Relaxed"] },
        { l: "Wrist / arm bracing", o: ["Axis low", "Axis high", "None"] },
        { l: "Finger position on the trigger blade", o: ["Academic", "Low", "Other (specify)"] },
        { l: "Stability", o: ["Good", "Body sway", "Moves the arm", "Moves the front sight"] }
      ]},
      { nom: "Aiming", items: [
        { l: "Settling (pause with arm up), pistol calm", o: ["Not really", "Medium", "Long"] },
        { l: "Coming into the target", o: ["Direct (attack)", "From above", "Consistency of the movement"] },
        { l: "Taking the sight line", o: ["Nothing moves", "Head movement", "Wrist contraction"] }
      ]},
      { nom: "Release", items: [
        { l: "Taking up the second stage", o: ["Low, at 45°", "Above / on the way down", "Below"] },
        { l: "Index finger action", o: ["Smooth", "Sharp", "Action-reaction"] },
        { l: "Gun reaction as the shot breaks", o: ["Systematic", "Sometimes", "None"] }
      ]},
      { nom: "Coordination", items: [
        { l: "Release-aiming coordination", o: ["0 to 5 seconds", "6 to 9 seconds", "10 seconds or more"] },
        { l: "Follow-through at and after the shot", o: ["Yes", "Halfway", "No"] }
      ]},
      { nom: "Tactics", items: [
        { l: "Firing point set-up (pellet tin, screwdriver, water bottle…)", o: ["Good", "A little", "None"] },
        { l: "Physical and specific warm-up", o: ["Yes", "No"] },
        { l: "Breaks during the session or match", t: "texte" },
        { l: "Following safety rules (gun orientation, flag…)", t: "texte" }
      ]},
      { nom: "Shot sequence", items: [
        { l: "Consistency of the shooting phase: arm starts → shot breaks", t: "temps" }
      ]},
      { nom: "Equipment", items: [
        { l: "Pistol fit", o: ["No", "Grip", "Counterweight", "Other (specify)"] },
        { l: "Trigger adjustment", o: ["Long / short first stage", "Crisp second stage", "Backlash"] },
        { l: "Rear sight / front sight adjustment", o: ["Thin / wide front sight", "Rear notch width, light gaps"] }
      ]},
      { nom: "Miscellaneous and discussion", items: [
        { l: "Colour target level", t: "texte" },
        { l: "Competition level", t: "texte" },
        { l: "Usual match score / score during the observation", t: "texte" },
        { l: "Taking the aiming area", t: "texte" },
        { l: "Perception of the white margin", t: "texte" },
        { l: "Other", t: "texte" }
      ]}
    ]
  },
  "10m-rapide": {
    titre: "10 m pistol · quick sheet",
    sousTitre: "Standing precision pistol · the essentials in 18 criteria",
    categories: [
      { nom: "Stance", items: [
        { l: "Foot spacing", o: ["Medium", "Wide", "Narrow"] },
        { l: "Pelvic balance", o: ["Retroverted", "Balanced", "Anteverted"] },
        { l: "Feet, hips, shoulders axes", o: ["Stacked", "1 twist", "2 twists"] },
        { l: "Rear shoulder position", o: ["Low", "High"] },
        { l: "Front shoulder position", o: ["Low", "High"] },
        { l: "Head position", o: ["Upright", "Tilted", "Leaning back"] },
        { l: "General look of the stance", o: ["Upright", "Arched", "Leaning back"] },
        { l: "Stance style", o: ["Side-on", "7/8", "3/4"] },
        { l: "Wrist lock", o: ["Axis low", "Axis high", "None"] }
      ]},
      { nom: "Aiming", items: [
        { l: "Taking the sight line", o: ["Nothing moves", "Head movement", "Wrist contraction"] },
        { l: "Settling (pause with arm up)", o: ["Not really", "Medium", "Long"] },
        { l: "Coming into the target", o: ["Direct (attack)", "From above", "Consistency of the movement"] }
      ]},
      { nom: "Release and coordination", items: [
        { l: "Index finger action", o: ["Smooth", "Sharp", "Action-reaction"] },
        { l: "Release-aiming coordination", o: ["0 to 6 seconds", "7 to 9 seconds", "10 seconds or more"] },
        { l: "Follow-through at and after the shot", o: ["Yes", "Halfway", "No"] }
      ]},
      { nom: "Firing point and equipment", items: [
        { l: "Firing point set-up (pellet tin, screwdriver, water bottle…)", o: ["Good", "A little", "None"] },
        { l: "Pistol fit", o: ["Yes", "Halfway", "No"] }
      ]},
      { nom: "Score", items: [
        { l: "Score achieved during the assessment", t: "texte" }
      ]}
    ]
  },
  "25m": {
    titre: "25 m rapid fire pistol",
    sousTitre: "Standing rapid fire pistol",
    categories: [
      { nom: "General stance", items: [
        { l: "General look of the stance", o: ["Upright", "Arched", "Leaning back"] },
        { l: "Stance style", o: ["Side-on", "7/8", "3/4"] },
        { l: "Foot spacing", o: ["Medium", "Wide", "Narrow"] },
        { l: "Pelvic balance", o: ["Retroverted", "Balanced", "Anteverted"] },
        { l: "Feet, hips, shoulders axes", o: ["Stacked", "1 twist", "2 twists"] },
        { l: "Rear shoulder position", o: ["Low", "High"] },
        { l: "Front shoulder position", o: ["Low", "High"] },
        { l: "Head position", o: ["Upright", "Tilted", "Leaning back"] },
        { l: "Taking hold of the gun", o: ["Academic and applied", "Approximate"] },
        { l: "Grip pressure", o: ["Intense", "Firm", "Relaxed"] },
        { l: "Finger position on the trigger blade", o: ["Academic", "Low", "Other (specify)"] }
      ]},
      { nom: "Specific stance", items: [
        { l: "Stability in the ready position", o: ["Good", "Body sway", "Moves arm / shoulder", "Moves the head", "Moves the wrist"] },
        { l: "Reaction to the target opening / signal", o: ["Fast", "Medium", "Panic / late"] },
        { l: "Arm rising in the attack movement", o: ["Straight and controlled", "Uncontrolled (arm thrown)", "Slow and steady"] },
        { l: "Wrist / arm bracing during the attack", o: ["Firm", "Supple", "None"] }
      ]},
      { nom: "Aiming", items: [
        { l: "Coming into the target (pre-aiming)", o: ["Direct (attack)", "From above", "Consistency of the movement"] },
        { l: "Taking account of the aiming area (ask about and check the arm slowing down)", o: ["Bottom of the aiming mark / target", "Bottom of the target frame / floor", "Other"] },
        { l: "Follow-through after the shot", o: ["Good", "Almost", "No"] },
        { l: "Gaze (ask about and check eye movements)", o: ["Fixed in the target area", "Follows the arm"] }
      ]},
      { nom: "Release", items: [
        { l: "Taking up the second stage", o: ["Low, at 45°", "As the arm rises", "In the aiming area"] },
        { l: "Shot breaking", o: ["On arriving in the aiming area", "After aiming", "Forced / trigger jerk", "Out of time"] },
        { l: "Gun reaction as the shot breaks", o: ["Well controlled on the vertical axis", "Poorly controlled"] },
        { l: "Taking up the second stage again (3/7)", o: ["At the top", "Low, at 45°", "Same as 1st take-up"] }
      ]},
      { nom: "Tactics", items: [
        { l: "Firing point set-up (ammunition box, screwdriver, water bottle…)", o: ["Good", "A little", "None"] },
        { l: "Physical and specific warm-up", o: ["Yes", "No"] },
        { l: "Breaks during the session or match", t: "texte" },
        { l: "Following safety rules (gun orientation, flag…)", t: "texte" }
      ]},
      { nom: "Shot sequence", items: [
        { l: "Consistency of the shooting phase: arm starts → shot breaks", t: "temps" }
      ]},
      { nom: "Equipment", items: [
        { l: "Pistol fit", o: ["No", "Grip", "Counterweight", "Other (specify)"] },
        { l: "Trigger adjustment", o: ["Long / short first stage", "Crisp second stage", "Backlash"] },
        { l: "Rear sight / front sight adjustment", o: ["Thin / wide front sight", "Rear notch width, light gaps"] }
      ]},
      { nom: "Miscellaneous and discussion", items: [
        { l: "Colour target level", t: "texte" },
        { l: "Competition level", t: "texte" },
        { l: "Usual match score / score during the observation", t: "texte" },
        { l: "Taking the aiming area", t: "texte" },
        { l: "Perception of the white margin", t: "texte" },
        { l: "Other", t: "texte" }
      ]}
    ]
  }
};
