/* Simulateur de visée (pistolet 10 m) : Aligner, Lâcher, Durée de visée, Comparer les réglages. 6 langues.
   Modèle : impact = erreur parallèle (tenue, mm en cible) + erreur angulaire (décalage du guidon dans le cran × 10 000 / 350). */
(function () {
  'use strict';
  var box = document.getElementById('simu-visee');
  if (!box) return;
  var LG = (document.documentElement.lang || 'fr').slice(0, 2);
  var I = {
    fr: {
      m_align: 'Aligner', m_fire: 'Lâcher', m_time: 'Durée de visée', m_cmp: 'Comparer les réglages',
      d_align: 'Le guidon dérive dans le cran. Faites-le glisser du doigt ou de la souris (ou avec les flèches du clavier) pour garder des lumières égales et le haut du guidon à ras du cran, pendant 20 secondes.',
      d_fire: 'Le bras oscille, comme en vrai, et le guidon bouge un peu dans le cran. Lâchez avec le bouton « Tir » (ou la barre d’espace) quand l’alignement est juste dans la zone de visée. Série de 10 coups.',
      d_time: 'Levez l’arme : la tenue se stabilise, puis la vision et les muscles se fatiguent. Tirez dans la bonne fenêtre, sinon reposez l’arme et recommencez. Série de 10 coups.',
      d_cmp: 'Changez le guidon, le cran de mire, la marge de blanc et la mise au point : l’image de visée change. Puis simulez 20 coups pour comparer les groupements.',
      level: 'Niveau', lv0: 'Débutant', lv1: 'Confirmé', lv2: 'Expert',
      start: 'Démarrer (20 s)', again: 'Recommencer', fire: 'Tir', raise: 'Lever l’arme', rest: 'Reposer l’arme', newser: 'Nouvelle série', sim20: 'Simuler 20 coups',
      aligned: 'Aligné', notal: 'Pas aligné', lights: 'Lumières', left: 'gauche', right: 'droite', height: 'Hauteur', hi: 'guidon haut', lo: 'guidon bas', ok: 'juste', time: 'Temps',
      res_align: 'Alignement juste {p} % du temps. Écart moyen dû à l’alignement : {mm} en cible à 10 m.',
      r_a_good: 'Excellent : vos lumières sont restées égales.', r_a_mid: 'Bien. Fixez le guidon, pas le visuel : la correction devient plus fine.', r_a_bad: 'L’alignement dérive : regardez le guidon et corrigez par petites touches.',
      shot: 'Coup', total: 'Total', mean: 'Moyenne', group: 'Groupement', pts: 'pts',
      lost: 'Écarts en cible', from_ang: 'viennent de l’alignement (erreur angulaire)', from_par: 'viennent de la tenue (erreur parallèle)',
      last: 'Dernier coup : {z} — tenue {p} mm, alignement {a} mm en cible.',
      adv_ang: 'Vos écarts viennent surtout de l’alignement : regardez le guidon, pas le visuel, et lâchez quand les lumières sont égales.',
      adv_par: 'Vos écarts viennent surtout de la tenue : acceptez la zone d’oscillation, gardez l’alignement et lâchez sans chercher à « attraper » le centre.',
      adv_off: 'Le groupement est décalé : c’est le moment de régler les organes de visée.', clics: 'Mes clics de réglage',
      adv_good: 'Très beau groupement : gardez cette visée !',
      adv_late: 'Vous tirez souvent tard (temps moyen {s} s) : au-delà de 7 secondes, reposez l’arme et recommencez.',
      adv_early: 'Vous tirez très tôt (temps moyen {s} s) : laissez la tenue se stabiliser avant de lâcher.',
      adv_win: '{n} coups sur {t} dans la bonne fenêtre, temps moyen {s} s.',
      z_settle: 'Stabilisation', z_good: 'Bonne fenêtre', z_tired: 'Fatigue', z_rest: 'Reposez l’arme !', z_down: 'Arme reposée',
      s_post: 'Guidon', s_notch: 'Cran de mire', s_marge: 'Marge de blanc', s_focus: 'Mise au point',
      o_thin: 'fin', o_med: 'moyen', o_wide: 'large', o_narrow: 'étroit',
      g0: 'aucune (6 heures)', g1: 'petite', g2: 'moyenne', g3: 'grande', f_post: 'guidon net', f_target: 'cible nette',
      cmp_res: 'Moyenne {m} pts par coup · groupement {g} mm · {a} % des écarts viennent de l’alignement.',
      cmp_prev: 'Réglage précédent ({r}) : moyenne {m}, groupement {g} mm.',
      n_nolight: 'Plus de lumière visible : le guidon remplit le cran, l’alignement devient impossible à juger.',
      n_tight: 'Lumières très fines : on les distingue mal, l’alignement est plus difficile à juger.',
      n_widel: 'Lumières très larges : le guidon « flotte » dans le cran, on juge mal s’il est centré.',
      n_focus_t: 'Cible nette, guidon flou : l’œil ne juge plus l’alignement, les erreurs angulaires augmentent fortement.',
      n_marge0: 'Visuel posé sur le guidon : le noir « mange » le haut du guidon, la hauteur se juge mal.',
      n_marge3: 'Grande marge : la ligne de mire se lit bien, mais la hauteur se juge moins bien.',
      n_ok: 'Réglage équilibré : lumières lisibles, guidon net et marge confortable.',
      zoom: 'Les décalages du guidon dans le cran sont agrandis 3 fois pour être visibles.',
      a_scene: 'Image de visée : cran de mire, guidon et cible', a_target: 'Cible pistolet 10 m avec les impacts',
      done: 'Série terminée', s: 's', hint_fire: 'Touchez « Tir » au bon moment.', hint_raise: 'Touchez « Lever l’arme » pour commencer.',
      empty: 'Les impacts s’affichent ici.',
      miss: 'hors cible', m_move: 'Déplacer le guidon', d_move: 'Faites glisser le guidon dans le cran (doigt, souris ou flèches du clavier) : le point rouge montre aussitôt l’impact en cible. Tirez pour garder la trace, recentrez pour recommencer. Le bras bouge selon le curseur « Bouger du bras » (0 % pour une arme immobile).', center: 'Recentrer', s_mv: 'Guidon', dr: 'à droite', dl: 'à gauche', du: 'en haut', dd: 'en bas', cen: 'centré', imp: 'Impact', from_c: 'du centre', zone: 'zone', s_pt: 'Impact potentiel', n_pt: 'Le point rouge montre où partirait le coup si vous tiriez maintenant.', s_bg: 'Bouger du bras', s_bga: 'Bouger du guidon', n_noga: 'Guidon immobile dans le cran : l’alignement reste parfait, il ne reste que la tenue.', b0: 'aucun', b1: 'faible', b2: 'normal', b3: 'fort', n_nobg: 'Sans bouger, comme l’arme posée sur un coussin : il ne reste que l’alignement (et le lâcher).',
      cmp_same: 'Chaque simulation reprend la même série de coups : seul le réglage change.'
    },
    en: {
      m_align: 'Align', m_fire: 'Release', m_time: 'Aiming time', m_cmp: 'Compare settings',
      d_align: 'The front sight drifts in the rear notch. Drag it with your finger or the mouse (or with the arrow keys) to keep equal light gaps and the top of the front sight level with the notch, for 20 seconds.',
      d_fire: 'The arm moves, as in real life, and the front sight shifts a little in the notch. Release with the “Fire” button (or the space bar) when the alignment is right in the aiming area. Series of 10 shots.',
      d_time: 'Raise the gun: the hold settles, then your eyes and muscles get tired. Fire in the right window, otherwise put the gun down and start again. Series of 10 shots.',
      d_cmp: 'Change the front sight, the rear notch, the white margin and the focus: the sight picture changes. Then simulate 20 shots to compare the groups.',
      level: 'Level', lv0: 'Beginner', lv1: 'Experienced', lv2: 'Expert',
      start: 'Start (20 s)', again: 'Start again', fire: 'Fire', raise: 'Raise the gun', rest: 'Put the gun down', newser: 'New series', sim20: 'Simulate 20 shots',
      aligned: 'Aligned', notal: 'Not aligned', lights: 'Light gaps', left: 'left', right: 'right', height: 'Height', hi: 'front sight high', lo: 'front sight low', ok: 'level', time: 'Time',
      res_align: 'Correct alignment {p} % of the time. Average gap caused by alignment: {mm} on the target at 10 m.',
      r_a_good: 'Excellent: your light gaps stayed equal.', r_a_mid: 'Good. Focus on the front sight, not the bull: the correction becomes finer.', r_a_bad: 'The alignment drifts: look at the front sight and correct with small touches.',
      shot: 'Shot', total: 'Total', mean: 'Average', group: 'Group', pts: 'pts',
      lost: 'Gaps on the target', from_ang: 'come from alignment (angular error)', from_par: 'come from the hold (parallel error)',
      last: 'Last shot: {z} — hold {p} mm, alignment {a} mm on the target.',
      adv_ang: 'Your gaps come mostly from alignment: look at the front sight, not the bull, and release when the light gaps are equal.',
      adv_par: 'Your gaps come mostly from the hold: accept the wobble area, keep the alignment and release without trying to “catch” the centre.',
      adv_off: 'The group is off-centre: time to adjust the sights.', clics: 'My sight clicks',
      adv_good: 'Very nice group: keep aiming like this!',
      adv_late: 'You often fire late (average time {s} s): after 7 seconds, put the gun down and start again.',
      adv_early: 'You fire very early (average time {s} s): let the hold settle before releasing.',
      adv_win: '{n} shots out of {t} in the right window, average time {s} s.',
      z_settle: 'Settling', z_good: 'Right window', z_tired: 'Fatigue', z_rest: 'Put the gun down!', z_down: 'Gun down',
      s_post: 'Front sight', s_notch: 'Rear notch', s_marge: 'White margin', s_focus: 'Focus',
      o_thin: 'thin', o_med: 'medium', o_wide: 'wide', o_narrow: 'narrow',
      g0: 'none (6 o’clock)', g1: 'small', g2: 'medium', g3: 'large', f_post: 'sharp front sight', f_target: 'sharp target',
      cmp_res: 'Average {m} pts per shot · group {g} mm · {a} % of the gaps come from alignment.',
      cmp_prev: 'Previous setting ({r}): average {m}, group {g} mm.',
      n_nolight: 'No light gap left: the front sight fills the notch, alignment cannot be judged.',
      n_tight: 'Very thin light gaps: they are hard to see, alignment is harder to judge.',
      n_widel: 'Very wide light gaps: the front sight “floats” in the notch, centring is hard to judge.',
      n_focus_t: 'Sharp target, blurred front sight: the eye can no longer judge alignment, angular errors rise sharply.',
      n_marge0: 'Bull sitting on the front sight: the black “eats” the top of the front sight, height is hard to judge.',
      n_marge3: 'Large margin: the sight line is easy to read, but height is harder to judge.',
      n_ok: 'Balanced setting: readable light gaps, sharp front sight and a comfortable margin.',
      zoom: 'Front sight shifts in the notch are magnified 3 times to make them visible.',
      a_scene: 'Sight picture: rear notch, front sight and target', a_target: '10 m pistol target with the impacts',
      done: 'Series finished', s: 's', hint_fire: 'Tap “Fire” at the right moment.', hint_raise: 'Tap “Raise the gun” to start.',
      empty: 'The impacts are shown here.',
      miss: 'off the target', m_move: 'Move the front sight', d_move: 'Drag the front sight in the notch (finger, mouse or arrow keys): the red dot instantly shows the impact on the target. Fire to keep a record, re-centre to start again. The arm moves according to the “Arm wobble” slider (0 % for a still gun).', center: 'Re-centre', s_mv: 'Front sight', dr: 'right', dl: 'left', du: 'high', dd: 'low', cen: 'centred', imp: 'Impact', from_c: 'from the centre', zone: 'ring', s_pt: 'Potential impact', n_pt: 'The red dot shows where the shot would go if you fired now.', s_bg: 'Arm wobble', s_bga: 'Front sight wobble', n_noga: 'Front sight still in the notch: alignment stays perfect, only the hold remains.', b0: 'none', b1: 'low', b2: 'normal', b3: 'strong', n_nobg: 'No wobble, like a gun resting on a cushion: only alignment (and the release) remain.',
      cmp_same: 'Each simulation uses the same series of shots: only the setting changes.'
    },
    de: {
      m_align: 'Ausrichten', m_fire: 'Abziehen', m_time: 'Zieldauer', m_cmp: 'Einstellungen vergleichen',
      d_align: 'Das Korn wandert in der Kimme. Schieben Sie es mit dem Finger oder der Maus (oder mit den Pfeiltasten), damit die Lichtspalten gleich bleiben und die Oberkante des Korns bündig mit der Kimme, 20 Sekunden lang.',
      d_fire: 'Der Arm bewegt sich wie in echt, und das Korn verschiebt sich etwas in der Kimme. Lösen Sie mit der Taste „Schuss“ (oder der Leertaste) aus, wenn die Visierung im Zielbereich stimmt. Serie mit 10 Schüssen.',
      d_time: 'Heben Sie die Waffe: Der Anschlag beruhigt sich, dann ermüden Augen und Muskeln. Schießen Sie im richtigen Zeitfenster, sonst setzen Sie ab und beginnen neu. Serie mit 10 Schüssen.',
      d_cmp: 'Ändern Sie Korn, Kimme, weißen Rand und Scharfstellung: Das Visierbild ändert sich. Simulieren Sie dann 20 Schüsse, um die Trefferbilder zu vergleichen.',
      level: 'Niveau', lv0: 'Anfänger', lv1: 'Fortgeschritten', lv2: 'Experte',
      start: 'Start (20 s)', again: 'Neu beginnen', fire: 'Schuss', raise: 'Waffe heben', rest: 'Absetzen', newser: 'Neue Serie', sim20: '20 Schüsse simulieren',
      aligned: 'Ausgerichtet', notal: 'Nicht ausgerichtet', lights: 'Lichtspalten', left: 'links', right: 'rechts', height: 'Höhe', hi: 'Korn hoch', lo: 'Korn tief', ok: 'bündig', time: 'Zeit',
      res_align: 'Richtige Visierung {p} % der Zeit. Mittlere Abweichung durch die Visierung: {mm} auf der Scheibe in 10 m.',
      r_a_good: 'Ausgezeichnet: Ihre Lichtspalten sind gleich geblieben.', r_a_mid: 'Gut. Schauen Sie auf das Korn, nicht auf den Spiegel: die Korrektur wird feiner.', r_a_bad: 'Die Visierung wandert: schauen Sie auf das Korn und korrigieren Sie in kleinen Schritten.',
      shot: 'Schuss', total: 'Gesamt', mean: 'Mittel', group: 'Streukreis', pts: 'Ringe',
      lost: 'Abweichungen auf der Scheibe', from_ang: 'kommen von der Visierung (Winkelfehler)', from_par: 'kommen vom Halten (Parallelfehler)',
      last: 'Letzter Schuss: {z} — Halten {p} mm, Visierung {a} mm auf der Scheibe.',
      adv_ang: 'Ihre Abweichungen kommen vor allem von der Visierung: schauen Sie auf das Korn, nicht auf den Spiegel, und lösen Sie aus, wenn die Lichtspalten gleich sind.',
      adv_par: 'Ihre Abweichungen kommen vor allem vom Halten: akzeptieren Sie den Schwankungsbereich, halten Sie die Visierung und lösen Sie aus, ohne die Mitte „fangen“ zu wollen.',
      adv_off: 'Das Trefferbild liegt seitlich: Zeit, die Visierung einzustellen.', clics: 'Meine Visierklicks',
      adv_good: 'Sehr schönes Trefferbild: zielen Sie weiter so!',
      adv_late: 'Sie schießen oft spät (mittlere Zeit {s} s): nach 7 Sekunden absetzen und neu beginnen.',
      adv_early: 'Sie schießen sehr früh (mittlere Zeit {s} s): lassen Sie den Anschlag zur Ruhe kommen.',
      adv_win: '{n} von {t} Schüssen im richtigen Zeitfenster, mittlere Zeit {s} s.',
      z_settle: 'Beruhigung', z_good: 'Richtiges Fenster', z_tired: 'Ermüdung', z_rest: 'Absetzen!', z_down: 'Abgesetzt',
      s_post: 'Korn', s_notch: 'Kimme', s_marge: 'Weißer Rand', s_focus: 'Scharfstellung',
      o_thin: 'schmal', o_med: 'mittel', o_wide: 'breit', o_narrow: 'eng',
      g0: 'keiner (6 Uhr)', g1: 'klein', g2: 'mittel', g3: 'groß', f_post: 'Korn scharf', f_target: 'Scheibe scharf',
      cmp_res: 'Mittel {m} Ringe pro Schuss · Streukreis {g} mm · {a} % der Abweichungen kommen von der Visierung.',
      cmp_prev: 'Vorherige Einstellung ({r}): Mittel {m}, Streukreis {g} mm.',
      n_nolight: 'Kein Lichtspalt mehr: das Korn füllt die Kimme, die Visierung lässt sich nicht beurteilen.',
      n_tight: 'Sehr schmale Lichtspalten: schwer zu erkennen, die Visierung ist schwerer zu beurteilen.',
      n_widel: 'Sehr breite Lichtspalten: das Korn „schwimmt“ in der Kimme, die Mitte ist schwer zu beurteilen.',
      n_focus_t: 'Scheibe scharf, Korn unscharf: das Auge beurteilt die Visierung nicht mehr, Winkelfehler nehmen stark zu.',
      n_marge0: 'Spiegel sitzt auf dem Korn: das Schwarz „frisst“ die Kornoberkante, die Höhe ist schwer zu beurteilen.',
      n_marge3: 'Großer Rand: die Visierlinie ist gut lesbar, die Höhe aber schwerer zu beurteilen.',
      n_ok: 'Ausgewogene Einstellung: lesbare Lichtspalten, scharfes Korn und ein bequemer Rand.',
      zoom: 'Die Kornverschiebungen in der Kimme sind dreifach vergrößert, damit man sie sieht.',
      a_scene: 'Visierbild: Kimme, Korn und Scheibe', a_target: 'Luftpistolenscheibe 10 m mit den Treffern',
      done: 'Serie beendet', s: 's', hint_fire: 'Tippen Sie im richtigen Moment auf „Schuss“.', hint_raise: 'Tippen Sie auf „Waffe heben“, um zu beginnen.',
      empty: 'Die Treffer erscheinen hier.',
      miss: 'außerhalb der Scheibe', m_move: 'Korn verschieben', d_move: 'Schieben Sie das Korn in der Kimme (Finger, Maus oder Pfeiltasten): der rote Punkt zeigt sofort den Treffer auf der Scheibe. Schießen Sie, um ihn festzuhalten, zentrieren Sie, um neu zu beginnen. Der Arm bewegt sich nach dem Regler „Armbewegung“ (0 % für eine ruhige Waffe).', center: 'Zentrieren', s_mv: 'Korn', dr: 'rechts', dl: 'links', du: 'hoch', dd: 'tief', cen: 'mittig', imp: 'Treffer', from_c: 'von der Mitte', zone: 'Ring', s_pt: 'Möglicher Treffer', n_pt: 'Der rote Punkt zeigt, wo der Schuss sitzen würde, wenn Sie jetzt auslösen.', s_bg: 'Armbewegung', s_bga: 'Kornbewegung', n_noga: 'Korn ruhig in der Kimme: die Visierung bleibt perfekt, es bleibt nur das Halten.', b0: 'keine', b1: 'gering', b2: 'normal', b3: 'stark', n_nobg: 'Ohne Bewegung, wie mit aufgelegter Waffe auf einem Kissen: es bleiben nur die Visierung (und das Abziehen).',
      cmp_same: 'Jede Simulation verwendet dieselbe Schussserie: nur die Einstellung ändert sich.'
    },
    es: {
      m_align: 'Alinear', m_fire: 'Disparar', m_time: 'Tiempo de puntería', m_cmp: 'Comparar ajustes',
      d_align: 'El punto de mira se desplaza en la muesca. Arrástralo con el dedo o el ratón (o con las flechas del teclado) para mantener luces iguales y la parte alta del punto de mira a ras de la muesca, durante 20 segundos.',
      d_fire: 'El brazo oscila, como en la realidad, y el punto de mira se mueve un poco en la muesca. Dispara con el botón «Disparo» (o la barra espaciadora) cuando la alineación sea correcta en la zona de puntería. Serie de 10 disparos.',
      d_time: 'Levanta el arma: la sujeción se estabiliza y luego la vista y los músculos se cansan. Dispara en la ventana buena; si no, baja el arma y vuelve a empezar. Serie de 10 disparos.',
      d_cmp: 'Cambia el punto de mira, la muesca, el margen blanco y el enfoque: la imagen de puntería cambia. Luego simula 20 disparos para comparar las agrupaciones.',
      level: 'Nivel', lv0: 'Principiante', lv1: 'Avanzado', lv2: 'Experto',
      start: 'Empezar (20 s)', again: 'Volver a empezar', fire: 'Disparo', raise: 'Levantar el arma', rest: 'Bajar el arma', newser: 'Nueva serie', sim20: 'Simular 20 disparos',
      aligned: 'Alineado', notal: 'No alineado', lights: 'Luces', left: 'izquierda', right: 'derecha', height: 'Altura', hi: 'punto de mira alto', lo: 'punto de mira bajo', ok: 'a ras', time: 'Tiempo',
      res_align: 'Alineación correcta el {p} % del tiempo. Desvío medio debido a la alineación: {mm} en el blanco a 10 m.',
      r_a_good: 'Excelente: tus luces se han mantenido iguales.', r_a_mid: 'Bien. Mira el punto de mira, no el visual: la corrección será más fina.', r_a_bad: 'La alineación se desvía: mira el punto de mira y corrige con pequeños toques.',
      shot: 'Disparo', total: 'Total', mean: 'Media', group: 'Agrupación', pts: 'pts',
      lost: 'Desvíos en el blanco', from_ang: 'vienen de la alineación (error angular)', from_par: 'vienen de la sujeción (error paralelo)',
      last: 'Último disparo: {z} — sujeción {p} mm, alineación {a} mm en el blanco.',
      adv_ang: 'Tus desvíos vienen sobre todo de la alineación: mira el punto de mira, no el visual, y dispara cuando las luces sean iguales.',
      adv_par: 'Tus desvíos vienen sobre todo de la sujeción: acepta la zona de oscilación, mantén la alineación y dispara sin intentar «atrapar» el centro.',
      adv_off: 'La agrupación está desplazada: es el momento de ajustar los elementos de puntería.', clics: 'Mis clics de ajuste',
      adv_good: 'Muy buena agrupación: ¡sigue apuntando así!',
      adv_late: 'Disparas a menudo tarde (tiempo medio {s} s): pasados 7 segundos, baja el arma y vuelve a empezar.',
      adv_early: 'Disparas muy pronto (tiempo medio {s} s): deja que la sujeción se estabilice antes de disparar.',
      adv_win: '{n} disparos de {t} en la ventana buena, tiempo medio {s} s.',
      z_settle: 'Estabilización', z_good: 'Ventana buena', z_tired: 'Fatiga', z_rest: '¡Baja el arma!', z_down: 'Arma bajada',
      s_post: 'Punto de mira', s_notch: 'Muesca', s_marge: 'Margen blanco', s_focus: 'Enfoque',
      o_thin: 'fino', o_med: 'medio', o_wide: 'ancho', o_narrow: 'estrecha',
      g0: 'ninguno (6 en punto)', g1: 'pequeño', g2: 'medio', g3: 'grande', f_post: 'punto de mira nítido', f_target: 'blanco nítido',
      cmp_res: 'Media {m} pts por disparo · agrupación {g} mm · el {a} % de los desvíos viene de la alineación.',
      cmp_prev: 'Ajuste anterior ({r}): media {m}, agrupación {g} mm.',
      n_nolight: 'Ya no se ve luz: el punto de mira llena la muesca y la alineación no se puede juzgar.',
      n_tight: 'Luces muy finas: se distinguen mal y la alineación es más difícil de juzgar.',
      n_widel: 'Luces muy anchas: el punto de mira «flota» en la muesca y cuesta juzgar si está centrado.',
      n_focus_t: 'Blanco nítido, punto de mira borroso: el ojo ya no juzga la alineación y los errores angulares aumentan mucho.',
      n_marge0: 'Visual apoyado en el punto de mira: el negro «se come» la parte alta del punto de mira, la altura se juzga mal.',
      n_marge3: 'Margen grande: la línea de mira se lee bien, pero la altura se juzga peor.',
      n_ok: 'Ajuste equilibrado: luces legibles, punto de mira nítido y margen cómodo.',
      zoom: 'Los desplazamientos del punto de mira en la muesca se amplían 3 veces para que se vean.',
      a_scene: 'Imagen de puntería: muesca, punto de mira y blanco', a_target: 'Blanco de pistola 10 m con los impactos',
      done: 'Serie terminada', s: 's', hint_fire: 'Pulsa «Disparo» en el momento justo.', hint_raise: 'Pulsa «Levantar el arma» para empezar.',
      empty: 'Los impactos aparecen aquí.',
      miss: 'fuera del blanco', m_move: 'Mover el punto de mira', d_move: 'Arrastra el punto de mira en la muesca (dedo, ratón o flechas del teclado): el punto rojo muestra al instante el impacto en el blanco. Dispara para guardarlo, recentra para empezar de nuevo. El brazo se mueve según el cursor «Movimiento del brazo» (0 % para un arma inmóvil).', center: 'Recentrar', s_mv: 'Punto de mira', dr: 'a la derecha', dl: 'a la izquierda', du: 'arriba', dd: 'abajo', cen: 'centrado', imp: 'Impacto', from_c: 'del centro', zone: 'zona', s_pt: 'Impacto potencial', n_pt: 'El punto rojo muestra dónde iría el disparo si disparases ahora.', s_bg: 'Movimiento del brazo', s_bga: 'Movimiento del punto de mira', n_noga: 'Punto de mira inmóvil en la muesca: la alineación es perfecta, solo queda la sujeción.', b0: 'ninguno', b1: 'débil', b2: 'normal', b3: 'fuerte', n_nobg: 'Sin movimiento, como con el arma apoyada en un cojín: solo queda la alineación (y el disparo).',
      cmp_same: 'Cada simulación usa la misma serie de disparos: solo cambia el ajuste.'
    },
    it: {
      m_align: 'Allineare', m_fire: 'Sparare', m_time: 'Durata della mira', m_cmp: 'Confrontare le regolazioni',
      d_align: 'Il mirino si sposta nella tacca. Trascinalo con il dito o il mouse (o con le frecce della tastiera) per mantenere luci uguali e la parte alta del mirino a filo della tacca, per 20 secondi.',
      d_fire: 'Il braccio oscilla, come nella realtà, e il mirino si muove un po’ nella tacca. Spara con il pulsante «Tiro» (o la barra spaziatrice) quando l’allineamento è giusto nella zona di mira. Serie di 10 colpi.',
      d_time: 'Alza l’arma: la tenuta si stabilizza, poi vista e muscoli si stancano. Spara nella finestra giusta, altrimenti abbassa l’arma e ricomincia. Serie di 10 colpi.',
      d_cmp: 'Cambia mirino, tacca di mira, margine bianco e messa a fuoco: l’immagine di mira cambia. Poi simula 20 colpi per confrontare le rosate.',
      level: 'Livello', lv0: 'Principiante', lv1: 'Esperto', lv2: 'Campione',
      start: 'Inizia (20 s)', again: 'Ricomincia', fire: 'Tiro', raise: 'Alza l’arma', rest: 'Abbassa l’arma', newser: 'Nuova serie', sim20: 'Simula 20 colpi',
      aligned: 'Allineato', notal: 'Non allineato', lights: 'Luci', left: 'sinistra', right: 'destra', height: 'Altezza', hi: 'mirino alto', lo: 'mirino basso', ok: 'a filo', time: 'Tempo',
      res_align: 'Allineamento giusto il {p} % del tempo. Scarto medio dovuto all’allineamento: {mm} sul bersaglio a 10 m.',
      r_a_good: 'Eccellente: le tue luci sono rimaste uguali.', r_a_mid: 'Bene. Guarda il mirino, non il visuale: la correzione diventa più fine.', r_a_bad: 'L’allineamento si sposta: guarda il mirino e correggi con piccoli tocchi.',
      shot: 'Colpo', total: 'Totale', mean: 'Media', group: 'Rosata', pts: 'pt',
      lost: 'Scarti sul bersaglio', from_ang: 'vengono dall’allineamento (errore angolare)', from_par: 'vengono dalla tenuta (errore parallelo)',
      last: 'Ultimo colpo: {z} — tenuta {p} mm, allineamento {a} mm sul bersaglio.',
      adv_ang: 'I tuoi scarti vengono soprattutto dall’allineamento: guarda il mirino, non il visuale, e spara quando le luci sono uguali.',
      adv_par: 'I tuoi scarti vengono soprattutto dalla tenuta: accetta la zona di oscillazione, mantieni l’allineamento e spara senza cercare di «prendere» il centro.',
      adv_off: 'La rosata è spostata: è il momento di regolare gli organi di mira.', clics: 'I miei clic di regolazione',
      adv_good: 'Bellissima rosata: continua a mirare così!',
      adv_late: 'Spari spesso tardi (tempo medio {s} s): oltre i 7 secondi, abbassa l’arma e ricomincia.',
      adv_early: 'Spari molto presto (tempo medio {s} s): lascia stabilizzare la tenuta prima di sparare.',
      adv_win: '{n} colpi su {t} nella finestra giusta, tempo medio {s} s.',
      z_settle: 'Stabilizzazione', z_good: 'Finestra giusta', z_tired: 'Fatica', z_rest: 'Abbassa l’arma!', z_down: 'Arma abbassata',
      s_post: 'Mirino', s_notch: 'Tacca di mira', s_marge: 'Margine bianco', s_focus: 'Messa a fuoco',
      o_thin: 'sottile', o_med: 'medio', o_wide: 'largo', o_narrow: 'stretta',
      g0: 'nessuno (ore 6)', g1: 'piccolo', g2: 'medio', g3: 'grande', f_post: 'mirino nitido', f_target: 'bersaglio nitido',
      cmp_res: 'Media {m} pt per colpo · rosata {g} mm · il {a} % degli scarti viene dall’allineamento.',
      cmp_prev: 'Regolazione precedente ({r}): media {m}, rosata {g} mm.',
      n_nolight: 'Nessuna luce visibile: il mirino riempie la tacca, l’allineamento non si può giudicare.',
      n_tight: 'Luci molto sottili: si distinguono male, l’allineamento è più difficile da giudicare.',
      n_widel: 'Luci molto larghe: il mirino «galleggia» nella tacca, è difficile giudicare se è centrato.',
      n_focus_t: 'Bersaglio nitido, mirino sfocato: l’occhio non giudica più l’allineamento, gli errori angolari aumentano molto.',
      n_marge0: 'Visuale appoggiato sul mirino: il nero «mangia» la parte alta del mirino, l’altezza si giudica male.',
      n_marge3: 'Margine grande: la linea di mira si legge bene, ma l’altezza si giudica peggio.',
      n_ok: 'Regolazione equilibrata: luci leggibili, mirino nitido e margine comodo.',
      zoom: 'Gli spostamenti del mirino nella tacca sono ingranditi 3 volte per renderli visibili.',
      a_scene: 'Immagine di mira: tacca, mirino e bersaglio', a_target: 'Bersaglio pistola 10 m con gli impatti',
      done: 'Serie terminata', s: 's', hint_fire: 'Tocca «Tiro» al momento giusto.', hint_raise: 'Tocca «Alza l’arma» per iniziare.',
      empty: 'Gli impatti compaiono qui.',
      miss: 'fuori bersaglio', m_move: 'Spostare il mirino', d_move: 'Trascina il mirino nella tacca (dito, mouse o frecce della tastiera): il punto rosso mostra subito l’impatto sul bersaglio. Spara per conservarne traccia, ricentra per ricominciare. Il braccio si muove secondo il cursore «Movimento del braccio» (0 % per un’arma immobile).', center: 'Ricentra', s_mv: 'Mirino', dr: 'a destra', dl: 'a sinistra', du: 'in alto', dd: 'in basso', cen: 'centrato', imp: 'Impatto', from_c: 'dal centro', zone: 'zona', s_pt: 'Impatto potenziale', n_pt: 'Il punto rosso mostra dove andrebbe il colpo se sparassi adesso.', s_bg: 'Movimento del braccio', s_bga: 'Movimento del mirino', n_noga: 'Mirino immobile nella tacca: l’allineamento resta perfetto, resta solo la tenuta.', b0: 'nessuno', b1: 'debole', b2: 'normale', b3: 'forte', n_nobg: 'Senza movimento, come con l’arma appoggiata su un cuscino: resta solo l’allineamento (e lo sgancio).',
      cmp_same: 'Ogni simulazione usa la stessa serie di colpi: cambia solo la regolazione.'
    },
    pt: {
      m_align: 'Alinhar', m_fire: 'Disparar', m_time: 'Tempo de pontaria', m_cmp: 'Comparar afinações',
      d_align: 'O ponto de mira desloca-se no entalhe. Arraste-o com o dedo ou o rato (ou com as setas do teclado) para manter luzes iguais e o topo do ponto de mira rente ao entalhe, durante 20 segundos.',
      d_fire: 'O braço oscila, como na realidade, e o ponto de mira mexe-se um pouco no entalhe. Dispare com o botão «Tiro» (ou a barra de espaços) quando o alinhamento estiver certo na zona de pontaria. Série de 10 tiros.',
      d_time: 'Levante a arma: a pega estabiliza, depois a visão e os músculos cansam-se. Dispare na janela certa; caso contrário, pouse a arma e recomece. Série de 10 tiros.',
      d_cmp: 'Mude o ponto de mira, o entalhe, a margem branca e a focagem: a imagem de pontaria muda. Depois simule 20 tiros para comparar os agrupamentos.',
      level: 'Nível', lv0: 'Iniciante', lv1: 'Experiente', lv2: 'Especialista',
      start: 'Começar (20 s)', again: 'Recomeçar', fire: 'Tiro', raise: 'Levantar a arma', rest: 'Pousar a arma', newser: 'Nova série', sim20: 'Simular 20 tiros',
      aligned: 'Alinhado', notal: 'Não alinhado', lights: 'Luzes', left: 'esquerda', right: 'direita', height: 'Altura', hi: 'ponto de mira alto', lo: 'ponto de mira baixo', ok: 'rente', time: 'Tempo',
      res_align: 'Alinhamento certo {p} % do tempo. Desvio médio devido ao alinhamento: {mm} no alvo a 10 m.',
      r_a_good: 'Excelente: as suas luzes mantiveram-se iguais.', r_a_mid: 'Bem. Olhe para o ponto de mira, não para o visual: a correção fica mais fina.', r_a_bad: 'O alinhamento desvia-se: olhe para o ponto de mira e corrija com pequenos toques.',
      shot: 'Tiro', total: 'Total', mean: 'Média', group: 'Agrupamento', pts: 'pts',
      lost: 'Desvios no alvo', from_ang: 'vêm do alinhamento (erro angular)', from_par: 'vêm da pega (erro paralelo)',
      last: 'Último tiro: {z} — pega {p} mm, alinhamento {a} mm no alvo.',
      adv_ang: 'Os seus desvios vêm sobretudo do alinhamento: olhe para o ponto de mira, não para o visual, e dispare quando as luzes forem iguais.',
      adv_par: 'Os seus desvios vêm sobretudo da pega: aceite a zona de oscilação, mantenha o alinhamento e dispare sem tentar «apanhar» o centro.',
      adv_off: 'O agrupamento está deslocado: é altura de afinar os aparelhos de pontaria.', clics: 'Os meus cliques de afinação',
      adv_good: 'Agrupamento muito bonito: continue a apontar assim!',
      adv_late: 'Dispara muitas vezes tarde (tempo médio {s} s): depois de 7 segundos, pouse a arma e recomece.',
      adv_early: 'Dispara muito cedo (tempo médio {s} s): deixe a pega estabilizar antes de disparar.',
      adv_win: '{n} tiros em {t} na janela certa, tempo médio {s} s.',
      z_settle: 'Estabilização', z_good: 'Janela certa', z_tired: 'Fadiga', z_rest: 'Pouse a arma!', z_down: 'Arma pousada',
      s_post: 'Ponto de mira', s_notch: 'Entalhe', s_marge: 'Margem branca', s_focus: 'Focagem',
      o_thin: 'fino', o_med: 'médio', o_wide: 'largo', o_narrow: 'estreito',
      g0: 'nenhuma (6 horas)', g1: 'pequena', g2: 'média', g3: 'grande', f_post: 'ponto de mira nítido', f_target: 'alvo nítido',
      cmp_res: 'Média {m} pts por tiro · agrupamento {g} mm · {a} % dos desvios vêm do alinhamento.',
      cmp_prev: 'Afinação anterior ({r}): média {m}, agrupamento {g} mm.',
      n_nolight: 'Já não se vê luz: o ponto de mira enche o entalhe, o alinhamento não se pode avaliar.',
      n_tight: 'Luzes muito finas: distinguem-se mal, o alinhamento é mais difícil de avaliar.',
      n_widel: 'Luzes muito largas: o ponto de mira «flutua» no entalhe, é difícil avaliar se está centrado.',
      n_focus_t: 'Alvo nítido, ponto de mira desfocado: o olho deixa de avaliar o alinhamento, os erros angulares aumentam muito.',
      n_marge0: 'Visual pousado no ponto de mira: o preto «come» o topo do ponto de mira, a altura avalia-se mal.',
      n_marge3: 'Margem grande: a linha de mira lê-se bem, mas a altura avalia-se pior.',
      n_ok: 'Afinação equilibrada: luzes legíveis, ponto de mira nítido e margem confortável.',
      zoom: 'Os desvios do ponto de mira no entalhe são ampliados 3 vezes para serem visíveis.',
      a_scene: 'Imagem de pontaria: entalhe, ponto de mira e alvo', a_target: 'Alvo de pistola 10 m com os impactos',
      done: 'Série terminada', s: 's', hint_fire: 'Toque em «Tiro» no momento certo.', hint_raise: 'Toque em «Levantar a arma» para começar.',
      empty: 'Os impactos aparecem aqui.',
      miss: 'fora do alvo', m_move: 'Mover o ponto de mira', d_move: 'Arraste o ponto de mira no entalhe (dedo, rato ou setas do teclado): o ponto vermelho mostra logo o impacto no alvo. Dispare para guardar o registo, recentre para recomeçar. O braço mexe-se segundo o cursor «Movimento do braço» (0 % para uma arma imóvel).', center: 'Recentrar', s_mv: 'Ponto de mira', dr: 'à direita', dl: 'à esquerda', du: 'em cima', dd: 'em baixo', cen: 'centrado', imp: 'Impacto', from_c: 'do centro', zone: 'zona', s_pt: 'Impacto potencial', n_pt: 'O ponto vermelho mostra onde iria o tiro se disparasse agora.', s_bg: 'Movimento do braço', s_bga: 'Movimento do ponto de mira', n_noga: 'Ponto de mira imóvel no entalhe: o alinhamento fica perfeito, só resta a pega.', b0: 'nenhum', b1: 'fraco', b2: 'normal', b3: 'forte', n_nobg: 'Sem movimento, como com a arma apoiada numa almofada: só resta o alinhamento (e o disparo).',
      cmp_same: 'Cada simulação usa a mesma série de tiros: só muda a afinação.'
    }
  };
  var T = I[LG] || I.fr;
  function tr(k, o) { var s = T[k] || I.fr[k] || k; if (o) Object.keys(o).forEach(function (x) { s = s.split('{' + x + '}').join(o[x]); }); return s; }
  var CL = LG === 'fr' ? '\u00a0: ' : ': ';
  function nf(x, d) { return Number(x).toLocaleString(LG === 'en' ? 'en-GB' : LG, { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var CLICS = 'https://pistol.montirsportif.com/' + (LG === 'fr' ? '' : LG + '/') + 'reglage-clics.html';

  /* ---------- modèle ---------- */
  var SR = 350, DIST = 10000, KA = DIST / SR;         /* 1 mm au guidon ≈ 28,6 mm en cible */
  var R10 = 5.75, STEP = 8, RP = 2.25, RMAX = 77.75; /* cible pistolet 10 m (mm) */
  function ring(d) { if (d - RP > RMAX) return 0; if (d <= R10 + RP) return 10; return Math.max(1, 10 - Math.ceil((d - R10 - RP) / STEP)); }
  var LV = [ /* tenue σ (mm en cible), guidon σ (mm), dérive du guidon en mode Aligner (mm/√s) */
    { sp: 19, sa: 0.2, dr: 0.11 }, { sp: 11, sa: 0.11, dr: 0.08 }, { sp: 6, sa: 0.055, dr: 0.055 }];
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function ou(x, tau, sig, dt) { return x - x / tau * dt + sig * Math.sqrt(2 * dt / tau) * gauss(); }

  /* ---------- état ---------- */
  function BGF() { return S.bg / 60; }
  function BGA() { return S.bga / 60; }  /* 0 % = arme posée, 60 % = bouger normal, 100 % = fort */
  var S = { mode: 'fire', pt: 1, lv: 1, bg: 60, bga: 60, post: 1, notch: 1, marge: 2, focus: 'post' };
  try { var sv = JSON.parse(localStorage.getItem('mts-simu-visee') || 'null'); if (sv && sv.bg !== undefined && sv.bg <= 3) sv.bg = [0, 30, 60, 100][sv.bg];
  if (sv) ['pt', 'lv', 'bg', 'bga', 'post', 'notch', 'marge', 'focus'].forEach(function (k) { if (sv[k] !== undefined) S[k] = sv[k]; }); } catch (e) {}
  function save() { try { localStorage.setItem('mts-simu-visee', JSON.stringify({ pt: S.pt, lv: S.lv, bg: S.bg, bga: S.bga, post: S.post, notch: S.notch, marge: S.marge, focus: S.focus })); } catch (e) {} }
  var P = { x: 0, y: 0 }, A = { x: 0, y: 0 }, DP = { x: 0, y: 0 };       /* tenue (mm en cible), guidon dans le cran (mm) */
  var AL = { run: false, t: 0, ok: 0, sum: 0, done: false };
  var TM = { up: false, t: 0 };
  var SH = { move: [], fire: [], time: [] }, CMP = { cur: null, prev: null, shots: [] };
  var pause = 0, lastT = 0, visible = true;

  /* ---------- styles ---------- */
  var css = '.sv-app{background:#fff;border:1px solid var(--line,#d3d9e1);border-radius:14px;padding:1rem;margin:1rem 0;box-sizing:border-box;width:calc(100vw - 32px);margin-left:calc(50% - 50vw + 16px);position:relative}' +
    '.sv-tabs{display:flex;flex-wrap:wrap;gap:.4rem;margin:0 0 .6rem}.sv-tabs button,.sv-bt button,.sv-opt button{font:inherit;font-size:.9rem;padding:.4rem .85rem;border-radius:999px;border:1px solid var(--line,#d3d9e1);background:#fff;color:var(--txt,#1b2430);cursor:pointer}' +
    '.sv-tabs button[aria-selected=true]{background:var(--txt,#1b2430);border-color:var(--txt,#1b2430);color:#fff}' +
    '.sv-bt{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin:.6rem 0}.sv-bt .sv-main{background:var(--acc,#e0601f);border-color:var(--acc,#e0601f);color:#fff;font-weight:700;padding:.55rem 1.3rem;font-size:1rem}' +
    '.sv-bt button:disabled{opacity:.45;cursor:default}.sv-opt{display:flex;flex-wrap:wrap;gap:.3rem;align-items:center;margin:.35rem 0}.sv-opt>span{font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--mut,#5a6676);min-width:8.5rem}' +
    '.sv-opt button{font-size:.82rem;padding:.25rem .7rem}.sv-opt button[aria-pressed=true]{background:var(--acc,#e0601f);border-color:var(--acc,#e0601f);color:#fff}' +
    '.sv-d{margin:0 0 .5rem;color:var(--mut,#5a6676);font-size:.92rem}.sv-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:1rem;align-items:start}' +
    '.sv-cv{width:100%;max-width:calc(74vh * 560 / 360);margin:0 auto;height:auto;display:block;border-radius:12px;background:#dfe3e8;touch-action:pan-y;outline:none}.sv-cv:focus-visible{box-shadow:0 0 0 3px var(--acc,#e0601f)}.sv-cv.drag{touch-action:none;cursor:grab}' +
    '.sv-zoom{font-size:.75rem;color:var(--mut,#5a6676);margin:.3rem 0 0}.sv-live{display:flex;flex-wrap:wrap;gap:.3rem .9rem;font-size:.85rem;margin:.4rem 0 0;min-height:1.3em}.sv-live b{font-variant-numeric:tabular-nums}' +
    '.sv-tg svg{width:100%;max-width:min(440px,60vh);height:auto;display:block;margin:0 auto}.sv-res{font-size:.9rem;margin-top:.5rem}.sv-res p{margin:.35rem 0}.sv-res .sv-adv{background:color-mix(in srgb,var(--acc,#e0601f) 9%,#fff);border-left:4px solid var(--acc,#e0601f);border-radius:0 10px 10px 0;padding:.5rem .7rem}' +
    '.sv-kpi{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem;margin:.4rem 0}.sv-kpi div{background:var(--bg,#f4f6f8);border:1px solid var(--line,#d3d9e1);border-radius:10px;padding:.35rem;text-align:center}.sv-kpi b{display:block;font-size:1.25rem;color:var(--acc,#e0601f);font-variant-numeric:tabular-nums}.sv-kpi span{font-size:.72rem;color:var(--mut,#5a6676)}' +
    '.sv-split{display:flex;height:12px;border-radius:99px;overflow:hidden;margin:.3rem 0}.sv-split i{display:block;height:100%}' +
    '.sv-gauge{position:relative;display:flex;height:22px;border-radius:99px;margin:.5rem 0 .2rem}.sv-gauge span{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:#fff;font-size:.68rem;font-weight:700;line-height:22px;text-align:center;padding:0 2px}.sv-gauge span:first-child{border-radius:99px 0 0 99px}.sv-gauge span:nth-child(4){border-radius:0 99px 99px 0}.sv-gauge i{position:absolute;top:-4px;width:4px;height:30px;background:#1b2430;border-radius:2px;transform:translateX(-2px);left:0;box-shadow:0 0 0 1.5px #fff}' +
    '.sv-note{font-size:.88rem;margin:.5rem 0 0;padding:.45rem .7rem;background:var(--bg,#f4f6f8);border-radius:10px}' +
    '.sv-lb{display:inline-block;width:40px;height:8px;background:var(--bg,#eef1f4);border:1px solid var(--line,#d3d9e1);border-radius:4px;vertical-align:middle;overflow:hidden}.sv-lb i{display:block;height:100%;background:#f0b45a}.sv-rg input{flex:1 1 160px;max-width:320px;accent-color:var(--acc,#e0601f)}.sv-rg b{min-width:3.2rem;font-variant-numeric:tabular-nums;color:var(--acc,#e0601f)}.sv-hide{display:none!important}@media (max-width:760px){.sv-grid{grid-template-columns:1fr}.sv-opt>span{min-width:100%}}';
  if (!document.getElementById('sv-css')) { var st = document.createElement('style'); st.id = 'sv-css'; st.textContent = css; document.head.appendChild(st); }

  /* ---------- interface ---------- */
  var MODES = ['move', 'align', 'fire', 'time', 'cmp'];
  function opt(k, vals) { return '<div class="sv-opt" data-k="' + k + '"><span>' + T['s_' + k] + '</span>' + vals.map(function (v) { return '<button type="button" data-v="' + v[0] + '" aria-pressed="false">' + esc(v[1]) + '</button>'; }).join('') + '</div>'; }
  box.className = 'sv-app';
  box.innerHTML =
    '<div class="sv-tabs" role="tablist">' + MODES.map(function (m) { return '<button type="button" role="tab" data-m="' + m + '">' + T['m_' + m] + '</button>'; }).join('') + '</div>' +
    '<p class="sv-d" data-o="d"></p>' +
    '<div class="sv-opt" data-k="pt"><span>' + T.s_pt + '</span><button type="button" data-v="1" aria-pressed="false">✓</button><button type="button" data-v="0" aria-pressed="false">✗</button><small style="flex:1 1 14rem;color:var(--mut,#5a6676)">' + T.n_pt + '</small></div>' +
    '<div class="sv-opt" data-k="lv"><span>' + T.level + '</span>' + [0, 1, 2].map(function (i) { return '<button type="button" data-v="' + i + '" aria-pressed="false">' + T['lv' + i] + '</button>'; }).join('') + '</div>' +
    '<div class="sv-opt sv-rg"><span>' + T.s_bg + '</span><input type="range" min="0" max="100" step="5" data-o="bgr" aria-label="' + esc(T.s_bg) + '"><b data-o="bgv"></b></div>' +
    '<div class="sv-opt sv-rg"><span>' + T.s_bga + '</span><input type="range" min="0" max="100" step="5" data-o="bgar" aria-label="' + esc(T.s_bga) + '"><b data-o="bgav"></b></div>' +
    '<p class="sv-note sv-hide" data-o="banote">' + T.n_noga + '</p>' + '<p class="sv-note sv-hide" data-o="bnote">' + T.n_nobg + '</p>' +
    '<div data-o="cmpopt">' + opt('post', [[0, T.o_thin], [1, T.o_med], [2, T.o_wide]]) + opt('notch', [[0, T.o_narrow], [1, T.o_med], [2, T.o_wide]]) +
      opt('marge', [[0, T.g0], [1, T.g1], [2, T.g2], [3, T.g3]]) + opt('focus', [['post', T.f_post], ['target', T.f_target]]) + '</div>' +
    '<div class="sv-grid"><div><canvas class="sv-cv" width="560" height="360" tabindex="0" role="img" aria-label="' + esc(T.a_scene) + '"></canvas>' +
      '<div data-o="gauge" class="sv-hide"><div class="sv-gauge"><span style="width:21.4%;background:#e9a23b">' + T.z_settle + '</span><span style="width:28.6%;background:#3d9a5b">' + T.z_good + '</span><span style="width:28.6%;background:#e9a23b">' + T.z_tired + '</span><span style="width:21.4%;background:#d9534f">14 s</span><i></i></div></div>' +
      '<div class="sv-live" data-o="live" aria-live="polite"></div>' +
      '<div class="sv-bt" data-o="bt"></div><p class="sv-zoom">' + T.zoom + '</p></div>' +
      '<div><div class="sv-tg" data-o="tg"></div><div class="sv-res" data-o="res" aria-live="polite"></div></div></div>';
  var cv = box.querySelector('canvas'), cx2 = cv.getContext('2d');
  var $ = function (o) { return box.querySelector('[data-o=' + o + ']'); };
  var W = 560, H = 360, DPR = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * DPR; cv.height = H * DPR; cx2.scale(DPR, DPR);

  /* ---------- dessin de l'image de visée ---------- */
  var G = 21, SX = G * 3;                    /* px par mm (organes de visée), agrandissement des décalages du guidon */
  var KP = 1.5, VR = 29.75 * KP, CARD = 85 * KP; /* px par mm en cible, rayon du visuel noir, demi-carton */
  var POSTW = [72, 85, 100], NOTCHW = [96, 112, 132], MARGE = [0, 22, 42, 84];
  var TOPY = 232, CX = W / 2;
  var FILT = false; try { cx2.filter = 'blur(2px)'; FILT = cx2.filter === 'blur(2px)'; cx2.filter = 'none'; } catch (e) {}
  function softRect(x, y, w, h, b, col) {
    cx2.fillStyle = col;
    if (b >= 0.8 && FILT) { cx2.filter = 'blur(' + (b * .7).toFixed(1) + 'px)'; cx2.fillRect(x, y, w, h); cx2.filter = 'none'; return; }
    if (b < 0.8) { cx2.globalAlpha = 1; cx2.fillRect(x, y, w, h); return; }
    cx2.globalAlpha = 1; cx2.fillRect(x + b * .5, y + b * .5, Math.max(0, w - b), Math.max(0, h - b));
    var n = 5; cx2.globalAlpha = .22;
    for (var i = 0; i < n; i++) { var e = b * (i / (n - 1) - 0.5) * 2; cx2.fillRect(x - e, y - e, w + 2 * e, h + 2 * e); }
    cx2.globalAlpha = 1;
  }
  function softDisc(x, y, r, b, col) {
    if (b >= 0.8 && FILT) { cx2.filter = 'blur(' + (b * .7).toFixed(1) + 'px)'; cx2.fillStyle = col; cx2.beginPath(); cx2.arc(x, y, r, 0, 7); cx2.fill(); cx2.filter = 'none'; return; }
    if (b < 0.8) { cx2.fillStyle = col; cx2.beginPath(); cx2.arc(x, y, r, 0, 7); cx2.fill(); return; }
    var g = cx2.createRadialGradient(x, y, Math.max(0, r - b), x, y, r + b);
    g.addColorStop(0, col); g.addColorStop(1, 'rgba(60,63,68,0)');
    cx2.fillStyle = g; cx2.beginPath(); cx2.arc(x, y, r + b, 0, 7); cx2.fill();
  }
  function draw(fatigueBlur, down) {
    var pw = POSTW[S.post], nw = NOTCHW[S.notch], tb = S.focus === 'post' ? 6 : 0.5, sb = (S.focus === 'post' ? 0 : 4) + (fatigueBlur || 0);
    cx2.clearRect(0, 0, W, H);
    cx2.fillStyle = '#dfe3e8'; cx2.fillRect(0, 0, W, H);
    var vy = TOPY - MARGE[S.marge] - VR;          /* centre idéal du visuel */
    var tx = CX - P.x * KP, ty = vy + P.y * KP;    /* la cible se déplace à l'inverse de l'arme */
    if (down) ty += 260;
    softRect(tx - CARD, ty - CARD, CARD * 2, CARD * 2, tb, '#ffffff');
    softDisc(tx, ty, VR, tb, S.focus === 'post' ? '#4a4d52' : '#1d1f22');
    if (S.focus !== 'post') { cx2.strokeStyle = 'rgba(255,255,255,.55)'; cx2.lineWidth = 0.8; [21.75, 13.75].forEach(function (r) { cx2.beginPath(); cx2.arc(tx, ty, r * KP, 0, 7); cx2.stroke(); }); }
    if (down) { ptSvg(null); cx2.fillStyle = '#5a6676'; cx2.font = '600 18px system-ui,sans-serif'; cx2.textAlign = 'center'; cx2.fillText(T.z_down, CX, 120); return; }
    /* guidon (derrière), puis les deux blocs du cran de mire */
    var px = CX + A.x * SX - pw / 2, py = TOPY - A.y * SX;
    softRect(px, py, pw, H - py + 10, sb, '#15181c');
    softRect(-10, TOPY, CX - nw / 2 + 10, H - TOPY + 10, sb, '#1f2328');
    softRect(CX + nw / 2, TOPY, W - CX - nw / 2 + 10, H - TOPY + 10, sb, '#1f2328');
    if (S.pt) {
      var ix = P.x + A.x * KA, iy = P.y + A.y * KA;
      cx2.beginPath(); cx2.arc(tx + ix * KP, ty - iy * KP, 4.5, 0, 7); cx2.fillStyle = '#e8201a'; cx2.fill(); cx2.lineWidth = 1.5; cx2.strokeStyle = '#fff'; cx2.stroke();
      ptSvg(ix, iy);
    } else ptSvg(null);
  }

  /* ---------- cible et résultats ---------- */
  var ptEl = null;
  function ptSvg(x, y) {
    if (!ptEl || !ptEl.isConnected) ptEl = box.querySelector('.sv-pt');
    if (!ptEl) return;
    if (x === null || Math.hypot(x, y) > 80) { ptEl.style.display = 'none'; return; }
    ptEl.style.display = ''; ptEl.setAttribute('cx', x.toFixed(2)); ptEl.setAttribute('cy', (-y).toFixed(2));
  }
  function targetSVG(shots, big) {
    var s = '<svg viewBox="-82 -82 164 164" role="img" aria-label="' + esc(T.a_target) + '"><rect x="-82" y="-82" width="164" height="164" rx="6" fill="#f6f1e4"/>';
    s += '<circle r="29.75" fill="#1b2430"/>';
    for (var z = 1; z <= 10; z++) { var r = R10 + (10 - z) * STEP; s += '<circle r="' + r + '" fill="none" stroke="' + (z >= 7 ? '#f6f1e4' : '#1b2430') + '" stroke-width=".35"/>'; }
    s += '<circle r="2.5" fill="none" stroke="#f6f1e4" stroke-width=".3"/>';
    for (z = 1; z <= 8; z++) { var rr = R10 + (10 - z) * STEP - 4; s += '<text x="0" y="' + (-rr + 1.4) + '" font-size="4" text-anchor="middle" fill="' + (z >= 7 ? '#f6f1e4' : '#1b2430') + '">' + z + '</text>'; }
    shots.forEach(function (h, i) { var last = i === shots.length - 1; s += '<circle cx="' + h.x.toFixed(2) + '" cy="' + (-h.y).toFixed(2) + '" r="' + RP + '" fill="' + (last ? '#f2b705' : '#12938a') + '" stroke="#fff" stroke-width=".5"' + (last && !big ? '' : ' opacity=".9"') + '/>'; });
    s += '<circle class="sv-pt" r="' + RP + '" fill="#e8201a" stroke="#fff" stroke-width=".6" style="display:none"/>';
    return s + '</svg>';
  }
  function stats(shots) {
    var n = shots.length, tot = 0, sa = 0, sp = 0, mx = 0, my = 0, g = 0;
    shots.forEach(function (h) { tot += h.z; sa += h.ax * h.ax + h.ay * h.ay; sp += h.px * h.px + h.py * h.py; mx += h.x; my += h.y; });
    for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) g = Math.max(g, Math.hypot(shots[i].x - shots[j].x, shots[i].y - shots[j].y));
    return { n: n, tot: tot, mean: n ? tot / n : 0, share: sa + sp ? sa / (sa + sp) : 0, g: g, off: n ? Math.hypot(mx / n, my / n) : 0, mt: n ? shots.reduce(function (a, h) { return a + (h.t || 0); }, 0) / n : 0, win: shots.filter(function (h) { return h.t >= 3 && h.t <= 7; }).length };
  }
  function kpi(st) {
    return '<div class="sv-kpi"><div><b>' + st.tot + '</b><span>' + T.total + ' (' + st.n + ')</span></div><div><b>' + nf(st.mean, 1) + '</b><span>' + T.mean + '</span></div><div><b>' + (st.n > 1 ? nf(st.g, 0) + ' mm' : '–') + '</b><span>' + T.group + '</span></div></div>' +
      '<div class="sv-split" title="' + nf(st.share * 100, 0) + ' %"><i style="width:' + (st.share * 100).toFixed(1) + '%;background:#e0601f"></i><i style="width:' + (100 - st.share * 100).toFixed(1) + '%;background:#12938a"></i></div>' +
      '<p style="font-size:.82rem;margin:.1rem 0"><b style="color:#e0601f">' + nf(st.share * 100, 0) + ' %</b> ' + T.from_ang + ' · <b style="color:#12938a">' + nf(100 - st.share * 100, 0) + ' %</b> ' + T.from_par + '</p>';
  }
  function advice(st, timed) {
    var a = [];
    if (st.mean >= 9.3) a.push(T.adv_good);
    else if (st.share > 0.5) a.push(T.adv_ang); else a.push(T.adv_par);
    if (st.n >= 5 && st.off > 9 && st.off > st.g / 3) a.push(T.adv_off + ' <a href="' + CLICS + '">' + T.clics + ' ↗</a>');
    if (timed) {
      a.push(tr('adv_win', { n: st.win, t: st.n, s: nf(st.mt, 1) }));
      if (st.mt > 7) a.push(tr('adv_late', { s: nf(st.mt, 1) })); else if (st.mt < 2.5) a.push(tr('adv_early', { s: nf(st.mt, 1) }));
    }
    return '<p class="sv-adv">' + a.join('<br>') + '</p>';
  }
  function showShots(mode) {
    var sh = SH[mode], st = stats(sh), last = sh[sh.length - 1];
    $('tg').innerHTML = targetSVG(sh, false);
    var h = '';
    if (!sh.length) h = '<p style="color:var(--mut,#5a6676)">' + T.empty + '</p>';
    else {
      h += '<p><b>' + T.shot + ' ' + sh.length + ' / 10</b> · ' + tr('last', { z: last.z, p: nf(Math.hypot(last.px, last.py), 0), a: nf(Math.hypot(last.ax, last.ay), 0) }) + '</p>' + kpi(st);
      if (sh.length >= 10) h += '<p><b>' + T.done + '</b></p>' + advice(st, mode === 'time');
    }
    $('res').innerHTML = h;
  }

  /* ---------- tir ---------- */
  function shoot(mode) {
    var sh = SH[mode]; if (sh.length >= 10 || pause > 0) return;
    if (mode === 'time' && !TM.up) return;
    var ax = A.x * KA, ay = A.y * KA, x = DP.x + ax, y = DP.y + ay, d = Math.hypot(x, y);
    sh.push({ x: x, y: y, px: DP.x, py: DP.y, ax: ax, ay: ay, z: ring(d), t: mode === 'time' ? TM.t : 0 });
    pause = 0.6; if (mode === 'time') TM.up = false;
    showShots(mode); buttons();
  }

  /* ---------- comparer ---------- */
  function cmpFactors() {
    var L = (NOTCHW[S.notch] - POSTW[S.post]) / 2, fa = L <= 3 ? 4 : 1 + Math.pow((L - 13) / 9, 2);
    if (S.focus === 'target') fa *= 3.6;
    var fv = [1.7, 1, 1.12, 1.6][S.marge], fp = 1;
    return { L: L, fa: fa, fv: fv, fp: fp };
  }
  function cmpNote() {
    var f = cmpFactors(), n = [];
    if (f.L <= 3) n.push(T.n_nolight); else if (f.L < 8) n.push(T.n_tight); else if (f.L > 20) n.push(T.n_widel);
    if (S.focus === 'target') n.push(T.n_focus_t);
    if (S.marge === 0) n.push(T.n_marge0); else if (S.marge === 3) n.push(T.n_marge3);
    return '<p class="sv-note">' + (n.length ? n.join(' ') : T.n_ok) + '</p>';
  }
  function label() { return T.s_bg + ' ' + S.bg + '\u00a0% / ' + T.s_bga + ' ' + S.bga + '\u00a0% / ' + [T.o_thin, T.o_med, T.o_wide][S.post] + ' / ' + [T.o_narrow, T.o_med, T.o_wide][S.notch] + ' / ' + [T.g0, T.g1, T.g2, T.g3][S.marge] + ' / ' + (S.focus === 'post' ? T.f_post : T.f_target); }
  function simCmp() {
    var f = cmpFactors(), lv = LV[S.lv], sh = [];
    if (!CMP.n) { CMP.n = []; for (var k = 0; k < 80; k++) CMP.n.push(gauss()); }
    var q = 0, gn = function () { return CMP.n[q++]; };
    for (var i = 0; i < 20; i++) {
      var px = gn() * lv.sp * f.fp * BGF(), py = gn() * lv.sp * f.fp * f.fv * BGF(), ax = gn() * lv.sa * f.fa * KA * BGA(), ay = gn() * lv.sa * f.fa * KA * (S.marge === 0 ? 1.3 : 1) * BGA();
      var x = px + ax, y = py + ay; sh.push({ x: x, y: y, px: px, py: py, ax: ax, ay: ay, z: ring(Math.hypot(x, y)) });
    }
    if (CMP.cur) CMP.prev = CMP.cur;
    var st = stats(sh); CMP.cur = { m: st.mean, g: st.g, r: label() }; CMP.shots = sh;
    showCmp();
  }
  function showCmp() {
    $('tg').innerHTML = targetSVG(CMP.shots, true);
    var h = cmpNote();
    if (CMP.shots.length) { var st = stats(CMP.shots); h += kpi(st) + '<p>' + tr('cmp_res', { m: nf(st.mean, 2), g: nf(st.g, 0), a: nf(st.share * 100, 0) }) + '</p>'; }
    if (CMP.shots.length) h += '<p style="font-size:.8rem;color:var(--mut,#5a6676)">' + T.cmp_same + '</p>';
    if (CMP.prev) h += '<p style="color:var(--mut,#5a6676)">' + tr('cmp_prev', { r: esc(CMP.prev.r), m: nf(CMP.prev.m, 2), g: nf(CMP.prev.g, 0) }) + '</p>';
    $('res').innerHTML = h;
  }

  /* ---------- aligner ---------- */
  function showAlign() {
    $('tg').innerHTML = targetSVG([], false);
    var h = '';
    if (AL.done) {
      var p = AL.t ? 100 * AL.ok / AL.t : 0, mm = AL.t ? AL.sum / AL.t * KA : 0;
      h = '<p><b>' + T.done + '</b></p><div class="sv-kpi" style="grid-template-columns:1fr 1fr"><div><b>' + nf(p, 0) + ' %</b><span>' + T.aligned + '</span></div><div><b>' + nf(mm, 0) + ' mm</b><span>10 m</span></div></div>' +
        '<p>' + tr('res_align', { p: nf(p, 0), mm: nf(mm, 0) + ' mm' }) + '</p><p class="sv-adv">' + (p >= 70 ? T.r_a_good : p >= 40 ? T.r_a_mid : T.r_a_bad) + '</p>';
    }
    $('res').innerHTML = h;
  }

  /* ---------- boutons selon le mode ---------- */
  function buttons() {
    var b = $('bt'), m = S.mode, h = '';
    if (m === 'move') h = '<button type="button" class="sv-main" data-a="fire"' + (SH.move.length >= 10 ? ' disabled' : '') + '>' + T.fire + '</button><button type="button" data-a="center">' + T.center + '</button><button type="button" data-a="new">' + T.newser + '</button>';
    else if (m === 'align') h = '<button type="button" class="sv-main" data-a="start">' + (AL.run ? T.again : AL.done ? T.again : T.start) + '</button>';
    else if (m === 'fire') h = '<button type="button" class="sv-main" data-a="fire"' + (SH.fire.length >= 10 ? ' disabled' : '') + '>' + T.fire + '</button><button type="button" data-a="new">' + T.newser + '</button>';
    else if (m === 'time') h = (TM.up ? '<button type="button" class="sv-main" data-a="fire">' + T.fire + '</button><button type="button" data-a="rest">' + T.rest + '</button>' : '<button type="button" class="sv-main" data-a="raise"' + (SH.time.length >= 10 ? ' disabled' : '') + '>' + T.raise + '</button>') + '<button type="button" data-a="new">' + T.newser + '</button>';
    else h = '<button type="button" class="sv-main" data-a="sim">' + T.sim20 + '</button>';
    b.innerHTML = h;
  }
  $('bt').addEventListener('click', function (e) {
    var a = e.target.closest('button'); if (!a) return; a = a.dataset.a;
    if (a === 'start') { AL = { run: true, t: 0, ok: 0, sum: 0, done: false }; A.x = (Math.random() - .5) * .1; A.y = (Math.random() - .5) * .06; showAlign(); buttons(); cv.focus({ preventScroll: true }); }
    else if (a === 'fire') shoot(S.mode);
    else if (a === 'center') { A.x = 0; A.y = 0; }
    else if (a === 'new') { SH[S.mode] = []; TM.up = false; showShots(S.mode); buttons(); }
    else if (a === 'raise') { TM.up = true; TM.t = 0; buttons(); }
    else if (a === 'rest') { TM.up = false; buttons(); }
    else if (a === 'sim') simCmp();
  });
  function setMode(m) {
    S.mode = m; TM.up = false; AL.run = false;
    box.querySelectorAll('.sv-tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.m === m); });
    $('d').textContent = T['d_' + m];
    $('cmpopt').classList.toggle('sv-hide', m !== 'cmp');
    $('gauge').classList.toggle('sv-hide', m !== 'time');
    cv.classList.toggle('drag', m === 'align' || m === 'move'); if (m === 'move') { A.x = 0; A.y = 0; }
    $('live').textContent = '';
    if (m === 'align') showAlign(); else if (m === 'cmp') showCmp(); else showShots(m);
    buttons();
  }
  box.querySelector('.sv-tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
  function syncOpts() {
    $('bnote').classList.toggle('sv-hide', S.bg !== 0); $('bgr').value = S.bg; $('bgv').textContent = S.bg + '\u00a0%'; $('banote').classList.toggle('sv-hide', S.bga !== 0); $('bgar').value = S.bga; $('bgav').textContent = S.bga + '\u00a0%';
    box.querySelectorAll('.sv-opt').forEach(function (o) { var k = o.dataset.k; o.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(S[k]) === b.dataset.v); }); });
  }
  box.addEventListener('input', function (e) {
    var o = e.target.dataset.o; if (o !== 'bgr' && o !== 'bgar') return;
    if (o === 'bgr') { S.bg = +e.target.value; if (S.bg === 0) { P.x = 0; P.y = 0; } } else { S.bga = +e.target.value; if (S.bga === 0 && S.mode !== 'align') { A.x = 0; A.y = 0; } } save(); syncOpts(); if (S.mode === 'cmp') showCmp();
  });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('.sv-opt button'); if (!b) return;
    var k = b.parentNode.dataset.k, v = b.dataset.v; S[k] = (k === 'focus') ? v : +v; save(); syncOpts();
    if (S.mode === 'cmp') showCmp();
  });

  /* ---------- glisser le guidon (mode Aligner) ---------- */
  var drag = null;
  cv.addEventListener('pointerdown', function (e) { if (S.mode !== 'align' && S.mode !== 'move') return; drag = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); e.preventDefault(); });
  cv.addEventListener('pointermove', function (e) {
    if (!drag) return; var r = cv.getBoundingClientRect(), k = W / r.width;
    A.x += (e.clientX - drag.x) * k / SX; A.y -= (e.clientY - drag.y) * k / SX; drag = { x: e.clientX, y: e.clientY };
  });
  ['pointerup', 'pointercancel'].forEach(function (ev) { cv.addEventListener(ev, function () { drag = null; }); });
  cv.addEventListener('keydown', function (e) {
    var st = 0.01, k = e.key;
    if (S.mode === 'align' || S.mode === 'move') {
      if ((k === ' ' || k === 'Enter') && S.mode === 'move') { e.preventDefault(); shoot('move'); return; }
      if (k === 'ArrowLeft') A.x -= st; else if (k === 'ArrowRight') A.x += st; else if (k === 'ArrowUp') A.y += st; else if (k === 'ArrowDown') A.y -= st; else return;
      e.preventDefault();
    } else if ((k === ' ' || k === 'Enter') && (S.mode === 'fire' || S.mode === 'time')) { e.preventDefault(); if (S.mode === 'time' && !TM.up && pause <= 0) { TM.up = true; TM.t = 0; buttons(); } else shoot(S.mode); }
  });

  /* ---------- boucle d'animation ---------- */
  function dir(v, pos, neg) { return Math.abs(v) < 0.005 ? '' : nf(Math.abs(v), 2) + ' mm ' + (v > 0 ? pos : neg); }
  function mvLive() {
    var h = [dir(A.x, T.dr, T.dl), dir(A.y, T.du, T.dd)].filter(Boolean).join(', ') || T.cen;
    var ax = A.x * KA, ay = A.y * KA, x = P.x + ax, y = P.y + ay, z = ring(Math.hypot(x, y));
    return '<span>' + T.s_mv + CL + '<b>' + h + '</b></span><span>→ ' + T.imp + CL + '<b>' + nf(Math.hypot(x, y), 0) + ' mm</b> ' + T.from_c + ' (' + (z ? T.zone + ' <b>' + z + '</b>' : T.miss) + ')</span>';
  }
  function liveLights() {
    var pw = POSTW[S.post], nw = NOTCHW[S.notch], l = (nw - pw) / 2 + A.x * SX, r = (nw - pw) / 2 - A.x * SX;
    var hy = A.y > 0.02 ? T.hi : A.y < -0.02 ? T.lo : T.ok;
    var ok = Math.abs(A.x) < 0.03 && Math.abs(A.y) < 0.03;
    return '<span>' + T.lights + CL + T.left + ' <i class="sv-lb"><i style="width:' + Math.max(0, Math.min(40, l * 1.3)).toFixed(0) + 'px"></i></i> ' + T.right + ' <i class="sv-lb"><i style="width:' + Math.max(0, Math.min(40, r * 1.3)).toFixed(0) + 'px"></i></i></span><span>' + T.height + CL + '<b>' + hy + '</b></span><span style="font-weight:700;color:' + (ok ? '#2e7d32' : '#c41e3a') + '">' + (ok ? '✓ ' + T.aligned : '✗ ' + T.notal) + '</span>';
  }
  function tick(now) {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) { lastT = now; return; }
    var dt = Math.min(0.05, (now - (lastT || now)) / 1000); lastT = now;
    var lv = LV[S.lv], fb = 0, down = false;
    if (pause > 0) pause -= dt;
    if (S.mode === 'move') {
      P.x = ou(P.x, 1.1, lv.sp * BGF(), dt); P.y = ou(P.y, 1.1, lv.sp * BGF(), dt);
      A.x = Math.max(-0.45, Math.min(0.45, A.x)); A.y = Math.max(-0.35, Math.min(0.35, A.y));
      DP.x = P.x; DP.y = P.y;
      $('live').innerHTML = mvLive();
      draw(0, false); return;
    }
    if (S.mode === 'align') {
      P.x = ou(P.x, 1.5, 1.2 * BGF(), dt); P.y = ou(P.y, 1.5, 1.2 * BGF(), dt);
      if (AL.run) {
        A.x += (lv.dr * Math.sqrt(dt) * gauss() + 0.012 * dt) * BGA(); A.y += lv.dr * 0.7 * Math.sqrt(dt) * gauss() * BGA();
        A.x = Math.max(-0.45, Math.min(0.45, A.x)); A.y = Math.max(-0.35, Math.min(0.35, A.y));
        AL.t += dt; var e = Math.hypot(A.x, A.y); AL.sum += e * dt; if (Math.abs(A.x) < 0.03 && Math.abs(A.y) < 0.03) AL.ok += dt;
        if (AL.t >= 20) { AL.run = false; AL.done = true; showAlign(); buttons(); }
      }
      $('live').innerHTML = liveLights() + (AL.run ? '<span>' + T.time + CL + '<b>' + nf(Math.max(0, 20 - AL.t), 0) + ' s</b></span>' : '');
    } else {
      var g = 1, ent = 0;
      if (S.mode === 'time') {
        if (TM.up) {
          TM.t += dt; var t = TM.t;
          g = t < 1.5 ? 3 - 1.7 * t / 1.5 : t < 3 ? 1.3 - 0.3 * (t - 1.5) / 1.5 : t <= 7 ? 1 : t <= 11 ? 1 + 1.2 * (t - 7) / 4 : 2.2 + 0.25 * (t - 11);
          ent = 45 * Math.min(1, BGF()) * Math.exp(-t / 0.6);
          fb = t > 7 ? Math.min(6, (t - 7) * 1.3) : 0;
          box.querySelector('.sv-gauge i').style.left = Math.min(100, t / 14 * 100) + '%';
          $('live').innerHTML = '<span>' + T.time + CL + '<b>' + nf(t, 1) + ' s</b></span><span style="font-weight:700">' + (t < 3 ? T.z_settle : t <= 7 ? T.z_good : t <= 11 ? T.z_tired : T.z_rest) + '</span>';
          if (t > 14) { TM.up = false; buttons(); }
        } else { down = true; box.querySelector('.sv-gauge i').style.left = '0%'; $('live').innerHTML = SH.time.length < 10 ? '<span>' + T.hint_raise + '</span>' : ''; }
      } else if (S.mode === 'fire') $('live').innerHTML = SH.fire.length < 10 ? '<span>' + T.hint_fire + '</span>' : '';
      else $('live').textContent = '';
      var f = S.mode === 'cmp' ? cmpFactors() : { fa: 1, fp: 1, fv: 1 };
      P.x = ou(P.x, 1.1, lv.sp * f.fp * BGF(), dt); P.y = ou(P.y, 1.1, lv.sp * f.fp * BGF(), dt);
      A.x = ou(A.x, 0.8, lv.sa * f.fa * BGA(), dt); A.y = ou(A.y, 0.8, lv.sa * f.fa * 0.8 * BGA(), dt);
      var px = P.x, py = P.y; P.x = px * g; P.y = py * g + ent; DP.x = P.x; DP.y = P.y; draw(fb, down); P.x = px; P.y = py;
      return;
    }
    draw(0, false);
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(box);
  syncOpts(); setMode('move'); requestAnimationFrame(tick);
})();
