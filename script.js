async function getPartite(campionato) {
  const risposta = await fetch(`/api/competizione?campionato=${campionato}`);

  if (!risposta.ok) {
    console.error("Errore:", risposta.status);
    return;
  }

  const dati = await risposta.json();

  // Tengo solo le partite di oggi, domani e dopodomani (ora locale)
  const inizio = new Date();
  inizio.setHours(0, 0, 0, 0);

  const limite = new Date(inizio);
  limite.setDate(inizio.getDate() - 3);

  const partite = dati.matches.filter((p) => {
    const data = new Date(p.utcDate);
    return data > limite &&  data <= inizio;
  });
  
  for (const p of partite) {
    const quando = new Date(p.utcDate).toLocaleString("it-IT", {
      weekday: "long",
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit"
    });

    console.log(`${quando} - ${p.homeTeam.name} vs ${p.awayTeam.name}`);
    console.log(`${p.score.fullTime.home}`);
    console.log(`${p.score.fullTime.away}`);
    let arr = p.map((home)=>{home: p.home})
    console.log(arr)
  }
}

getPartite("SA");
