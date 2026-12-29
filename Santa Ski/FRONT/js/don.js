const amount = document.querySelector("#amount");
const presets = document.querySelectorAll(".choices button");

function selectAmount() {
    presets.forEach(button => {
        button.setAttribute("aria-pressed", amount.valueAsNumber === parseInt(button.textContent, 10));
    });
}

for (const button of presets) {
    button.addEventListener("click", () => {
        amount.value = parseInt(button.textContent, 10);
        selectAmount();
    });
}
amount.addEventListener("input", selectAmount);

async function loadLast() {
    const last = document.querySelector("#last");
    try {
        const data = await request("/donations/last");
        last.textContent = data ? "Dernière promesse de " + data.donorName + " · " + euros.format(data.amount)
            : "Soyez la première personne à participer !";
    } catch {
        last.textContent = "Dernière promesse indisponible.";
    }
}

loadLast();
bindForm(document.querySelector("#donation"), "/donations", () => ({
    amount: amount.valueAsNumber,
    donorName: document.querySelector("#donorName").value.trim()
}), "Merci ! Votre promesse a été enregistrée.", () => {
    selectAmount();
    loadFund();
    loadLast();
});
