function giocaADaddi(nTiri) {
    let puntiGiocatore1 = 0;
    let puntiGiocatore2 = 0;

    for (let i = 0; i < nTiri.length; i++) {
        const element = array[i];
        let tiroG1 = Math.floor(Math.random()*6)+1;

        let tiroG2 = Math.floor(Math.random()*6)+1;
        console.log(`Tiro ${i+1}: Giocatore 1 ha fatto ${tiroG1}, Giocatore 2 ha fatto ${tiroG2}`);
        
    }

    if (puntiGiocatore1 > puntiGiocatore2) {
        console.log("il vincitore è il giocatore 1!");
    } else if (puntiGiocatore2 > puntiGiocatore1){
        console.log("il vincitore è il giocatore 2!");
    } else {
        console.log("è un pareggio!");
    }
}

giocaADaddi(5);