const token = process.env.FOOTBALL_API;

async function getPartite(campionato){
    const risposta = await fetch(`https://api.football-data.org/v4/competitions/${campionato}`, {
    headers: { "X-Auth-Token": token, "Access-Control-Allow-Origin": "https://mazz19.github.io" }
    });
    const dati = await risposta.json();
    console.log(dati);
}

getPartite("SA");
