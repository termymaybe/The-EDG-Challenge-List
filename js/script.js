const form = document.getElementById("recordForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const record = {
        player: document.getElementById("player").value.trim(),
        level: document.getElementById("level").value,
        percentage: Number(
            document.getElementById("percentage").value
        ),
        video: document.getElementById("video").value.trim(),
        raw: document.getElementById("raw").value.trim(),
        notes: document.getElementById("notes").value.trim()
    };

    if (
        !Number.isInteger(record.percentage) ||
        record.percentage < 1 ||
        record.percentage > 100
    ) {
        message.textContent = "Please enter a valid percentage.";
        return;
    }

    console.log("Record prepared:", record);

    message.textContent =
        "Form validated! Submission backend not connected yet.";
});
