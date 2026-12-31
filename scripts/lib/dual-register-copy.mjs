// Dual-Register Editorial Copy (IT, EN, FR, PT)
// Sentence case, plain human rhythm, zero banned AI buzzwords, zero em dashes,
// zero middot chains, and zero decorative 01/02 section numbers.

export const dualRegisterCopy = {
  en: {
    lens: {
      kicker: "Reader’s lens",
      aria: "Choose reading register: everyday plain language, technical depth, or both",
      both: "Both eyes",
      plain: "Plain language",
      technical: "Technical depth",
      noteBoth: "Showing human purpose and engineering proof",
      notePlain: "Everyday purpose and real-world stakes",
      noteTech: "Systems architecture, invariants, and primary records"
    },
    whatIDo: {
      kicker: "What I build in plain terms",
      headline: "I build practical software for families, farms, and everyday homes, alongside an original animated universe and an empirical AI research lab.",
      pillars: [
        {
          humanTitle: "Family history and community",
          plain: "Tools that help families trace ancestors without AI inventing relatives (Kinfolio), follow Black educators’ history (Door Notes), and help my M’muock community find work, enroll in school, and hear our language (MUDECA).",
          tech: "Information retrieval, entity resolution, and low-resource language interfaces"
        },
        {
          humanTitle: "Homes, farms, and everyday life",
          plain: "Software for dairy farmers (THEO), private bill tracking without linking a bank account (Au Jour Le Jour), home TVs that still work when Wi-Fi drops (Home), home repairs (MyCasaPro), and local pickup football (Liga do Povo).",
          tech: "Local-first sync, fault-tolerant state, and scoped capability tokens"
        },
        {
          humanTitle: "Animated series and fighting games",
          plain: "Researching at Gwintara Studios on ARADU ZERO: a 10-hero animated sci-fi thriller series, 11-station ARADU Radio and Origins 101 podcast, live Roblox fighting game, Unreal Engine PC fighter, and lookbook.",
          tech: "120 Hz cross-engine combat simulation in Unreal C++ and Roblox Luau"
        },
        {
          humanTitle: "Honest AI and research lab",
          plain: "Running The Research Observatory (tracking AI’s real-world impact since 2022) and building guardrails so AI cites its sources, keeps private life private, and never guesses math (Galidima, GhostProtocol, ChattyPatty, Soundcheck.AI).",
          tech: "Hybrid SQLite and ML memory, distributed compute receipts, and SHA-256 provenance"
        }
      ]
    },
    homeJumps: {
      systemsTitle: "Explore all 14 projects",
      systemsPlain: "Family history, farms, games, and privacy ↓",
      obsTitle: "Visit The Research Observatory",
      obsPlain: (topics) => `${topics} real-world AI investigations since 2022 →`,
      atlasTitle: "Five questions behind the work",
      atlasPlain: "How the projects connect →"
    },
    disciplinesPlain: {
      "ir-knowledge": "Archives, farms, and public records",
      "distributed-ml": "Home software and private AI",
      "security-crypto": "Household privacy and repairs",
      "graphics-hci": "Animation, games, and community"
    },
    underTheHood: "Under the hood",
    inPlainTerms: "In plain terms",
    whyItMatters: "Why this matters",
    proofBenchIntro: "Most AI tools sound confident even when they guess. Select any example below to see how my software separates an unverified guess from a fact you can check.",
    proofQuestions: {
      kinfolio: "Everyday question: When AI finds an old census line with a similar name, should it rewrite your family tree automatically?",
      "aradu-zero": "Everyday question: Why did pressing the exact same game button feel like a quick jab once and an aimed shot the next time?",
      galidima: "Everyday question: If you ask a private home AI about an electric bill or a rule, how do you know it is not guessing the math?"
    },
    proofSpecs: {
      kinfolio: "Entity resolution with primary-scan provenance lock before any family tree merge",
      "aradu-zero": "120 Hz integer frame-tick receipts across Unreal Engine C++ and Roblox Luau (1.37 ms vs. 14.31 ms)",
      galidima: "Read-only SQLite contracts and deterministic calculators outside LLM token generation"
    },
    projects: {
      kinfolio: {
        humanRole: "Family history and archives",
        plain: "Helps families search historical archives for ancestors while keeping every AI suggestion pinned to the original page scan until a relative confirms it.",
        tech: "Entity resolution, primary-source citation lock, and mobile review workflow"
      },
      "door-notes": {
        humanRole: "Black professional history",
        plain: "Maps 22 field histories, 166 episodes, 797 sources, and 343 claims alongside Medicine and Nursing studies and D.C. training guides, keeping every trace local to your browser tab.",
        tech: "Provenance-typed knowledge graph separating verified edges from open leads (CC BY 4.0 / MIT)"
      },
      "theo-farm": {
        humanRole: "Dairy farm planning",
        plain: "Turns a dairy farm’s soil tests and local environmental rules into a clear draft field plan a grower can check and bring to an agronomist.",
        tech: "Citation-grounded retrieval, missing-field detection, and regulatory rule grounding"
      },
      mudeca: {
        humanRole: "M’muock community and language",
        plain: "A practical hub for M’muock families to find jobs, prepare children for school, reach a volunteer, and learn our language from village voice recordings.",
        tech: "Community service workflows and native audio lexicon for a low-resource language"
      },
      "aradu-zero": {
        humanRole: "Animated thriller and fighting game",
        plain: "Created by Gwintara Studios: a 10-hero animated series, 11-station ARADU Radio and Origins 101 podcast, live Roblox fighting game, lookbook, and Unreal Engine PC fighter in development.",
        tech: "Unreal Engine C++ and Roblox Luau with 120 Hz input-boundary telemetry and invariant suite"
      },
      home: {
        humanRole: "Offline-ready household TV",
        plain: "Keeps a family’s living-room Android TV app useful when the home server or internet drops, saving actions safely until the connection returns.",
        tech: "Local-first Android TV state boundary and idempotent offline retry queue"
      },
      galidima: {
        humanRole: "Private home AI assistant",
        plain: "A private AI assistant that remembers only what belongs in long-term memory and hands every real calculation to an exact calculator.",
        tech: "Bounded context compression, SQLite authoritative ledger, and external tool execution"
      },
      "au-jour-le-jour": {
        humanRole: "Bank-free household bill tracker",
        plain: "Lets a household track recurring bills and restore years of financial records from readable backups without ever connecting a bank login.",
        tech: "Local-first storage, human-readable backup snapshots, and deterministic restore checks"
      },
      respometer: {
        humanRole: "Tracking how a story changes",
        plain: "Follows a public event over time so readers can see how conclusions shift as stronger primary documents replace early rumors.",
        tech: "Temporal evidence ledger with revision-tracked claim lineage"
      },
      "soundcheck-ai": {
        humanRole: "Nonprofit and school accountability",
        plain: "Compares what nonprofits and schools promise in public announcements against what their official financial filings actually report.",
        tech: "Document intelligence and cross-filing financial discrepancy audit"
      },
      chattypatty: {
        humanRole: "Shared AI computing with receipts",
        plain: "Lets people rent spare AI computing power across independent machines, issuing a verifiable receipt that proves the work ran honestly.",
        tech: "Go distributed inference market, Sonic trust plane, and deterministic usage receipts"
      },
      ghostprotocol: {
        humanRole: "Private transfers and selective proof",
        plain: "Lets someone prove a payment or rule was satisfied during an audit without exposing the rest of their private transaction history.",
        tech: "Applied cryptography, selective-disclosure proofs, and private transfer state"
      },
      mycasapro: {
        humanRole: "Private home register and contractor desk",
        plain: "Keeps Home Passport rooms, systems, manuals, Home Team contacts, and repairs in local Docker storage, hiding street addresses pre-award, stripping photo EXIF, and sharing $0 expiring contractor links.",
        tech: "Go API, PostgreSQL, Home Passport records, EXIF scrubbing, and SHA-256 expiring links"
      },
      "liga-do-povo": {
        humanRole: "Neighborhood pickup football",
        plain: "Helps players find a nearby pitch, check matchday details even on spotty mobile data, and join a local pickup football game.",
        tech: "Offline-resilient mobile web, recurring match discovery, and spatial pitch index"
      }
    },
    observatory: {
      welcomeKicker: "Why this lab exists",
      welcomeHeadline: "Cutting through AI hype and panic with real public numbers.",
      welcomePlain: "Headlines about AI swing between miracle promises and doom. Since 2022, I have tracked five real-world shifts in video games, AI computing costs, Big Tech infrastructure spending, film and animation jobs, and household scams using original public filings. Every investigation explains what is happening in plain English first, followed by raw charts, counter-arguments, and source files.",
      welcomeTech: "Technical protocol: 11-field academic provenance per observation, 64-character SHA-256 document digests, counter-evidence, and dated falsifiable forecasts.",
      tierExplain: {
        verified_fact: "Counted directly from official filings or full public catalogs",
        independent_estimate: "Measured by independent researchers outside the companies",
        company_reported: "Self-reported by a company (useful signal, read critically)",
        analysis: "Calculated directly from primary figures above"
      },
      dispatchTitles: {
        "disp-cross-engine-invariants-2026": "Cheaper token generation shifts engineering value to deterministic invariants",
        "disp-steam-cohort-denominators-2026": "Why game-market comparisons fail when release cohorts and catalog windows mix",
        "disp-evidence-boundaries-local-first-2026": "Keeping authoritative state and source provenance outside model context"
      },
      dispatchPlain: {
        "disp-cross-engine-invariants-2026": "In plain terms: AI now writes game code quickly and cheaply, so bugs pile up faster too. On ARADU ZERO, automatic rule-checkers caught 57 hidden gameplay and save-data bugs across PC and Roblox before players ever touched them.",
        "disp-steam-cohort-denominators-2026": "In plain terms: Over 18,900 games now launch on Steam in a single year. To tell whether new independent games are harder to discover, compare new releases over the same 90-day window instead of mixing them with older hits.",
        "disp-evidence-boundaries-local-first-2026": "In plain terms: With online scams costing U.S. households over $16.6B a year, family and home apps cannot let a chatbot rewrite records alone. My tools keep real numbers locked in a database and mark AI suggestions for human review."
      },
      dossierPlain: {
        "death-of-traditional-video-game-industry": {
          headline: "Why $200M+ blockbuster game studios are stumbling while 21,000 games flood Steam.",
          plain: "Big-budget video games now cost $200M+ before marketing, studios have laid off tens of thousands of developers since 2022, and stores receive over 21,000 annual Steam releases. AI shortcuts do not win players over automatically: 30% of surveyed developers view generative AI negatively, showing that distinct human voice and player trust matter more than ever. This research guides how we produce ARADU ZERO."
        },
        "ai-inference-cost-collapse": {
          headline: "Running AI got roughly 99% cheaper in three years, shifting where the real engineering work lives.",
          plain: "Generating text or code with AI used to be expensive; now each query costs fractions of a cent. When generating drafts becomes almost free, the hard problem moves to proving nothing broke. That shift drives our automated safety checks in ARADU ZERO and compute receipts in ChattyPatty."
        },
        "hyperscaler-ai-capex-surge": {
          headline: "Big Tech is spending hundreds of billions a year on AI data centers and power grids.",
          plain: "Amazon, Microsoft, Google, and Meta are pouring historic sums into physical servers, chips, and electricity. Tracking audited financial filings separates real construction from marketing talk and explains why I design tools like Galidima and Home to run privately on local hardware."
        },
        "ai-film-animation-hollywood-labor": {
          headline: "How AI is testing Hollywood, animation studios, and creative livelihoods.",
          plain: "Film and animation studios are testing AI in pre-production, voice, and effects while union artists fight for consent, credit, and pay. Tracking real labor agreements and studio economics grounds how we direct hand-crafted performances in ARADU ZERO."
        },
        "ai-accelerated-cybercrime-household-risk": {
          headline: "Online fraud and imposter scams now cost U.S. households over $16.6B a year.",
          plain: "Voice cloning, convincing fake messages, and leaked links make everyday families prime targets for financial fraud. That reality drives expiring plumber invites in MyCasaPro, bank-free bill tracking in Au Jour Le Jour, source-checked genealogy in Kinfolio, and private proofs in GhostProtocol."
        }
      }
    }
  },

  it: {
    lens: {
      kicker: "Chiave di lettura",
      aria: "Scegli il registro di lettura: linguaggio semplice, dettaglio tecnico o entrambi",
      both: "Entrambe le viste",
      plain: "In parole semplici",
      technical: "Dettaglio tecnico",
      noteBoth: "Utilità concreta e architettura tecnica",
      notePlain: "Senza gergo: a cosa serve nella vita reale",
      noteTech: "Architettura dei sistemi, vincoli e prove primarie"
    },
    whatIDo: {
      kicker: "Cosa costruisco, in parole semplici",
      headline: "Costruisco software pratico per famiglie, aziende agricole e vita domestica, insieme a un universo animato originale e a un laboratorio empirico sull’IA.",
      pillars: [
        {
          humanTitle: "Storia familiare e comunità",
          plain: "Strumenti per cercare i propri antenati negli archivi senza che l’IA inventi parentele (Kinfolio), ripercorrere la storia dei docenti neri (Door Notes) e aiutare la mia comunità M’muock con lavoro, scuola e lingua del villaggio (MUDECA).",
          tech: "Information retrieval, risoluzione entità e interfacce per lingue poco rappresentate"
        },
        {
          humanTitle: "Casa, agricoltura e vita quotidiana",
          plain: "Software per aziende agricole (THEO), gestione bollette senza collegare la banca (Au Jour Le Jour), TV di casa funzionante anche senza rete (Home), riparazioni domestiche (MyCasaPro) e partite di quartiere (Liga do Povo).",
          tech: "Sincronizzazione local-first, tolleranza ai guasti e token di accesso a scadenza"
        },
        {
          humanTitle: "Serie animata e videogiochi",
          plain: "Ricerca in Gwintara Studios su ARADU ZERO: serie thriller animata con dieci eroi, undici stazioni di ARADU Radio e il podcast Origins 101, picchiaduro live su Roblox, lookbook e gioco PC in Unreal Engine.",
          tech: "Simulazione a 120 Hz tra Unreal Engine C++ e Roblox Luau"
        },
        {
          humanTitle: "IA affidabile e laboratorio di ricerca",
          plain: "Guido il Research Observatory (che misura l’impatto reale dell’IA dal 2022) e progetto sistemi in cui l’IA mostra sempre le fonti, protegge la privacy e non tira a indovinare sui calcoli (Galidima, GhostProtocol, ChattyPatty, Soundcheck.AI).",
          tech: "Memoria ibrida SQLite e ML, ricevute di calcolo distribuito e fonti SHA-256"
        }
      ]
    },
    homeJumps: {
      systemsTitle: "Scopri tutti i 14 progetti",
      systemsPlain: "Famiglia, agricoltura, giochi e privacy ↓",
      obsTitle: "Visita l’Osservatorio di Ricerca",
      obsPlain: (topics) => `${topics} indagini sul mondo reale dal 2022 →`,
      atlasTitle: "Cinque domande dietro il lavoro",
      atlasPlain: "Come si collegano i progetti →"
    },
    disciplinesPlain: {
      "ir-knowledge": "Archivi, agricoltura e documenti",
      "distributed-ml": "Casa digitale e IA privata",
      "security-crypto": "Privacy domestica e riparazioni",
      "graphics-hci": "Animazione, giochi e comunità"
    },
    underTheHood: "Sotto il cofano",
    inPlainTerms: "In parole semplici",
    whyItMatters: "Perché conta",
    proofBenchIntro: "Molte IA rispondono con sicurezza anche quando tirano a indovinare. Prova i tre esempi qui sotto per vedere come il mio software distingue un semplice indizio da un fatto verificabile.",
    proofQuestions: {
      kinfolio: "Domanda concreta: Se l’IA trova in un vecchio registro un nome simile, deve modificare subito l’albero genealogico?",
      "aradu-zero": "Domanda concreta: Perché premendo lo stesso tasto in un gioco una volta parte un colpo rapido e la volta dopo una mira?",
      galidima: "Domanda concreta: Se chiedi a un’IA domestica il totale di una bolletta, come sai che non sta inventando le cifre?"
    },
    proofSpecs: {
      kinfolio: "Risoluzione entità con blocco sulla scansione primaria prima di unire i dati",
      "aradu-zero": "Tick interi a 120 Hz tra Unreal Engine C++ e Roblox Luau (1,37 ms contro 14,31 ms)",
      galidima: "Contratti SQLite in sola lettura e calcolatori deterministici esterni al modello"
    },
    projects: {
      kinfolio: {
        humanRole: "Storia familiare e archivi",
        plain: "Aiuta le famiglie a cercare antenati negli archivi storici mantenendo ogni proposta dell’IA legata alla pagina originale finché un familiare non la conferma.",
        tech: "Risoluzione entità, vincolo alle fonti primarie e revisione da telefono"
      },
      "door-notes": {
        humanRole: "Storia professionale delle persone nere",
        plain: "Raccoglie 22 storie professionali, 166 episodi, 797 fonti e 343 affermazioni con studi su Medicina e Infermieristica e guide formative di Washington, DC, restando nella scheda del browser.",
        tech: "Grafo di conoscenza con provenienza tra fatti provati e piste aperte (CC BY 4.0 / MIT)"
      },
      "theo-farm": {
        humanRole: "Pianificazione agricola",
        plain: "Trasforma analisi del suolo e norme locali di un’azienda lattiera in una bozza chiara di piano agricolo da rivedere con un agronomo.",
        tech: "Recupero ancorato a citazioni ufficiali e rilevamento dati mancanti"
      },
      mudeca: {
        humanRole: "Comunità e lingua M’muock",
        plain: "Uno spazio concreto per le famiglie M’muock per cercare lavoro, iscrivere i figli a scuola, trovare un volontario e imparare la nostra lingua con voci dal villaggio.",
        tech: "Servizi comunitari e lessico audio nativo per lingua a basse risorse"
      },
      "aradu-zero": {
        humanRole: "Serie animata e picchiaduro",
        plain: "Creato da Gwintara Studios: serie animata con dieci eroi, undici stazioni di ARADU Radio e Origins 101, gioco live su Roblox, lookbook e picchiaduro PC in Unreal Engine in sviluppo.",
        tech: "Unreal Engine C++ e Roblox Luau con telemetria input a 120 Hz e suite di invarianti"
      },
      home: {
        humanRole: "TV di casa anche senza internet",
        plain: "Permette all’app Android TV del salotto di continuare a funzionare quando il server domestico o la rete cadono, sincronizzando tutto senza duplicati al ritorno.",
        tech: "Confine di stato local-first su Android TV e coda di retry idempotenti"
      },
      galidima: {
        humanRole: "Assistente IA privato per la casa",
        plain: "Un’IA privata che ricorda solo ciò che autorizzi e affida ogni calcolo economico o normativo a una vera calcolatrice invece di indovinare.",
        tech: "Compressione del contesto, registro autorevole SQLite e calcolo esterno al modello"
      },
      "au-jour-le-jour": {
        humanRole: "Bollette senza collegare la banca",
        plain: "Aiuta una famiglia a seguire spese e bollette e a recuperare anni di archivio da copie leggibili senza mai dare accesso al conto bancario.",
        tech: "Archiviazione local-first, backup leggibili e verifica deterministica di ripristino"
      },
      respometer: {
        humanRole: "Come cambiano i fatti nel tempo",
        plain: "Mostra come la valutazione di una notizia cambia nel tempo man mano che documenti ufficiali sostituiscono le prime voci.",
        tech: "Registro temporale delle prove con tracciamento delle revisioni"
      },
      "soundcheck-ai": {
        humanRole: "Trasparenza di enti e scuole",
        plain: "Confronta le promesse pubbliche di enti non profit e scuole con ciò che risulta davvero nei loro bilanci depositati.",
        tech: "Estrazione documentale e verifica incrociata sui rendiconti finanziari"
      },
      chattypatty: {
        humanRole: "Calcolo IA condiviso con ricevuta",
        plain: "Permette di noleggiare potenza di calcolo per l’IA tra computer indipendenti ricevendo una ricevuta verificabile del lavoro svolto.",
        tech: "Mercato d’inferenza distribuito in Go, trust plane Sonic e ricevute deterministiche"
      },
      ghostprotocol: {
        humanRole: "Pagamenti privati e prova selettiva",
        plain: "Permette di dimostrare durante un controllo che un pagamento o una regola sono stati rispettati senza esporre il resto della propria storia privata.",
        tech: "Crittografia applicata, divulgazione selettiva e stato privato"
      },
      mycasapro: {
        humanRole: "Registro privato di casa e banco artigiani",
        plain: "Organizza in Docker locale stanze, impianti, manuali e squadra di casa di Home Passport, nascondendo l’indirizzo prima dell’affidamento, rimuovendo i dati EXIF e condividendo link a scadenza a 0 $.",
        tech: "API Go, PostgreSQL, registri Home Passport, pulizia EXIF e link a scadenza SHA-256"
      },
      "liga-do-povo": {
        humanRole: "Calcio di quartiere",
        plain: "Aiuta a trovare un campo vicino, controllare orari anche con poca rete mobile e unirsi a una partita di calcio tra amici e vicini.",
        tech: "Web mobile resiliente offline, scoperta ricorrente partite e mappa campi"
      }
    },
    observatory: {
      welcomeKicker: "Perché esiste questo laboratorio",
      welcomeHeadline: "Separare i fatti reali sull’IA dall’entusiasmo facile e dagli allarmismi.",
      welcomePlain: "Le notizie sull’IA oscillano tra miracoli promessi e catastrofi. Dal 2022 seguo cinque trasformazioni concrete nei videogiochi, nei costi dell’IA, negli investimenti dei giganti tech, nel lavoro del cinema e dell’animazione e nelle truffe alle famiglie partendo da bilanci e registri pubblici. Ogni dossier spiega prima cosa sta succedendo in parole semplici, poi mostra grafici, contro-argomenti e file originali verificabili.",
      welcomeTech: "Protocollo tecnico: provenienza accademica a 11 campi, impronte SHA-256 a 64 caratteri, contro-evidenze e previsioni datate falsificabili.",
      tierExplain: {
        verified_fact: "contato direttamente da bilanci ufficiali o cataloghi pubblici completi",
        independent_estimate: "misurato da ricercatori indipendenti esterni alle aziende",
        company_reported: "dichiarato dall’azienda stessa (utile, ma da leggere con spirito critico)",
        analysis: "calcolato a partire dai dati primari qui sopra"
      },
      dispatchTitles: {
        "disp-cross-engine-invariants-2026": "Con l’IA scrivere codice costa meno: il vero valore passa ai controlli automatici",
        "disp-steam-cohort-denominators-2026": "Perché i confronti sul mercato dei videogiochi falliscono se si mescolano nuove uscite e vecchi cataloghi",
        "disp-evidence-boundaries-local-first-2026": "Tenere i dati ufficiali e le fonti verificabili fuori dalla memoria del modello IA"
      },
      dossierTitles: {
        "death-of-traditional-video-game-industry": "La crisi del modello tradizionale dei videogiochi ad alto budget",
        "ai-inference-cost-collapse": "Il crollo dei costi di calcolo dell’IA (2022–2026)",
        "hyperscaler-ai-capex-surge": "L’ondata di investimenti dei giganti tech in data center IA (2022–2026)",
        "ai-film-animation-hollywood-labor": "IA, lavoro ed economia produttiva nel cinema e nell’animazione",
        "ai-accelerated-cybercrime-household-risk": "Truffe potenziate dall’IA e rischi finanziari per le famiglie"
      },
      dispatchPlain: {
        "disp-cross-engine-invariants-2026": "In parole semplici: Oggi l’IA scrive codice per videogiochi velocemente e a basso costo, ma così aumentano anche gli errori nascosti. Su ARADU ZERO i nostri controlli automatici hanno bloccato 57 bug tra PC e Roblox prima che arrivassero ai giocatori.",
        "disp-steam-cohort-denominators-2026": "In parole semplici: Su Steam escono oltre 18.900 giochi all’anno. Per capire se emergere è davvero più difficile bisogna confrontare i nuovi giochi nella stessa finestra di 90 giorni, senza mescolarli ai vecchi classici.",
        "disp-evidence-boundaries-local-first-2026": "In parole semplici: Con le truffe online oltre i 16,6 miliardi di dollari l’anno negli USA, le app per la famiglia non possono lasciare che un chatbot modifichi i dati da solo. Nei miei strumenti i conti restano bloccati nel database e le proposte dell’IA restano semplici piste da verificare."
      },
      dossierPlain: {
        "death-of-traditional-video-game-industry": {
          headline: "Perché i kolossal da oltre 200 milioni di dollari vacillano mentre 21.000 giochi affollano Steam.",
          plain: "I grandi videogiochi costano ormai oltre 200 milioni di dollari, decine di migliaia di sviluppatori sono stati licenziati dal 2022 e su Steam escono più di 21.000 titoli l’anno. Le scorciatoie con l’IA non bastano a conquistare il pubblico: conta avere una voce umana riconoscibile e la fiducia di chi gioca. Questa ricerca guida il modo in cui produciamo ARADU ZERO."
        },
        "ai-inference-cost-collapse": {
          headline: "Usare un modello IA costa circa il 99% in meno rispetto a tre anni fa: cambia il vero lavoro ingegneristico.",
          plain: "Generare testo o codice costa ormai frazioni di centesimo. Quando produrre bozze diventa quasi gratuito, la vera sfida diventa verificare che nulla si rompa. Questo principio guida i controlli automatici di ARADU ZERO e le ricevute di calcolo di ChattyPatty."
        },
        "hyperscaler-ai-capex-surge": {
          headline: "I giganti tecnologici investono centinaia di miliardi l’anno in data center ed elettricità per l’IA.",
          plain: "Amazon, Microsoft, Google e Meta stanno costruendo infrastrutture fisiche gigantesche. Seguire i bilanci depositati distingue i cantieri reali dal marketing e spiega perché progetto strumenti come Galidima e Home capaci di girare privatamente in casa."
        },
        "ai-film-animation-hollywood-labor": {
          headline: "Come l’IA sta mettendo alla prova Hollywood, gli studi d’animazione e il lavoro creativo.",
          plain: "Gli studi sperimentano l’IA tra storyboard, voce ed effetti mentre autori, animatori e attori difendono consenso, credito e mestiere. Questi dati guidano le nostre scelte di regia e recitazione artigianale in ARADU ZERO."
        },
        "ai-accelerated-cybercrime-household-risk": {
          headline: "Truffe online e falsi messaggi costano alle famiglie americane oltre 16,6 miliardi di dollari l’anno.",
          plain: "Clonazione vocale, truffe degli impostori e link rubati colpiscono direttamente la vita domestica. Per questo MyCasaPro usa inviti a scadenza per gli artigiani, Au Jour Le Jour funziona senza banca, Kinfolio blocca le fonti genealogiche e GhostProtocol protegge le transazioni."
        }
      }
    }
  },

  fr: {
    lens: {
      kicker: "Mode de lecture",
      aria: "Choisir le registre de lecture : langage clair, détail technique ou les deux",
      both: "Double lecture",
      plain: "En clair",
      technical: "Sous le capot",
      noteBoth: "Utilité concrète et preuve d’ingénierie",
      notePlain: "Sans jargon : à quoi cela sert au quotidien",
      noteTech: "Architecture système, invariants et preuves primaires"
    },
    whatIDo: {
      kicker: "Ce que je construis, en clair",
      headline: "Je conçois des logiciels utiles pour les familles, les fermes et la maison, ainsi qu’un univers animé original et un laboratoire empirique sur l’IA.",
      pillars: [
        {
          humanTitle: "Histoire familiale et communauté",
          plain: "Des outils pour retrouver ses ancêtres sans que l’IA n’invente de parents (Kinfolio), retracer l’histoire des enseignants noirs (Door Notes) et aider ma communauté M’muock pour l’emploi, l’école et notre langue (MUDECA).",
          tech: "Recherche d’information, résolution d’entités et interfaces pour langues peu dotées"
        },
        {
          humanTitle: "Maison, agriculture et quotidien",
          plain: "Des outils pour les fermes laitières (THEO), le suivi des factures sans relier sa banque (Au Jour Le Jour), la télé du salon même hors ligne (Home), les travaux à domicile (MyCasaPro) et le foot de quartier (Liga do Povo).",
          tech: "Synchronisation local-first, tolérance aux pannes et jetons d’accès limités"
        },
        {
          humanTitle: "Série d’animation et jeux de combat",
          plain: "Recherche chez Gwintara Studios sur ARADU ZERO : série thriller animée à dix héros, onze stations d’ARADU Radio et podcast Origins 101, jeu de combat en ligne sur Roblox, lookbook et jeu PC sous Unreal Engine.",
          tech: "Simulation de combat à 120 Hz entre Unreal Engine C++ et Roblox Luau"
        },
        {
          humanTitle: "IA fiable et laboratoire de recherche",
          plain: "Direction du Research Observatory (qui mesure l’impact réel de l’IA depuis 2022) et conception de garde-fous pour que l’IA cite ses sources, protège la vie privée et n’invente jamais un calcul (Galidima, GhostProtocol, ChattyPatty, Soundcheck.AI).",
          tech: "Mémoire hybride SQLite et ML, reçus de calcul distribué et preuves SHA-256"
        }
      ]
    },
    homeJumps: {
      systemsTitle: "Parcourir les 14 projets",
      systemsPlain: "Famille, agriculture, jeux et vie privée ↓",
      obsTitle: "Visiter l’Observatoire de Recherche",
      obsPlain: (topics) => `${topics} enquêtes concrètes sur l’IA depuis 2022 →`,
      atlasTitle: "Cinq questions au cœur du travail",
      atlasPlain: "Ce qui relie les projets →"
    },
    disciplinesPlain: {
      "ir-knowledge": "Archives, fermes et documents publics",
      "distributed-ml": "Logiciels de la maison et IA privée",
      "security-crypto": "Vie privée et travaux domestiques",
      "graphics-hci": "Animation, jeux et communauté"
    },
    underTheHood: "Sous le capot",
    inPlainTerms: "En clair",
    whyItMatters: "Pourquoi c’est important",
    proofBenchIntro: "La plupart des outils d’IA parlent avec assurance même quand ils devinent. Sélectionnez un exemple pour voir comment mes logiciels séparent une simple piste d’une preuve vérifiable.",
    proofQuestions: {
      kinfolio: "Question concrète : Quand l’IA trouve un nom ressemblant dans une vieille archive, doit-elle modifier votre arbre généalogique toute seule ?",
      "aradu-zero": "Question concrète : Pourquoi appuyer sur le même bouton de manette donne-t-il parfois un coup rapide et parfois un tir visé ?",
      galidima: "Question concrète : Si vous interrogez une IA domestique sur une facture, comment savoir qu’elle n’invente pas le montant ?"
    },
    proofSpecs: {
      kinfolio: "Résolution d’entités et verrouillage sur l’archive scannée avant toute fusion",
      "aradu-zero": "Ticks entiers à 120 Hz entre Unreal Engine C++ et Roblox Luau (1,37 ms contre 14,31 ms)",
      galidima: "Contrats SQLite en lecture seule et calcul déterministe hors du modèle"
    },
    projects: {
      kinfolio: {
        humanRole: "Généalogie et archives familiales",
        plain: "Aide les familles à chercher leurs ancêtres dans les archives tout en gardant chaque piste de l’IA attachée à la page d’origine jusqu’à validation humaine.",
        tech: "Résolution d’entités, verrou de citation primaire et révision mobile"
      },
      "door-notes": {
        humanRole: "Histoire professionnelle des personnes noires",
        plain: "Rassemble 22 histoires de métiers, 166 épisodes, 797 sources et 343 affirmations avec les études Médecine et Soins infirmiers et les guides de Washington, DC, dans un onglet sans compte ni suivi.",
        tech: "Graphe de connaissances typé par source entre faits prouvés et pistes (CC BY 4.0 / MIT)"
      },
      "theo-farm": {
        humanRole: "Planification agricole",
        plain: "Transforme les analyses de sol et les règles locales d’une ferme laitière en ébauche claire de plan de culture à vérifier avec un agronome.",
        tech: "Récupération ancrée sur les textes officiels et détection des données manquantes"
      },
      mudeca: {
        humanRole: "Communauté et langue M’muock",
        plain: "Un lieu pratique où les familles M’muock cherchent un emploi, préparent la rentrée scolaire, joignent un bénévole et écoutent notre langue enregistrée au village.",
        tech: "Services communautaires et lexique audio natif pour langue peu dotée"
      },
      "aradu-zero": {
        humanRole: "Série animée et jeu de combat",
        plain: "Créé par Gwintara Studios : série animée à dix héros, onze stations d’ARADU Radio et Origins 101, jeu de combat en ligne sur Roblox, lookbook et jeu PC sous Unreal Engine en développement.",
        tech: "Unreal Engine C++ et Roblox Luau avec télémétrie 120 Hz et suite d’invariants"
      },
      home: {
        humanRole: "Télé du salon même sans réseau",
        plain: "Garde l’application Android TV de la maison utilisable quand le serveur domestique ou Internet coupe, puis synchronise sans doublon au retour.",
        tech: "Frontière d’état local-first Android TV et file de reprise idempotente"
      },
      galidima: {
        humanRole: "Assistant IA privé à domicile",
        plain: "Un assistant IA privé qui ne retient que ce qu’on lui confie et délègue chaque vrai calcul à une calculatrice exacte plutôt que d’improviser.",
        tech: "Contexte borné, base SQLite de référence et calcul déterministe hors modèle"
      },
      "au-jour-le-jour": {
        humanRole: "Suivi des factures sans banque liée",
        plain: "Permet à un foyer de suivre ses factures et de restaurer des années d’archives à partir de sauvegardes lisibles sans jamais connecter son compte bancaire.",
        tech: "Stockage local-first, sauvegardes lisibles et vérification déterministe"
      },
      respometer: {
        humanRole: "Suivre comment un fait s’établit",
        plain: "Suit un événement public dans le temps pour montrer comment les conclusions évoluent lorsque des documents solides remplacent les premières rumeurs.",
        tech: "Registre temporel de preuves et traçabilité des révisions"
      },
      "soundcheck-ai": {
        humanRole: "Transparence des associations et écoles",
        plain: "Compare les engagements publics des associations et des écoles avec ce que montrent réellement leurs déclarations financières officielles.",
        tech: "Extraction documentaire et audit croisé des déclarations financières"
      },
      chattypatty: {
        humanRole: "Calcul IA partagé avec reçu",
        plain: "Permet de louer de la puissance de calcul IA entre machines indépendantes avec un reçu vérifiable prouvant que la tâche a bien été exécutée.",
        tech: "Marché d’inférence distribuée en Go, plan Sonic et reçus déterministes"
      },
      ghostprotocol: {
        humanRole: "Transferts privés et preuve sélective",
        plain: "Permet de prouver lors d’un contrôle qu’un paiement ou une règle a été respecté sans dévoiler tout le reste de ses transactions privées.",
        tech: "Cryptographie appliquée et preuves à divulgation sélective"
      },
      mycasapro: {
        humanRole: "Registre privé de la maison et suivi artisans",
        plain: "Conserve en Docker local pièces, équipements, manuels, Home Team et travaux via Home Passport, masque l’adresse avant attribution, efface les métadonnées EXIF et offre des liens artisans à 0 $.",
        tech: "API Go, PostgreSQL, dossiers Home Passport, nettoyage EXIF et liens SHA-256"
      },
      "liga-do-povo": {
        humanRole: "Football de quartier",
        plain: "Aide les joueurs à trouver un terrain proche, consulter les détails du match même avec peu de réseau et rejoindre une partie locale.",
        tech: "Web mobile résilient hors ligne, découverte de matchs et index spatial"
      }
    },
    observatory: {
      welcomeKicker: "Pourquoi ce laboratoire existe",
      welcomeHeadline: "Dépasser le battage médiatique et la panique autour de l’IA grâce aux chiffres publics vérifiables.",
      welcomePlain: "Les titres sur l’IA oscillent entre promesses miracles et scénarios catastrophes. Depuis 2022, je suis cinq transformations concrètes dans le jeu vidéo, le coût de calcul de l’IA, les investissements des géants technologiques, les métiers du cinéma et de l’animation et les arnaques visant les ménages à partir de rapports publics originaux. Chaque dossier explique d’abord la situation en langage clair avant d’ouvrir les graphiques, contre-arguments et sources.",
      welcomeTech: "Protocole technique : provenance académique à 11 champs, empreintes SHA-256 de 64 caractères, contre-preuves et prédictions datées réfutables.",
      tierExplain: {
        verified_fact: "compté directement dans des registres officiels ou catalogues complets",
        independent_estimate: "mesuré par des chercheurs indépendants hors des entreprises",
        company_reported: "annoncé par une entreprise elle-même (utile, mais à lire avec recul)",
        analysis: "calculé directement à partir des chiffres primaires ci-dessus"
      },
      dispatchTitles: {
        "disp-cross-engine-invariants-2026": "Quand générer du code coûte moins cher, la valeur passe dans les vérifications automatiques",
        "disp-steam-cohort-denominators-2026": "Pourquoi les comparaisons du marché du jeu vidéo échouent quand on mêle nouveautés et vieux catalogue",
        "disp-evidence-boundaries-local-first-2026": "Garder les données faisant foi et la preuve des sources hors du contexte du modèle"
      },
      dossierTitles: {
        "death-of-traditional-video-game-industry": "La crise du modèle traditionnel des jeux vidéo à gros budget",
        "ai-inference-cost-collapse": "L’effondrement du coût de calcul de l’IA (2022–2026)",
        "hyperscaler-ai-capex-surge": "L’explosion des investissements des géants tech dans les centres de données IA (2022–2026)",
        "ai-film-animation-hollywood-labor": "IA, emploi et économie de production dans le cinéma et l’animation",
        "ai-accelerated-cybercrime-household-risk": "Cybercriminalité accélérée par l’IA et risques financiers pour les ménages"
      },
      dispatchPlain: {
        "disp-cross-engine-invariants-2026": "En clair : L’IA aide à écrire du code de jeu vite et à bas prix, mais les erreurs cachées s’accumulent tout aussi vite. Sur ARADU ZERO, nos vérificateurs automatiques ont intercepté 57 bugs sur PC et Roblox avant qu’un joueur ne les rencontre.",
        "disp-steam-cohort-denominators-2026": "En clair : Plus de 18 900 jeux sortent désormais sur Steam chaque année. Pour savoir s’il devient plus dur de percer, il faut comparer les nouveaux jeux sur la même fenêtre de 90 jours au lieu de les mélanger aux anciens succès.",
        "disp-evidence-boundaries-local-first-2026": "En clair : Alors que les fraudes en ligne dépassent 16,6 milliards de dollars par an aux États-Unis, une application familiale ne peut pas laisser un chatbot modifier ses dossiers seul. Mes outils gardent les vrais chiffres verrouillés en base et marquent les pistes de l’IA à vérifier."
      },
      dossierPlain: {
        "death-of-traditional-video-game-industry": {
          headline: "Pourquoi les blockbusters à plus de 200 M$ vacillent pendant que 21 000 jeux affluent sur Steam.",
          plain: "Les grands jeux vidéo coûtent désormais plus de 200 M$, des dizaines de milliers de créateurs ont été licenciés depuis 2022 et plus de 21 000 titres sortent par an sur Steam. Les raccourcis par IA ne suffisent pas à convaincre le public : une voix humaine singulière et la confiance des joueurs comptent davantage. Cette enquête éclaire directement ARADU ZERO."
        },
        "ai-inference-cost-collapse": {
          headline: "Faire tourner une IA coûte environ 99 % moins cher qu’il y a trois ans, ce qui déplace le vrai défi.",
          plain: "Générer du texte ou du code ne coûte plus que des fractions de centime. Quand produire un brouillon devient quasi gratuit, toute la valeur passe dans la vérification rigoureuse. C’est la base de nos contrôles automatiques dans ARADU ZERO et de nos reçus de calcul dans ChattyPatty."
        },
        "hyperscaler-ai-capex-surge": {
          headline: "Les géants de la tech dépensent des centaines de milliards par an en centres de données et électricité.",
          plain: "Amazon, Microsoft, Google et Meta engagent des sommes historiques dans le matériel et l’énergie. Suivre leurs comptes officiels distingue les chantiers réels des effets d’annonce et explique pourquoi je conçois Galidima et Home pour fonctionner localement à la maison."
        },
        "ai-film-animation-hollywood-labor": {
          headline: "Comment l’IA bouscule Hollywood, les studios d’animation et les métiers créatifs.",
          plain: "Les studios testent l’IA sur le storyboard, la voix et les effets visuels tandis que les artistes défendent leur métier, leur accord et leur rémunération. Ces données guident notre mise en scène artisanale sur ARADU ZERO."
        },
        "ai-accelerated-cybercrime-household-risk": {
          headline: "Les arnaques et usurpations en ligne coûtent désormais plus de 16,6 Md$ par an aux foyers américains.",
          plain: "Clonage de voix, faux messages crédibles et liens divulgués visent directement les familles. C’est pourquoi MyCasaPro utilise des invitations temporaires pour les artisans, Au Jour Le Jour fonctionne sans banque, Kinfolio verrouille les sources et GhostProtocol protège la confidentialité."
        }
      }
    }
  },

  pt: {
    lens: {
      kicker: "Modo de leitura",
      aria: "Escolher o registo de leitura: linguagem simples, detalhe técnico ou ambos",
      both: "Ambas as vistas",
      plain: "Linguagem simples",
      technical: "Detalhe técnico",
      noteBoth: "Utilidade real e prova de engenharia",
      notePlain: "Sem jargão: para que serve na vida real",
      noteTech: "Arquitetura de sistemas, invariantes e fontes primárias"
    },
    whatIDo: {
      kicker: "O que construo, em termos simples",
      headline: "Construo software prático para famílias, explorações agrícolas e casas, a par de um universo de animação original e de um laboratório empírico sobre IA.",
      pillars: [
        {
          humanTitle: "História familiar e comunidade",
          plain: "Ferramentas para pesquisar antepassados sem que a IA invente parentes (Kinfolio), seguir a história dos professores negros (Door Notes) e apoiar a minha comunidade M’muock no emprego, na escola e na nossa língua (MUDECA).",
          tech: "Recuperação de informação, resolução de entidades e interfaces para línguas com poucos recursos"
        },
        {
          humanTitle: "Casa, agricultura e dia a dia",
          plain: "Software para explorações leiteiras (THEO), controlo de contas sem ligar o banco (Au Jour Le Jour), TV de casa que continua útil sem rede (Home), reparações domésticas (MyCasaPro) e futebol de bairro (Liga do Povo).",
          tech: "Sincronização local-first, tolerância a falhas e tokens de acesso temporário"
        },
        {
          humanTitle: "Série de animação e jogos de luta",
          plain: "Investigação na Gwintara Studios em ARADU ZERO: série thriller animada de dez heróis, onze estações da ARADU Radio e podcast Origins 101, jogo de luta live no Roblox, lookbook e jogo de PC em Unreal Engine.",
          tech: "Simulação de combate a 120 Hz entre Unreal Engine C++ e Roblox Luau"
        },
        {
          humanTitle: "IA honesta e laboratório de investigação",
          plain: "Dirijo o Research Observatory (que acompanha o impacto real da IA desde 2022) e crio proteções para que a IA mostre as fontes, respeite a privacidade e nunca adivinhe contas (Galidima, GhostProtocol, ChattyPatty, Soundcheck.AI).",
          tech: "Memória híbrida SQLite e ML, recibos de computação distribuída e fontes SHA-256"
        }
      ]
    },
    homeJumps: {
      systemsTitle: "Explorar todos os 14 projetos",
      systemsPlain: "Família, agricultura, jogos e privacidade ↓",
      obsTitle: "Visitar o Observatório de Investigação",
      obsPlain: (topics) => `${topics} investigações reais sobre IA desde 2022 →`,
      atlasTitle: "Cinco perguntas por trás do trabalho",
      atlasPlain: "Como os projetos se ligam →"
    },
    disciplinesPlain: {
      "ir-knowledge": "Arquivos, agricultura e registos",
      "distributed-ml": "Software doméstico e IA privada",
      "security-crypto": "Privacidade em casa e reparações",
      "graphics-hci": "Animação, jogos e comunidade"
    },
    underTheHood: "Por dentro do sistema",
    inPlainTerms: "Em termos simples",
    whyItMatters: "Porque importa",
    proofBenchIntro: "Muitas ferramentas de IA parecem seguras mesmo quando estão a adivinhar. Selecione cada exemplo abaixo para ver como o meu software separa um palpite de algo que pode confirmar.",
    proofQuestions: {
      kinfolio: "Pergunta prática: Quando a IA encontra um nome parecido num registo antigo, deve alterar a árvore genealógica sozinha?",
      "aradu-zero": "Pergunta prática: Porque é que carregar no mesmo botão do comando dá um golpe rápido numa jogada e um tiro apontado na seguinte?",
      galidima: "Pergunta prática: Se perguntar a uma IA doméstica o valor de uma fatura, como sabe que ela não está a inventar os números?"
    },
    proofSpecs: {
      kinfolio: "Resolução de entidades com bloqueio na digitalização original antes de unir registos",
      "aradu-zero": "Ticks inteiros a 120 Hz entre Unreal Engine C++ e Roblox Luau (1,37 ms contra 14,31 ms)",
      galidima: "Contratos SQLite só de leitura e cálculo determinístico fora do modelo"
    },
    projects: {
      kinfolio: {
        humanRole: "História familiar e arquivos",
        plain: "Ajuda as famílias a procurar antepassados em arquivos históricos mantendo cada sugestão da IA ligada à página original até um familiar confirmar.",
        tech: "Resolução de entidades, citação primária obrigatória e revisão no telemóvel"
      },
      "door-notes": {
        humanRole: "História profissional das pessoas negras",
        plain: "Reúne 22 histórias profissionais, 166 episódios, 797 fontes e 343 afirmações, estudos de Medicina e Enfermagem e guias de formação de Washington, DC, tudo no separador local sem conta nem rastreio.",
        tech: "Grafo de conhecimento com proveniência entre factos e pistas (CC BY 4.0 / MIT)"
      },
      "theo-farm": {
        humanRole: "Planeamento agrícola",
        plain: "Converte análises do solo e regras ambientais locais numa proposta clara de plano agrícola para rever com um especialista.",
        tech: "Recuperação fundamentada em normas oficiais e deteção de dados em falta"
      },
      mudeca: {
        humanRole: "Comunidade e língua M’muock",
        plain: "Um espaço útil para famílias M’muock procurarem emprego, prepararem matrículas escolares, falarem com voluntários e ouvirem a nossa língua gravada na aldeia.",
        tech: "Fluxos comunitários e léxico áudio nativo para língua de baixos recursos"
      },
      "aradu-zero": {
        humanRole: "Série animada e jogo de luta",
        plain: "Criado pela Gwintara Studios: série animada de dez heróis, onze estações da ARADU Radio e Origins 101, jogo de luta live no Roblox, lookbook e jogo de PC em Unreal Engine em desenvolvimento.",
        tech: "Unreal Engine C++ e Roblox Luau com telemetria a 120 Hz e suite de invariantes"
      },
      home: {
        humanRole: "TV de casa mesmo sem internet",
        plain: "Mantém a aplicação Android TV da sala funcional quando o servidor doméstico ou a rede falham, guardando ações sem as duplicar no regresso.",
        tech: "Fronteira de estado local-first Android TV e fila idempotente offline"
      },
      galidima: {
        humanRole: "Assistente de IA privado em casa",
        plain: "Um assistente de IA privado que só recorda o autorizado e entrega qualquer conta real a uma calculadora exata em vez de adivinhar.",
        tech: "Contexto limitado, registo SQLite de referência e cálculo externo ao modelo"
      },
      "au-jour-le-jour": {
        humanRole: "Despesas da casa sem ligar o banco",
        plain: "Permite acompanhar contas domésticas e recuperar anos de registos a partir de cópias legíveis sem nunca ligar a conta bancária.",
        tech: "Armazenamento local-first, cópias legíveis e restauro determinístico"
      },
      respometer: {
        humanRole: "Como os factos evoluem no tempo",
        plain: "Acompanha um acontecimento público ao longo do tempo para mostrar como as conclusões mudam quando documentos sólidos substituem rumores iniciais.",
        tech: "Registo temporal de evidência e linhagem de revisões"
      },
      "soundcheck-ai": {
        humanRole: "Transparência de associações e escolas",
        plain: "Compara o que associações sem fins lucrativos e escolas prometem em público com o que realmente consta nas suas contas oficiais.",
        tech: "Extração documental e auditoria cruzada de relatórios financeiros"
      },
      chattypatty: {
        humanRole: "Computação de IA partilhada com recibo",
        plain: "Permite alugar capacidade de computação para IA entre computadores independentes com um recibo verificável de que a tarefa foi executada.",
        tech: "Mercado distribuído em Go, plano de confiança Sonic e recibos determinísticos"
      },
      ghostprotocol: {
        humanRole: "Pagamentos privados e prova seletiva",
        plain: "Permite provar numa auditoria que um pagamento ou regra foi cumprido sem expor todo o restante histórico financeiro privado.",
        tech: "Criptografia aplicada e provas de divulgação seletiva"
      },
      mycasapro: {
        humanRole: "Registo privado da casa e balcão de obra",
        plain: "Guarda em Docker local divisões, sistemas, manuais, Home Team e reparações com o Home Passport, oculta a morada antes da adjudicação, remove EXIF das fotos e partilha links de orçamento por 0 $.",
        tech: "API Go, PostgreSQL, registos Home Passport, limpeza EXIF e links SHA-256"
      },
      "liga-do-povo": {
        humanRole: "Futebol de bairro",
        plain: "Ajuda jogadores a encontrar um campo próximo, ver detalhes do jogo mesmo com rede fraca e juntar-se a uma partida local.",
        tech: "Web móvel resiliente offline, descoberta recorrente de jogos e mapa de campos"
      }
    },
    observatory: {
      welcomeKicker: "Porque existe este laboratório",
      welcomeHeadline: "Separar os factos reais sobre a IA do entusiasmo exagerado e do alarmismo.",
      welcomePlain: "As notícias sobre IA oscilam entre promessas milagrosas e catástrofes. Desde 2022 acompanho cinco mudanças concretas nos videojogos, nos custos da IA, no investimento das gigantes tecnológicas, no trabalho em cinema e animação e nas burlas às famílias usando relatórios e catálogos públicos originais. Cada dossiê explica primeiro o que está a acontecer em linguagem simples, seguido pelos gráficos, contra-argumentos e fontes verificáveis.",
      welcomeTech: "Protocolo técnico: proveniência académica de 11 campos, impressões SHA-256 de 64 caracteres, contra-evidências e previsões datadas falsificáveis.",
      tierExplain: {
        verified_fact: "contado diretamente em relatórios oficiais ou catálogos públicos completos",
        independent_estimate: "medido por investigadores independentes fora das empresas",
        company_reported: "divulgado pela própria empresa (sinal útil, ler com espírito crítico)",
        analysis: "calculado diretamente a partir dos números primários acima"
      },
      dispatchTitles: {
        "disp-cross-engine-invariants-2026": "Quando gerar código fica barato, o valor passa para as verificações automáticas",
        "disp-steam-cohort-denominators-2026": "Porque falham as comparações no mercado de videojogos quando se misturam estreias e catálogo antigo",
        "disp-evidence-boundaries-local-first-2026": "Manter os dados oficiais e a prova das fontes fora do contexto do modelo"
      },
      dossierTitles: {
        "death-of-traditional-video-game-industry": "A crise do modelo tradicional dos videojogos de grande orçamento",
        "ai-inference-cost-collapse": "A queda abrupta do custo de computação da IA (2022–2026)",
        "hyperscaler-ai-capex-surge": "A corrida de investimento das gigantes tecnológicas em centros de dados IA (2022–2026)",
        "ai-film-animation-hollywood-labor": "IA, trabalho e economia de produção no cinema e na animação",
        "ai-accelerated-cybercrime-household-risk": "Cibercrime acelerado por IA e risco financeiro para as famílias"
      },
      dispatchPlain: {
        "disp-cross-engine-invariants-2026": "Em termos simples: A IA escreve código de jogos depressa e a baixo custo, mas os erros escondidos também se multiplicam. No ARADU ZERO, os nossos verificadores automáticos travaram 57 erros no PC e no Roblox antes de chegarem aos jogadores.",
        "disp-steam-cohort-denominators-2026": "Em termos simples: Saem mais de 18.900 jogos por ano na Steam. Para saber se está mais difícil destacar um jogo novo, é preciso comparar lançamentos na mesma janela de 90 dias em vez de os misturar com clássicos antigos.",
        "disp-evidence-boundaries-local-first-2026": "Em termos simples: Com as burlas online acima de 16,6 mil milhões de dólares por ano nos EUA, aplicações familiares não podem deixar um chatbot alterar registos sozinho. Nas minhas ferramentas os valores reais ficam protegidos na base de dados e as sugestões da IA ficam marcadas para revisão."
      },
      dossierPlain: {
        "death-of-traditional-video-game-industry": {
          headline: "Porque é que os grandes estúdios de 200 M$+ tropeçam enquanto 21.000 jogos inundam a Steam.",
          plain: "Os grandes videojogos custam hoje mais de 200 M$, dezenas de milhares de criadores foram despedidos desde 2022 e saem mais de 21.000 títulos por ano na Steam. Atalhos de IA não conquistam jogadores por si sós: voz humana própria e confiança valem mais do que nunca. Esta investigação orienta diretamente o ARADU ZERO."
        },
        "ai-inference-cost-collapse": {
          headline: "Executar modelos de IA ficou cerca de 99% mais barato em três anos, mudando onde está o verdadeiro desafio.",
          plain: "Gerar texto ou código custa hoje frações de cêntimo. Quando produzir rascunhos se torna quase gratuito, o trabalho difícil passa a ser provar que nada falha. Essa mudança orienta os testes automáticos no ARADU ZERO e os recibos de computação no ChattyPatty."
        },
        "hyperscaler-ai-capex-surge": {
          headline: "As gigantes tecnológicas gastam centenas de mil milhões por ano em centros de dados e eletricidade.",
          plain: "Amazon, Microsoft, Google e Meta estão a investir valores históricos em servidores físicos e energia. Seguir relatórios financeiros auditados separa obras reais de marketing e explica porque desenho o Galidima e o Home para funcionarem localmente em casa."
        },
        "ai-film-animation-hollywood-labor": {
          headline: "Como a IA está a pôr à prova Hollywood, os estúdios de animação e o trabalho criativo.",
          plain: "Os estúdios testam IA em storyboard, voz e efeitos enquanto artistas defendem consentimento, crédito e sustento. Estes dados fundamentam a realização artesanal de ARADU ZERO."
        },
        "ai-accelerated-cybercrime-household-risk": {
          headline: "Burlas online e falsos contactos já custam mais de 16,6 mil milhões de dólares por ano às famílias nos EUA.",
          plain: "Clonagem de voz, mensagens falsas convincentes e links partilhados atingem diretamente as famílias. É isso que motiva os convites temporários no MyCasaPro, as contas sem banco no Au Jour Le Jour, as fontes bloqueadas no Kinfolio e as provas privadas no GhostProtocol."
        }
      }
    }
  }
};

export function renderReadingLensBar(lang, escapeHtml) {
  const copy = (dualRegisterCopy[lang] || dualRegisterCopy.en).lens;
  return `<div class="reading-lens-bar" data-reading-lens-bar role="region" aria-label="${escapeHtml(copy.aria)}">
        <div class="reading-lens-meta">
          <span class="reading-lens-kicker">${escapeHtml(copy.kicker)}</span>
          <span class="reading-lens-status" data-lens-status data-note-both="${escapeHtml(copy.noteBoth)}" data-note-plain="${escapeHtml(copy.notePlain)}" data-note-technical="${escapeHtml(copy.noteTech)}">${escapeHtml(copy.noteBoth)}</span>
        </div>
        <div class="reading-lens-group" role="group" aria-label="${escapeHtml(copy.kicker)}">
          <button type="button" class="reading-lens-btn" data-set-lens="both" aria-pressed="true">${escapeHtml(copy.both)}</button>
          <button type="button" class="reading-lens-btn" data-set-lens="plain" aria-pressed="false">${escapeHtml(copy.plain)}</button>
          <button type="button" class="reading-lens-btn" data-set-lens="technical" aria-pressed="false">${escapeHtml(copy.technical)}</button>
        </div>
      </div>`;
}
