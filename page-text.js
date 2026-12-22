/*
 * Tekster for delingssidene /i/ (invitasjon), /c/ (utfordring) og /b/ (spillerbrett) på 12 språk – samme språk som appen.
 * Språkvalg: ?lang=<kode> i lenken, ellers nettleserens språk (navigator.languages = Accept-Language), ellers engelsk.
 * Norsk (nb/nn/no) → nb, pt-* → pt-BR, de-AT → de osv. (samme regler som appens langFromTag).
 * Den statiske HTML-en (uten JavaScript, og Open Graph-forhåndsvisningen) er fortsatt norsk.
 * Ren JavaScript uten avhengigheter: window.BallmysteryPageText i nettleseren, module.exports i Node (testet).
 * Oversettelsene (unntatt nb/en) bør kontrolleres av morsmålsbrukere.
 */
(function (root) {
  'use strict';

  var LANGS = ['nb', 'en', 'ja', 'hi', 'de', 'es', 'pt-BR', 'fr', 'ko', 'sv', 'da', 'it'];

  var T = {
    nb: {
      open: 'Åpne i appen', download: 'Last ned gratis',
      appStore: 'Last ned i App Store', appStoreSoon: 'Kommer snart i App Store',
      play: 'Last ned på Google Play', playSoon: 'Kommer snart på Google Play',
      'i.docTitle': 'Du er invitert til Ballmystery', 'i.title': 'Du er invitert!', 'i.titleNamed': '{name} har invitert deg!',
      'i.lead': 'Sorter fargede kuler, avslør de skjulte ?-kulene – helt uten klokke.',
      'i.openApp': 'Har du appen? Åpne den', 'i.note': 'Invitasjonen kobles automatisk når du åpner appen – ingen koder å taste.',
      'c.docTitle': 'Du er utfordret i Ballmystery', 'c.title': 'Du er utfordret!', 'c.titleNamed': '{name} har utfordret deg!',
      'c.lead': 'Samme brett for dere begge. Færrest trekk vinner – tiden avgjør ved likt.',
      'c.codeLabel': 'Utfordringskode', 'c.codeHint': 'Skriv inn koden under «Utfordre en venn» i appen hvis lenken ikke åpner utfordringen.',
      'c.copy': 'Kopier kode', 'c.copied': 'Kopiert ✓',
      'c.step1': 'Last ned Ballmystery (gratis).', 'c.step2': 'Kopier koden over, åpne appen og velg «Utfordre en venn» → «Har du en utfordringskode?».',
      'c.update': 'Krever Ballmystery 1.1 eller nyere. Har du en eldre versjon, oppdater appen først via knappen over – i eldre versjoner åpnes bare appen, uten utfordringen.',
      'b.docTitle': 'Et spillerbrett i Ballmystery', 'b.title': 'Et brett fra en spiller',
      'b.lead': 'Noen har laget dette brettet i Ballmystery Creator. Løs det med færrest mulig trekk!',
      'b.step1': 'Last ned Ballmystery (gratis).', 'b.step2': 'Åpne denne lenken igjen og trykk «Åpne i appen».',
      'b.note': 'Krever Ballmystery 1.1 eller nyere. Har du en eldre versjon, oppdater appen først – i eldre versjoner åpnes bare appen, uten brettet. Alle spillerbrett er gratis å spille.',
    },
    en: {
      open: 'Open in the app', download: 'Download for free',
      appStore: 'Download on the App Store', appStoreSoon: 'Coming soon to the App Store',
      play: 'Get it on Google Play', playSoon: 'Coming soon to Google Play',
      'i.docTitle': 'You’re invited to Ballmystery', 'i.title': 'You’re invited!', 'i.titleNamed': '{name} invited you!',
      'i.lead': 'Sort colored balls and reveal the hidden ? balls – no clock at all.',
      'i.openApp': 'Have the app? Open it', 'i.note': 'The invite is linked automatically when you open the app – no codes to type.',
      'c.docTitle': 'You’ve been challenged in Ballmystery', 'c.title': 'You’ve been challenged!', 'c.titleNamed': '{name} challenged you!',
      'c.lead': 'The same board for both of you. Fewest moves wins – time breaks ties.',
      'c.codeLabel': 'Challenge code', 'c.codeHint': 'Enter the code under “Challenge a friend” in the app if the link doesn’t open the challenge.',
      'c.copy': 'Copy code', 'c.copied': 'Copied ✓',
      'c.step1': 'Download Ballmystery (free).', 'c.step2': 'Copy the code above, open the app and choose “Challenge a friend” → “Have a challenge code?”.',
      'c.update': 'Requires Ballmystery 1.1 or later. If you have an older version, update the app first using the button above – older versions only open the app, without the challenge.',
      'b.docTitle': 'A player level in Ballmystery', 'b.title': 'A level made by a player',
      'b.lead': 'Someone made this level in BallMystery Creator. Solve it in as few moves as possible!',
      'b.step1': 'Download Ballmystery (free).', 'b.step2': 'Open this link again and tap “Open in the app”.',
      'b.note': 'Requires Ballmystery 1.1 or later. If you have an older version, update the app first – older versions only open the app, without the level. All player levels are free to play.',
    },
    da: {
      open: 'Åbn i appen', download: 'Hent gratis',
      appStore: 'Hent i App Store', appStoreSoon: 'Kommer snart i App Store',
      play: 'Hent på Google Play', playSoon: 'Kommer snart på Google Play',
      'i.docTitle': 'Du er inviteret til Ballmystery', 'i.title': 'Du er inviteret!', 'i.titleNamed': '{name} har inviteret dig!',
      'i.lead': 'Sortér farvede kugler, og afslør de skjulte ?-kugler – helt uden ur.',
      'i.openApp': 'Har du appen? Åbn den', 'i.note': 'Invitationen kobles automatisk, når du åbner appen – ingen koder at indtaste.',
      'c.docTitle': 'Du er udfordret i Ballmystery', 'c.title': 'Du er udfordret!', 'c.titleNamed': '{name} har udfordret dig!',
      'c.lead': 'Samme bane til jer begge. Færrest træk vinder – tiden afgør ved lighed.',
      'c.codeLabel': 'Udfordringskode', 'c.codeHint': 'Indtast koden under »Udfordr en ven« i appen, hvis linket ikke åbner udfordringen.',
      'c.copy': 'Kopiér kode', 'c.copied': 'Kopieret ✓',
      'c.step1': 'Hent Ballmystery (gratis).', 'c.step2': 'Kopiér koden ovenfor, åbn appen, og vælg »Udfordr en ven« → »Har du en udfordringskode?«.',
      'c.update': 'Kræver Ballmystery 1.1 eller nyere. Har du en ældre version, så opdater appen først via knappen ovenfor – ældre versioner åbner kun appen, uden udfordringen.',
      'b.docTitle': 'En spillerbane i Ballmystery', 'b.title': 'En bane fra en spiller',
      'b.lead': 'Nogen har lavet denne bane i BallMystery Creator. Løs den med så få træk som muligt!',
      'b.step1': 'Hent Ballmystery (gratis).', 'b.step2': 'Åbn dette link igen, og tryk på »Åbn i appen«.',
      'b.note': 'Kræver Ballmystery 1.1 eller nyere. Har du en ældre version, så opdater appen først – ældre versioner åbner kun appen, uden banen. Alle spillerbaner er gratis at spille.',
    },
    sv: {
      open: 'Öppna i appen', download: 'Ladda ned gratis',
      appStore: 'Hämta i App Store', appStoreSoon: 'Kommer snart till App Store',
      play: 'Hämta på Google Play', playSoon: 'Kommer snart till Google Play',
      'i.docTitle': 'Du är inbjuden till Ballmystery', 'i.title': 'Du är inbjuden!', 'i.titleNamed': '{name} har bjudit in dig!',
      'i.lead': 'Sortera färgade kulor och avslöja de dolda ?-kulorna – helt utan klocka.',
      'i.openApp': 'Har du appen? Öppna den', 'i.note': 'Inbjudan kopplas automatiskt när du öppnar appen – inga koder att skriva.',
      'c.docTitle': 'Du är utmanad i Ballmystery', 'c.title': 'Du är utmanad!', 'c.titleNamed': '{name} har utmanat dig!',
      'c.lead': 'Samma bana för er båda. Minst antal drag vinner – tiden avgör vid lika.',
      'c.codeLabel': 'Utmaningskod', 'c.codeHint': 'Skriv in koden under ”Utmana en vän” i appen om länken inte öppnar utmaningen.',
      'c.copy': 'Kopiera kod', 'c.copied': 'Kopierad ✓',
      'c.step1': 'Ladda ned Ballmystery (gratis).', 'c.step2': 'Kopiera koden ovan, öppna appen och välj ”Utmana en vän” → ”Har du en utmaningskod?”.',
      'c.update': 'Kräver Ballmystery 1.1 eller senare. Har du en äldre version, uppdatera appen först med knappen ovan – äldre versioner öppnar bara appen, utan utmaningen.',
      'b.docTitle': 'En spelarbana i Ballmystery', 'b.title': 'En bana från en spelare',
      'b.lead': 'Någon har skapat den här banan i BallMystery Creator. Lös den med så få drag som möjligt!',
      'b.step1': 'Ladda ned Ballmystery (gratis).', 'b.step2': 'Öppna länken igen och tryck på ”Öppna i appen”.',
      'b.note': 'Kräver Ballmystery 1.1 eller senare. Har du en äldre version, uppdatera appen först – äldre versioner öppnar bara appen, utan banan. Alla spelarbanor är gratis att spela.',
    },
    de: {
      open: 'In der App öffnen', download: 'Kostenlos laden',
      appStore: 'Im App Store laden', appStoreSoon: 'Bald im App Store',
      play: 'Jetzt bei Google Play', playSoon: 'Bald bei Google Play',
      'i.docTitle': 'Du bist zu Ballmystery eingeladen', 'i.title': 'Du bist eingeladen!', 'i.titleNamed': '{name} hat dich eingeladen!',
      'i.lead': 'Sortiere bunte Kugeln und decke die versteckten ?-Kugeln auf – ganz ohne Uhr.',
      'i.openApp': 'Hast du die App? Öffne sie', 'i.note': 'Die Einladung wird automatisch verknüpft, wenn du die App öffnest – keine Codes nötig.',
      'c.docTitle': 'Du wurdest in Ballmystery herausgefordert', 'c.title': 'Du wurdest herausgefordert!', 'c.titleNamed': '{name} hat dich herausgefordert!',
      'c.lead': 'Dasselbe Level für euch beide. Die wenigsten Züge gewinnen – bei Gleichstand entscheidet die Zeit.',
      'c.codeLabel': 'Herausforderungscode', 'c.codeHint': 'Gib den Code in der App unter „Freund herausfordern“ ein, falls der Link die Herausforderung nicht öffnet.',
      'c.copy': 'Code kopieren', 'c.copied': 'Kopiert ✓',
      'c.step1': 'Lade Ballmystery herunter (kostenlos).', 'c.step2': 'Kopiere den Code oben, öffne die App und wähle „Freund herausfordern“ → „Hast du einen Code?“.',
      'c.update': 'Erfordert Ballmystery 1.1 oder neuer. Hast du eine ältere Version, aktualisiere die App zuerst über den Button oben – ältere Versionen öffnen nur die App, ohne die Herausforderung.',
      'b.docTitle': 'Ein Spieler-Level in Ballmystery', 'b.title': 'Ein Level von einem Spieler',
      'b.lead': 'Jemand hat dieses Level im BallMystery Creator gebaut. Löse es mit möglichst wenigen Zügen!',
      'b.step1': 'Lade Ballmystery herunter (kostenlos).', 'b.step2': 'Öffne diesen Link erneut und tippe auf „In der App öffnen“.',
      'b.note': 'Erfordert Ballmystery 1.1 oder neuer. Hast du eine ältere Version, aktualisiere die App zuerst – ältere Versionen öffnen nur die App, ohne das Level. Alle Spieler-Level sind kostenlos spielbar.',
    },
    es: {
      open: 'Abrir en la app', download: 'Descargar gratis',
      appStore: 'Descargar en el App Store', appStoreSoon: 'Muy pronto en el App Store',
      play: 'Disponible en Google Play', playSoon: 'Muy pronto en Google Play',
      'i.docTitle': 'Te han invitado a Ballmystery', 'i.title': '¡Te han invitado!', 'i.titleNamed': '¡{name} te ha invitado!',
      'i.lead': 'Ordena bolas de colores y descubre las bolas ? ocultas, sin ningún reloj.',
      'i.openApp': '¿Tienes la app? Ábrela', 'i.note': 'La invitación se vincula automáticamente al abrir la app, sin códigos que escribir.',
      'c.docTitle': 'Te han desafiado en Ballmystery', 'c.title': '¡Te han desafiado!', 'c.titleNamed': '¡{name} te ha desafiado!',
      'c.lead': 'El mismo tablero para los dos. Gana quien use menos movimientos; si hay empate, decide el tiempo.',
      'c.codeLabel': 'Código de desafío', 'c.codeHint': 'Escribe el código en «Desafía a un amigo» en la app si el enlace no abre el desafío.',
      'c.copy': 'Copiar código', 'c.copied': 'Copiado ✓',
      'c.step1': 'Descarga Ballmystery (gratis).', 'c.step2': 'Copia el código de arriba, abre la app y elige «Desafía a un amigo» → «¿Tienes un código de desafío?».',
      'c.update': 'Requiere Ballmystery 1.1 o posterior. Si tienes una versión anterior, actualiza primero la app con el botón de arriba: las versiones anteriores solo abren la app, sin el desafío.',
      'b.docTitle': 'Un nivel de jugador en Ballmystery', 'b.title': 'Un nivel creado por un jugador',
      'b.lead': 'Alguien creó este nivel en BallMystery Creator. ¡Resuélvelo con los menos movimientos posibles!',
      'b.step1': 'Descarga Ballmystery (gratis).', 'b.step2': 'Vuelve a abrir este enlace y toca «Abrir en la app».',
      'b.note': 'Requiere Ballmystery 1.1 o posterior. Si tienes una versión anterior, actualiza primero la app: las versiones anteriores solo abren la app, sin el nivel. Todos los niveles de jugadores son gratis.',
    },
    'pt-BR': {
      open: 'Abrir no app', download: 'Baixar grátis',
      appStore: 'Baixar na App Store', appStoreSoon: 'Em breve na App Store',
      play: 'Disponível no Google Play', playSoon: 'Em breve no Google Play',
      'i.docTitle': 'Você foi convidado para o Ballmystery', 'i.title': 'Você foi convidado!', 'i.titleNamed': '{name} convidou você!',
      'i.lead': 'Organize bolas coloridas e revele as bolas ? escondidas – sem relógio nenhum.',
      'i.openApp': 'Já tem o app? Abra', 'i.note': 'O convite é vinculado automaticamente quando você abre o app – sem códigos para digitar.',
      'c.docTitle': 'Você foi desafiado no Ballmystery', 'c.title': 'Você foi desafiado!', 'c.titleNamed': '{name} desafiou você!',
      'c.lead': 'O mesmo tabuleiro para os dois. Vence quem fizer menos jogadas – o tempo desempata.',
      'c.codeLabel': 'Código do desafio', 'c.codeHint': 'Digite o código em “Desafie um amigo” no app se o link não abrir o desafio.',
      'c.copy': 'Copiar código', 'c.copied': 'Copiado ✓',
      'c.step1': 'Baixe o Ballmystery (grátis).', 'c.step2': 'Copie o código acima, abra o app e escolha “Desafie um amigo” → “Tem um código de desafio?”.',
      'c.update': 'Requer o Ballmystery 1.1 ou mais recente. Se você tiver uma versão anterior, atualize o app primeiro pelo botão acima – versões anteriores só abrem o app, sem o desafio.',
      'b.docTitle': 'Um nível de jogador no Ballmystery', 'b.title': 'Um nível criado por um jogador',
      'b.lead': 'Alguém criou este nível no BallMystery Creator. Resolva com o menor número de jogadas possível!',
      'b.step1': 'Baixe o Ballmystery (grátis).', 'b.step2': 'Abra este link de novo e toque em “Abrir no app”.',
      'b.note': 'Requer o Ballmystery 1.1 ou mais recente. Se você tiver uma versão anterior, atualize o app primeiro – versões anteriores só abrem o app, sem o nível. Todos os níveis de jogadores são grátis.',
    },
    fr: {
      open: 'Ouvrir dans l’app', download: 'Télécharger gratuitement',
      appStore: 'Télécharger dans l’App Store', appStoreSoon: 'Bientôt dans l’App Store',
      play: 'Disponible sur Google Play', playSoon: 'Bientôt sur Google Play',
      'i.docTitle': 'Tu es invité sur Ballmystery', 'i.title': 'Tu es invité !', 'i.titleNamed': '{name} t’a invité !',
      'i.lead': 'Trie des boules colorées et révèle les boules ? cachées – sans aucun chrono.',
      'i.openApp': 'Tu as l’app ? Ouvre-la', 'i.note': 'L’invitation est liée automatiquement à l’ouverture de l’app – aucun code à saisir.',
      'c.docTitle': 'Tu as été défié sur Ballmystery', 'c.title': 'Tu as été défié !', 'c.titleNamed': '{name} t’a défié !',
      'c.lead': 'Le même plateau pour vous deux. Le moins de coups gagne – le temps départage les égalités.',
      'c.codeLabel': 'Code de défi', 'c.codeHint': 'Saisis le code dans « Défier un ami » dans l’app si le lien n’ouvre pas le défi.',
      'c.copy': 'Copier le code', 'c.copied': 'Copié ✓',
      'c.step1': 'Télécharge Ballmystery (gratuit).', 'c.step2': 'Copie le code ci-dessus, ouvre l’app et choisis « Défier un ami » → « Tu as un code de défi ? ».',
      'c.update': 'Nécessite Ballmystery 1.1 ou une version plus récente. Si tu as une version plus ancienne, mets d’abord l’app à jour avec le bouton ci-dessus – les anciennes versions ouvrent seulement l’app, sans le défi.',
      'b.docTitle': 'Un niveau de joueur sur Ballmystery', 'b.title': 'Un niveau créé par un joueur',
      'b.lead': 'Quelqu’un a créé ce niveau dans BallMystery Creator. Résous-le en un minimum de coups !',
      'b.step1': 'Télécharge Ballmystery (gratuit).', 'b.step2': 'Rouvre ce lien et appuie sur « Ouvrir dans l’app ».',
      'b.note': 'Nécessite Ballmystery 1.1 ou une version plus récente. Si tu as une version plus ancienne, mets d’abord l’app à jour – les anciennes versions ouvrent seulement l’app, sans le niveau. Tous les niveaux des joueurs sont gratuits.',
    },
    it: {
      open: 'Apri nell’app', download: 'Scarica gratis',
      appStore: 'Scarica dall’App Store', appStoreSoon: 'Presto sull’App Store',
      play: 'Disponibile su Google Play', playSoon: 'Presto su Google Play',
      'i.docTitle': 'Sei invitato su Ballmystery', 'i.title': 'Sei invitato!', 'i.titleNamed': '{name} ti ha invitato!',
      'i.lead': 'Ordina le palline colorate e scopri le palline ? nascoste – senza nessun timer.',
      'i.openApp': 'Hai l’app? Aprila', 'i.note': 'L’invito viene collegato automaticamente quando apri l’app – nessun codice da digitare.',
      'c.docTitle': 'Sei stato sfidato su Ballmystery', 'c.title': 'Sei stato sfidato!', 'c.titleNamed': '{name} ti ha sfidato!',
      'c.lead': 'Lo stesso livello per entrambi. Vince chi fa meno mosse – a parità decide il tempo.',
      'c.codeLabel': 'Codice sfida', 'c.codeHint': 'Inserisci il codice in «Sfida un amico» nell’app se il link non apre la sfida.',
      'c.copy': 'Copia codice', 'c.copied': 'Copiato ✓',
      'c.step1': 'Scarica Ballmystery (gratis).', 'c.step2': 'Copia il codice qui sopra, apri l’app e scegli «Sfida un amico» → «Hai un codice sfida?».',
      'c.update': 'Richiede Ballmystery 1.1 o versioni successive. Se hai una versione precedente, aggiorna prima l’app con il pulsante qui sopra – le versioni precedenti aprono solo l’app, senza la sfida.',
      'b.docTitle': 'Un livello di un giocatore su Ballmystery', 'b.title': 'Un livello creato da un giocatore',
      'b.lead': 'Qualcuno ha creato questo livello in BallMystery Creator. Risolvilo con meno mosse possibile!',
      'b.step1': 'Scarica Ballmystery (gratis).', 'b.step2': 'Riapri questo link e tocca «Apri nell’app».',
      'b.note': 'Richiede Ballmystery 1.1 o versioni successive. Se hai una versione precedente, aggiorna prima l’app – le versioni precedenti aprono solo l’app, senza il livello. Tutti i livelli dei giocatori sono gratuiti.',
    },
    hi: {
      open: 'ऐप में खोलें', download: 'मुफ़्त डाउनलोड करें',
      appStore: 'App Store से डाउनलोड करें', appStoreSoon: 'जल्द ही App Store पर',
      play: 'Google Play पर पाएँ', playSoon: 'जल्द ही Google Play पर',
      'i.docTitle': 'आपको Ballmystery के लिए न्योता मिला है', 'i.title': 'आपको न्योता मिला है!', 'i.titleNamed': '{name} ने आपको न्योता दिया है!',
      'i.lead': 'रंगीन गेंदों को सॉर्ट करें और छिपी हुई ? गेंदों का पता लगाएँ – बिना किसी घड़ी के।',
      'i.openApp': 'ऐप है? उसे खोलें', 'i.note': 'ऐप खोलते ही न्योता अपने-आप जुड़ जाता है – कोई कोड टाइप नहीं करना।',
      'c.docTitle': 'Ballmystery में आपको चैलेंज मिला है', 'c.title': 'आपको चैलेंज मिला है!', 'c.titleNamed': '{name} ने आपको चैलेंज किया है!',
      'c.lead': 'आप दोनों के लिए एक ही बोर्ड। सबसे कम चालें जीतती हैं – बराबरी पर समय फ़ैसला करता है।',
      'c.codeLabel': 'चैलेंज कोड', 'c.codeHint': 'अगर लिंक से चैलेंज न खुले, तो ऐप में "दोस्त को चैलेंज करें" में कोड डालें।',
      'c.copy': 'कोड कॉपी करें', 'c.copied': 'कॉपी हो गया ✓',
      'c.step1': 'Ballmystery डाउनलोड करें (मुफ़्त)।', 'c.step2': 'ऊपर का कोड कॉपी करें, ऐप खोलें और "दोस्त को चैलेंज करें" → "चैलेंज कोड है?" चुनें।',
      'c.update': 'Ballmystery 1.1 या नया वर्ज़न ज़रूरी है। पुराना वर्ज़न हो, तो पहले ऊपर के बटन से ऐप अपडेट करें – पुराने वर्ज़न में सिर्फ़ ऐप खुलता है, चैलेंज नहीं।',
      'b.docTitle': 'Ballmystery में एक खिलाड़ी का लेवल', 'b.title': 'एक खिलाड़ी का बनाया लेवल',
      'b.lead': 'किसी ने यह लेवल BallMystery Creator में बनाया है। इसे कम से कम चालों में हल करें!',
      'b.step1': 'Ballmystery डाउनलोड करें (मुफ़्त)।', 'b.step2': 'यह लिंक फिर से खोलें और "ऐप में खोलें" पर टैप करें।',
      'b.note': 'Ballmystery 1.1 या नया वर्ज़न ज़रूरी है। पुराना वर्ज़न हो, तो पहले ऐप अपडेट करें – पुराने वर्ज़न में सिर्फ़ ऐप खुलता है, लेवल नहीं। खिलाड़ियों के सभी लेवल मुफ़्त हैं।',
    },
    ja: {
      open: 'アプリで開く', download: '無料でダウンロード',
      appStore: 'App Storeからダウンロード', appStoreSoon: 'App Storeで近日公開',
      play: 'Google Playで手に入れよう', playSoon: 'Google Playで近日公開',
      'i.docTitle': 'Ballmysteryへの招待', 'i.title': '招待が届きました！', 'i.titleNamed': '{name}さんから招待が届きました！',
      'i.lead': '色のついたボールを仕分けて、隠れた?ボールの正体を明かそう。時間制限はありません。',
      'i.openApp': 'アプリをお持ちですか？開く', 'i.note': 'アプリを開くと招待は自動で反映されます。コードの入力は不要です。',
      'c.docTitle': 'Ballmysteryで挑戦が届きました', 'c.title': '挑戦が届きました！', 'c.titleNamed': '{name}さんから挑戦が届きました！',
      'c.lead': '2人とも同じステージ。手数が少ないほうが勝ち、同じ手数なら時間で決まります。',
      'c.codeLabel': 'チャレンジコード', 'c.codeHint': 'リンクでチャレンジが開かない場合は、アプリの「友だちに挑戦」でコードを入力してください。',
      'c.copy': 'コードをコピー', 'c.copied': 'コピーしました ✓',
      'c.step1': 'Ballmysteryをダウンロード（無料）。', 'c.step2': '上のコードをコピーしてアプリを開き、「友だちに挑戦」→「チャレンジコードをお持ちですか？」を選びます。',
      'c.update': 'Ballmystery 1.1以降が必要です。古いバージョンの場合は、まず上のボタンからアプリを更新してください。古いバージョンではアプリが開くだけで、チャレンジは表示されません。',
      'b.docTitle': 'Ballmysteryのプレイヤーステージ', 'b.title': 'プレイヤーが作ったステージ',
      'b.lead': 'このステージはBallMystery Creatorで作られました。できるだけ少ない手数でクリアしよう！',
      'b.step1': 'Ballmysteryをダウンロード（無料）。', 'b.step2': 'このリンクをもう一度開いて「アプリで開く」をタップします。',
      'b.note': 'Ballmystery 1.1以降が必要です。古いバージョンの場合は、まずアプリを更新してください。古いバージョンではアプリが開くだけで、ステージは表示されません。プレイヤーのステージはすべて無料で遊べます。',
    },
    ko: {
      open: '앱에서 열기', download: '무료로 다운로드',
      appStore: 'App Store에서 다운로드', appStoreSoon: 'App Store 출시 예정',
      play: 'Google Play에서 다운로드', playSoon: 'Google Play 출시 예정',
      'i.docTitle': 'Ballmystery 초대장이 도착했어요', 'i.title': '초대받았어요!', 'i.titleNamed': '{name} 님이 초대했어요!',
      'i.lead': '색깔 공을 정렬하고 숨겨진 ? 공의 정체를 밝혀 보세요. 시간 제한은 없어요.',
      'i.openApp': '앱이 있나요? 열기', 'i.note': '앱을 열면 초대가 자동으로 연결돼요. 코드를 입력할 필요가 없어요.',
      'c.docTitle': 'Ballmystery 도전장이 도착했어요', 'c.title': '도전장이 도착했어요!', 'c.titleNamed': '{name} 님이 도전했어요!',
      'c.lead': '두 사람 모두 같은 보드로 플레이해요. 가장 적은 이동 횟수가 이기고, 같으면 시간으로 정해요.',
      'c.codeLabel': '도전 코드', 'c.codeHint': '링크로 도전이 열리지 않으면 앱의 ‘친구에게 도전’에서 코드를 입력하세요.',
      'c.copy': '코드 복사', 'c.copied': '복사됨 ✓',
      'c.step1': 'Ballmystery를 다운로드하세요(무료).', 'c.step2': '위의 코드를 복사하고 앱을 연 다음 ‘친구에게 도전’ → ‘도전 코드가 있나요?’를 선택하세요.',
      'c.update': 'Ballmystery 1.1 이상이 필요해요. 이전 버전이라면 먼저 위 버튼으로 앱을 업데이트하세요. 이전 버전에서는 도전 없이 앱만 열려요.',
      'b.docTitle': 'Ballmystery 플레이어 보드', 'b.title': '플레이어가 만든 보드',
      'b.lead': '누군가 BallMystery Creator로 이 보드를 만들었어요. 최소한의 이동으로 풀어 보세요!',
      'b.step1': 'Ballmystery를 다운로드하세요(무료).', 'b.step2': '이 링크를 다시 열고 ‘앱에서 열기’를 탭하세요.',
      'b.note': 'Ballmystery 1.1 이상이 필요해요. 이전 버전이라면 먼저 앱을 업데이트하세요. 이전 버전에서는 보드 없이 앱만 열려요. 플레이어 보드는 모두 무료예요.',
    },
  };

  /** Språkkode fra én BCP 47-tagg (samme regler som appens langFromTag), eller null. */
  function langFromTag(tag) {
    var t = String(tag || '').trim().toLowerCase().replace(/_/g, '-');
    if (!t) return null;
    var base = t.split('-')[0];
    if (base === 'nb' || base === 'nn' || base === 'no') return 'nb';
    if (base === 'pt') return 'pt-BR';
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i] === base) return base;
    return null;
  }

  /** ?lang=<kode> vinner, deretter nettleserens språk i prioritert rekkefølge, ellers engelsk. */
  function pickLang(search, languages) {
    var q = String(search || '').match(/[?&]lang=([A-Za-z_-]{2,10})(?:&|$)/);
    var fromQuery = q ? langFromTag(q[1]) : null;
    if (fromQuery) return fromQuery;
    var list = languages || [];
    for (var i = 0; i < list.length; i++) {
      var l = langFromTag(list[i]);
      if (l) return l;
    }
    return 'en';
  }

  /** Tekst på språket (reserve engelsk, så norsk). {name} o.l. erstattes som ren tekst. */
  function text(lang, key, params) {
    var s = (T[lang] && T[lang][key]) || T.en[key] || T.nb[key] || key;
    if (params) for (var p in params) s = s.split('{' + p + '}').join(String(params[p]));
    return s;
  }

  /** Etikett for en butikknapp fra store-links.js (b.store = 'appstore' | 'play', klar = har lenke). */
  function storeLabel(lang, store, ready) {
    return text(lang, store === 'appstore' ? (ready ? 'appStore' : 'appStoreSoon') : ready ? 'play' : 'playSoon');
  }

  /** Setter tekst på alle elementer med data-t="<nøkkel>" og språk på <html>. */
  function apply(doc, lang, page) {
    doc.documentElement.lang = lang;
    var title = T.en[page + '.docTitle'] ? text(lang, page + '.docTitle') : null;
    if (title) doc.title = title;
    var nodes = doc.querySelectorAll('[data-t]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = text(lang, nodes[i].getAttribute('data-t'));
  }

  var api = { LANGS: LANGS, TEXTS: T, langFromTag: langFromTag, pickLang: pickLang, text: text, storeLabel: storeLabel, apply: apply };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.BallmysteryPageText = api;
})(typeof window !== 'undefined' ? window : this);
