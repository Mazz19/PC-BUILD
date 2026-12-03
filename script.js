async function getPartite(id) {
  const risposta = await fetch(`/api/competizione?id=${id}`);

  if (!risposta.ok) {
    console.error("Errore:", risposta.status);
    return;
  }

  const dati = await risposta.json();
  console.log(dati);
}

getPartite("2019");
