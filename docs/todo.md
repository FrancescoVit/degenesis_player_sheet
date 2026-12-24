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

## Da fare — combattimento

### 1. Riquadri d'attacco nella dashboard (§3.2 + chat) — medio
- Nel pannello Condition, accanto alla Difesa attiva, un riquadro per ogni arma con la riserva d'attacco già calcolata: attributo + abilità (es. AGI+Projectiles) + maneggevolezza dell'arma − malus d'ingombro − malus da Trauma. Mostrare anche danno e distanza.
- Per le armi del catalogo l'abilità è nota; per quelle scritte a mano serve un menu per sceglierla.
- Tooltip con il calcolo voce per voce.

### 2. Armi nello zaino e zaino posato (chat) — medio
- In Arsenal, una casella per mettere un'arma nello zaino. Così occupa uno dei 3 posti e non conta nell'ingombro, ma non compare tra le armi pronte.
- Pulsante rapido "zaino posato" nella dashboard: ingombro e riserve si ricalcolano senza lo zaino. Oggi la spunta c'è solo nel tab Possessions.
- **Da verificare prima:** la regola dello zaino. Il manuale (Katharsys p. 172) dice "ingombro totale degli oggetti nello zaino ridotto di 3". La scheda ora usa "3 posti a ingombro 0". In chat il master ha nominato anche una terza versione, "−1 per oggetto". Decidere insieme quale usare.

### 3. Valore Armatura (chat) — piccolo/medio
- Riquadro "Armatura" nella dashboard: valore dell'armatura indossata più i bonus dei potenziali. Esempio: Elephant Skin, +1 per livello (Katharsys p. 98).
- Stesso meccanismo per il malus collegato: Elephant Skin dà −1D a CHA+Seduction per livello, da mostrare sulla riserva di Seduction.
- Serve sapere quale armatura è indossata: casella "indossata" in Arsenal.

### 4. Avviso Fisherman's Blood (chat) — piccolo
- Potenziale degli Anabattisti (Katharsys p. 93): si attiva quando il PG ha perso più del 50% del totale Ferite + Trauma.
- La scheda conosce già le caselle perse: basta un avviso evidente nella dashboard quando si supera la soglia.

## Da fare — risorse e potenziali

### 5. Contatori di risorse (chat) — medio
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

### 13. Traduzione italiana — in corso
- ✅ Interfaccia e termini della scheda in italiano, con scelta IT/EN (punti 1 e 2 del piano).
- Da fare: nomi italiani e pagine dell'edizione italiana nel catalogo (armi, armature, oggetti, qualità, potenziali), voce per voce dalle tabelle del manuale italiano.
- Manuale italiano in `riferimenti/` (escluso da git): solo nomi dei termini e numeri di pagina, mai testi.
- La review usa già i termini italiani (COR, Contaminazione da Spore, Ferite Superficiali, Connessioni, Fama…).

## Backlog precedente
- Massimi in creazione legati ai bonus di Cultura, Concetto e Culto.
- App installabile (PWA).
- Vista master più completa.
- Script di backup automatico (rimandato).
