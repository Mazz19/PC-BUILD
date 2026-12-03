async function getPartite(campionato){
    const risposta = await fetch(`https://api.football-data.org/v4/competitions/${campionato}`, {
    headers: { "X-Auth-Token": env.FOOTBALL_API }
    });
    const dati = await risposta.json();
    console.log(dati);
}

getPartite("SA");
