function hisbola(event, elem) {
    const input = document.querySelector("input");

    const value = elem.textContent.trim();

    if (value === "=") {
        try {
            input.value = eval(input.value);
        } catch {
            input.value = "Error";
        }
        return;
    }

    input.value += value;
}
