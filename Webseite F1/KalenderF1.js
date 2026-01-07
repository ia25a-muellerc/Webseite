
const races2026 = [
    { id: 1,  name: "Australien GP", flag: "🇦🇺", date: "2026-03-08 06:00", track: "Albert Park" },
    { id: 2,  name: "China GP", flag: "🇨🇳", date: "2026-03-15 08:00", track: "Shanghai Circuit" },
    { id: 3,  name: "Japan GP", flag: "🇯🇵", date: "2026-03-29 07:00", track: "Suzuka" },
    { id: 4,  name: "Bahrain GP", flag: "🇧🇭", date: "2026-04-12 17:00", track: "Sakhir" },
    { id: 5,  name: "Saudi-Arabien GP", flag: "🇸🇦", date: "2026-04-19 18:00", track: "Jeddah Corniche" },
    { id: 6,  name: "Miami GP", flag: "🇺🇸", date: "2026-05-03 21:00", track: "Miami Autodrome" },
    { id: 7,  name: "Kanada GP", flag: "🇨🇦", date: "2026-05-24 20:00", track: "Gilles Villeneuve" },
    { id: 8,  name: "Monaco GP", flag: "🇲🇨", date: "2026-06-07 15:00", track: "Monte Carlo" },
    { id: 9,  name: "Spanien GP – Barcelona", flag: "🇪🇸", date: "2026-06-14 15:00", track: "Barcelona" },
    { id: 10, name: "Österreich GP", flag: "🇦🇹", date: "2026-06-28 15:00", track: "Red Bull Ring" },
    { id: 11, name: "Großbritannien GP", flag: "🇬🇧", date: "2026-07-05 15:00", track: "Silverstone" },
    { id: 12, name: "Belgien GP", flag: "🇧🇪", date: "2026-07-19 15:00", track: "Spa-Francorchamps" },
    { id: 13, name: "Ungarn GP", flag: "🇭🇺", date: "2026-07-26 15:00", track: "Hungaroring" },
    { id: 14, name: "Niederlande GP", flag: "🇳🇱", date: "2026-08-23 15:00", track: "Zandvoort" },
    { id: 15, name: "Italien GP", flag: "🇮🇹", date: "2026-09-06 15:00", track: "Monza" },
    { id: 16, name: "Spanien GP – Madrid", flag: "🇪🇸", date: "2026-09-13 15:00", track: "Madrid Street Circuit" },
    { id: 17, name: "Aserbaidschan GP", flag: "🇦🇿", date: "2026-09-27 15:00", track: "Baku City Circuit" },
    { id: 18, name: "Singapur GP", flag: "🇸🇬", date: "2026-10-11 20:00", track: "Marina Bay" },
    { id: 19, name: "USA GP – Austin", flag: "🇺🇸", date: "2026-10-25 21:00", track: "COTA" },
    { id: 20, name: "Mexiko GP", flag: "🇲🇽", date: "2026-11-01 21:00", track: "Hermanos Rodríguez" },
    { id: 21, name: "Brasilien GP", flag: "🇧🇷", date: "2026-11-15 18:00", track: "Interlagos" },
    { id: 22, name: "Katar GP", flag: "🇶🇦", date: "2026-11-22 18:00", track: "Lusail" },
    { id: 23, name: "Las Vegas GP", flag: "🇺🇸", date: "2026-11-29 22:00", track: "Las Vegas Strip Circuit" },
    { id: 24, name: "Abu Dhabi GP", flag: "🇦🇪", date: "2026-12-06 17:00", track: "Yas Marina" }
];

const container = document.getElementById("allRaces");

races2026.forEach(race => {
    container.innerHTML += `
        <section class="f1-timer">
            <h3>${race.flag} ${race.name}</h3>
            <div id="timer${race.id}" class="timer-box">
                <div class="time-card big"><span id="days${race.id}">00</span><small>Tage</small></div>
                <div class="time-card big"><span id="hours${race.id}">00</span><small>Std</small></div>
                <div class="time-card big"><span id="minutes${race.id}">00</span><small>Min</small></div>
                <div class="time-card big"><span id="seconds${race.id}">00</span><small>Sec</small></div>
            </div>
            <p id="raceInfo${race.id}">Start: ${race.date} – ${race.track}</p>
        </section>
    `;
});

function startAllCountdowns() {
    races2026.forEach(race => {
        const target = new Date(race.date).getTime();

        function update() {
            const now = Date.now();
            const diff = target - now;

            if (diff <= 0) {
                document.getElementById(`timer${race.id}`).innerHTML = "🏁 Rennen läuft!";
                return;
            }

            const d = Math.floor(diff / (1000 * 60 * 60 * 24));
            const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const m = Math.floor((diff / (1000 * 60)) % 60);
            const s = Math.floor((diff / 1000) % 60);

            document.getElementById(`days${race.id}`).textContent = d.toString().padStart(2, "0");
            document.getElementById(`hours${race.id}`).textContent = h.toString().padStart(2, "0");
            document.getElementById(`minutes${race.id}`).textContent = m.toString().padStart(2, "0");
            document.getElementById(`seconds${race.id}`).textContent = s.toString().padStart(2, "0");
        }

        setInterval(update, 1000);
        update();
    });
}

startAllCountdowns();