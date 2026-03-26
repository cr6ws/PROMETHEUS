function openPage() {
    var x = document.getElementById("search").value;
    if (x === "Videos") {
        window.open("\ARTCHIVE-VIDEOS.html");
    } else if (x === "Payroll") {
        window.open("\PROMETHEUS - PAYROLL SYSTEM.html");
    } else if (x === "Pictures") {
        window.open("\ARTCHIVE-PICTURES.html");
    } else if (x === "Songs") {
        window.open("\ARTCHIVE-SONGS.html");
    } else if (x === "Organizational Chart") {
        window.open("\PROMETHEUS - ORGANIZATONAL CHART.html");
    } else if (x === "Mission") {
        window.open("\PROMETHEUS - MISSION VISION.html");
    } else if (x === "Vision") {
        window.open("\PROMETHEUS - MISSION VISION.html");
    } else if (x === "History") {
        window.open("\PROMETHEUS - HISTORY.html");
    } else if (x === "Employees") {
        window.open("\PROMETHEUS - EMPLOYEES.html");
    } else if (x === "Contact") {
        window.open("\PROMETHEUS - CONTACT.html");
    } else if (x === "MPL") {
       window.open("https://www.youtube.com/watch?v=8DOqGTsNhw4");
    } else {
        var googleSearchUrl = "https://www.google.com/search?q=" + encodeURIComponent(x);
        window.open(googleSearchUrl);
    }
}