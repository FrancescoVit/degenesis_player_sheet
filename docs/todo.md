# To-do

Fonti:
- review scritta del master (dicembre 2026, punti "§");
- chat con il master del 4–20 dicembre 2026 (punti "chat");
- backlog di `docs/decisioni.md`.

Regola per tutti i testi esplicativi: **scritti da noi, brevi, sul solo effetto di gioco**, con il numero di pagina del manuale. Mai copiare le descrizioni dei manuali (repo pubblico).

## Fatto
- ✅ **Tooltip anche su touch** (§4): su PC al passaggio del cursore, su telefono e tablet con un tocco.
- ✅ **Ingombro con formula e malus** (§2.1): "BOD + Force" sempre visibile, malus −1D per punto oltre il limite.
- ✅ **Formule dei tracciati e delle riserve** (§2.2): Ego, Spore, Ferite, Trauma, abilità, Iniziativa, difese.
- ✅ **Data di ultimo salvataggio** nella barra in alto.
- ✅ **Difesa passiva** "attivo e in piedi" selezionata di default.

## Riorganizzazione dei tab (2026-12-24)
- ✅ Tab: Gioco (abilità + tracciati, contatori, modificatori), Combattimento (difese, Ego/Ferite/Trauma, attacchi, armi e armature), Personaggio (archetipo, vantaggi, complicazioni, profilo), Possedimenti, Altro (impostazioni).
- ✅ Modalità ✎ Crescita: i pallini cambiano solo se attiva; il riquadro PE compare solo allora.
- Backup della versione precedente: tag git `prima-riorganizzazione`.
- ✅ Interruttore ☀ Schermo sempre acceso (Screen Wake Lock; solo su https, quindi non dal file locale).
- ✅ Piccole scene a pixel bianchi nella barra in alto, ogni 20–60 s (viandante, corvo, spore, oggetto generico del Culto del personaggio, disegnati da noi: niente loghi); `js/pixel.js`, spente con "riduci movimento" e sotto i 700 px.
- Prossimi passi proposti: tracciati compatti (una riga, ⟲ invece di −1/+1/Recupera tutto), contatori a "gettone", avviso unico del malus nella barra in alto, mini-indicatori Ego/Ferite/Trauma nella barra, attributi richiudibili su telefono.

## Da fare — combattimento

### 1. Riquadri d'attacco (§3.2 + chat) — fatto per le armi del catalogo
- ✅ Tab Combattimento: un riquadro per arma con i dadi d'attacco (attributo + abilità + Man. − malus + modificatori), danno calcolato con F = COR+Forza, gittata, caricatore, qualità; tooltip col calcolo.
- Da fare: menu per scegliere l'abilità delle armi scritte a mano.
- Nel pannello Condition, accanto alla Difesa attiva, un riquadro per ogni arma con la riserva d'attacco già calcolata: attributo + abilità (es. AGI+Projectiles) + maneggevolezza dell'arma − malus d'ingombro − malus da Trauma. Mostrare anche danno e distanza.
- Per le armi del catalogo l'abilità è nota; per quelle scritte a mano serve un menu per sceglierla.
- Tooltip con il calcolo voce per voce.

### 2. Armi nello zaino e zaino posato (chat) — medio
- In Arsenal, una casella per mettere un'arma nello zaino. Così occupa uno dei 3 posti e non conta nell'ingombro, ma non compare tra le armi pronte.
- Pulsante rapido "zaino posato" nella dashboard: ingombro e riserve si ricalcolano senza lo zaino. Oggi la spunta c'è solo nel tab Possessions.
- **Da verificare prima:** la regola dello zaino. Il manuale (Katharsys p. 172) dice "ingombro totale degli oggetti nello zaino ridotto di 3". La scheda ora usa "3 posti a ingombro 0". In chat il master ha nominato anche una terza versione, "−1 per oggetto". Decidere insieme quale usare.

### 3. Valore Armatura (chat) — piccolo/medio
- ✅ Riquadro "Armatura" in Condizione, a sinistra della Difesa passiva: regola del manuale (IT p. 104): migliore armatura, +1 per un secondo capo se la principale vale 1–3, + Pelle di elefante. Al tavolo finora le armature si sommavano: da decidere col master.
- Riquadro "Armatura" nella dashboard: valore dell'armatura indossata più i bonus dei potenziali. Esempio: Elephant Skin, +1 per livello (Katharsys p. 98).
- Stesso meccanismo per il malus collegato: Elephant Skin dà −1D a CHA+Seduction per livello, da mostrare sulla riserva di Seduction.
- Serve sapere quale armatura è indossata: casella "indossata" in Arsenal.

