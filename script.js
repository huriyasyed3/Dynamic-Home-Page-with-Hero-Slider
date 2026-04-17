 // Dynamic slide data (easy to turn into JSON fetch)
    const slides = [
      {
        image: "https://picsum.photos/id/1015/1920/1080",
        title: "AI-Powered Portfolio Generator",
        description: "An intelligent web app that creates stunning developer portfolios using AI. Built with Next.js and OpenAI.",
        link: "#",
        alt: "AI Portfolio Project"
      },
      {
        image: "https://picsum.photos/id/201/1920/1080",
        title: "E-Commerce Platform Redesign",
        description: "Modern, high-conversion e-commerce website with seamless checkout and admin dashboard.",
        link: "#",
        alt: "E-commerce Project"
      },
      {
        image: "https://picsum.photos/id/237/1920/1080",
        title: "Mobile Banking App",
        description: "Beautiful fintech mobile application focused on security, speed, and delightful UX.",
        link: "#",
        alt: "Mobile Banking App"
      },
      {
        image: "https://picsum.photos/id/870/1920/1080",
        title: "SaaS Dashboard Analytics",
        description: "Real-time analytics dashboard for a productivity SaaS tool with interactive charts.",
        link: "#",
        alt: "SaaS Dashboard Project"
      }
    ];

    let currentSlide = 0;
    let autoSlideInterval;

    const slidesContainer = document.getElementById('slides');
    const contentContainer = document.getElementById('slide-content');
    const dotsContainer = document.getElementById('dots');

    // Render all slides (background images)
    function renderSlides() {
      slidesContainer.innerHTML = '';
      slides.forEach((slide, index) => {
        const slideEl = document.createElement('div');
        slideEl.className = `hero-slide absolute inset-0 bg-cover bg-center ${index === 0 ? 'active' : 'inactive'}`;
        slideEl.style.backgroundImage = `url('${slide.image}')`;
        slideEl.setAttribute('aria-hidden', index !== 0);
        slidesContainer.appendChild(slideEl);
      });
    }

    // Render dots
    function renderDots() {
      dotsContainer.innerHTML = '';
      slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = `dot w-3 h-3 rounded-full bg-white/60 hover:bg-white ${index === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dot.addEventListener('click', () => {
          goToSlide(index);
        });
        dotsContainer.appendChild(dot);
      });
    }

    // Update visible content
    function updateContent() {
      const slide = slides[currentSlide];
      contentContainer.innerHTML = `
        <h1 class="text-5xl md:text-7xl font-bold tracking-tight leading-none">${slide.title}</h1>
        <p class="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">${slide.description}</p>
        <div class="pt-6">
          <a href="${slide.link}" 
             class="cta-btn inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-10 py-4 rounded-full">
            View Project →
          </a>
        </div>
      `;
    }

    // Show specific slide
    function goToSlide(index) {
      if (index === currentSlide) return;
      
      const allSlides = document.querySelectorAll('.hero-slide');
      allSlides[currentSlide].classList.remove('active');
      allSlides[currentSlide].classList.add('inactive');
      
      currentSlide = index;
      
      allSlides[currentSlide].classList.remove('inactive');
      allSlides[currentSlide].classList.add('active');
      
      // Update dots
      document.querySelectorAll('#dots button').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
      
      updateContent();
    }

    // Next / Previous
    function nextSlide() {
      let next = currentSlide + 1;
      if (next >= slides.length) next = 0;
      goToSlide(next);
    }

    function prevSlide() {
      let prev = currentSlide - 1;
      if (prev < 0) prev = slides.length - 1;
      goToSlide(prev);
    }

    // Auto rotate
    function startAutoSlide() {
      clearInterval(autoSlideInterval);
      autoSlideInterval = setInterval(nextSlide, 5000);
    }

    // Keyboard support
    function handleKeyboard(e) {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    }

    // Initialize everything
    function initHero() {
      renderSlides();
      renderDots();
      updateContent();
      
      // Button listeners
      document.getElementById('next-btn').addEventListener('click', nextSlide);
      document.getElementById('prev-btn').addEventListener('click', prevSlide);
      
      // Keyboard
      document.addEventListener('keydown', handleKeyboard);
      
      // Pause auto-slide on hover
      const hero = document.getElementById('hero');
      hero.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
      hero.addEventListener('mouseleave', startAutoSlide);
      
      startAutoSlide();
    }

    // Run on load
    window.onload = initHero;