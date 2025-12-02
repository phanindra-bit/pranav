function saveData() {
    let vehicles = document.getElementById("vehicles").value;
    let congestion = document.getElementById("congestion").value;

    localStorage.setItem("vehicles", vehicles);
    localStorage.setItem("congestion", congestion);

    alert("Data Saved! Now open Traffic Lights page.");
}

window.onload = function () {
    if (window.location.pathname.includes("control.html")) {

        let congestion = parseInt(localStorage.getItem("congestion"));

        let greenTime = 20;

        if (congestion >= 1 && congestion <= 3) greenTime = 20;
        else if (congestion <= 6) greenTime = 35;
        else if (congestion <= 8) greenTime = 50;
        else greenTime = 60;

        document.getElementById("signalTime").innerText =
            "Green Time: " + greenTime + " seconds";

        runTrafficLights(greenTime);
    }
};

function runTrafficLights(greenTime) {
    let red = document.getElementById("red");
    let yellow = document.getElementById("yellow");
    let green = document.getElementById("green");

    function cycle() {
        // RED ON
        red.style.background = "red";
        yellow.style.background = "gray";
        green.style.background = "gray";

        setTimeout(() => {
            // GREEN ON
            red.style.background = "gray";
            yellow.style.background = "gray";
            green.style.background = "green";

            setTimeout(() => {
                // YELLOW ON
                red.style.background = "gray";
                green.style.background = "gray";
                yellow.style.background = "yellow";

                setTimeout(cycle, 3000);

            }, greenTime * 1000); // Green timing based on user data

        }, 5000); // red time fixed
    }

    cycle();
}
