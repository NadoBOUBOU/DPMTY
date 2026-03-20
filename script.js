function toggleMenu() {
  document.getElementById("nav").classList.toggle("active");
}

function openModal(name, price, images) {
  const modal = document.getElementById("modal");
  modal.style.display = "flex";

  document.getElementById("productName").innerText = name;
  document.getElementById("productPrice").innerText = price;
  document.getElementById("mainImage").src = images[0];
  
  let thumbs = document.getElementById("thumbnails");
  thumbs.innerHTML = "";
  images.forEach(img => {
    let thumb = document.createElement("img");
    thumb.src = img;
    thumb.onclick = () => document.getElementById("mainImage").src = img;
    thumbs.appendChild(thumb);
  });

  document.getElementById("whatsappBtn").href = 
    `https://wa.me/2250713210102?text=Je veux commander: ${name} (${price})`;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// Fermer le modal en cliquant sur le fond sombre
window.onclick = function(event) {
  const modal = document.getElementById("modal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};