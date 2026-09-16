(function() {
    'use strict';

    /* ===== NAVBAR SCROLL EFFECT ===== */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ===== SMOOTH SCROLL ===== */
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                var offset = navbar.offsetHeight;
                var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });

    /* ===== PORTFOLIO SLIDER ===== */
    var slides = document.querySelectorAll('.slide');
    var prevBtn = document.querySelector('.slider-prev');
    var nextBtn = document.querySelector('.slider-next');
    var caption = document.querySelector('.slider-caption');
    var progressBar = document.querySelector('.slider-progress-bar');
    var dotsContainer = document.querySelector('.slider-dots');
    var currentSlide = 0;
    var autoPlayInterval;
    var autoPlayDelay = 5000;
    var progressWidth = 0;

    function createDots() {
        slides.forEach(function(_, i) {
            var dot = document.createElement('button');
            dot.classList.add('slider-dot');
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', 'Slide ' + (i + 1));
            dot.addEventListener('click', function() { goToSlide(i); });
            dotsContainer.appendChild(dot);
        });
    }

    function updateDots() {
        var dots = document.querySelectorAll('.slider-dot');
        dots.forEach(function(d, i) {
            d.classList.toggle('active', i === currentSlide);
        });
    }

    function showCaption() {
        caption.textContent = slides[currentSlide].getAttribute('data-caption');
        caption.classList.add('visible');
    }

    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        updateDots();
        showCaption();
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
        progressBar.style.width = '0%';
    }

    function animateProgress() {
        progressWidth += 100 / (autoPlayDelay / 50);
        if (progressWidth >= 100) {
            progressWidth = 0;
        }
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

    if (slides.length > 0) {
        createDots();
        showCaption();
        startAutoPlay();
        setInterval(animateProgress, 50);

        nextBtn.addEventListener('click', function() {
            nextSlide();
            startAutoPlay();
        });

        prevBtn.addEventListener('click', function() {
            prevSlide();
            startAutoPlay();
        });

        var slider = document.querySelector('.portfolio-slider');
        slider.addEventListener('mouseenter', stopAutoPlay);
        slider.addEventListener('mouseleave', startAutoPlay);
    }

    /* ===== FORM VALIDATION ===== */
    var form = document.getElementById('contact-form');
    var successMsg = document.getElementById('form-success');

    var validators = {
        name: {
            validate: function(val) { return val.trim().length >= 2; },
            message: 'Imię musi mieć co najmniej 2 znaki'
        },
        email: {
            validate: function(val) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()); },
            message: 'Podaj poprawny adres e-mail'
        },
        subject: {
            validate: function(val) { return val.trim().length >= 3; },
            message: 'Temat musi mieć co najmniej 3 znaki'
        },
        message: {
            validate: function(val) { return val.trim().length >= 10; },
            message: 'Wiadomość musi mieć co najmniej 10 znaków'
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
            errorSpan.textContent = '';
            return true;
        } else {
            input.classList.remove('valid');
            input.classList.add('error');
            errorSpan.textContent = validator.message;
            return false;
        }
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
            successMsg.style.display = 'block';
        }
    });

})();
