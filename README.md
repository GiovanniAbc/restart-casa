# Restart Casa

Web app gratuita e statica per la sfida progressiva di 30 giorni: 3 circuiti di forza (lunedì, mercoledì, venerdì) e 2 camminate (martedì, sabato), con spunte per serie/giro, timer dei recuperi e cronometro della sessione. Giovedì e domenica sono di riposo. Il traguardo della quarta settimana è 50 flessioni totali (25 classiche + 25 facilitate), 50 crunch e 50 squat per circuito completo, se ben tollerato.

## Programma 30 giorni

- Settimana 1: 12 flessioni classiche, 20 crunch, 30 squat per seduta di forza.
- Settimana 2: 16 flessioni classiche, 30 crunch, 40 squat.
- Settimana 3: 20 flessioni classiche + 12 facilitate, 40 crunch, 50 squat.
- Settimana 4: 25 flessioni classiche + 25 facilitate, 50 crunch, 50 squat.
- Giorni 29–30: recupero e verifica finale delle flessioni classiche dopo almeno 48 ore senza lavoro intenso di spinta.

Il numero di serie è un obiettivo progressivo, non obbligatorio. La versione precedente continua ad avere i propri dati locali separati; la nuova sfida usa una chiave localStorage distinta.

## Pubblicare su GitHub Pages (piano Free)

1. Creare una **repository pubblica** chiamata `restart-casa`.
2. Caricare **il contenuto di questa cartella**, non il file ZIP, direttamente nella root del branch `main`.
3. Aprire **Settings → Pages → Build and deployment**, scegliere **Deploy from a branch**, branch **main**, cartella **/(root)** e salvare.
4. Dopo l'attivazione, aprire il link indicato da GitHub nella sezione Pages. Su smartphone usare **Aggiungi alla schermata Home** / **Installa app**.

## Privacy e funzionamento

- Nessun account e nessuna dipendenza esterna.
- Le spunte, la settimana e i cronometri vengono salvati con `localStorage` sul dispositivo, non su GitHub.
- I dati non si sincronizzano tra dispositivi e si perdono eliminando i dati del sito.
- L'app può essere usata offline **dopo una prima visita online** e l'installazione del service worker.
- I file della repository e il sito saranno **pubblicamente visibili**. Non aggiungere file personali, foto o credenziali.

## Avvertenza

È una scheda di movimento generale, non un consulto medico. Interrompere se si verificano sintomi anomali.

## Fotografie degli esercizi

Le sequenze dello squat, del ponte glutei e del dead bug provengono dal progetto [Free Exercise DB](https://github.com/yuhonas/free-exercise-db), che presenta il proprio archivio fotografico come pubblico dominio. Le immagini sono state ridimensionate e convertite in WebP senza metadati. I file sono serviti da GitHub Pages e inclusi nella cache offline.

| Esercizio | Fonte e condizioni di riuso |
|---|---|
| Avvicinamento scapole | Aaron Sciascia e W. Ben Kibler, [IJSPT 2022, figura 7](https://doi.org/10.26603/001c.31727), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). |
| Hip hinge | Hannu Luomajoki e colleghi, [BMC Musculoskeletal Disorders 2007, figura 1A](https://doi.org/10.1186/1471-2474-8-90), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Ritagliata la sola posa A. |
| Affondo indietro corto | Ketut Subiyanto, [Man Doing Leg Exercise](https://www.pexels.com/video/man-doing-leg-exercise-4804793/), [licenza Pexels](https://www.pexels.com/license/). Due fotogrammi del movimento parziale. |
| Reverse snow angel | Leonard Achenbach e colleghi, [BMJ Open Sport & Exercise Medicine 2022](https://doi.org/10.1136/bmjsem-2021-001270), supplemento 1, p. 8, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Immagini ritagliate dal PDF. La variante fotografata usa una palla. |
| Push-up al muro | Ketut Subiyanto, [A Man Doing Wall Push-Ups](https://www.pexels.com/video/a-man-doing-wall-push-ups-5034563/), [licenza Pexels](https://www.pexels.com/license/). Due fotogrammi estratti dal video e convertiti in WebP. |
| Marcia sul posto, passo indietro e passi laterali | Barker KL e colleghi, [BMJ Open, 2021;11:e052598](https://doi.org/10.1136/bmjopen-2021-052598), supplemento 2, foto 9A–9C. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Foto estratte dal PDF e convertite in WebP. |
| Mini squat | [Mini squat.jpg](https://commons.wikimedia.org/wiki/File:Mini_squat.jpg), Bao Bao Leung 0218, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). |
| Sollevamenti sui polpacci | [8 Forms of Strengthening Exercise](https://www.elderly.gov.hk/english/education_and_media_resources/files/ham/8FormsStrengtheningExercise_EN.pdf), Elderly Health Service, Department of Health, Hong Kong. [Riuso non commerciale con attribuzione](https://www.elderly.gov.hk/english/notices.html). Le due foto sono state estratte dal PDF. |
| Bird dog facilitato | Cao B. e colleghi, [BMJ Open, 2024;14:e081022](https://doi.org/10.1136/bmjopen-2023-081022), supplemento 2, sezione 3(a). [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Foto estratta e ritagliata dal supplemento. |
| Pugni alternati in avanti | [A Man Shadowboxing](https://www.pexels.com/photo/a-man-shadowboxing-8810145/), Los Muertos Crew, [licenza Pexels](https://www.pexels.com/license/). |
| Camminata lenta | [Walkingexercise.jpg](https://commons.wikimedia.org/wiki/File:Walkingexercise.jpg), Johnorchard, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). |

Le immagini aggiunte sono state convertite in WebP senza metadati e, dove necessario, ridimensionate. Le licenze indicate si applicano alle relative immagini.
