let timer = null;
let targetTime = null;

function startTimer() {
    const input = document.getElementById("datetimeInput").value;
    if (!input) {
        alert("Please select a date and time.");
        return;
    }

    targetTime = new Date(input).getTime();

    timer = setInterval(() => {
        const now = new Date().getTime();
        const diff = targetTime - now;

        if (diff <= 0) {
            clearInterval(timer);
            document.getElementById("timerDisplay").textContent = "Time's up!";
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById("timerDisplay").innerHTML =
            `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }, 1000);
}

function resetTimer() {
    clearInterval(timer);
    document.getElementById("timerDisplay").innerHTML = "00:00:00";
    document.getElementById("datetimeInput").value = "";
}
