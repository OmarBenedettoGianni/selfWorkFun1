function simulaGiocoDadi() {
  const inputUtente = prompt("Quanti tiri di dado per ogni giocatore?");
  const numeroTiri = parseInt(inputUtente, 10);

  if (Number.isNaN(numeroTiri) || numeroTiri <= 0) {
    console.error("Input non valido.");
    return;
  }

  let punteggioGiocatore1 = 0;
  let punteggioGiocatore2 = 0;

  for (let i = 0; i < numeroTiri; i++) {
    punteggioGiocatore1 += Math.floor(Math.random() * (6 - 1) + 1);
    punteggioGiocatore2 += Math.floor(Math.random() * (6 - 1) + 1);
  }

  console.log(`    Risultati dopo ${numeroTiri} tiri    `);
  console.log(`Punteggio Giocatore 1: ${punteggioGiocatore1}`);
  console.log(`Punteggio Giocatore 2: ${punteggioGiocatore2}`);

  if (punteggioGiocatore1 > punteggioGiocatore2) {
    console.log("Vince il Giocatore 1!");
  } else if (punteggioGiocatore2 > punteggioGiocatore1) {
    console.log("Vince il Giocatore 2!");
  } else {
    console.log("Pareggio assoluto!");
  }
}

simulaGiocoDadi();