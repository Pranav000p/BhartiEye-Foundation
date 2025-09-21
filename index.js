 const bgImage = document.getElementById("bgImage");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    // Adjust the multiplier (0.0005–0.001) for stronger/weaker zoom
    const scaleValue = 1 + scrollY * 0.0007;
    bgImage.style.transform = `scale(${scaleValue})`;
  });


        class DoctorSlider {
            constructor() {
                this.slider = document.getElementById('slider');
                this.prevBtn = document.getElementById('prevBtn');
                this.nextBtn = document.getElementById('nextBtn');
                this.dots = document.querySelectorAll('.dot');
                this.currentSlide = 0;
                this.totalSlides = 4;
                this.isAnimating = false;
                
                this.init();
                this.startAutoSlide();
            }

            init() {
                // Previous button
                this.prevBtn.addEventListener('click', () => this.prevSlide());
                
                // Next button
                this.nextBtn.addEventListener('click', () => this.nextSlide());
                
                // Dot navigation
                this.dots.forEach((dot, index) => {
                    dot.addEventListener('click', () => this.goToSlide(index));
                });

                // Keyboard navigation
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'ArrowLeft') this.prevSlide();
                    if (e.key === 'ArrowRight') this.nextSlide();
                });

                // Touch/Swipe support
                this.addSwipeSupport();
            }

            addSwipeSupport() {
                let startX = 0;
                let endX = 0;

                this.slider.addEventListener('touchstart', (e) => {
                    startX = e.touches[0].clientX;
                });

                this.slider.addEventListener('touchend', (e) => {
                    endX = e.changedTouches[0].clientX;
                    this.handleSwipe(startX, endX);
                });
            }

            handleSwipe(startX, endX) {
                const swipeThreshold = 50;
                const diff = startX - endX;

                if (Math.abs(diff) > swipeThreshold) {
                    if (diff > 0) {
                        this.nextSlide(); // Swipe left - next slide
                    } else {
                        this.prevSlide(); // Swipe right - previous slide
                    }
                }
            }

            updateSlider() {
                if (this.isAnimating) return;
                
                this.isAnimating = true;
                const translateX = -this.currentSlide * 100;
                
                this.slider.style.transform = `translateX(${translateX}%)`;
                this.updateDots();
                
                setTimeout(() => {
                    this.isAnimating = false;
                }, 700);
            }

            updateDots() {
                this.dots.forEach((dot, index) => {
                    if (index === this.currentSlide) {
                        dot.classList.add('active', 'bg-white');
                        dot.classList.remove('bg-white/50');
                    } else {
                        dot.classList.remove('active', 'bg-white');
                        dot.classList.add('bg-white/50');
                    }
                });
            }

            nextSlide() {
                this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
                this.updateSlider();
                this.resetAutoSlide();
            }

            prevSlide() {
                this.currentSlide = this.currentSlide === 0 ? this.totalSlides - 1 : this.currentSlide - 1;
                this.updateSlider();
                this.resetAutoSlide();
            }

            goToSlide(slideIndex) {
                if (slideIndex !== this.currentSlide && !this.isAnimating) {
                    this.currentSlide = slideIndex;
                    this.updateSlider();
                    this.resetAutoSlide();
                }
            }

            startAutoSlide() {
                this.autoSlideInterval = setInterval(() => {
                    this.nextSlide();
                }, 5000); // 5 seconds
            }

            resetAutoSlide() {
                clearInterval(this.autoSlideInterval);
                this.startAutoSlide();
            }

            pauseAutoSlide() {
                clearInterval(this.autoSlideInterval);
            }

            resumeAutoSlide() {
                this.startAutoSlide();
            }
        }

        // Initialize slider when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            const doctorSlider = new DoctorSlider();

            // Pause auto-slide on hover
            const sliderContainer = document.querySelector('.relative.w-full.h-screen');
            sliderContainer.addEventListener('mouseenter', () => doctorSlider.pauseAutoSlide());
            sliderContainer.addEventListener('mouseleave', () => doctorSlider.resumeAutoSlide());
        });

        // Add smooth scroll animation on load
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
        });
    
