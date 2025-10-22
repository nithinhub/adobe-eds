export default function decorate(block) {
  // AEM compatible carousel implementation
  const slides = [...block.children];
  let currentSlide = 0;
  
  // Create carousel structure
  const carouselContainer = document.createElement('div');
  carouselContainer.className = 'carousel-container';
  
  const slidesWrapper = document.createElement('div');
  slidesWrapper.className = 'carousel-slides-wrapper';
  
  // Process slides
  slides.forEach((slide, index) => {
    slide.className = 'carousel-slide';
    slide.style.transform = `translateX(${index * 100}%)`;
    
    // Add AEM specific classes for styling
    const children = [...slide.children];
    children.forEach((child, childIndex) => {
      if (childIndex === 0 && child.querySelector('h1, h2, h3, h4, h5, h6')) {
        child.className = 'carousel-heading';
      } else if (child.querySelector('img')) {
        child.className = 'carousel-image';
      } else {
        child.className = 'carousel-content';
      }
    });
    
    slidesWrapper.appendChild(slide);
  });
  
  carouselContainer.appendChild(slidesWrapper);
  
  // Create navigation buttons
  const prevButton = document.createElement('button');
  prevButton.className = 'carousel-nav carousel-prev';
  prevButton.innerHTML = '‹';
  prevButton.setAttribute('aria-label', 'Previous slide');
  
  const nextButton = document.createElement('button');
  nextButton.className = 'carousel-nav carousel-next';
  nextButton.innerHTML = '›';
  nextButton.setAttribute('aria-label', 'Next slide');
  
  // Create indicators
  const indicators = document.createElement('div');
  indicators.className = 'carousel-indicators';
  
  slides.forEach((_, index) => {
    const indicator = document.createElement('button');
    indicator.className = `carousel-indicator ${index === 0 ? 'active' : ''}`;
    indicator.setAttribute('aria-label', `Go to slide ${index + 1}`);
    indicator.addEventListener('click', () => goToSlide(index));
    indicators.appendChild(indicator);
  });
  
  // Add navigation and indicators
  carouselContainer.appendChild(prevButton);
  carouselContainer.appendChild(nextButton);
  carouselContainer.appendChild(indicators);
  
  // Replace original block content
  block.innerHTML = '';
  block.appendChild(carouselContainer);
  
  // Navigation functions
  function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
  }
  
  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
  }
  
  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateCarousel();
  }
  
  function updateCarousel() {
    slides.forEach((slide, index) => {
      slide.style.transform = `translateX(${(index - currentSlide) * 100}%)`;
    });
    
    // Update active indicator
    block.querySelectorAll('.carousel-indicator').forEach((indicator, index) => {
      indicator.classList.toggle('active', index === currentSlide);
    });
    
    // Update ARIA attributes
    slides.forEach((slide, index) => {
      slide.setAttribute('aria-hidden', index !== currentSlide);
    });
  }
  
  // Add event listeners
  prevButton.addEventListener('click', prevSlide);
  nextButton.addEventListener('click', nextSlide);
  
  // Initialize ARIA attributes
  updateCarousel();
  
  // Auto-advance for AEM (optional)
  const autoAdvance = setInterval(nextSlide, 5000);
  
  // Pause on hover
  carouselContainer.addEventListener('mouseenter', () => clearInterval(autoAdvance));
  carouselContainer.addEventListener('mouseleave', () => {
    setInterval(nextSlide, 5000);
  });
  
  // Keyboard navigation for accessibility
  carouselContainer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  });
}