const list = document.querySelector("#score-list");
const state = document.querySelector("#state");

function scoreRow({ pseudo, score }) {
    const row = document.createElement("li");
    const name = document.createElement("strong");
    name.textContent = pseudo;
    row.append(name, score.toLocaleString("fr-FR") + " pts");
    return row;
}

async function loadScores() {
    try {
        const scores = await request("/scores");
        list.replaceChildren(...scores.map(scoreRow));
        state.textContent = scores.length ? "" : "Publiez le premier score !";
    } catch {
        state.textContent = "Classement momentanément indisponible.";
    }
}

loadScores();
bindForm(document.querySelector("#game"), "/scores", () => ({
    pseudo: document.querySelector("#pseudo").value.trim(),
    score: document.querySelector("#score").valueAsNumber
}), "Score enregistré !", loadScores);
