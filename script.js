function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function updateDashboard() {
    const temperature = getRandomInt(0, 250);
    const humidity = getRandomInt(0, 100);

    document.getElementById("temperature").textContent = temperature + " °C";
    document.getElementById("humidity").textContent = humidity + " %";
}

// เรียกครั้งแรกตอนโหลดหน้า
updateDashboard();

// อัปเดตทุก 2 วินาที
setInterval(updateDashboard, 2000);
