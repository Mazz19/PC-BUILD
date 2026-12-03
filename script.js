async function getPartite(campionato,status) {
  const risposta = await fetch(`/api/competizione?campionato=${campionato}?status=${status}`);

  if (!risposta.ok) {
    console.error("Errore:", risposta.status);
    return;
  }

  const dati = await risposta.json();
  console.log(dati);
}

getPartite("SA","SCHEDULED");
