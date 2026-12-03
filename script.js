async function getPartite(campionato,stato) {
  const risposta = await fetch(`/api/competizione?campionato=${campionato}?stato=${stato}`);

  if (!risposta.ok) {
    console.error("Errore:", risposta.status);
    return;
  }

  const dati = await risposta.json();
  console.log(dati);
}

getPartite("SA","SCHEDULED");
