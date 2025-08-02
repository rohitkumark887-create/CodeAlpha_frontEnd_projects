document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.querySelector('.gallery');
    const lightbox = document.querySelector('.lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const closeBtn = document.querySelector('.close');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    let currentImageIndex = 0;
    let images = [];

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter images
            document.querySelectorAll('.image-container').forEach(img => {
                if (filter === 'all' || img.getAttribute('data-category') === filter) {
                    img.style.display = 'block';
                } else {
                    img.style.display = 'none';
                }
            });
        });
    });

    // Lightbox functionality
    gallery.addEventListener('click', (e) => {
        const clickedImage = e.target.closest('.image-container');
        if (clickedImage) {
            lightbox.classList.add('active');
            lightboxImg.src = clickedImage.querySelector('img').src;
            
            // Update images array with currently visible images
            images = Array.from(document.querySelectorAll('.image-container'))
                .filter(container => container.style.display !== 'none');
            
            currentImageIndex = images.indexOf(clickedImage);
        }
    });

    closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    prevBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentImageIndex].querySelector('img').src;
    });

    nextBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        lightboxImg.src = images[currentImageIndex].querySelector('img').src;
    });

    // Close lightbox with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            lightbox.classList.remove('active');
        }
    });
});
