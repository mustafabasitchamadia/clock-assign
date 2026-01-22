document.addEventListener("DOMContentLoaded", function () {

    function updateClock() {

        var now = new Date();

        var hours = now.getHours();
        var minutes = now.getMinutes();
        var seconds = now.getSeconds();

        var ampm = "AM";

        if (hours >= 12) {
            ampm = "PM";
        }

        if (hours > 12) {
            hours = hours - 12;
        }

        if (hours === 0) {
            hours = 12;
        }

        if (minutes < 10) {
            minutes = "0" + minutes;
        }

        if (seconds < 10) {
            seconds = "0" + seconds;
        }

        var time = hours + ":" + minutes + ":" + seconds;

        document.getElementById("time").innerHTML = time;
        document.getElementById("ampm").innerHTML = ampm;
    }

    updateClock();
    setInterval(updateClock, 1000);

});
