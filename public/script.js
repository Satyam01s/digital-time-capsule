function saveCapsule() {

    const message = document.getElementById("message").value;
    const date = document.getElementById("date").value;

    fetch("/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, date })
    })
    .then(res => res.text())
    .then(data => alert(data));
}

function openCapsule() {

    const index = document.getElementById("index").value;

    fetch("/open", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ index })
    })
    .then(res => res.text())
    .then(data => {
        document.getElementById("output").innerText = data;
    });
}
