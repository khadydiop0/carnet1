const correctPassword = "avion123"; // 🔐 Mot de passe à changer

const loginScreen = document.getElementById("loginScreen");
const app = document.getElementById("app");
const errorMsg = document.getElementById("error");

function login() {
    const input = document.getElementById("passwordInput").value;

    if (input === correctPassword) {
        loginScreen.classList.add("hidden");
        app.classList.remove("hidden");
        localStorage.setItem("loggedIn", "true");
    } else {
        errorMsg.textContent = "Mot de passe incorrect";
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    location.reload();
}

// Vérifie si déjà connecté
if (localStorage.getItem("loggedIn") === "true") {
    loginScreen.classList.add("hidden");
    app.classList.remove("hidden");
}

// Gestion des vols
const form = document.getElementById("flightForm");
const table = document.getElementById("flightTable");
const totalDisplay = document.getElementById("totalHours");

let flights = JSON.parse(localStorage.getItem("flights")) || [];

function saveFlights() {
    localStorage.setItem("flights", JSON.stringify(flights));
}

function renderFlights() {
    table.innerHTML = "";
    let total = 0;

    flights.forEach((flight, index) => {
        total += parseFloat(flight.duration);

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${flight.date}</td>
            <td>${flight.aircraft}</td>
            <td>${flight.route}</td>
            <td>${flight.duration} h</td>
            <td><button onclick="deleteFlight(${index})">❌</button></td>
        `;
        table.appendChild(row);
    });

    totalDisplay.textContent = total.toFixed(1);
}

function deleteFlight(index) {
    flights.splice(index, 1);
    saveFlights();
    renderFlights();
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const newFlight = {
        date: document.getElementById("date").value,
        aircraft: document.getElementById("aircraft").value,
        route: document.getElementById("route").value,
        duration: document.getElementById("duration").value
    };

    flights.push(newFlight);
    saveFlights();
    renderFlights();
    form.reset();
});

renderFlights();
