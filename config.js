/* ===========================================================================
   PREMIUM INVITES STUDIO — CONFIG.JS MESTRE v1.8.3 — EDITOR + PREVIEW + RSVP SUPABASE
   PARA NOVO CLIENTE: edite SOMENTE este config.js e substitua as artes.
   NÃO precisa editar o index.html e NÃO coloque nome do repositório aqui.

   Passos rápidos:
   1) Dados, links e WhatsApp.
   2) Ativar/desativar telas em funcionalidades.
   3) Trocar os arquivos da pasta assets/ (mesmos nomes).
   4) Se os botões já estiverem desenhados na arte, use estilo "invisivel".
   5) Para ajustar POSIÇÕES e APARÊNCIA, abra o site com ?editor=1.
   6) No editor, use "Somente área de clique" para botões já desenhados na arte.
   7) Copie os dois blocos (hotspots e aparenciaBotoes) gerados pelo editor.
   8) WhatsApp: troque assets/preview-whatsapp.jpg (JPEG 1200x630).
      Publicando por GitHub Pages (Deploy from a branch), as tags são geradas pelo Jekyll.
      O endereço do repositório é detectado automaticamente; não edite o index.html.
   =========================================================================== */
window.CONFIG = {
  // 1. IDENTIDADE DO EVENTO
  nome: "Lorena",
  idade: "XV",
  dataEvento: "2027-04-10T19:00:00-04:00", // ISO com fuso do local do evento
  local: "Chácara Fernandes",

  // 2. CONTATOS E LINKS (substituir os exemplos, não reutilizar dados de clientes)
  whatsapp: {
    numero: "", // DDI + DDD + número, APENAS DÍGITOS, ex.: 5588999999999
    mensagem: "Olá! Gostaria de confirmar minha presença."
  },
  mapa: "https://www.google.com/maps/place/Ch%C3%A1cara+Fernandes/@-22.5530549,-47.3602608,17z/data=!3m1!4b1!4m6!3m5!1s0x94c88762570cc835:0xe278404348d215d1!8m2!3d-22.5530549!4d-47.3602608!16s%2Fg%2F11vkdr938j?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D", // URL completa do Google Maps
  contatoStudio: {
    numero: "5588988692212", // WhatsApp do estúdio para o pop-up Info
    mensagem: "Olá, vim pelo convite da Lorena e gostaria de conhecer os convites da Premium Invites."
  },
  album: {
    ativo: false, // true APENAS quando o álbum tiver sido contratado
    link: "album/" // caminho relativo: funciona em qualquer repositório GitHub Pages
  },

  // 3. RSVP: alterne sem editar o index.html
  // false = confirmação tradicional por WhatsApp; true = formulário e lista Supabase.
  // Os dados do banco e a autorização da cliente são configurados separadamente
  // no Supabase (consulte INSTRUCOES-DE-USO.md (fora do site)).
  // Navegação v1.8.2: opções independentes, sem alterar RSVP ou álbum.
  navegacao: {
    abrirLinksNaMesmaAba: true,
    pausarMusicaEmSegundoPlano: true,
    retomarMusicaAoVoltar: true,
    preservarEstadoDoConvite: true,
    repetirAnimacaoAoVoltar: true
  },

  confirmacao: {
    usarListaSupabase: true,  // TROQUE APENAS ESTE true/false PARA ALTERNAR O MODO
    eventoId: "lorena-10-04-2027",  // deve corresponder a rsvp_eventos.evento_id
    supabaseUrl: "https://fzmwqtfcjxqmblraoxoc.supabase.co",  // MESMO PROJETO do Premium Invites
    supabasePublishableKey: "sb_publishable_jahCYyiTSKOCXw9vhEwfkA_oizjGWw5", // publicável; nunca chave secreta
    funcao: "rsvp-v18",             // nome da Edge Function publicada no Supabase
    painel: "painel-confirmacoes.html", // acesso direto via link secreto gerado em SQL 04
    reconhecerNavegador: true, // FIXO nesta versão: token local por navegador/evento
    bloquearNovoCadastro: true, // FIXO nesta versão: bloqueio de novo nome
    permitirAlterarResposta: true,
    permitirEditarNome: false, // FIXO nesta versão: nome imutável após confirmação
    permitirAcompanhantes: true,
    coletarFaixaEtaria: true, // premium: deve coincidir com SQL; false + funcao rsvp para legado
    semLimiteAcompanhantes: false, // true = livre; false = usar maxAcompanhantes (0–20)
    maxAcompanhantes: 3,       // adicionais ao titular; 0 a 20, replicar no SQL
    exigirNomeAcompanhantes: true,
    exigirParentescoAcompanhantes: true
  },

  // E-MAIL: no arquivo 02-CONFIGURAR-NO-SUPABASE/03-configurar-notificacoes-email.sql,
  // edite v_ativo := true/false e o destinatario. Isso NÃO vai no config.js público.

  // 4. ATIVAR OU DESATIVAR FUNÇÕES
  // INFO é SEMPRE ATIVO por padrão e não precisa estar aqui.
  funcionalidades: {
    carta: true,
    video: true,       // requer assets/video.mp4
    musica: true,      // requer assets/musica.m4a ou MP3 real (ver INSTRUCOES-DE-USO.md)
    confirmar: true,
    localizacao: true,
    manual: true,
    dresscode: true,
    presentes: true,
    contagem: false,
    pix: true
  },

  // 5. ARQUIVOS DAS ARTES (troque-os preservando os nomes para facilitar)
  artes: {
    carta: "assets/carta.webp",
    principal: "assets/principal.webp",
    manual: "assets/manual.webp",
    dresscode: "assets/dresscode.webp",
    presentes: "assets/presentes.webp",
    presentes02: "assets/presentes-02.webp",
    localizacao: "assets/localizacao.webp",
    info: "assets/info.webp",
    // IMPORTANTE iPhone: o formato do arquivo deve corresponder à extensão.
    // Padrão recomendado: AAC-LC em contêiner M4A. MP3 real também funciona.
    // NUNCA renomear um M4A para .mp3 nem o contrário sem verificar o formato.
    musica: "assets/musica.mp3", // use MP3 verdadeiro, nunca M4A renomeado
    video: "assets/video.mp4",
    previewWhatsApp: "assets/preview-whatsapp.jpg" // arquivo para compartilhar como imagem
  },

  // PRÉVIA DO WHATSAPP: o Jekyll do GitHub Pages prepara as metatags
  // no HTML publicado, sem Actions ou configurações extras por cliente.
  // Nome técnico da imagem: assets/preview-whatsapp.jpg (1200x630 JPEG).
  // O título da prévia usa o NOME DO REPOSITÓRIO e a descrição é padronizada.
  // Nome, WhatsApp e links do convite continuam neste config.js.

  // 6. APARÊNCIA — APENAS CORES E EFEITOS, ARTES SÃO LIVRES
  tema: {
    corFundo: "#071738",
    corDestaque: "#9ed5ff",
    corTexto: "#ffffff",
    vidro: "rgba(255,255,255,.17)",
    bordaVidro: "rgba(255,255,255,.55)"
  },
  principal: {
    // "invisivel" = áreas clicáveis sobre botões desenhados na própria arte.
    // "glass" = mostra botões Liquid Glass gerados pelo index.html.
    estiloBotoes: "invisivel", // padrão do MASTER: botões já desenhados na arte
    // "automatico" organiza 3, 4 ou 5 botões; "manual" usa posições abaixo.
    layout: "manual", // obrigatório para posições arrastadas no ?editor=1
    mostrarRotulos: true,
    tamanhoGlass: 23, // % de largura; sempre quadrado visual
    topoGlass: 61,    // % de altura onde começa o grupo de botões
    infoEstilo: "invisivel" // botão i continua CLICÁVEL, mas só a arte é visível
  },

  // 7. CONTAGEM REGRESSIVA
  contagem: {
    textoFinal: "A festa começou!",
    corTexto: "#ffffff"
  },

  // 8. PIX (botão em tela de presentes ou na página principal)
  pix: {
    chave: "53415557839", // chave informada pela cliente
    tela: "presentes02", // "presentes" ou "principal"
    texto: "Copiar chave Pix"
  },
  // 9. MÚSICA E VÍDEO
  midia: {
    volume: 0.5,
    videoMudo: true,  // recomendado: a trilha é a música acima, não o áudio do vídeo
    mostrarPularVideo: true
  },

  // 10. ÁREAS CLICÁVEIS - PORCENTAGEM DE 0 a 100 DA ARTE 9:16
  // Com layout automático, as posições principais são geradas conforme as
  // funcionalidades ativas. Com layout manual, vale o que está abaixo.
  // O editor ?editor=1 permite ARRASTAR e REDIMENSIONAR, depois COPIAR O CÓDIGO.
  // Nenhuma destas posições precisa ser alterada para os botões Glass automáticos.
  // Copie estes dois blocos e substitua os correspondentes no config.js.
// IMPORTANTE: mantenha principal.layout: "manual" para respeitar as posições editadas.
hotspots: {
  "confirm": {
    "left": 13.25,
    "top": 48.27,
    "width": 20.08,
    "height": 12.37
  },
  "map": {
    "left": 41.12,
    "top": 48.92,
    "width": 19.88,
    "height": 11.51
  },
  "gift": {
    "left": 53.74,
    "top": 62.31,
    "width": 21.32,
    "height": 11.08
  },
  "dress": {
    "left": 26.39,
    "top": 62.23,
    "width": 19.41,
    "height": 10.77
  },
  "manual": {
    "left": 66.5,
    "top": 48.75,
    "width": 21.12,
    "height": 10.97
  },
  "info": {
    "left": 42.83,
    "top": 73.1,
    "width": 12.94,
    "height": 10.44
  },
  "album": {
    "left": 38,
    "top": 80,
    "width": 24,
    "height": 13.5
  },
  "pix": {
    "left": 8.34,
    "top": 66.4,
    "width": 82.55,
    "height": 13.96
  },
  "voltarManual": {
    "left": 22.97,
    "top": 85.16,
    "width": 53.47,
    "height": 7.2
  },
  "voltarDress": {
    "left": 24.75,
    "top": 86.81,
    "width": 48.6,
    "height": 6.97
  },
  "voltarPresentes": {
    "left": 22.27,
    "top": 86.63,
    "width": 53.56,
    "height": 5.57
  },
  "contatoInfo": {
    "left": 36.58,
    "top": 66.18,
    "width": 55,
    "height": 9.03
  },
  "fecharInfo": {
    "left": 87.04,
    "top": 0.97,
    "width": 10.93,
    "height": 8.54
  },
  "contador": {
    "left": 20,
    "top": 46,
    "width": 60,
    "height": 9
  },
  "proximoPresentes": {
    "left": 63.14,
    "top": 80,
    "width": 9.26,
    "height": 5.21
  },
  "anteriorPresentes": {
    "left": 27.17,
    "top": 82.27,
    "width": 9.51,
    "height": 5.14
  },
  "voltarPresentes02": {
    "left": 22.64,
    "top": 89.61,
    "width": 53.96,
    "height": 5.54
  },
  "abrirMapa": {
    "left": 10.4,
    "top": 67.57,
    "width": 78.82,
    "height": 8.17
  },
  "voltarLocalizacao": {
    "left": 21.33,
    "top": 82.96,
    "width": 56.6,
    "height": 6.51
  }
},

  // 11. COMO APARECEM BOTÕES DENTRO DAS ARTES (Voltar/Pix/Contato)
  // Se a arte já tiver "Voltar" desenhado, deixe falso.
  botoesNasArtes: {
    mostrarVoltar: false,
    mostrarPix: false,
    mostrarContatoInfo: false,
    mostrarFecharInfo: false
  },

  // 12. VISUAL INDIVIDUAL DE CADA BOTÃO (NÃO DESATIVA O CLIQUE)
  // "invisivel" = área clicável transparente sobre o botão pintado na arte.
  // "glass" = o navegador desenha o botão com efeito Liquid Glass.
  // "utilitario" = botão simples visível (bom para "Voltar" e "Copiar Pix").
  // Você pode alterar cada valor AQUI ou pelo editor ?editor=1.
  aparenciaBotoes: {
  "confirm": "invisivel",
  "map": "invisivel",
  "gift": "invisivel",
  "dress": "invisivel",
  "manual": "invisivel",
  "album": "invisivel",
  "info": "invisivel",
  "pix": "invisivel",
  "voltarManual": "invisivel",
  "voltarDress": "invisivel",
  "voltarPresentes": "invisivel",
  "contatoInfo": "invisivel",
  "fecharInfo": "glass",
  "proximoPresentes": "invisivel",
  "anteriorPresentes": "invisivel",
  "voltarPresentes02": "invisivel",
  "abrirMapa": "invisivel",
  "voltarLocalizacao": "invisivel"
},

  // 13. TEXTOS
  textos: {
    abrir: "Toque para abrir",
    confirmar: "Confirmar presença",
    localizacao: "Localização",
    manual: "Manual do convidado",
    dresscode: "Dress code",
    presentes: "Presentes",
    album: "Álbum digital",
    info: "Informações",
    voltar: "Voltar",
    pularVideo: "Pular vídeo"
  }
};
