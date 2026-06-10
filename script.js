let currentClass = 1;

let students = [
    {name:"Adi", pin:"123", class:1, status:"offline"},
    {name:"Budi", pin:"456", class:1, status:"offline"},
    {name:"Citra", pin:"789", class:2, status:"offline"},
    {name:"Doni", pin:"111", class:2, status:"offline"},
    {name:"Eka", pin:"222", class:1, status:"offline"}
];

// Toggle Sidebar dengan animasi smooth
function toggleMenu() {
    const sidebar = document.getElementById("sidebar");
    const btn = document.getElementById("menuBtn");
    
    sidebar.classList.toggle("active");
    
    if (sidebar.classList.contains("active")) {
        btn.innerHTML = "✕";
        btn.style.transform = "rotate(90deg)";
    } else {
        btn.innerHTML = "☰";
        btn.style.transform = "rotate(0deg)";
    }
}

// Close sidebar on mobile when menu clicked
document.querySelectorAll(".menu").forEach(item => {
    item.addEventListener("click", () => {
        if (window.innerWidth <= 768) {
            document.getElementById("sidebar").classList.remove("active");
            document.getElementById("menuBtn").innerHTML = "☰";
            document.getElementById("menuBtn").style.transform = "rotate(0deg)";
        }
    });
});

function switchClass(k) {
    currentClass = k;
    document.getElementById("title").innerText = `Kelas ${k}`;
    render();
}

function login() {
    const name = document.getElementById("name").value.trim();
    const pin = document.getElementById("pin").value.trim();
    const targetClass = parseInt(document.getElementById("targetClass").value);

    if (!name || !pin || isNaN(targetClass)) {
        alert("Mohon isi semua field!");
        return;
    }

    const user = students.find(s => s.name.toLowerCase() === name.toLowerCase());

    if (!user) {
        alert("Siswa tidak ditemukan!");
        return;
    }

    if (user.pin !== pin) {
        alert("PIN salah!");
        return;
    }

    user.class = targetClass;
    user.status = "online";

    closeLogin();
    render();
}

function logout() {
    const name = document.getElementById("name").value.trim();
    const user = students.find(s => s.name.toLowerCase() === name.toLowerCase());
    
    if (user) {
        user.status = "offline";
        render();
    }
}

function openLogin() {
    document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
    // Clear input setelah close
    document.getElementById("name").value = "";
    document.getElementById("pin").value = "";
    document.getElementById("targetClass").value = "";
}

// Smooth counting animation
function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    const range = end - start;
    const increment = range > 0 ? 1 : -1;
    const stepTime = Math.abs(Math.floor(duration / range));
    let startTime = new Date().getTime();
    let current = start;

    const timer = setInterval(() => {
        const now = new Date().getTime();
        const remaining = Math.max((startTime + duration - now) / duration, 0);
        const value = Math.round(end - (remaining * range));
        obj.innerText = value;
        if (value === end) clearInterval(timer);
    }, stepTime || 10);
}

// Main Render
function render() {
    const onlineStudents = students.filter(s => 
        s.class === currentClass && s.status === "online"
    );

    // Online Count dengan animasi
    const currentCount = parseInt(document.getElementById("onlineCount").innerText) || 0;
    animateValue("onlineCount", currentCount, onlineStudents.length, 800);

    // List Siswa
    let html = "";
    onlineStudents.forEach(s => {
        html += `
            <div class="item">
                <span>${s.name}</span>
                <span class="status online">ONLINE</span>
            </div>`;
    });

    if (onlineStudents.length === 0) {
        html = `<div class="empty">Belum ada siswa online di kelas ini</div>`;
    }

    document.getElementById("list").innerHTML = html;

    // Suhu dengan animasi
    const temp = (27 + Math.random() * 6).toFixed(1);
    const tempEl = document.getElementById("temp");
    tempEl.innerText = temp + "°C";

    const tempBox = document.getElementById("tempBox");
    if (parseFloat(temp) > 31) {
        tempBox.style.borderColor = "#ef4444";
        tempBox.style.boxShadow = "0 0 20px #ef4444";
    } else if (parseFloat(temp) > 29) {
        tempBox.style.borderColor = "#f59e0b";
        tempBox.style.boxShadow = "0 0 15px #f59e0b";
    } else {
        tempBox.style.borderColor = "#22d3ee";
        tempBox.style.boxShadow = "0 0 15px #22d3ee";
    }

    // Sensor Asap
    const isSmoke = Math.random() < 0.12;
    const smokeEl = document.getElementById("smoke");
    
    if (isSmoke) {
        smokeEl.innerText = "TERDETEKSI ASAP!";
        smokeEl.style.color = "#ef4444";
        smokeEl.style.animation = "pulse 1s infinite";
    } else {
        smokeEl.innerText = "AMAN";
        smokeEl.style.color = "#22c55e";
        smokeEl.style.animation = "none";
    }
}

// Auto Update
setInterval(render, 2500);

// Initial render
render();

// Close modal when clicking outside
document.getElementById("loginModal").addEventListener("click", function(e) {
    if (e.target === this) closeLogin();
});

// ESC key support
document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        const modal = document.getElementById("loginModal");
        if (modal.style.display === "flex") closeLogin();
    }
});