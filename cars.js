// Scroll Progress Bar
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = `${scrolled}%`;

    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Custom Cursor Logic
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.cursor-follower');

if (window.innerWidth > 992) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let followerX = mouseX;
    let followerY = mouseY;
    
    document.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    });
    
    // Smooth trailing follower
    const renderCursor = () => {
        followerX += (mouseX - followerX) * 0.15;
        followerY += (mouseY - followerY) * 0.15;
        follower.style.left = `${followerX}px`;
        follower.style.top = `${followerY}px`;
        requestAnimationFrame(renderCursor);
    };
    renderCursor();

    // Hover effect class
    const updateHoverElements = () => {
        const hoverElements = document.querySelectorAll('a, button, input, select, .color-dot, .car-card');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    };
    updateHoverElements();
}

// Scroll Reveal
const revealElements = document.querySelectorAll('.fade-up');
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
revealElements.forEach(el => revealObserver.observe(el));

// Number Counter
const counters = document.querySelectorAll('.count');
const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute('data-target');
            const speed = 100;
            
            const updateCount = () => {
                const count = +counter.innerText;
                const inc = target / speed;
                
                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            
            updateCount();
            observer.unobserve(counter);
        }
    });
}, { threshold: 0.5 });
counters.forEach(counter => counterObserver.observe(counter));

// Hero Image Parallax
const heroImg = document.querySelector('.hero-car');
window.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 992 && heroImg) {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        heroImg.style.transform = `scale(1.05) translate(${-x}px, ${-y}px)`;
    }
});

// Interactive Tab Switching
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.getAttribute('data-target')).classList.add('active');
    });
});

// Form Submission
const form = document.getElementById('test-drive-form');
if (form) {
    const submitBtn = form.querySelector('.btn-submit');
    const formFeedback = form.querySelector('.form-feedback');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            form.reset();
            formFeedback.innerText = 'Test drive reserved. A representative will contact you shortly.';
            setTimeout(() => { formFeedback.innerText = ''; }, 5000);
        }, 2000);
    });
}

// Mouse Glow on Cards
const cards = document.querySelectorAll('.car-card');
cards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

/* --- NEW: Car Details Modal Logic --- */

const carData = {
    sports: {
        name: "Porsche 911 GT3",
        image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
        desc: "The purest expression of Porsche's motorsport DNA. A naturally aspirated flat-six masterpiece built to conquer the track.",
        specs: { speed: "197 mph", power: "502 HP", engine: "4.0L Flat-Six", price: "$169,700" }
    },
    sedan: {
        name: "Mercedes S-Class",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
        desc: "The benchmark of automotive luxury. Whisper-quiet refinement meets cutting-edge technology in the ultimate daily driver.",
        specs: { speed: "130 mph", power: "496 HP", engine: "4.0L V8 Biturbo", price: "$114,500" }
    },
    suv: {
        name: "Lamborghini Urus",
        image: "https://images.unsplash.com/photo-1503376712351-1c43aa4141da?auto=format&fit=crop&w=1200&q=80",
        desc: "The world's first Super Sport Utility Vehicle. Combines the soul of a super sports car with the functionality of an SUV.",
        specs: { speed: "190 mph", power: "657 HP", engine: "4.0L Twin-Turbo V8", price: "$230,000" }
    },
    luxury: {
        name: "Bentley Continental GT",
        image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=80",
        desc: "The quintessential Grand Tourer. Exquisite British craftsmanship paired with astonishing continent-crossing performance.",
        specs: { speed: "208 mph", power: "650 HP", engine: "6.0L W12", price: "$238,325" }
    }
};

const modal = document.getElementById('car-modal');
const modalCloseBtn = document.querySelector('.modal-close');
const detailsBtns = document.querySelectorAll('.btn-details');

// DOM Elements inside Modal
const mImg = document.getElementById('modal-img');
const mTitle = document.getElementById('modal-title');
const mDesc = document.getElementById('modal-desc');
const mSpeed = document.getElementById('modal-speed');
const mPower = document.getElementById('modal-power');
const mEngine = document.getElementById('modal-engine');
const mPrice = document.getElementById('modal-price');

// Open Modal
detailsBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const carId = btn.getAttribute('data-car');
        const data = carData[carId];
        
        if (data) {
            mImg.src = data.image;
            mTitle.innerText = data.name;
            mDesc.innerText = data.desc;
            mSpeed.innerText = data.specs.speed;
            mPower.innerText = data.specs.power;
            mEngine.innerText = data.specs.engine;
            mPrice.innerText = data.specs.price;
            
            // Reset color
            mImg.style.filter = "hue-rotate(0deg) saturate(1) brightness(1)";
            document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
            document.querySelector('.color-dot').classList.add('active'); // First one active
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // prevent background scrolling
        }
    });
});

// Close Modal
const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
};

modalCloseBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if(e.target === modal) closeModal();
});

// Color Customizer Logic (CSS filter magic)
const colorDots = document.querySelectorAll('.color-dot');
colorDots.forEach(dot => {
    dot.addEventListener('click', () => {
        colorDots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        
        const hue = dot.getAttribute('data-hue') || 0;
        const sat = dot.getAttribute('data-saturate') !== null ? dot.getAttribute('data-saturate') : 1;
        const bright = dot.getAttribute('data-brightness') !== null ? dot.getAttribute('data-brightness') : 1;
        
        mImg.style.filter = `hue-rotate(${hue}deg) saturate(${sat}) brightness(${bright})`;
    });
});
