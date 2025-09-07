function calcola(f){
    var liv = parseFloat(f.livello.value);
    var km = parseFloat(f.kmAnno.value);
    
    if (isNaN(liv) || isNaN(km) || liv <= 0 || km <= 0) {
        alert("Inserisci valori numerici validi per le emissioni e i km percorsi.");
        return;
    }
    
    var emiss = liv * km / 1000;
    f.emissione.value = emiss.toFixed(2); // Aggiungi due decimali al risultato
}
