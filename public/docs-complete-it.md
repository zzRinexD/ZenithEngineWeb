Zenith Engine è un motore di gioco 3D open source, leggero e ad alte prestazioni, scritto da zero in Rust e Vulkan con un obiettivo chiaro: permetterti di creare giochi senza lottare con il motore. È software open source con **Licenza MIT**: 100% gratuito, senza royalty, sia per progetti personali che commerciali.

Anziché trascinarsi dietro decenni di strumenti ereditati, menu infiniti o gigabyte di dipendenze inutili, Zenith Engine punta su un'architettura pulita, diretta e prevedibile in cui ogni componente ha uno scopo chiaro.

## Pilastri fondamentali

- **Scena e componenti (ECS incapsulato):** Tutto nasce vuoto come entità e acquisisce identità tramite componenti espliciti (`Transform`, `MeshRenderer`, `Light`, `Camera`, `UI`, `Script`, `Collider`, `Physics`). Le entità possono avere una gerarchia padre-figlio (`Parent`/`Children`) e i nomi sono univoci per scena. Il motore incapsula `hecs` internamente senza esporne i tipi nell'API pubblica.
- **Scripting Lua 5.4:** Anche gli script sono componenti. Per dare comportamento a un'entità, aggiungi un componente Script e lo punti al file `.lua` corrispondente. Da lì puoi scrivere la logica per le tue scene e interfacce in modo rapido e sicuro, con isolamento bidirezionale tra script (`isolation` e `reach`).
- **Rendering puro Vulkan 1.3:** Grafica 3D veloce con ombre dinamiche (fino a 8 luci, 4 che proiettano ombre alla volta: direzionale, puntiforme, spot e area), modelli glTF/GLB e una pipeline 2D SDF integrata, ottimizzata per girare fluida anche su hardware modesto.
- **Piattaforme:** Windows x64 (versione 0.9-beta). Linux e Android sono previsti per versioni future.









## Installazione

Zenith Engine viene distribuito come pacchetto pronto all'uso. Non devi installare strumenti di sviluppo né compilare nulla: basta scaricare, estrarre ed eseguire. È software open source con **Licenza MIT** (100% gratuito, senza royalty, per progetti personali e commerciali).

### Passo dopo passo

