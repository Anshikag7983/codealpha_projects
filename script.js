function openLightbox(img) {
  document.getElementById("lightbox").style.display = "block";
  document.getElementById("lightbox-img").src = img.src;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

function filterImages(category) {
  let images = document.querySelectorAll(".gallery img");
  images.forEach(img => {
    if(category === 'all' || img.classList.contains(category)) {
      img.style.display = "inline";
    } else {
      img.style.display = "none";
    }
  });
}