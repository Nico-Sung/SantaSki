const euros = new Intl.NumberFormat("fr-FR", {
    style: "currency", currency: "EUR", maximumFractionDigits: 0
});

async function loadFund() {
    const progress = document.querySelector("progress");
    const total = document.querySelector("#total");
    try {
        const { totalDonations } = await request("/donations/total");
        progress.value = totalDonations ?? 0;
        progress.hidden = false;
        total.textContent = euros.format(totalDonations ?? 0) + " de promesses sur " + euros.format(progress.max);
    } catch {
        progress.hidden = true;
        total.textContent = "Objectif de 50 000 €. Total momentanément indisponible.";
    }
}

loadFund();
