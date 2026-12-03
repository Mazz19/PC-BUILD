const CAMPIONATI_AMMESSI = ["SA"];

function formattaData(data) {
  return data.toISOString().slice(0, 10); // AAAA-MM-GG
}

module.exports = async function handler(req, res) {
  // Serve solo se la pagina resta su GitHub Pages; se è su Vercel puoi toglierlo
  res.setHeader("Access-Control-Allow-Origin", "https://mazz19.github.io");
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=120");

  const campionato = req.query.campionato;

  if (!CAMPIONATI_AMMESSI.includes(campionato)) {
    return res.status(400).json({ errore: "Campionato non valido" });
  }

  // Intervallo: da oggi a oggi + 3 giorni (il giorno in più è un margine di sicurezza)
  const oggi = new Date();
  const fine = new Date();
  fine.setUTCDate(fine.getUTCDate() - 3);

  const filtri = new URLSearchParams({
    dateFrom: formattaData(oggi),
    dateTo: formattaData(fine)
  });

  try {
    const risposta = await fetch(
      `https://api.football-data.org/v4/competitions/${campionato}/matches?${filtri}`,
      { headers: { "X-Auth-Token": process.env.FOOTBALL_API } }
    );

    const dati = await risposta.json();
    return res.status(risposta.status).json(dati);
  } catch (errore) {
    return res.status(500).json({ errore: "Errore nel contattare l'API" });
  }
};