### 4. Avviso Fisherman's Blood (chat) — piccolo
- Potenziale degli Anabattisti (Katharsys p. 93): si attiva quando il PG ha perso più del 50% del totale Ferite + Trauma.
- La scheda conosce già le caselle perse: basta un avviso evidente nella dashboard quando si supera la soglia.

## Da fare — risorse e potenziali

### 5. Contatori di risorse (chat) — fatto
- ✅ Riquadro "Contatori" in Condizione: nome, valore, massimo facoltativo (vuoto = senza limite), unità, −1/+1, barra se c'è un massimo.
- Un blocco generico "contatori": nome, valore attuale, massimo, pulsanti −1/+1.
- Copre i casi specifici dei culti senza programmarli uno per uno, per esempio:
  - i Qt di energia del Cronista;
  - le cariche del potenziale di Gonzales;
  - le dosi di Field kit e Apothecarium.
- Prima fare l'**inventario** delle situazioni reali nelle schede del gruppo. Il master ha detto che controlla le schede e segnala.

### 6. Potenziali a livello unico (chat) — piccolo
- Alcuni potenziali hanno un solo livello (es. Fisherman's Blood): per loro la scheda deve permettere un solo pallino.
- Serve verificare sul manuale quali sono e segnarli nel catalogo (`data/potenziali.js`, massimo livello per potenziale).

### 7. Spiegazioni dei Potenziali (§2.4) — grande
- 83 potenziali: una riga sull'effetto per livello, scritta da noi, + pagina.
- Lavoro lungo e delicato (copyright, precisione): da fare a blocchi, magari dopo la traduzione.

### 8. Modificatori automatici (§2.5) — da definire
- ✅ Malus Trauma e Ingombro sottratti da tutte le riserve (abilità, Iniziativa, Difesa attiva), numero in rosso quando c'è un malus; dettaglio nel tooltip.
- ✅ Modificatori strutturati: righe manuali (descrizione, bersaglio attributo/abilità/tutte, valore, dadi/Inneschi/Successi, acceso/spento) e righe automatiche da `data/modificatori.js` (potenziali × livello, armature, oggetti; gli strumenti partono spenti). Le riserve mostrano es. "3D +1I"; il pallino • indica bonus disponibili ma spenti.
- Da ampliare: altri effetti semplici di potenziali e oggetti in `data/modificatori.js`, da verificare col master.
- Già automatici: malus Trauma, malus Ingombro, Difesa passiva.
- Da valutare: riportarli nel riquadro Modifiers come righe automatiche, non modificabili.
- Bonus dei potenziali: si fanno caso per caso dove sono semplici (vedi punti 3 e 4), non in generale.

## Da fare — spiegazioni

### 9. Spiegazioni dei Background (§2.3) — piccolo
- 6 testi brevi scritti da noi (Allies, Authority, Network, Renown, Resources, Secrets) + pagina.

### 10. Spiegazioni delle Qualità di armi e armature (§3.1) — medio
- Elenco delle qualità usate nel catalogo (~40), ciascuna con l'effetto in una riga scritto da noi, + pagina.
- Tooltip su ogni qualità nella colonna Properties.

## Da fare — account e gruppo

### 11. Proprietà dei personaggi (chat) — piccolo
- Il master ha creato alcuni PG a suo nome: li vede come "suoi" e non come schede dei giocatori.
- Soluzione senza codice: il giocatore riceve il JSON (Export), lo importa dal suo account e il master elimina la copia.
- Valutare un comando SQL per l'amministratore che trasferisce un personaggio a un altro account, da aggiungere a `docs/supabase.md`.
- Spiegare meglio nella pagina dei personaggi la differenza tra "I miei personaggi" e "Personaggi dei miei gruppi".

## Bloccati / da decidere

### 12. Loghi di Cultura, Concetto e Culto (§1) — scartato
- I loghi ufficiali sono di SIXMOREVODKA. In chat è stato deciso di non metterli.

### 13. Traduzione italiana — fatta
- ✅ Interfaccia e termini della scheda in italiano, con scelta IT/EN.
- ✅ Catalogo in italiano (nomi, qualità, pagine dell'edizione italiana), `data/catalogo-it.js`.
- Da verificare col master: "Morale" (Hellvetici) non c'è nel manuale italiano; termini non presenti nel manuale (Retaggio, Cicatrici, Infamia, Allineamento, Costellazione, Aspetto, Complicazioni, Relazioni).
