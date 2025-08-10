document.addEventListener('DOMContentLoaded', function() {
    // Product highlight dots interaction
    const highlightDots = document.querySelectorAll('.highlight-dot');
    const tooltips = {
        'battery': {
            title: 'バッテリー',
            description: '500Wh高性能リチウムイオンバッテリー'
        },
        'display': {
            title: 'スマートディスプレイ',
            description: '5インチタッチスクリーン、GPS内蔵'
        },
        'frame': {
            title: 'フレーム',
            description: '航空機グレードアルミニウム合金'
        }
    };

    highlightDots.forEach(dot => {
        const feature = dot.getAttribute('data-feature');
        const tooltip = tooltips[feature];
        
        if (tooltip) {
            // Create tooltip element
            const tooltipElement = document.createElement('div');
            tooltipElement.className = 'feature-tooltip';
            tooltipElement.innerHTML = `
                <h4>${tooltip.title}</h4>
                <p>${tooltip.description}</p>
            `;
            
            // Add tooltip styles
            tooltipElement.style.cssText = `
                position: absolute;
                background: rgba(0, 0, 0, 0.9);
                color: white;
                padding: 12px 16px;
                border-radius: 8px;
                font-size: 0.9rem;
                pointer-events: none;
                opacity: 0;
                transform: translateY(10px);
                transition: all 0.3s ease;
                z-index: 1000;
                min-width: 200px;
                backdrop-filter: blur(10px);
            `;
            
            tooltipElement.querySelector('h4').style.cssText = `
                margin: 0 0 4px 0;
                font-size: 1rem;
                font-weight: 600;
            `;
            
            tooltipElement.querySelector('p').style.cssText = `
                margin: 0;
                font-size: 0.85rem;
                line-height: 1.4;
            `;
            
            dot.appendChild(tooltipElement);
            
            // Show tooltip on hover
            dot.addEventListener('mouseenter', function() {
                tooltipElement.style.opacity = '1';
                tooltipElement.style.transform = 'translateY(0)';
            });
            
            dot.addEventListener('mouseleave', function() {
                tooltipElement.style.opacity = '0';
                tooltipElement.style.transform = 'translateY(10px)';
            });
        }
    });

    // Gallery lightbox functionality
    const galleryImages = document.querySelectorAll('.gallery-image');
    let currentImageIndex = 0;
    
    // Create lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.9);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        backdrop-filter: blur(20px);
    `;
    
    const lightboxContent = document.createElement('div');
    lightboxContent.style.cssText = `
        max-width: 90vw;
        max-height: 90vh;
        position: relative;
    `;
    
    const lightboxImage = document.createElement('div');
    lightboxImage.style.cssText = `
        width: 80vw;
        height: 70vh;
        max-width: 800px;
        border-radius: 12px;
        background-size: cover;
        background-position: center;
    `;
    
    const lightboxClose = document.createElement('button');
    lightboxClose.innerHTML = '×';
    lightboxClose.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const lightboxPrev = document.createElement('button');
    lightboxPrev.innerHTML = '‹';
    lightboxPrev.style.cssText = `
        position: absolute;
        left: -60px;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(10px);
    `;
    
    const lightboxNext = document.createElement('button');
    lightboxNext.innerHTML = '›';
    lightboxNext.style.cssText = `
        position: absolute;
        right: -60px;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(10px);
    `;
    
    lightboxContent.appendChild(lightboxImage);
    lightboxContent.appendChild(lightboxClose);
    lightboxContent.appendChild(lightboxPrev);
    lightboxContent.appendChild(lightboxNext);
    lightbox.appendChild(lightboxContent);
    document.body.appendChild(lightbox);
    
    // Gallery click handlers
    galleryImages.forEach((image, index) => {
        image.addEventListener('click', function() {
            currentImageIndex = index;
            showLightbox();
        });
    });
    
    function showLightbox() {
        const currentImage = galleryImages[currentImageIndex];
        const computedStyle = window.getComputedStyle(currentImage);
        lightboxImage.style.background = computedStyle.background;
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    function hideLightbox() {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    lightboxClose.addEventListener('click', hideLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            hideLightbox();
        }
    });
    
    lightboxPrev.addEventListener('click', function() {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        showLightbox();
    });
    
    lightboxNext.addEventListener('click', function() {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        showLightbox();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightbox.style.display === 'flex') {
            if (e.key === 'Escape') {
                hideLightbox();
            } else if (e.key === 'ArrowLeft') {
                currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
                showLightbox();
            } else if (e.key === 'ArrowRight') {
                currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
                showLightbox();
            }
        }
    });

    // Product action buttons
    const purchaseButtons = document.querySelectorAll('.btn-primary');
    const testRideButtons = document.querySelectorAll('.btn-secondary');
    
    purchaseButtons.forEach(button => {
        if (button.textContent.includes('購入') || button.textContent.includes('今すぐ購入')) {
            button.addEventListener('click', function() {
                alert('購入ページに遷移します。実際の実装では、ショッピングカートまたは購入フォームに移動します。');
            });
        }
    });
    
    testRideButtons.forEach(button => {
        if (button.textContent.includes('試乗')) {
            button.addEventListener('click', function() {
                alert('試乗予約フォームを開きます。実際の実装では、予約システムに接続します。');
            });
        } else if (button.textContent.includes('カタログ')) {
            button.addEventListener('click', function() {
                alert('カタログをダウンロードまたは請求フォームを開きます。');
            });
        }
    });

    // Specifications section animation
    const specsSection = document.querySelector('.specifications');
    const specsCategories = document.querySelectorAll('.specs-category');
    
    const specsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.1 });
    
    specsCategories.forEach(category => {
        category.style.opacity = '0';
        category.style.transform = 'translateY(30px)';
        category.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        specsObserver.observe(category);
    });

    // Feature details stagger animation
    const featureDetails = document.querySelectorAll('.feature-detail');
    const featureObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 300);
            }
        });
    }, { threshold: 0.2 });
    
    featureDetails.forEach((detail, index) => {
        detail.style.opacity = '0';
        detail.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
        detail.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        featureObserver.observe(detail);
    });
});