(function() {
    'use strict';

    /* ===== NAVBAR SCROLL EFFECT ===== */
    var navbar = document.getElementById('navbar');

    function updateNavbar() {
        if (!navbar) return;
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }

    window.addEventListener('scroll', updateNavbar);
    updateNavbar();

    /* ===== SMOOTH SCROLL ===== */
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            var href = this.getAttribute('href');
            if (href === '#') return;
            var target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();
            var offset = navbar ? navbar.offsetHeight : 0;
            var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        });
    });

    /* ===== PORTFOLIO SLIDER ===== */
    var slides = document.querySelectorAll('.slide');
    var prevBtn = document.querySelector('.slider-prev');
    var nextBtn = document.querySelector('.slider-next');
    var progressBar = document.querySelector('.slider-progress-bar');
    var dotsContainer = document.querySelector('.slider-dots');
    var slider = document.querySelector('.portfolio-slider');
    var currentSlide = 0;
    var autoPlayInterval;
    var autoPlayDelay = 5000;
    var progressWidth = 0;
    var progressTimer;

    function createDots() {
        if (!dotsContainer) return;
        slides.forEach(function(_, i) {
            var dot = document.createElement('button');
            dot.classList.add('slider-dot');
            dot.type = 'button';
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', 'Zdjecie ' + (i + 1));
            dot.addEventListener('click', function() {
                goToSlide(i);
                startAutoPlay();
            });
            dotsContainer.appendChild(dot);
        });
    }

    function updateDots() {
        if (!dotsContainer) return;
        dotsContainer.querySelectorAll('.slider-dot').forEach(function(d, i) {
            d.classList.toggle('active', i === currentSlide);
        });
    }

    function goToSlide(index) {
        if (!slides.length) return;
        slides[currentSlide].classList.remove('active');
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        updateDots();
        resetProgress();
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    function resetProgress() {
        progressWidth = 0;
        if (progressBar) progressBar.style.width = '0%';
    }

    function animateProgress() {
        if (!progressBar) return;
        progressWidth += 100 / (autoPlayDelay / 50);
        if (progressWidth >= 100) progressWidth = 0;
        progressBar.style.width = progressWidth + '%';
    }

    function startAutoPlay() {
        stopAutoPlay();
        autoPlayInterval = setInterval(function() {
            nextSlide();
        }, autoPlayDelay);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    if (slides.length > 0 && prevBtn && nextBtn) {
        createDots();
        startAutoPlay();
        progressTimer = setInterval(animateProgress, 50);

        nextBtn.addEventListener('click', function() {
            nextSlide();
            startAutoPlay();
        });

        prevBtn.addEventListener('click', function() {
            prevSlide();
            startAutoPlay();
        });

        if (slider) {
            slider.addEventListener('mouseenter', stopAutoPlay);
            slider.addEventListener('mouseleave', startAutoPlay);
        }

        document.addEventListener('visibilitychange', function() {
            if (document.hidden) {
                stopAutoPlay();
            } else {
                startAutoPlay();
            }
        });
    }

    /* ===== FORM VALIDATION ===== */
    var form = document.getElementById('contact-form');
    var successMsg = document.getElementById('form-success');

    if (!form) return;

    var validators = {
        name: {
            validate: function(val) { return val.trim().length >= 2; },
            message: 'Imie musi miec co najmniej 2 znaki'
        },
        email: {
            validate: function(val) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()); },
            message: 'Podaj poprawny adres e-mail'
        },
        subject: {
            validate: function(val) { return val.trim().length >= 3; },
            message: 'Temat musi miec co najmniej 3 znaki'
        },
        message: {
            validate: function(val) { return val.trim().length >= 10; },
            message: 'Wiadomosc musi miec co najmniej 10 znakow'
        }
    };

    function validateField(input) {
        var name = input.getAttribute('name');
        var value = input.value;
        var errorSpan = input.parentElement.querySelector('.error-message');
        var validator = validators[name];

        if (!validator) return true;

        if (validator.validate(value)) {
            input.classList.remove('error');
            input.classList.add('valid');
            if (errorSpan) errorSpan.textContent = '';
            return true;
        }

        input.classList.remove('valid');
        input.classList.add('error');
        if (errorSpan) errorSpan.textContent = validator.message;
        return false;
    }

    form.querySelectorAll('input, textarea').forEach(function(input) {
        input.addEventListener('blur', function() {
            if (this.value.trim()) {
                validateField(this);
            }
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        var isValid = true;

        form.querySelectorAll('input, textarea').forEach(function(input) {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (isValid) {
            form.style.display = 'none';
            if (successMsg) successMsg.style.display = 'block';
        }
    });

})();
