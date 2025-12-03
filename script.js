function generateMessage() {
    let name = document.getElementById("nameInput").value;
    let waifuHusbando = document.getElementById("waifuInput").value;
    let age = document.getElementById("ageInput").value;
    let location = document.getElementById("locationInput").value;
    let simp = document.getElementById("simpLevel").value;

    if (!name || !waifuHusbando || !age || !location) {
      alert("Fill all fields first, baka! ₍ ˃ᯅ˂)( ꪊꪻ⊂)");
      return;
    }

    const message = `
        Today, <strong>${name}</strong>, age ${age}, from ${location} declares their undying love and devotion to <strong>${waifuHusbando}</strong>.
        <br><br>
        Their Simp Intensity is a powerful <strong>${simp}%</strong> —
        truly the mark of unwavering loyalty. ❤️🔥
    `;

    const lackingMessage = `${simp}%? Your simping levels are strong, ${name}. Yet your devotion to <strong>${waifuHusbando}</strong> is <strong>lacking</strong>... <strong>Disappointing</strong>...`;

    const weakMessage = `ONLY ${simp}%?! YOUR DEVOTION TO ${waifuHusbando} IS WEAK, ${name}! YOU <strong>FAITH LACKING HERETIC!</strong>`;

    const resultBox = document.getElementById("result");

    if (simp > 80) {
        resultBox.innerHTML = message;
    }

    else if (simp > 50) {
        resultBox.innerHTML = lackingMessage;          
    }

    else {
        resultBox.innerHTML = weakMessage; 
    }
}
