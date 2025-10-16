// script.js

// --- ACCORDION FUNCTIONALITY ---

const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        // Get the next sibling element, which is the accordion-content
        const content = header.nextElementSibling;

        // Toggle the 'active' class on the content
        content.classList.toggle('active');
        
        // Optional: Close other open panels
        accordionHeaders.forEach(otherHeader => {
            if (otherHeader !== header) {
                otherHeader.nextElementSibling.classList.remove('active');
            }
        });
    });
});


// --- LIGHTBOX FUNCTIONALITY ---

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');
const thumbnails = document.querySelectorAll('.thumbnail');


// 1. Open Lightbox when thumbnail is clicked
thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
        // Set the large image source
        lightboxImage.src = thumbnail.src; 
        
        // Set the caption using the data-caption attribute
        lightboxCaption.textContent = thumbnail.dataset.caption;
        
        // Display the lightbox
        lightbox.style.display = 'flex';
    });
});


// 2. Close Lightbox on Close Button click
lightboxClose.addEventListener('click', () => {
    lightbox.style.display = 'none';
});


// 3. Close Lightbox when clicking outside the image
lightbox.addEventListener('click', (event) => {
    // If the click target is the overlay itself (and not the content/image inside)
    if (event.target === lightbox) {
        lightbox.style.display = 'none';
    }
});