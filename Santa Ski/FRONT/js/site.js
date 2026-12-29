async function request(path, options = {}) {
    const response = await fetch(API_URL + path, { signal: AbortSignal.timeout(10000), ...options });
    if (!response.ok) throw new Error(String(response.status));
    return response.json();
}

function bindForm(form, path, values, success, refresh) {
    const output = form.querySelector("output");
    const button = form.querySelector(".btn");
    form.addEventListener("submit", async event => {
        event.preventDefault();
        if (button.disabled) return;
        button.disabled = true;
        output.className = "";
        output.textContent = "Enregistrement…";
        try {
            await request(path, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values())
            });
        } catch {
            output.className = "error";
            output.textContent = "Enregistrement non confirmé. Vérifiez votre connexion et réessayez.";
            return;
        } finally {
            button.disabled = false;
        }
        form.reset();
        output.textContent = success;
        refresh();
    });
}
