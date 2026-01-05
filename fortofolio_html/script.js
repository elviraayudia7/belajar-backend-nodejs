document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector("h1");
    const nav = document.querySelector("nav");
    const mainContent = document.querySelector("main");
    const aside = document.querySelector("aside");
    const firstParagraph = document.querySelector("article:first-child p"); 
    const controlsDiv = document.querySelector(".controls");

    const btnDark = document.getElementById("toggle-dark");
    const btnResize = document.getElementById("resize-title");
    const btnRandom = document.getElementById("random-theme"); 
    const btnChangeText = document.getElementById("change-text"); 
    
    let count = 0; 
    
  
    btnDark.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        console.log("✅ Tombol 'Ubah Warna Tema' (Dark/Light Mode) diklik.");
    });
    
    const btnGreet = document.createElement("button");
    btnGreet.id = "greet-me";
    btnGreet.textContent = "Sapa Saya";
    controlsDiv.appendChild(btnGreet);
    
    const greetingElement = document.createElement("p");
    greetingElement.id = "greeting";
    greetingElement.style.cssText = "padding: 10px; background-color: #ffeadb; border-radius: 5px; color: #333; margin-top: 10px;"; 
    controlsDiv.appendChild(greetingElement);

    btnGreet.addEventListener("click", () => {
        const userName = prompt("Siapa nama Anda, pengunjung?");
        
        if (userName && userName.trim() !== "") {
            greetingElement.innerHTML = `Halo, ${userName}! Selamat datang kembali.`;
        } else {
            greetingElement.innerHTML = `Halo, Pengunjung Misterius!`;
        }
        console.log("✅ Tombol 'Sapa Saya' diklik. Prompt/Sapaan ditampilkan.");
    });

   
    title.textContent = "Belajar JavaScript Dasar - Interaksi pertama!"; 
    title.addEventListener("click", () => {
        nav.classList.toggle("show-nav");
        title.style.color = `hsl(${Math.random() * 360}, 80%, 50%)`;
        console.log("Judul H1 diklik, warna dan navigasi diubah.");
    });
    
    btnResize.addEventListener("click", () => {
        let size = parseInt(window.getComputedStyle(title).fontSize);
        title.style.fontSize = (size + 5) + "px";
        console.log("Tombol 'Besarkan Judul' diklik.");
    });

    btnRandom.addEventListener("click", () => {
        document.body.style.backgroundColor = `hsl(${Math.random()*360}, 50%, 80%)`;
        console.log("Tombol 'Random Background' diklik.");
    });

    btnChangeText.addEventListener("click", () => {
        if (firstParagraph) { 
            firstParagraph.textContent = "Teks paragraf ini di ubah melalui tombol";
            console.log("Tombol 'Ubah paragraf pertama' diklik.");
        }
    });
    
    document.addEventListener("keydown", (event) => {
        if(event.key === "d") {
            document.body.classList.toggle("dark");
            console.log("Key 'd' ditekan.");
        }
    });

    mainContent.addEventListener("click", () => {
        count++;
        aside.innerHTML = `<h3>Artikel lain</h3><ul><li><a href="#">cara pakai flexbox</a></li><li><a href="#">mengenal CSS</a></li></ul><p>Kamu klik konten ini sebanyak ${count} kali</p>`;
        console.log(`Main Content diklik, total klik: ${count}`);
    });
    document.getElementById(`btn`).addEventListener(`click`,function(){
        fetch(`/api/info`).then(response=> response.json()).then(date => {
            console.log(data);
            document.getElementById(`timeDisplay`).textContent = data.waktu;
        }); 
    });
});