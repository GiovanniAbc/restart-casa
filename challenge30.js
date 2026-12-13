// Sfida di 30 giorni: 3 circuiti + 2 camminate. Nessun dato personale.
(() => {
  'use strict';
  function strengthRounds(week) {
    const total = week === 1 ? 3 : week === 2 ? 4 : 5;
    return Array.from({length: total}, (_, r) => {
      const sets = [];
      if (week <= 2) {
        sets.push(['Flessioni classiche', '4 rip.', 'Corpo in linea. Se non riesci a completare la serie, passa alla variante facilitata.']);
      } else if (week === 3) {
        if (r < 4) {
          sets.push(['Flessioni classiche', '5 rip.', 'Non andare a cedimento: lascia almeno 2 ripetizioni di margine.']);
        } else {
          sets.push(['Flessioni facilitate', '6 rip. · serie 1', 'Mani su un piano fisso e robusto.']);
          sets.push(['Flessioni facilitate', '6 rip. · serie 2', 'Mantieni il busto allineato e il movimento controllato.']);
        }
      } else {
        sets.push(['Flessioni classiche', '5 rip.', 'Lascia margine, non cercare il massimo.']);
        sets.push(['Flessioni facilitate', '5 rip.', 'Mani su piano rialzato stabile: anche queste contano nel totale.']);
      }
      sets.push(['Squat a corpo libero', '10 rip.', 'Piedi appoggiati; scendi fin dove riesci a controllare bene il movimento.']);
      if ((week === 1 && r < 2) || (week === 2 && r < 3) || (week === 3 && r < 4) || week === 4) {
        sets.push(['Crunch', '10 rip.', 'Movimento breve, addome attivo, non tirare il collo.']);
      }
      return sets;
    });
  }
  function strength(day, short) {
    return {
      day, short, title: 'Sfida 50/50/50', category: 'Circuito progressivo', duration: 40,
      effort: 'RPE 5–6 · Sempre con margine',
      warm: '5 min · Marcia tranquilla, mobilità spalle e anche, squat parziali e 2 flessioni facilitate.',
      roundSets: [1,2,3,4].map(strengthRounds),
      rounds: [3,4,5,5], recovery: 60, roundRecovery: 90,
      finish: 'Facoltativo se rimane tempo: ponte glutei 2 × 10 e bird dog 2 × 8 per lato.',
      finishSeconds: 0,
      stretch: '3–5 min · Spalle, petto, quadricipiti e glutei, senza forzare.', stretchSeconds: 240,
      notes: 'Totali per seduta: sett. 1 = 12 flessioni, 20 crunch, 30 squat; sett. 2 = 16/30/40; sett. 3 = 32 flessioni (20 classiche + 12 facilitate), 40 crunch, 50 squat; sett. 4 = 50 flessioni (25 classiche + 25 facilitate), 50 crunch, 50 squat. Se non recuperi bene, ripeti la settimana.'
    };
  }
  function walk(day, short, minutes, title) {
    return {
      day, short, title, category: 'Resistenza e recupero', duration: 45,
      effort: 'Facile–moderata · Riesci a parlare',
      warm: '5 min · Marcia o camminata molto tranquilla e mobilità.',
      roundSets: minutes.map(m => [[['Camminata', m + ' min', 'Sul tapis roulant o all’aperto. Ritmo sostenibile, senza obbligo di correre.', m * 60]]]),
      rounds: [1,1,1,1], recovery: 0, roundRecovery: 0,
      finish: '2 min · Rallenta progressivamente e normalizza il respiro.', finishSeconds: 120,
      stretch: '3–4 min · Polpacci, anche e spalle, senza molleggi.', stretchSeconds: 210,
      notes: 'Seduta facile: non recuperare i circuiti saltati facendo il doppio oggi. Giovedì e domenica restano di riposo.'
    };
  }
  window.RESTART_30DAY_WORKOUTS = {
    lun: strength('Lunedì', 'LUN'),
    mar: walk('Martedì', 'MAR', [20,23,26,30], 'Camminata + mobilità'),
    mer: strength('Mercoledì', 'MER'),
    ven: strength('Venerdì', 'VEN'),
    sab: walk('Sabato', 'SAB', [25,28,32,34], 'Camminata lunga')
  };
})();
