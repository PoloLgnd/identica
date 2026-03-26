const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentImageIndex = 0;
let clickableImages = [];

function initLightbox() {
    clickableImages = document.querySelectorAll('.clickable-image');
    
    clickableImages.forEach((img, index) => {
        img.addEventListener('click', () => {
            currentImageIndex = index;
            openLightbox(img);
        });
    });
}

function openLightbox(img) {
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt || img.dataset.caption || '';
    lightboxCaption.textContent = img.dataset.caption || img.alt || '';
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (clickableImages.length <= 1) {
        lightbox.classList.add('hide-nav');
    } else {
        lightbox.classList.remove('hide-nav');
    }
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + clickableImages.length) % clickableImages.length;
    updateLightboxImage();
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % clickableImages.length;
    updateLightboxImage();
}

function updateLightboxImage() {
    const img = clickableImages[currentImageIndex];
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt || '';
    lightboxCaption.textContent = img.dataset.caption || img.alt || '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrevImage);
lightboxNext.addEventListener('click', showNextImage);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrevImage();
    if (e.key === 'ArrowRight') showNextImage();
});

document.addEventListener('DOMContentLoaded', initLightbox);

window.addEventListener('load', initLightbox);
