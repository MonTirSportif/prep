/* Fiche d'observation pistolet – contenu des trois fiches (10 m précision, 10 m fiche rapide, 25 m vitesse).
   type : "choix" (cases à cocher), "texte" (réponse libre), "temps" (durées en secondes) */
window.FO_FICHES = {
  "10m": {
    titre: "Pistola de precisão 10 m",
    sousTitre: "Pistola de precisão de pé",
    categories: [
      { nom: "Posição", items: [
        { l: "Aspeto geral da posição", o: ["Direito", "Arqueado", "Inclinado para trás"] },
        { l: "Estilo de posição", o: ["De perfil", "7/8", "3/4"] },
        { l: "Afastamento dos pés", o: ["Média", "Largo", "Estreito"] },
        { l: "Equilíbrio da bacia", o: ["Em retroversão", "Equilibrado", "Em anteversão"] },
        { l: "Eixos pés, ancas, ombros", o: ["Empilhado", "1 torção", "2 torções"] },
        { l: "Posição do ombro de trás", o: ["Baixo", "Alto"] },
        { l: "Posição do ombro da frente", o: ["Baixo", "Alto"] },
        { l: "Posição da cabeça", o: ["Direito", "Inclinado", "Inclinado para trás"] },
        { l: "Pegar na arma", o: ["Académico e aplicado", "Aproximado"] },
        { l: "Pressão na coronha", o: ["Intenso", "Firme", "Descontraído"] },
        { l: "Bloqueio pulso / braço", o: ["Eixo baixo", "Eixo alto", "Nenhum"] },
        { l: "Posição do dedo na lâmina do gatilho", o: ["Académico", "Baixo", "Outro (especificar)"] },
        { l: "Estabilidade", o: ["Boa", "Oscilação do corpo", "Mexe o braço", "Mexe o ponto de mira"] }
      ]},
      { nom: "A pontaria", items: [
        { l: "Estabilização (pausa com o braço levantado), pistola calma", o: ["Nem por isso", "Média", "Longo"] },
        { l: "A entrada no alvo", o: ["Direto (ataque)", "Por cima", "Regularidade do gesto"] },
        { l: "Tomada da linha de mira", o: ["Nada se mexe", "Movimento da cabeça", "Contração do pulso"] }
      ]},
      { nom: "Disparo", items: [
        { l: "Tomada do segundo tempo", o: ["Baixo, a 45°", "Por cima / a descer", "Por baixo"] },
        { l: "Ação do indicador", o: ["Progressivo", "Seco", "Ação-reação"] },
        { l: "Reação da arma à partida do tiro", o: ["Sistemático", "Às vezes", "Nenhum"] }
      ]},
      { nom: "Coordenação", items: [
        { l: "Coordenação disparo-pontaria", o: ["0 a 5 segundos", "6 a 9 segundos", "10 segundos ou mais"] },
        { l: "Acompanhamento no tiro e depois dele", o: ["Sim", "A meio", "Não"] }
      ]},
      { nom: "Tática", items: [
        { l: "Instalação do posto de tiro (caixa de chumbos, chave de fendas, garrafa de água…)", o: ["Boa", "Um pouco", "Nenhum"] },
        { l: "Aquecimento físico e específico", o: ["Sim", "Não"] },
        { l: "Pausas durante a sessão ou a prova", t: "texte" },
        { l: "Respeito das regras de segurança (orientação da arma, bandeirola…)", t: "texte" }
      ]},
      { nom: "Sequência de tiro", items: [
        { l: "Regularidade da fase de tiro: arranque do braço → partida do tiro", t: "temps" }
      ]},
      { nom: "Material", items: [
        { l: "Adaptação da pistola", o: ["Não", "Coronha", "Contrapeso", "Outro (especificar)"] },
        { l: "Regulação do gatilho", o: ["Primeiro tempo longo / curto", "Segundo tempo seco", "Folga"] },
        { l: "Regulação alça / ponto de mira", o: ["Ponto de mira fino / largo", "Largura do entalhe da alça, frestas de luz"] }
      ]},
      { nom: "Diversos e conversa", items: [
        { l: "Nível alvo de cor", t: "texte" },
        { l: "Nível de competição", t: "texte" },
        { l: "Resultado habitual em prova / resultado durante a observação", t: "texte" },
        { l: "Tomada da zona de pontaria", t: "texte" },
        { l: "Perceção da margem branca", t: "texte" },
        { l: "Outro", t: "texte" }
      ]}
    ]
  },
  "10m-rapide": {
    titre: "Pistola 10 m · ficha rápida",
    sousTitre: "Pistola de precisão de pé · o essencial em 18 critérios",
    categories: [
      { nom: "Posição", items: [
        { l: "Afastamento dos pés", o: ["Média", "Largo", "Estreito"] },
        { l: "Equilíbrio da bacia", o: ["Em retroversão", "Equilibrado", "Em anteversão"] },
        { l: "Eixos pés, ancas, ombros", o: ["Empilhado", "1 torção", "2 torções"] },
        { l: "Posição do ombro de trás", o: ["Baixo", "Alto"] },
        { l: "Posição do ombro da frente", o: ["Baixo", "Alto"] },
        { l: "Posição da cabeça", o: ["Direito", "Inclinado", "Inclinado para trás"] },
        { l: "Aspeto geral da posição", o: ["Direito", "Arqueado", "Inclinado para trás"] },
        { l: "Estilo de posição", o: ["De perfil", "7/8", "3/4"] },
        { l: "Bloqueio do pulso", o: ["Eixo baixo", "Eixo alto", "Nenhum"] }
      ]},
      { nom: "A pontaria", items: [
        { l: "Tomada da linha de mira", o: ["Nada se mexe", "Movimento da cabeça", "Contração do pulso"] },
        { l: "Estabilização (pausa com o braço levantado)", o: ["Nem por isso", "Média", "Longo"] },
        { l: "A entrada no alvo", o: ["Direto (ataque)", "Por cima", "Regularidade do gesto"] }
      ]},
      { nom: "Disparo e coordenação", items: [
        { l: "Ação do indicador", o: ["Progressivo", "Seco", "Ação-reação"] },
        { l: "Coordenação disparo-pontaria", o: ["0 a 6 segundos", "7 a 9 segundos", "10 segundos ou mais"] },
        { l: "Acompanhamento no tiro e depois dele", o: ["Sim", "A meio", "Não"] }
      ]},
      { nom: "Posto de tiro e material", items: [
        { l: "Instalação do posto de tiro (caixa de chumbos, chave de fendas, garrafa de água…)", o: ["Boa", "Um pouco", "Nenhum"] },
        { l: "Adaptação da pistola", o: ["Sim", "A meio", "Não"] }
      ]},
      { nom: "Resultado", items: [
        { l: "Resultado obtido durante a avaliação", t: "texte" }
      ]}
    ]
  },
  "25m": {
    titre: "Pistola 25 m tiro rápido",
    sousTitre: "Pistola tiro rápido de pé",
    categories: [
      { nom: "Posição geral", items: [
        { l: "Aspeto geral da posição", o: ["Direito", "Arqueado", "Inclinado para trás"] },
        { l: "Estilo de posição", o: ["De perfil", "7/8", "3/4"] },
        { l: "Afastamento dos pés", o: ["Média", "Largo", "Estreito"] },
        { l: "Equilíbrio da bacia", o: ["Em retroversão", "Equilibrado", "Em anteversão"] },
        { l: "Eixos pés, ancas, ombros", o: ["Empilhado", "1 torção", "2 torções"] },
        { l: "Posição do ombro de trás", o: ["Baixo", "Alto"] },
        { l: "Posição do ombro da frente", o: ["Baixo", "Alto"] },
        { l: "Posição da cabeça", o: ["Direito", "Inclinado", "Inclinado para trás"] },
        { l: "Pegar na arma", o: ["Académico e aplicado", "Aproximado"] },
        { l: "Pressão na coronha", o: ["Intenso", "Firme", "Descontraído"] },
        { l: "Posição do dedo na lâmina do gatilho", o: ["Académico", "Baixo", "Outro (especificar)"] }
      ]},
      { nom: "Posição específica", items: [
        { l: "Estabilidade na posição de pronto", o: ["Boa", "Oscilação do corpo", "Mexe o braço / o ombro", "Mexe a cabeça", "Mexe o pulso"] },
        { l: "Reação à abertura do alvo / ao sinal", o: ["Rápida", "Média", "Pânico / atrasado"] },
        { l: "Subida do braço no movimento de ataque", o: ["Retilínea e controlada", "Não controlada (braço lançado)", "Lenta e regular"] },
        { l: "Bloqueio pulso / braço durante o ataque", o: ["Firme", "Flexível", "Nenhum"] }
      ]},
      { nom: "A pontaria", items: [
        { l: "Entrada no alvo (pré-pontaria)", o: ["Direto (ataque)", "Por cima", "Regularidade do gesto"] },
        { l: "Tomada em conta da zona de pontaria (perguntar e verificar o abrandamento do braço)", o: ["Parte de baixo do visual / alvo", "Parte de baixo do quadro do alvo / chão", "Outro"] },
        { l: "Acompanhamento depois do tiro", o: ["Boa", "Quase", "Não"] },
        { l: "Olhar (perguntar e verificar os movimentos dos olhos)", o: ["Fixo na zona do alvo", "Segue o braço"] }
      ]},
      { nom: "Disparo", items: [
        { l: "Tomada do segundo tempo", o: ["Baixo, a 45°", "Durante a subida do braço", "Na zona de pontaria"] },
        { l: "Partida do tiro", o: ["À chegada à zona de pontaria", "Depois da pontaria", "Forçado / golpe de gatilho", "Fora do tempo"] },
        { l: "Reação da arma à partida do tiro", o: ["Bem controlado no eixo vertical", "Mal controlado"] },
        { l: "Retoma do segundo tempo (3/7)", o: ["Em cima", "Baixo, a 45°", "Igual à 1.ª tomada"] }
      ]},
      { nom: "Tática", items: [
        { l: "Instalação do posto de tiro (caixa de munições, chave de fendas, garrafa de água…)", o: ["Boa", "Um pouco", "Nenhum"] },
        { l: "Aquecimento físico e específico", o: ["Sim", "Não"] },
        { l: "Pausas durante a sessão ou a prova", t: "texte" },
        { l: "Respeito das regras de segurança (orientação da arma, bandeirola…)", t: "texte" }
      ]},
      { nom: "Sequência de tiro", items: [
        { l: "Regularidade da fase de tiro: arranque do braço → partida do tiro", t: "temps" }
      ]},
      { nom: "Material", items: [
        { l: "Adaptação da pistola", o: ["Não", "Coronha", "Contrapeso", "Outro (especificar)"] },
        { l: "Regulação do gatilho", o: ["Primeiro tempo longo / curto", "Segundo tempo seco", "Folga"] },
        { l: "Regulação alça / ponto de mira", o: ["Ponto de mira fino / largo", "Largura do entalhe da alça, frestas de luz"] }
      ]},
      { nom: "Diversos e conversa", items: [
        { l: "Nível alvo de cor", t: "texte" },
        { l: "Nível de competição", t: "texte" },
        { l: "Resultado habitual em prova / resultado durante a observação", t: "texte" },
        { l: "Tomada da zona de pontaria", t: "texte" },
        { l: "Perceção da margem branca", t: "texte" },
        { l: "Outro", t: "texte" }
      ]}
    ]
  }
};
