const timeDisplay = document.getElementById('time-display');

if (timeDisplay) {
    function updateTime() {
        const now = new Date();
        timeDisplay.textContent = `🕐 Current Time: ${now.toLocaleTimeString()} | Served by Node.js`;
    }
    updateTime();
    setInterval(updateTime, 1000);
}
