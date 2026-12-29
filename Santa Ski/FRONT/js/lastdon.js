window.addEventListener("load", async () => {
    const lastDonorElement = document.querySelector(".last-donor");

    if (!lastDonorElement) {
        console.error("L'élément .last-donor n'a pas été trouvé dans le DOM.");
        return;
    }

    const response = await fetch(`${API_URL}/donations/last`);
    const data = await response.json();

    // No donation yet: invite people to make the first one instead of failing.
    if (!data) {
        lastDonorElement.textContent = "Aucun don pour le moment : soyez le premier !";
        return;
    }

    const lastDonor = data.donorName;
    const lastDonationAmount = data.amount;

    lastDonorElement.textContent = `Dernier donateur : ${lastDonor} avec un don de ${lastDonationAmount}€`;

    const currentTime = new Date();
    console.log(
        `Dernier donateur : ${lastDonor} avec un don de ${lastDonationAmount}€ à ${currentTime}`
    );
});
