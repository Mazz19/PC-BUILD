const CAMPIONATI_AMMESSI = ["SA", "PL", "PD", "BL1", "FL1", "CL"];

module.exports = async function handler(req, res) {

  // const campionato = req.query.campionato;
  // const params = req.query.stato;
  const id = req.query.id;

  // if (!CAMPIONATI_AMMESSI.includes(campionato)) {
  //   return res.status(400).json({ errore: "Campionato non valido" });
  // }

  // try {
    const risposta = await fetch(
      `https://api.football-data.org/v4/competitions/${id}/matches`,
      { headers: { "X-Auth-Token": process.env.FOOTBALL_API } }
    // );

    const dati = await risposta.json();
    return res.status(risposta.status).json(dati);
  } catch (errore) {
    return res.status(500).json({ errore: "Errore nel contattare l'API" });
  }
};
