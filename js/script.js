function openInvitation() {
    const overlay = document.getElementById('overlayer');
    overlay.style.transition = "opacity 0.8s ease";
    overlay.style.opacity = "0";
    setTimeout(() => {
        overlay.style.display = "none";
        document.getElementById('main-invitation').style.display = "block";
        document.getElementById('weddingSong').play();
        document.getElementById('music-control').style.display = "flex";
        window.scrollTo(0,0);
    }, 800);
}

function toggleMusic() {
    const song = document.getElementById('weddingSong');
    const icon = document.getElementById('music-icon');
    if (song.paused) { song.play(); icon.innerText = "🎵"; } 
    else { song.pause(); icon.innerText = "🔇"; }
}

// Countdown ke 3 Agustus 2026
const targetDate = new Date("August 3, 2026 00:00:00").getTime();
setInterval(() => {
    const now = new Date().getTime();
    const diff = targetDate - now;
    document.getElementById("days").innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById("minutes").innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById("seconds").innerText = Math.floor((diff % (1000 * 60)) / 1000);
}, 1000);