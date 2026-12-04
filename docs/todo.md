# To-do

Fonte: review del master (versione 0.1 della scheda, dicembre 2026) + backlog di `docs/decisioni.md`.
Ordine consigliato: prima il sistema di tooltip (punto A), perché quasi tutto il resto ci si appoggia.

Regola per tutti i testi esplicativi: **scritti da noi, brevi, sul solo effetto di gioco**, con il numero di pagina del manuale. Mai copiare le descrizioni dei manuali (repo pubblico).

## Da fare

### A. Tooltip anche su touch (review §4) — base per B–F — ✅ fatto (2026-12-04)
- Un unico componente "info": su PC al passaggio del cursore, su touch con un tocco (e un tocco fuori per chiudere).
- Sostituisce gli attuali `title` (che su telefono non si vedono).

### B. Ingombro: rimettere "COR + Forza" (review §2.1) — piccolo — ✅ fatto (2026-12-04)
- Quando si supera il limite, il riquadro mostra solo il malus: tenere visibile anche la formula (BOD + Force) insieme al malus.

### C. Formule dei tracciati (review §2.2) — piccolo — ✅ fatto (2026-12-04)
- Tooltip su Ego, Spore, Ferite, Trauma con la formula e i valori del PG, es. "Ego = (INT 3 + Focus 2) × 2 = 10".
- Già calcolate dalla scheda; manca solo la visualizzazione.

### D. Maneggevolezza delle armi nella dashboard (review §3.2) — medio
- Nel pannello Condition, un riquadro per ogni arma: riserva d'attacco = attributo + abilità del gruppo (es. AGI+Projectiles) + Handling dell'arma, con danno e distanza.
- Per le armi del catalogo l'abilità è nota; per quelle scritte a mano serve scegliere l'abilità (menu).

### E. Spiegazioni dei Background (review §2.3) — piccolo
- 6 testi brevi scritti da noi (Allies, Authority, Network, Renown, Resources, Secrets) + pagina.

### F. Spiegazioni delle Qualità di armi e armature (review §3.1) — medio
- Elenco delle qualità usate nel catalogo (~40) con effetto in una riga, scritto da noi, + pagina.
- Tooltip su ogni qualità nella colonna Properties.

### G. Spiegazioni dei Potenziali (review §2.4) — grande
- 83 potenziali: una riga sull'effetto per livello, scritta da noi, + pagina.
- Lavoro lungo e delicato (copyright, precisione): da fare a blocchi, magari dopo la traduzione.

### H. Modificatori automatici (review §2.5) — da definire
- Già automatici: malus Trauma (tracciati), malus Ingombro, Difesa passiva.
- Da valutare: riportarli anche nel riquadro Modifiers come righe automatiche (non modificabili).
- Bonus dai Potenziali: richiederebbe descrivere ogni potenziale in forma calcolabile → rimandato, al massimo per pochi casi semplici.

## Bloccati / da decidere

### I. Loghi di Cultura, Concetto e Culto (review §1) — bloccato
- I loghi ufficiali sono grafica di SIXMOREVODKA: non si possono mettere nel repo pubblico.
- Alternative: simboli disegnati da noi, oppure nessun logo. Da decidere.

### J. Traduzione italiana — in attesa del manuale italiano (vedi `docs/decisioni.md`)
- La review usa già i termini italiani (COR, Contaminazione da Spore, Ferite Superficiali, Connessioni, Fama…): utile come riferimento quando si traduce.

## Backlog precedente
- Massimi in creazione legati ai bonus di Cultura, Concetto e Culto.
- App installabile (PWA).
- Vista master più completa.
- Script di backup automatico (rimandato).
