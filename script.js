document.addEventListener("DOMContentLoaded", () => {
  let rankingData = [
    {nom: "Mosfu", punts: 0}, 
    {nom: "Janosca", punts: 0}, 
    {nom: "Meritxosca", punts: 0},
    {nom: "Moscris", punts: 0}, 
    {nom: "Morc", punts: 0}, 
    {nom: "Mosquetí", punts: 0},
    {nom: "Mosclau", punts: 0}, 
    {nom: "Pausca", punts: 0}, 
    {nom: "Uxosca", punts: 0},
    {nom: "Cocosca", punts: 0}, 
    {nom: "MoscolOficial", punts: 0}, 
    {nom: "Moshita", punts: 0}, 
    {nom: "Gemmosca", punts: 0}, 
    {nom: "Paula", punts: 0},
  ];

  const tbody = document.getElementById("ranking");
  if (!tbody) return;
  tbody.innerHTML = "";

  // Ordenem per punts (desc)
  rankingData.sort((a, b) => b.punts - a.punts);

  rankingData.forEach((item, index) => {
    const tr = document.createElement("tr");
    const pos = index + 1;

    let medalla = "", classe = "";
    if (pos === 1) { medalla = "🥇"; classe = "gold"; }
    else if (pos === 2) { medalla = "🥈"; classe = "silver"; }
    else if (pos === 3) { medalla = "🥉"; classe = "bronze"; }

    const highlightClass = pos <= 3 ? "highlight" : "";

    tr.innerHTML = `
      <td class="${highlightClass}">${pos}</td>
      <td class="${highlightClass}">${item.nom}</td>
      <td class="punt-medalla ${classe}">
        <span class="punts ${highlightClass}">${item.punts}</span>
        <span class="medalla">${medalla}</span>
      </td>
    `;

    tbody.appendChild(tr);
  });
});

// 🔥 Focs artificials sense solapament
function focsSimples(repeticions = 6, durada = 1500, interval = 1800) { // interval > durada
  const container = document.getElementById("focs");
  const emojis = ["🎉","✨","💥","🎊","🔥","🌟"];
  let compte = 0;

  function dispar() {
    const total = 25;
    for (let i = 0; i < total; i++) {
      const span = document.createElement("span");
      span.textContent = emojis[Math.floor(Math.random() * emojis.length)];

      let startX = Math.random() * window.innerWidth;
      let startY = Math.random() * window.innerHeight;
      span.style.position = "absolute";
      span.style.left = startX + "px";
      span.style.top = startY + "px";
      span.style.opacity = 1;
      span.style.fontSize = (Math.random() * 18 + 18) + "px";
      span.style.transition = `all ${durada/1000}s ease-out`;
      container.appendChild(span);

      const deltaX = (Math.random() - 0.5) * 250;
      const deltaY = (Math.random() - 0.5) * 250;
      const rotation = (Math.random() - 0.5) * 540;

      setTimeout(() => {
        span.style.transform = `translate(${deltaX}px, ${deltaY}px) rotate(${rotation}deg)`;
        span.style.opacity = 0;
      }, 50);

      setTimeout(() => {
        container.removeChild(span);
      }, durada + 200);
    }

    compte++;
    if (compte < repeticions) {
      setTimeout(dispar, interval); // interval més llarg per evitar solapament
    }
  }

  dispar();
}

document.addEventListener("DOMContentLoaded", () => {
  focsSimples(6, 1500, 1200); // 6 bursts amb interval més llarg que durada
});

// Apareix després de 0,5s i desapareix després de 1,5s
const disclaimer = document.getElementById("disclaimer");
setTimeout(() => {
  disclaimer.style.opacity = 0.8; // apareix
  setTimeout(() => {
    disclaimer.style.opacity = 0; // desapareix
    setTimeout(() => { disclaimer.style.display = "none"; }, 500);
  }, 2000); // visible durant 1,5s
}, 1000); // espera 0,5s abans d’aparèixer


