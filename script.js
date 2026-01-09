document.addEventListener("DOMContentLoaded", () => {

    const images = [
        "images/img1.JPG",
        "images/img2.JPG",
        "images/img3.JPG",
        "images/img4.JPG",
        "images/img5.JPG",
        "images/img6.JPG"
    ];

    let currentIndex = 0;
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");

    // Lightbox functions
    window.openLightbox = function(index) {
        currentIndex = index;
        lightbox.style.display = "flex";
        lightboxImg.src = images[currentIndex];
        lightboxCaption.innerText = document.querySelectorAll('.gallery .item')[currentIndex].querySelector('.overlay').innerText;
        document.body.style.overflow = "hidden";
    };

    window.closeLightbox = function() {
        lightbox.style.display = "none";
        document.body.style.overflow = "auto";
    };

    window.nextImage = function() {
        currentIndex = (currentIndex + 1) % images.length;
        lightboxImg.src = images[currentIndex];
        lightboxCaption.innerText = document.querySelectorAll('.gallery .item')[currentIndex].querySelector('.overlay').innerText;
    };

    window.prevImage = function() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentIndex];
        lightboxCaption.innerText = document.querySelectorAll('.gallery .item')[currentIndex].querySelector('.overlay').innerText;
    };

    window.outsideClick = function(e) {
        if (e.target === lightbox) closeLightbox();
    };

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
        if (lightbox.style.display === "flex") {
            if (e.key === "ArrowRight") nextImage();
            if (e.key === "ArrowLeft") prevImage();
            if (e.key === "Escape") closeLightbox();
        }
    });

});

// Filter gallery by category
function filterGallery(category, btn) {
    const items = document.querySelectorAll('.gallery .item');
    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });

    // Active button highlight
    document.querySelectorAll('.filter-buttons button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}