1. **Scarica il pacchetto.** Vai su [zenithengine.vercel.app](https://zenithengine.vercel.app) (oppure alla pagina delle release su GitHub) e fai clic sul pulsante **Scarica**. Verrà scaricato un file `.zip` con tutto il necessario.
2. **Trova il file.** Apri la cartella in cui è stato salvato il `.zip` (di solito la cartella Download).
3. **Estrai il contenuto.** Fai clic con il pulsante destro del mouse sul file `.zip` e scegli l'opzione di estrazione (ad esempio "Estrai qui" o "Estrai in..."). Verrà creata una nuova cartella con il contenuto del pacchetto.
4. **Apri la nuova cartella.** Entra nella cartella creata durante l'estrazione.
5. **Esegui Zenith Engine.** Al suo interno troverai il file `Zenith.exe`. Fai doppio clic per aprire il motore.
6. **Fatto.** Zenith Engine si aprirà e potrai iniziare a creare.

> Se Windows mostra un avviso di sicurezza all'esecuzione, scegli "Ulteriori informazioni" → "Esegui comunque".

## Requisiti minimi

- **GPU compatibile con Vulkan 1.3** (con driver aggiornati).
- **Windows x64** (versione 0.9-beta).

> Il pacchetto è autocontenuto: non richiede runtime aggiuntivi né dipendenze esterne.









Prima di parlare di codice Lua o fisica, vale la pena orientarsi all'interno della finestra dell'editor. Ecco come è organizzata l'interfaccia, come si sposta la telecamera e cosa fa ciascun elemento, così puoi lavorare senza perderti.

## Anatomia dell'interfaccia (4 pannelli + barra di stato)

GameDitor suddivide la finestra in modo fisso in cinque zone: la barra dei menu in alto, la Gerarchia a sinistra, Componenti/Inspector a destra, il Viewport al centro e l'Esploratore solo sotto il Viewport. In fondo c'è anche una barra di stato.

- **Barra dei menu (in alto):** comandi dell'applicazione (File, ecc.).
- **Gerarchia (a sinistra):** l'albero delle entità attive nella scena corrente. Consente di seguire le relazioni padre-figlio, creare entità (vuota, cartella, telecamera, entità UI, Cubo, Sfera, Capsula, Piano e Luce) e rinominarle o eliminarle.
- **Esploratore (in basso, sotto il Viewport):** vero browser di file per le cartelle del tuo progetto (`scenes/`, `assets/models/`, `textures/`, `audio/`, `scripts/`) e creazione rapida di prefab primitivi (Cubo, Sfera, Capsula, Piano).
- **Componenti / Inspector (a destra):** proprietà modificabili dell'entità selezionata (Transform, Mesh, Texture, Collider, Physics, Light, Camera, UI, Script), con la cronologia completa di annulla/ripristina (`Ctrl+Z` / `Ctrl+Y`).
- **Viewport (al centro):** l'area di lavoro in tempo reale, con interruttori in alto per attivare/disattivare griglia, collisioni e anteprima UI.

## Interruttori di visualizzazione del Viewport

La barra superiore del Viewport espone interruttori di visibilità che vengono persistiti in `game.zenproj`:

- **Collisioni** — mostra/nascondi i gizmo dei collider.
- **UI** — mostra/nascondi le entità UI.
- **Entità logiche** — mostra/nascondi le entità non renderizzabili (solo logica).
- **Illuminazione** — attiva/disattiva l'illuminazione della scena.
- **Griglia** — mostra/nascondi la griglia di lavoro.

## Console integrata

Il pannello inferiore alterna tra **Esploratore** e **Console**; passa automaticamente a Console quando si entra in modalità Play (F5). La Console ha due schede:

- **Errori / Log:** schede con filtri (Tutti, Avvisi, Errori, Informazioni), campo di ricerca, stack traceback espandibile e pulsante **Apri nell'editor** che salta direttamente alla riga incriminata nel file `.lua`.
- **Terminale:** un vero terminale di sistema (PowerShell / bash) con accesso diretto all'eseguibile CLI `zenith`.

## Navigazione e manipolazione nel Viewport

- **Telecamera libera:** tieni premuto `Right-click` sul Viewport (senza rilasciarlo) per catturare la telecamera. Con i tasti puoi muoverti e cambiare punto di vista:
  - `W` / `S`: avanti / indietro.
  - `A` / `D`: sinistra / destra.
  - `Space`: su; `Ctrl` o `C`: giù.
  - `Shift`: più veloce.
  - Mentre il tasto destro è premuto, trascina con il mouse per ruotare la telecamera.

- **Gizmo interattivi:** sugli oggetti 3D nel mondo e sulle entità UI 2D sullo schermo, i gizmo permettono di spostare, ruotare e scalare. Fai clic su un gizmo per agire sull'oggetto corrispondente.
- **Spazio locale / globale:** l'Inspector espone un interruttore Locale/Globale per modificare le entità figlie in spazio locale o mondiale; i gizmo 3D operano nello stesso spazio.

## Modalità Play e test istantaneo

- **F5 (Play):** avvia immediatamente fisica, audio e script Lua all'interno dell'editor. Premi `F6` per mettere in pausa.
- **Esc (Stop):** ferma la partita e ripristina la scena esattamente com'era prima di premere Play.
- **Controllo del cursore nel Viewport:** quando uno script chiama `input.set_cursor_locked(true)`, fai clic all'interno del Viewport per catturare il cursore e controllare la telecamera del gioco; premi `Esc` per rilasciarlo senza fermare la simulazione. Quando il gioco non blocca il cursore, questo resta libero per interagire con la UI, e puoi comunque tenere premuto e trascinare con il tasto destro all'interno del Viewport per ispezionare la scena con la telecamera libera mentre il gioco è in esecuzione.
- **Salvataggio automatico GPU (modalità Modifica):** in modalità Modifica il Viewport entra in risparmio automatico della GPU quando è inattivo e si aggiorna istantaneamente a ogni modifica nell'Inspector, nella Gerarchia o tramite la CLI `zenith`.

## Editor di codice Lua integrato

Ogni file `.lua` del progetto (ad esempio quelli nelle cartelle `scripts/` o `assets/scripts/`) si apre in una propria scheda nell'area centrale, accanto al Viewport.

- **Schede del codice:** aprendo un `.lua` (doppio clic nell'Esploratore o dal menu della Gerarchia), si mostra una scheda con il nome del file e un punto se ci sono modifiche non salvate. La scheda si chiude con il suo pulsante di chiusura.
- **Editor integrato:** il testo si modifica con la tastiera (Tab inserisce quattro spazi, Invio mantiene l'indentazione del blocco) e l'evidenziazione della sintassi colora i token di Lua (funzioni, tabelle, numeri, ecc.).
- **Salvataggio:** `Ctrl+S` salva il documento nel suo percorso di progetto, aggiornando così il file su disco.
- **Sincronizzazione con l'Inspector (Lua → Inspector/Viewport):** le modifiche scritte nell'editor di codice integrato vengono applicate all'Inspector e alla trasformazione dell'entità solo al salvataggio del file (`Ctrl+S`), evitando modifiche accidentali mentre digiti.
- **Sincronizzazione con l'Inspector (Inspector/Gizmo 2D → Lua):** modificare una variabile nell'Inspector o trascinare un Gizmo 2D aggiorna il file `.lua` e lo salva automaticamente all'istante.
- **Trasformazioni UI:** se un `.lua` definisce trasformazioni (posizione, dimensione e rotazione) per entità UI 2D, quei letterali vengono riscritti automaticamente quando cambi la trasformazione nel Viewport o nell'Inspector.









Un mondo in Zenith Engine non è un insieme di oggetti sparsi: tutto ciò che vedi è un'entità, e ogni entità è fondamentalmente un contenitore vuoto a cui aggiungi componenti.

## 1. Il principio della Single-Entity (ECS)

- Ogni entità inizia vuota nella scena: non esiste una classe separata di « nemico », « luce » o « elemento UI ». La differenza è nei componenti che possiede.
- I componenti di identità sono: `Transform` (posizione, rotazione e scala locali), `MeshRenderer` (rendering di mesh + materiale), `Light` (luce direzionale, puntuale, spot o area), `Camera` (camera della scena), `UI` (entità 2D) e `Script` (logica Lua). A qualsiasi entità possono essere aggiunti un `Collider` (forma di collisione) e `Physics` (dinamica del corpo rigido).
- Senza componenti, l'entità esiste ma non fa nulla di visibile.

## 2. Gerarchia padre-figlio ed ereditarietà

- Le relazioni sono gestite con `Parent`/`Children`; nell'editor si creano trascinando le entità o creando la gerarchia dal pannello Gerarchia.
- Quando un figlio viene parentato a un genitore, le sue trasformazioni sono interpretate nello spazio del genitore: i figli seguono automaticamente il movimento, la rotazione e la scala del genitore.
- La gerarchia rifiuta i cicli e il parentamento su se stessa; `remove_parent` stacca il figlio, e `despawn` distrugge ricorsivamente l'entità e i suoi discendenti.
- Le cartelle (entità vuote) aiutano a organizzare le scene grandi e a mantenere l'albero leggibile.
- I nomi delle entità sono strettamente unici all'interno di una scena: creare o rinominare un'entità con un nome esistente viene rifiutato.
- `Ctrl + D` duplica l'entità selezionata (o la cartella) mantenendo il genitore/cartella originale, con una denominazione intelligente: `Plane` → `Plane 2` → `Plane 3`, e `Player` → `Player (2)` → `Player (3)`.
- Facendo clic con il pulsante destro su una cartella si ottengono Rinomina e Crea prefab direttamente al suo interno.

## 3. I tre spazi di coordinate

- **Locale:** la trasformazione propria dell'entità (`Transform`).
- **Parentale/globale:** la composizione con il genitore (`Global = parent × local`, in ordine topologico, con una correzione per inverso del genitore quando necessario).
- In breve: le modifiche a un genitore si propagano ai figli che lo seguono, così la gerarchia muove la scena come un unico pezzo.

## 4. Illuminazione e camere della scena

- Le luci si declinano in quattro tipi, selezionabili per entità: **direzione** (luce infinita tipo sole, senza attenuazione, direzione -Z nello spazio locale), **puntuale** (emette in tutte le direzioni dalla propria posizione, con una portata), **spot** (cono intorno a -Z nello spazio locale, con angoli interno ed esterno in gradi più una portata) e **area** (emettitore quadrato di lato `size` nel piano XY locale, con una portata). Ogni luce ha colore, intensità e un flag `casts_shadow`. Più luci possono coesistere (fino a 8) e i loro contributi si sommano; le ombre dinamiche funzionano simultaneamente, ma solo le **prime 4 luci contrassegnate con `casts_shadow`** proiettano una shadow map (le altre illuminano senza ombra).
- Le camere attive (`Camera`) definiscono ciò che il giocatore vede all'avvio del gioco.
- **Suggerimento pratico per le camere in prima/terza persona:** posiziona la `Camera` (o un'entità pivot vuota) come **figlio diretto** dell'entità del giocatore. Erediterà automaticamente posizione e rotazione del giocatore, ottenendo così una telecamera in prima o in terza persona senza scrivere alcuno script di inseguimento. Regola l'offset locale del figlio (ad esempio `0, 1.6, 0` per l'altezza degli occhi) per rifinire la vista.

## 5. File di scena (.zen)

- Le scene sono salvate come testo leggibile (JSON) in `scenes/`, quindi puoi modificare il file con qualsiasi editor di testo.
- Un progetto può contenere più scene, una per file.









Dopo aver organizzato entità e gerarchia, il passo successivo è dare una forma visiva al tuo mondo 3D.

## 1. Primitive integrate

- **Cubo, Sfera, Capsula e Piano:** forme geometriche generate dal motore a partire dal codice; ideali per prototipare livelli in pochi secondi.
- Vengono create dalla Gerarchia e assegnate al componente `MeshRenderer`.

## 2. Importazione di modelli 3D (glTF / GLB)

- Posiziona i file `.glb` o `.gltf` in `assets/models/`.
- Assegna il modello al componente `MeshRenderer` di un'entità.
- Un modello può contenere diverse primitive (mesh); tutte vengono istanziate nell'entità.
- Convenzioni glTF: destrorso, `Y` verso l'alto, origine UV in alto a sinistra.

## 3. Texture e gestione della VRAM (Texture)

- Applica immagini (`.png`, `.jpg`) al materiale di una mesh (il suo componente `Texture`).
- Anche le texture incorporate in un `.glb` vengono caricate.
- La gestione delle texture è per contenuto (hash): se 100 oggetti condividono la stessa texture, viene caricata in VRAM una sola volta.
- **Mappatura UV avanzata:** l'Inspector espone controlli UV per texture:
  - **Modalità di mappatura:** `Repeat` o `Clamp`.
  - **Tiling (U/V):** numero di ripetizioni su ciascun asse.
  - **Offset (U/V):** spostamento delle coordinate UV.
  - **Rotazione UV:** rotazione in gradi.
- **Compressione GPU automatica:** in fase di esportazione il motore comprime le texture in formati nativi di blocchi GPU — **BC1 per le texture opache (risparmio VRAM 8×)** e **BC3 per le texture con trasparenza (risparmio VRAM 4×)**. I mipmap sono pre-generati e il risultato viene impacchettato come `.ztex` all'interno di `game.zpak`, così il runtime le carica direttamente in VRAM senza decompressione e con avvio istantaneo.

## 4. Ottimizzazione visiva

- Usa dimensioni di texture ragionevoli: i mipmap sono generati automaticamente dalla dimensione (livelli di mip per dimensione), mantenendo alto il frame rate.
- Riutilizza mesh e modelli identici (il caricamento per chiave di contenuto deduplica).
- Luci dinamiche con ombre (fino a 8 luci, 4 che proiettano ombre contemporaneamente) per dare profondità senza costi eccessivi.









Una volta popolato il mondo di entità, modelli e texture, il passo successivo è dare loro peso, gravità, solidità e rilevamento del contatto.

## 1. Come funziona la fisica in Zenith Engine

- La simulazione avanza a **passo fisso di 1/60 s**, guidata da **Rapier 3D**, con la gravità rivolta verso il basso (9,81 m/s²).
- Fisica e collider sono divisi in due componenti distinti: `Collider` (la forma di collisione) e `Physics` (la dinamica del corpo rigido).
- Il `Collider` definisce la forma; il componente `Physics` definisce come si muove.

## 2. Il componente Collider (forme di collisione)

- **Forme analitiche veloci:** `Box` (cubo unitario), `Sphere` (sfera unitaria), `Capsule` (diametro 0,5 e altezza 1,0), `Mesh` (mesh dell'entità, trimesh o convex hull) e `Plane` (quad finito).
- La dimensione reale deriva dalla moltiplicazione della forma unitaria per la scala del `Transform`.
- **Proprietà chiave:** `offset` (spostamento locale), `rotation`, `scale` (moltiplicatore), `friction`, `restitution` (elasticità) e `is_trigger` (zona di rilevamento invisibile).
- **Trigger:** rileva la sovrapposizione senza bloccare il movimento; ideale per checkpoint, trappole o obiettivi.

## 3. Il componente Physics (corpi rigidi)

- **Tre tipi di corpo:**
  - `Dynamic`: influenzato da gravità e forze.
  - `Kinematic`: mosso dal codice, spinge gli altri senza ricevere.
  - `Static`: immobile (pavimenti e muri).
- **Parametri fisici:** `mass` (minimo 0,01), `use_gravity`, `pushable` (se falso, un `Dynamic` non viene spinto dagli altri; si muove solo per gravità o script) e `freeze_rotation` (blocco per asse X/Y/Z, vitale affinché la capsula del personaggio non cada di lato).

## 4. Eventi di contatto in Lua

- `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)` e `on_trigger_exit(other)`.
  - L'argomento `other` è una **stringa** con il nome dell'altra entità, non un oggetto entità completo. Non ha `.name` né `:send()`. Usa `world.find(other)` se devi accedere all'altra entità.
- Applica forze e impulsi: `physics.set_velocity`, `physics.apply_impulse`, `physics.apply_force`, `physics.get_velocity`.









Il suono del gioco si costruisce attivando suoni da Lua quando si verificano eventi: musica, effetti e suono 3D spaziale legato alle entità.

## 1. La filosofia dell'audio su richiesta

- In Zenith Engine non ci sono entità audio a ingombrare la Gerarchia: i suoni sono risorse in `assets/audio/` (`.wav`, `.ogg`, `.mp3`) attivate direttamente da Lua quando si verificano eventi.
- Il motore gestisce un mixer, una cache di campioni in RAM e un listener; non devi posizionare « altoparlanti » nella scena. I campioni vengono letti una sola volta dal disco e riutilizzati, e senza dispositivo di uscita il motore funziona in modalità silenziosa (senza panic).
- Il listener segue la `Camera` attiva della scena (posizione e orientazione), con due orecchie distanti 0,18 m lungo l'asse destro della telecamera.

## 2. Audio 2D (musica ed effetti globali)

- **Riproduzione one-shot:** `audio.play(path, volume)` per pulsanti, avvisi o effetti senza posizione.
- **Musica di sottofondo in loop:** `audio.play_loop(path, volume)` per loop continuo.
- `volume` è opzionale (predefinito 1,0) e viene limitato a 0..1.

## 3. Audio 3D spaziale (posizionale e legato alle entità)

- **Attenuazione per distanza:** lineare, con volume 1 al listener e 0 alla distanza massima (predefinita 25 m).
- **Posizione fissa:** `audio.play_at(path, position, options)` attiva un suono alle coordinate del mondo.
- **Legato a un'entità:** `audio.play_on(path, entity, options)` (one-shot) e `audio.loop_on(path, entity, options)` (in loop), ideali per motori, torce o passi. Il suono segue l'entità mentre si muove.
- `options` è una tabella opzionale con `volume` (0..1) e `max_dist` (distanza massima udibile).

## 4. Controllo per canale

- Ogni riproduzione restituisce un `id` opaco (valido durante il modo Play) usato per controllare il canale.
- `audio.pause(id)`, `audio.resume(id)` (mantiene la posizione), `audio.set_volume(id, volume)` e `audio.stop(id)`.
- `audio.stop_all()` interrompe tutti i canali in una sola volta.
- Durante la pausa globale del modo Play (`F6`), anche l'audio viene messo in pausa e riprende quando il play riprende.









Ogni componente `Script` di un'entità esegue il proprio codice Lua 5.4 in una macchina virtuale indipendente. In questo modo, un file `.lua` non può entrare in collisione accidentale con un altro, e ciascuno ha il proprio ambiente e il proprio stato.

## 1. Architettura di esecuzione

- Ogni `Script` ha la **propria macchina virtuale Lua 5.4**: zero collisioni accidentali tra file `.lua`.
- Gli script vengono eseguiti solo in **modalità Play** (F5): premere Esc (Stop) ripristina la scena e distrugge le macchine.

## 2. Flusso di esecuzione (ciclo di vita)

- **`start()`**: chiamata una volta all'avvio della modalità Play. Ideale per inizializzare lo stato.
- **`update(dt)`**: chiamata una volta per frame. Usala per movimento, input e logica di gioco.
- **`fixed_update(dt)`**: chiamata per passo fisso di fisica (1/60 s). Usala per la fisica e il movimento stabile.
- **Eventi:** `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)`, `on_trigger_exit(other)`, `on_message(message, data)`, più eventi dell'UI (`on_click`, ecc.).

## 3. Variabili pubbliche nell'Inspector

- Le variabili pubbliche di uno script (campi numerici, booleani e stringhe in alto) vengono rilevate automaticamente e mostrate nell'Inspector.
- Possono essere regolate dall'editor senza toccare il codice: per esempio `velocidad = 5.0` o `activo = true`.
- Le modifiche si applicano in tempo reale durante la modalità Play e vengono registrate nella cronologia annulla/ripeti.

## 4. Controllo dell'entità stessa

- Ogni script ha accesso a `entity` (la sua entità) e ai suoi componenti: `entity.position`, `entity.rotation`, `entity.scale`, `entity.collider`, `entity.light`, `entity.physics`.
- Anche ai namespace come `physics`, `input`, `audio`, `world`, `time`, `log` e `game`.
- Per il catalogo completo di variabili e funzioni, vedi i capitoli **Riferimento variabili** e **Riferimento funzioni**.









In molti motori di gioco, qualsiasi script può localizzare qualsiasi oggetto della scena e modificare le sue variabili interne senza restrizioni. All'inizio sembra comodo, ma in progetti medi e grandi provoca bug silenziosi, dipendenze nascoste e codice difficile da mantenere. Zenith Engine risolve il problema alla radice con un modello di sicurezza bidirezionale fondato sul principio del minimo privilegio: ogni script parte completamente isolato, come una scatola nera, e permette solo la comunicazione che autorizzi esplicitamente.

## 1. Il modello a doppia chiave

Perché uno Script A (emittente) interagisca con uno Script B (ricevente), devono valere due condizioni indipendenti:

1. **Permesso di uscita (`reach` nell'emittente):** lo Script A deve essere autorizzato a guardare o agire fuori da sé stesso.
2. **Permesso di ingresso (`isolation` nel ricevente):** lo Script B deve aprire la sua porta al livello necessario per quell'operazione.

Se uno dei due lati non concede il permesso, l'operazione viene rifiutata in modo sicuro, senza rompere l'esecuzione del gioco.

## 2. Permessi di ingresso: `isolation(0..4)`

La funzione `isolation(level)` viene normalmente dichiarata dentro `start()` nello script ricevente e determina cosa gli altri script possono fare con lui:

| Livello | Nome | Cosa permette agli script esterni | Uso consigliato |
|---|---|---|---|
| 0 (predefinito) | Ermetico | Nulla: nessuno può leggere le sue variabili, inviargli messaggi né chiamare le sue funzioni. | Logica interna critica, controllori del giocatore, pulsanti UI che non devono essere alterati. |
| 1 | Sola lettura | Permette di leggere le sue variabili pubbliche dall'esterno (`other.life`), ma blocca qualsiasi scrittura. | Sensori, marcatori di punteggio, barre di stato che gli altri script devono solo consultare. |
| 2 | Messaggistica | Permette di leggere le sue variabili e ricevere ordini disaccoppiati via `entity:send(message, data)` in `on_message`. | Porte, nemici, pannelli UI o sistemi che reagiscono agli eventi senza esporre le variabili interne. |
| 3 | Invocazione pubblica | Permette tutto quanto sopra più chiamare direttamente le funzioni pubbliche dello script (`other:activate()`), mantenendo bloccate le scritture dirette delle variabili. | Gestori audio, interruttori, sistemi con un'API di metodi controllata. |
| 4 | Aperto (lettura/scrittura) | Accesso totale: lettura e scrittura dirette delle variabili, messaggistica e chiamate di funzione. | Strumenti di debug, prototipazione rapida o componenti ausiliari completamente affidabili. |

> Se uno script non chiama `isolation(...)`, il suo livello predefinito è sempre `0` (Ermetico).

## 3. Permessi di uscita: `reach(0..2)`

La funzione `reach(level)` viene dichiarata nello script emittente e definisce la sua portata verso il resto della scena:

| Livello | Nome | Comportamento verso le altre entità | Uso consigliato |
|---|---|---|---|
| 0 (predefinito) | Locale | Può operare solo sulla propria entità. Ogni tentativo di accedere a script esterni viene negato. | Script autonomi (rotazione di moneta, piattaforme mobili, effetti visivi). |
| 1 | Rispettoso | Può trovare entità (`world.find`), leggere script, inviare messaggi e chiamare funzioni, rispettando sempre l'`isolation` di ogni destinazione. | La grande maggioranza degli script di gioco (giocatore, armi, pulsanti UI, trigger). |
| 2 | Sovrano | Ignora le restrizioni di `isolation` degli script di destinazione, con accesso totale a qualsiasi entità della scena. | Controllori master di gioco, cinematiche o strumenti di debug. |

## 4. Tabella di compatibilità (emittente vs. ricevente)

Questa tabella mostra cosa succede quando uno script con `reach` tenta di interagire con un altro script in base alla sua `isolation`:

| Azione richiesta dall'emittente | `reach(0)` | `reach(1)` + `iso(0)` | `reach(1)` + `iso(1)` | `reach(1)` + `iso(2)` | `reach(1)` + `iso(3)` | `reach(1)` + `iso(4)` | `reach(2)` + qualsiasi `iso` |
|---|---|---|---|---|---|---|---|
| Ottenere il riferimento (`get_script`) | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Leggere una variabile pubblica | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Inviare un messaggio (`send`) | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |
| Chiamare una funzione pubblica | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Scrivere una variabile direttamente | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

## 5. Esempi pratici

### Esempio A: comunicazione sicura tramite funzioni (`isolation(3)` + `reach(1)`)

Un gestore della musica che permette ad altri script di interromperlo, ma senza che nessuno possa modificare il suo volume interno per errore:

```lua
-- File: music_manager.lua (attached to the "Music" entity)
isolation(3) -- Allows reading variables, receiving messages and calling public functions

volume = 0.8
local channel_id = nil

function start()
    channel_id = audio.play_loop("assets/audio/theme.ogg", volume)
end

function stop_music()
    if channel_id ~= nil then
        audio.stop(channel_id)
        channel_id = nil
    end
end
```

Un pulsante UI chiede di interrompere la musica in modo pulito e controllato:

```lua
-- File: mute_button.lua (attached to a UI Entity)
isolation(0) -- Nobody external can alter this button
reach(1)     -- Can interact with the world respecting permissions

function on_click()
    local entity = world.find("Music")
    if entity ~= nil then
        local music = entity:get_script("music_manager.lua")
        if music ~= nil then
            music:stop_music() -- Allowed because music_manager has isolation(3)
        end
    end
end
```

### Esempio B: disaccoppiamento totale tramite messaggi (`isolation(2)`)

Quando non vuoi che l'emittente conosca nemmeno il nome del file `.lua` della destinazione, usa `send(message, data)` con `isolation(2)`:

```lua
-- File: door.lua (Receiver)
isolation(2) -- Only accepts reading and messages

function on_message(message, data)
    if message == "open" then
        entity.position.y = entity.position.y + 3.0
        log.info("Door opened by: " .. tostring(data))
    end
end
```

```lua
-- File: lever.lua (Emitter)
reach(1)

function on_trigger(other_entity)
    local door = world.find("MainDoor")
    if door ~= nil then
        door:send("open", "LeverNorth")
    end
end
```

## 6. Buone pratiche

- Inizia sempre con `isolation(0)` e `reach(0)`: alza il livello solo quando un'interazione reale ne ha bisogno.
- Preferisci `isolation(2)` o `isolation(3)` a `isolation(4)`: esporre messaggi o funzioni invece di scritture dirette (`isolation(4)`) garantisce che lo script stesso validi qualsiasi modifica al proprio stato interno.
- Riserva `reach(2)` ai sistemi globali: usalo solo nei gestori di livello, nelle cinematiche o negli strumenti di debug.









In Zenith Engine, le interfacce utente seguono esattamente la stessa filosofia del resto del motore: non ci sono tipi rigidi né widget prefabbricati come « Pulsante », « Barra della vita » o « Pannello » che nascondono codice magico sotto. Invece, un'interfaccia si costruisce combinando UI Entities (UI + Transform2D) con uno script Lua dove dichiari il suo aspetto visivo, il suo ancoraggio reattivo e il suo comportamento su clic, tasti o focus.

## 1. Come creare il tuo primo elemento UI

1. Nel pannello Gerarchia, fai clic su crea entità e seleziona **UI Entity** (oppure aggiungi i componenti UI e Transform2D a un'entità vuota).
   - Nota: un'entità UI è strettamente 2D e non può essere mescolata con componenti 3D come Mesh, Collider o Physics.
2. Nell'Inspector (o trascinando direttamente il Gizmo 2D nel Viewport), regola la sua posizione (X, Y), la dimensione (Width, Height) e la rotazione.
3. Allega un componente Script con un file `.lua` dove definisci le sue proprietà visive e i suoi eventi.

## 2. Esempio completo: costruire un pulsante interattivo da zero

Perché un rettangolo si comporti come un pulsante che cambia colore al passaggio del mouse ed esegue un'azione al clic, basta dichiarare le sue proprietà e i suoi eventi in Lua:

```lua
isolation(0)
reach(0)

-- 1. Position and size (bidirectionally synced with the 2D Gizmo)
position = { 100.0, 100.0 }
size     = { 220.0, 60.0 }
rotation = 0.0

-- 2. Visual appearance (rounded SDF panel + centered text)
visible = true
enabled = true

-- Colors accept either indexed tables `{ r, g, b, a }` or named tables `{ r = ..., g = ..., b = ..., a = ... }`, values 0..1:
background_color = { 0.14, 0.18, 0.28, 0.95 }
border_color     = { 0.35, 0.55, 0.95, 1.0 }
border_width     = 2.0
corner_radius    = 12.0

text             = "Play"
font_size        = 20
color            = { r = 1, g = 1, b = 1, a = 1 }
alignment        = "center"

-- 3. Interaction events
function on_hover_enter()
    ui.background_color = { r = 0.22, g = 0.30, b = 0.48, a = 0.98 }
end

function on_hover_exit()
    ui.background_color = { 0.14, 0.18, 0.28, 0.95 }
end

function on_click()
    log.info("Button pressed!")
end
```

> All'interno dei gestori di evento (`on_hover_enter`, `on_click`, ecc.) usa il prefisso `ui.` (`ui.background_color = ...`). Nell'intestazione dello script (fuori dalle funzioni) dichiarali senza prefisso (`background_color = { ... }`).

> Sia le tabelle indicizzate `{ r, g, b, a }` sia quelle nominate `{ r = ..., g = ..., b = ..., a = ... }` sono valide; i canali mancanti usano il valore predefinito `0` (o `1` per `a`).

## 3. Presenza: Incidental (HUD) vs Diegetica (mondo 3D)

Nel componente UI puoi scegliere come e dove esiste l'interfaccia:

- **Incidental (predefinito):** interfaccia proiettata direttamente sullo schermo (HUD, menu, indicatori di vita, inventario).
  - Resta attiva e interattiva anche mettendo in pausa il mondo 3D con `F6`.
  - Ha priorità massima nel ricevere i clic del mouse.
- **Diegetica:** interfaccia proiettata come un piano reale all'interno del mondo 3D (XY, XZ o ZY), ideale per schermi di computer, cartelli, pannelli di controllo o indicatori su oggetti.
  - Può essere figlia di un'entità 3D per seguire la sua posizione nel mondo.
  - È occlusa da muri e oggetti 3D, risponde ai clic tramite raycasting 3D e si blocca insieme al mondo mettendo in pausa con `F6`.

## 4. Livelli, gerarchia e clipping (`clip_children`)

- **Livelli (`layer`):** definisce l'ordine macro di disegno e interazione (1..∞). Un elemento con `layer = 2` viene sempre disegnato sopra e cattura i clic prima di uno con `layer = 1`. A parità di livello, vince quello più in basso nella Gerarchia.
- **Contenitori e clipping (`clip_children = true`):** se rendi una UI entity figlia di un'altra e attivi `clip_children = true` sul genitore, tutto ciò che fuoriesce dal rettangolo del genitore viene ritagliato sia visivamente sia per i clic (ideale per liste scorrevoli).

## 5. Design reattivo (`anchor` e `dock`) e tastiera

- **Ancore (`anchor`):** mantiene l'elemento bloccato a un punto relativo della finestra o del contenitore quando cambia la risoluzione (`"top_left"`, `"top_center"`, `"top_right"`, `"center"`, `"bottom_left"`, `"bottom_right"`, ecc.).
- **Ancoraggio ai bordi (`dock`):** adatta automaticamente l'elemento a un bordo (`"top"`, `"bottom"`, `"left"`, `"right"`) o riempie tutto il contenitore (`"fill"`).
- **Navigazione da tastiera:** attiva `tab_stop = true` e assegna `tab_index` per percorrere i controlli con Tab / Shift+Tab (scatenando `on_focus()` e `on_blur()`) e attivarli con Invio o Spazio (scatenando `on_click()`).

## 6. Controlli rapidi nel Viewport

- **Toggle globale « Show UI »:** nella barra superiore del Viewport puoi nascondere o mostrare l'anteprima di tutta l'UI mentre modifichi la scena 3D.
- **Visibilità individuale (Show in Viewport):** ogni componente UI ha la propria casella di spunta per nasconderlo nell'editor senza influire sul suo aspetto durante il gioco.









Questo capitolo è il catalogo completo delle funzioni e delle variabili che puoi usare dagli script Lua di Zenith Engine. Ogni voce indica cosa fa e un esempio minimo d'uso.

## Ciclo di vita

| Funzione | Descrizione | Esempio |
|---|---|---|
| `start()` | Chiamata una sola volta all'avvio della modalità Play. Ideale per inizializzare lo stato. | `function start() isolation(2) end` |
| `on_hover_enter()` | Chiamata quando il cursore entra nell'entità (UI). | `function on_hover_enter() log.info("hover enter") end` |
| `on_hover_exit()` | Chiamata quando il cursore esce dall'entità (UI). | `function on_hover_exit() log.info("hover exit") end` |
| `on_pressed()` | Chiamata quando l'entità viene premuta (UI). | `function on_pressed() log.info("pressed") end` |
| `on_released()` | Chiamata quando l'entità viene rilasciata (UI). | `function on_released() log.info("released") end` |
| `on_click()` | Chiamata quando l'entità viene cliccata (UI). | `function on_click() log.info("click") end` |
| `on_focus()` | Chiamata quando l'entità riceve il focus (UI). | `function on_focus() log.info("focus") end` |
| `on_blur()` | Chiamata quando l'entità perde il focus (UI). | `function on_blur() log.info("blur") end` |
| `update(dt)` | Chiamata una volta per frame. Usala per movimento, input e logica di gioco. | `function update(dt) entity.position.x = entity.position.x + 5 * dt end` |
| `fixed_update(dt)` | Chiamata per passo fisso di fisica (1/60 s). Usala per la fisica e il movimento stabile. | `function fixed_update(dt) physics.apply_force(0, 0, 10) end` |
| `on_collision(other)` | Chiamata quando inizia un contatto solido. | `function on_collision(other) log.info("hit") end` |
| `on_collision_exit(other)` | Chiamata quando termina un contatto solido. | `function on_collision_exit(other) log.info("left") end` |
| `on_trigger(other)` | Chiamata all'ingresso in un trigger. | `function on_trigger(other) log.info("trigger") end` |
| `on_trigger_exit(other)` | Chiamata all'uscita da un trigger. | `function on_trigger_exit(other) log.info("left trigger") end` |
| `on_message(message, data)` | Chiamata alla ricezione di `entity:send(message, data)`. | `function on_message(message, data) if message == "open" then ... end end` |

## Sicurezza

| Funzione | Descrizione | Esempio |
|---|---|---|
| `isolation(0..4)` | Imposta il livello di ingresso: 0 ermetico (predefinito), 4 aperto. | `isolation(2)` |
| `reach(0..2)` | Imposta il livello di uscita: 0 non interagisce, 1 rispetta l'isolation della destinazione, 2 lo ignora. | `reach(1)` |

## Entità (`entity`)

| Funzione / proprietà | Descrizione | Esempio |
|---|---|---|
| `entity.position` | Posizione dell'entità (tabella `{x, y, z}`). | `entity.position = { x = 0, y = 5, z = 0 }` |
| `entity.rotation` | Rotazione dell'entità (tabella `{x, y, z}` in gradi). | `entity.rotation = { x = 0, y = 90, z = 0 }` |
| `entity.scale` | Scala dell'entità (tabella `{x, y, z}`). | `entity.scale = { x = 2, y = 2, z = 2 }` |
| `entity:get_script(path)` | Ottiene un riferimento a un altro script (soggetto a isolation/reach). | `local s = entity:get_script("player.lua")` |
| `entity:send(message, data)` | Invia un messaggio disaccoppiato a un'altra entità. | `entity:send("open", "Lever")` |

## Fisica (`physics`)

| Funzione | Descrizione | Esempio |
|---|---|---|
| `physics.set_velocity(x, y, z)` | Imposta la velocità lineare. | `physics.set_velocity(0, 5, 0)` |
| `physics.get_velocity()` | Restituisce la velocità attuale. | `local v = physics.get_velocity()` |
| `physics.apply_impulse(x, y, z)` | Applica un impulso istantaneo. | `physics.apply_impulse(0, 10, 0)` |
| `physics.apply_force(x, y, z)` | Applica una forza continua. | `physics.apply_force(0, 0, 10)` |

## Audio (`audio`)

| Funzione | Descrizione | Esempio |
|---|---|---|
| `audio.play(path[, volume])` | Riproduce una volta (2D). | `audio.play("assets/audio/click.wav", 0.5)` |
| `audio.play_loop(path[, volume])` | Va in loop (2D). | `audio.play_loop("assets/audio/theme.ogg", 0.8)` |
| `audio.play_at(path, position[, options])` | Riproduce a una posizione fissa del mondo (3D). | `audio.play_at("assets/audio/explosion.wav", pos, { volume = 1.0, max_dist = 30 })` |
| `audio.play_on(path, entity[, options])` | Riproduce una volta legato a un'entità (3D). | `audio.play_on("assets/audio/paso.wav", entity)` |
| `audio.loop_on(path, entity[, options])` | Va in loop legato a un'entità (3D). | `audio.loop_on("assets/audio/motor.ogg", entity, { volume = 0.6 })` |
| `audio.pause(id)` | Mette in pausa un canale (mantiene la posizione). | `audio.pause(channel_id)` |
| `audio.resume(id)` | Riprende un canale in pausa. | `audio.resume(channel_id)` |
| `audio.stop(id)` | Ferma un canale. | `audio.stop(channel_id)` |
| `audio.set_volume(id, volume)` | Cambia il volume dal vivo (0..1). | `audio.set_volume(channel_id, 0.3)` |
| `audio.stop_all()` | Ferma tutti i canali. | `audio.stop_all()` |

## Input (`input`)

| Funzione | Descrizione | Esempio |
|---|---|---|
| `input.is_key_down(key)` | Il tasto è premuto ora? Tasti validi: lettere/cifre singole (`"w"`, `"a"`, `"1"`), `"space"`, `"shift"`, `"control"`/`"ctrl"`, `"up"`/`"arrowup"`, `"down"`/`"arrowdown"`, `"left"`/`"arrowleft"`, `"right"`/`"arrowright"`, `"enter"`/`"return"`, `"escape"`/`"esc"`, `"tab"`, `"backspace"`. | `if input.is_key_down("space") then ... end` |
| `input.is_key_just_pressed(key)` | Il tasto è stato premuto in questo frame? Stessi tasti validi di `is_key_down`. | `if input.is_key_just_pressed("e") then ... end` |
| `input.get_axis("horizontal" \| "vertical")` | Asse di movimento (-1..1). | `local h = input.get_axis("horizontal")` |
| `input.mouse_delta()` | Spostamento del mouse dal frame precedente. | `local d = input.mouse_delta()` |
| `input.is_mouse_button_down(button)` | Il pulsante del mouse è premuto? Pulsanti validi: `"left"` (predefinito), `"right"`, `"middle"`. | `if input.is_mouse_button_down("left") then ... end` |
| `input.set_cursor_locked(locked)` | Blocca il cursore al centro della finestra (`true`, nascosto per default) o lo rilascia (`false`). Ideale per camere orbitali o FPS. Nell'editor, mettere in pausa con F6 o fermare con Esc rilascia il cursore automaticamente. | `input.set_cursor_locked(true)` |
| `input.is_cursor_locked()` | Restituisce `true` se il cursore è attualmente catturato. | `if input.is_cursor_locked() then ... end` |
| `input.set_cursor_visible(visible)` | Mostra (`true`) o nasconde (`false`) esplicitamente il puntatore di sistema. | `input.set_cursor_visible(false)` |
| `input.is_cursor_visible()` | Restituisce `true` se il puntatore di sistema è visibile. | `local vis = input.is_cursor_visible()` |

## Mondo (`world`)

| Funzione | Descrizione | Esempio |
|---|---|---|
| `world.find(name)` | Trova un'entità per nome; restituisce l'entità o `nil`. | `local door = world.find("MainDoor")` |

## Variabili dichiarative dell'UI (dichiarate senza il prefisso `ui.` nell'intestazione dello script)

Queste variabili sono dichiarate al livello superiore del file `.lua` (fuori dalle funzioni) **senza** il prefisso `ui.`, per esempio `background_color = { r = 0.14, ... }`. All'interno delle funzioni vengono lette/scritte con il prefisso `ui.`, per esempio `ui.background_color`. Sono sincronizzate con l'Inspector.

| Variabile (intestazione) | Acceduta nelle funzioni | Descrizione |
|---|---|---|
| `visible` | `ui.visible` | Mostra/nasconde l'elemento. |
| `enabled` | `ui.enabled` | Se l'elemento riceve input. |
| `position` | `ui.position` | Posizione `{ x, y }` in pixel. |
| `size` | `ui.size` | Dimensione `{ width, height }` in pixel. |
| `rotation` | `ui.rotation` | Rotazione in gradi. |
| `layer` | `ui.layer` | Ordine di disegno/interazione (1..∞). |
| `clip_children` | `ui.clip_children` | Ritaglia l'overflow degli elementi figli. |
| `background_color` | `ui.background_color` | Sfondo RGBA `{ r, g, b, a }` o `{ r = ..., g = ..., b = ..., a = ... }`, 0..1. |
| `border_color` | `ui.border_color` | Bordo RGBA. |
| `border_width` | `ui.border_width` | Spessore del bordo in pixel. |
| `corner_radius` | `ui.corner_radius` | Raggio di arrotondamento degli angoli in pixel. |
| `text` | `ui.text` | Contenuto del testo. |
| `font_size` | `ui.font_size` | Dimensione del carattere in pixel. |
| `color` | `ui.color` | Colore del testo RGBA. |
| `alignment` | `ui.alignment` | Allineamento del testo (`"center"`, `"left"`, `"right"`). |
| `anchor` | `ui.anchor` | Nome del punto di ancoraggio (`"top_left"`, `"center"`, ...) o tabella `{ x, y }`. |
| `dock` | `ui.dock` | Bordo di ancoraggio (`"none"`, `"top"`, `"bottom"`, `"left"`, `"right"`, `"fill"`). |
| `tab_stop` | `ui.tab_stop` | Se l'elemento può ricevere il focus tramite Tab. |
| `tab_index` | `ui.tab_index` | Ordine di navigazione con Tab. |
| `presence` | `ui.presence` | Presenza dell'elemento UI (`"Incidental"` HUD o `"Diegetic"` mondo 3D). |
| `text_key` | `ui.text_key` | Chiave di testo localizzabile. |
| `texture` | `ui.texture` | Percorso della texture. |
| `tint_color` | `ui.tint_color` | Colore di tinta (r, g, b, a). |

> Nell'intestazione dello script (fuori dalle funzioni) dichiarale senza il prefisso `ui.`: `background_color = { r = 0.14, ... }`. All'interno dei gestori di evento (`on_hover_enter`, `on_click`, ecc.) leggi/scrivi con il prefisso `ui.`: `ui.background_color = { ... }`. Da un'altra entità usa `entity.ui.background_color`.

## Log (`log`)

| Funzione | Descrizione | Esempio |
|---|---|---|
| `log.info(text)` | Messaggio informativo. | `log.info("Hello")` |
| `log.warn(text)` | Avviso. | `log.warn("Caution")` |
| `log.error(text)` | Errore. | `log.error("Failure")` |

## Gioco (`game`)

| Funzione | Descrizione | Esempio |
|---|---|---|
| `game.quit()` | Chiede all'editor di fermare la modalità Play. | `game.quit()` |









Questo capitolo è il catalogo completo delle variabili e delle proprietà che puoi leggere e modificare dagli script Lua di Zenith Engine. Ogni voce indica cosa è e un esempio minimo d'uso.

## Entità (`entity`)

I vettori (`position`, `rotation`, `scale`) sono tabelle Lua `{x, y, z}`; non esiste un tipo globale `Vec3`. Puoi assegnare l'intera tabella o modificare ogni asse individualmente.

| Variabile / proprietà | Descrizione | Esempio |
|---|---|---|
| `entity.name` | Nome dell'entità (lettura/scrittura). | `entity.name = "Player"` |
| `entity.id` | Identificatore univoco. | `local id = entity.id` |
| `entity.position` | Posizione (lettura/scrittura). Supporta la tabella completa `{x, y, z}` e la modifica per asse. | `entity.position = { x = 0, y = 5, z = 0 }` oppure `entity.position.y = 5` |
| `entity.rotation` | Rotazione (lettura/scrittura). Supporta la tabella completa `{x, y, z}` e la modifica per asse. | `entity.rotation = { x = 0, y = 90, z = 0 }` oppure `entity.rotation.y = 90` |
| `entity.scale` | Scala (lettura/scrittura). Supporta la tabella completa `{x, y, z}` e la modifica per asse. | `entity.scale = { x = 2, y = 2, z = 2 }` oppure `entity.scale.x = 2` |
| `entity.world_position` | Posizione nello spazio del mondo (lettura/scrittura). Supporta la tabella completa `{x, y, z}` e la modifica per asse. | `entity.world_position = { x = 0, y = 5, z = 0 }` oppure `entity.world_position.y = 5` |
| `entity.world_rotation` | Rotazione nello spazio del mondo in gradi (lettura/scrittura). Supporta la tabella completa `{x, y, z}` e la modifica per asse. | `entity.world_rotation = { x = 0, y = 90, z = 0 }` oppure `entity.world_rotation.y = 90` |
| `entity.world_scale` | Scala nello spazio del mondo (sola lettura). | `local s = entity.world_scale` |
| `entity.forward` | Vettore di direzione forward normalizzato (sola lettura). | `local f = entity.forward` |
| `entity.right` | Vettore di direzione right normalizzato (sola lettura). | `local r = entity.right` |
| `entity.up` | Vettore di direzione up normalizzato (sola lettura). | `local u = entity.up` |
| `entity.collider` | Sottotabella del componente Collider (lettura/scrittura). | `entity.collider.is_trigger = true` |
| `entity.collider.shape` | Forma di collisione (stringa). Valori validi: `"box"`, `"sphere"`, `"capsule"`, `"mesh"`, `"plane"`. | `entity.collider.shape = "box"` |
| `entity.collider.friction` | Coefficiente di attrito (numero). | `entity.collider.friction = 0.5` |
| `entity.collider.restitution` | Elasticità (0 = nessun rimbalzo, 1 = rimbalzo perfetto). | `entity.collider.restitution = 0.3` |
| `entity.collider.is_trigger` | Se il collider è un trigger (rileva la sovrapposizione senza bloccare). | `entity.collider.is_trigger = true` |
| `entity.collider.offset` | Spostamento locale `{ x, y, z }` relativo al Transform dell'entità. | `entity.collider.offset.x = 1.0` |
| `entity.collider.rotation` | Rotazione locale `[x, y, z]` in gradi (Euler, ordine YXZ). | `entity.collider.rotation = { 0, 45, 0 }` |
| `entity.collider.scale` | Moltiplicatore di scala locale `{ x, y, z }`. | `entity.collider.scale = { 2, 2, 2 }` |
| `entity.collider.contact_offset` | Margine vuoto intorno al collider (metri). Predefinito 0,01. | `entity.collider.contact_offset = 0.1` |
| `entity.light` | Sottotabella del componente Light. Espone `color`, `intensity` e `range` (range si applica alle luci point, spot e area). | `entity.light.intensity = 2.0` |
| `entity.physics` | Sottotabella del componente Physics. | `entity.physics.mass = 5.0` |
| `entity.physics.body_type` | Tipo di corpo (stringa). Valori validi: `"dynamic"`, `"static"`, `"kinematic"`. | `entity.physics.body_type = "dynamic"` |
| `entity.physics.mass` | Massa in kg (minimo 0,01). | `entity.physics.mass = 5.0` |
| `entity.physics.use_gravity` | Se la gravità si applica (booleano). | `entity.physics.use_gravity = true` |
| `entity.physics.pushable` | Se altri corpi possono spingere questo (booleano). | `entity.physics.pushable = false` |
| `entity.physics.freeze_rotation` | Blocco della rotazione per asse `[x, y, z]` (array di booleani). | `entity.physics.freeze_rotation = { false, true, false }` |

## Tempo (`time`)

| Variabile / proprietà | Descrizione | Esempio |
|---|---|---|
| `time.delta` | Delta del frame in secondi. | `entity.position.x = entity.position.x + 5 * time.delta` |
| `time.elapsed` | Tempo accumulato dall'inizio della modalità Play. | `log.info(tostring(time.elapsed))` |

## Texture (`entity.texture`)

| Variabile / proprietà | Descrizione | Esempio |
|---|---|---|
| `entity.texture.wrap_mode` | Modalità di mappatura della texture (stringa). Valori validi: `"repeat"` e `"clamp"`. | `entity.texture.wrap_mode = "repeat"` |
| `entity.texture.uv_tiling` | Tiling UV (x, y). | `entity.texture.uv_tiling.x = 2.0` |
| `entity.texture.uv_offset` | Offset UV (x, y). | `entity.texture.uv_offset.x = 0.5` |
| `entity.texture.uv_rotation` | Rotazione UV in gradi (numero). | `entity.texture.uv_rotation = 45` |

Scroll UV animato in `update(dt)`:

```lua
function update(dt)
    entity.texture.uv_offset.x = entity.texture.uv_offset.x + 0.5 * dt
end
```

## UI 2D (`entity.ui`)

| Variabile / proprietà | Descrizione | Esempio |
|---|---|---|
| `entity.ui.presence` | Presenza dell'elemento UI (stringa). Valori validi: `"Incidental"` (HUD) e `"Diegetic"` (mondo 3D). | `entity.ui.presence = "Incidental"` |
| `entity.ui.text` | Testo mostrato (stringa). | `entity.ui.text = "Hello"` |
| `entity.ui.text_key` | Chiave di testo localizzabile (stringa). | `entity.ui.text_key = "menu.start"` |
| `entity.ui.texture` | Percorso della texture (stringa). | `entity.ui.texture = "assets/ui/button.png"` |
| `entity.ui.alignment` | Allineamento del testo (stringa). | `entity.ui.alignment = "center"` |
| `entity.ui.layer` | Livello di rendering (numero). | `entity.ui.layer = 2` |
| `entity.ui.visible` | Visibilità (booleano). | `entity.ui.visible = true` |
| `entity.ui.enabled` | Abilitato (booleano). | `entity.ui.enabled = false` |
| `entity.ui.background_color` | Colore di sfondo (r, g, b, a). | `entity.ui.background_color.r = 1.0` |
| `entity.ui.border_color` | Colore del bordo (r, g, b, a). | `entity.ui.border_color.a = 0.5` |
| `entity.ui.tint_color` | Colore di tinta (r, g, b, a). | `entity.ui.tint_color.g = 0.8` |
| `entity.ui.color` | Colore principale (r, g, b, a). | `entity.ui.color.b = 1.0` |
| `entity.ui.border_width` | Larghezza del bordo (numero). | `entity.ui.border_width = 2.0` |
| `entity.ui.corner_radius` | Raggio degli angoli (numero). | `entity.ui.corner_radius = 4.0` |
| `entity.ui.font_size` | Dimensione del carattere (numero). | `entity.ui.font_size = 16.0` |

## Transform 2D (`entity.transform2d`)

| Variabile / proprietà | Descrizione | Esempio |
|---|---|---|
| `entity.transform2d.position` | Posizione 2D (x, y). | `entity.transform2d.position.x = 100` |
| `entity.transform2d.size` | Dimensione 2D (x, y). | `entity.transform2d.size.y = 40` |
| `entity.transform2d.rotation` | Rotazione in gradi (numero). | `entity.transform2d.rotation = 45` |

> Le variabili dichiarative dell'UI (`visible`, `background_color`, `text`, ecc.) sono dichiarate senza il prefisso `entity.ui.` nell'intestazione di uno script UI e sono documentate nel capitolo **Riferimento funzioni Lua** (`## Variables declarativas de UI`).









Una volta che il tuo gioco funziona in modalità Play nell'editor, trasformarlo in un eseguibile autonomo per la distribuzione richiede solo pochi secondi.

## 1. Come esportare il tuo progetto

1. Apri il tuo progetto nell'editor visivo (`Zenith.exe`, GameDitor).
2. Nella barra superiore, vai su **File → Export…**.
3. Scegli una cartella di destinazione pulita e conferma l'esportazione.

**Esportazione istantanea:** se hai `gn-runtime.exe` accanto all'eseguibile dell'editor (incluso per default nei download ufficiali), l'esportazione copia il runtime precompilato e impacchetta le tue scene e i tuoi asset in meno di un secondo, senza bisogno di Rust o di compilatori installati sulla tua macchina.

## 1.1 Configurazione del gioco (zen.config)

Fai clic sull'**icona dell'ingranaggio** nell'editor per aprire il pannello di configurazione del gioco (`zen.config`):

- **Nome dell'eseguibile** (`.exe`).
- **Titolo della finestra**.
- **Icona** (`.ico`).
- **Modalità finestra:** `Windowed`, `Maximized`, `BorderlessFullscreen` o `Fullscreen`.
- **Risoluzione** e **scena iniziale**.

## 1.2 Procedura guidata di esportazione

La nuova **procedura guidata di esportazione** ti permette di:

- **Selezionare le scene** da includere nell'esportazione.
- Scegliere la modalità di impacchettamento:
  - **Pacchetto binario** (`game.zpak`) — predefinito, impacchetta tutto in un unico binario.
  - **Cartella aperta** — mantiene `scenes/` e `assets/` come file liberi (utile per i mod).

## 1.3 Strumento a riga di comando `zenith`

Uno strumento a riga di comando (`zenith`) viene fornito con l'editor per scripting e automazione:

- `zenith create` — crea una nuova entità.
- `zenith move` — sposta un'entità.
- `zenith rotate` — ruota un'entità.
- `zenith scale` — scala un'entità.
- `zenith list` — elenca le entità di una scena.
- `zenith inspect` — ispeziona un'entità o un componente.

## 2. Struttura del gioco esportato

Nella cartella di destinazione viene generata una struttura pulita, pronta per essere compressa in `.zip` e condivisa:

```text
MyGameExported/
├─ MyGame.exe          # Standalone executable based on gn-runtime
├─ game.zenproj        # Game configuration (window title, starting scene)
├─ scenes/
│  └─ main.zen         # Game scenes
└─ assets/
   ├─ models/          # 3D models (.glb / .gltf)
   ├─ textures/        # Textures (.png / .jpg)
   ├─ audio/           # Sounds and music
   └─ scripts/         # Lua scripts of the game
```

## 3. Distribuzione e supporto ai mod

- **Nessuna dipendenza esterna:** l'utente finale deve solo fare doppio clic su `MyGame.exe` su qualsiasi PC compatibile con Vulkan 1.3 (nessun installatore aggiuntivo).
- **Compressione automatica delle texture:** le texture sono pre-comprese in BC1 (opache, risparmio VRAM 8×) o BC3 (trasparenti, risparmio VRAM 4×) e impacchettate come `.ztex` all'interno di `game.zpak`, così il gioco esportato si avvia istantaneamente e usa molta meno memoria video.
- **Compatibile con i mod:** mantenere `scenes/` e `assets/` in cartelle standard accanto all'eseguibile permette alla community di modificare livelli, texture o script Lua facilmente, se scegli di consentirlo.
- **Titolo della finestra:** all'esportazione, il titolo della finestra dell'eseguibile assume automaticamente il nome della scena iniziale (invece del nome interno del progetto di sviluppo).
- **Interazioni native in `gn-runtime`:** tutte le interazioni del mouse, l'UI 2D/3D e la cattura del cursore funzionano nativamente nel runtime esportato.