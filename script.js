async function getPartite(campionato) {
  const risposta = await fetch(`/api/competizione?campionato=${campionato}`);

  if (!risposta.ok) {
    console.error("Errore:", risposta.status);
    return;
  }

  const dati = await risposta.json();
  console.log(dati);
}

getPartite("SA";"SCHEDULED");
