function showMessage(text, color = "red") {

    const output = document.getElementById("output");

    output.innerText = text;
    output.style.color = color;
    output.style.opacity = 0;

    // Smooth fade-in
    setTimeout(() => {
        output.style.opacity = 1;
    }, 100);
}

/* ✅ Save Capsule */
function saveCapsule() {

    const message = document.getElementById("message").value;
    const date = document.getElementById("date").value;

    if (!message || !date) {
        return showMessage("⚠ Please enter message & date");
    }

    fetch("/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, date })
    })
    .then(res => res.text())
    .then(data => {

        showMessage("✅ Capsule Saved Successfully!", "green");

        // Clear fields
        document.getElementById("message").value = "";
        document.getElementById("date").value = "";
    });
}

/* ✅ Open Capsule */
function openCapsule() {

    const index = document.getElementById("index").value;

    if (index === "") {
        return showMessage("⚠ Enter capsule index");
    }

    fetch("/open", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ index })
    })
    .then(res => res.text())
    .then(data => {

        if (data.includes("Locked")) {
            showMessage("⛔ Capsule is Locked!");
        } else if (data.includes("not found")) {
            showMessage("❌ Capsule Not Found");
        } else {
            showMessage("📩 " + data, "#2f3640");
        }
    });
}
