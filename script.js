const API_KEY = "e1a0983edb6b4272914d2eb15bd3ea9a"

async function getPartite(campionato){
    const risposta = await fetch(`https://api.football-data.org/v4/competitions/${campionato}`, {
    headers: { "X-Auth-Token": API_KEY }
    });
    const dati = await risposta.json();
    console.log(dati);
}

getPartite("SA");