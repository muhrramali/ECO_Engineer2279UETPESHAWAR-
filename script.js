// script.js - Portfolio functionality

// 1. Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            const offset = 80;
            const y = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    });
});

// 2. Active nav link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-list a');

function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);

// 3. Hero typing animation (single line)
const typingPhrases = ["HELLO", "MY NAME IS", "MUHRRAM ALI"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById('typing-text');

function typeWriter() {
    if (!typingElement) return;
    const current = typingPhrases[phraseIndex];
    if (!isDeleting && charIndex <= current.length) {
        typingElement.textContent = current.substring(0, charIndex);
        charIndex++;
        setTimeout(typeWriter, 100);
        return;
    }
    if (isDeleting && charIndex >= 0) {
        typingElement.textContent = current.substring(0, charIndex);
        charIndex--;
        setTimeout(typeWriter, 60);
        return;
    }
    if (!isDeleting) {
        setTimeout(() => { isDeleting = true; typeWriter(); }, 1800);
    } else {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typingPhrases.length;
        charIndex = 0;
        setTimeout(typeWriter, 500);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeWriter, 800);
});

// 4. Reveal animation for all cards
function revealCards() {
    const items = document.querySelectorAll('.service-card, .project-card');
    const windowHeight = window.innerHeight;

    items.forEach(item => {
        const rect = item.getBoundingClientRect();
        if (rect.top < windowHeight - 80) {
            item.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', revealCards);
window.addEventListener('load', revealCards);

// 5. Scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.id = 'scroll-top';
scrollTopBtn.setAttribute('aria-label', 'Scroll to top');

scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 55px;
    height: 55px;
    background: #ff4c60;
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.4rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.4s ease;
    box-shadow: 0 6px 16px rgba(255,76,96,0.4);
    z-index: 999;
`;

document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
    }
});




// Reveal About section content on scroll
function revealAbout() {
    const aboutBio = document.querySelector('.about-bio');
    const aboutName = document.getElementById('about-name');
    const triggerBottom = window.innerHeight * 0.75;

    if (aboutBio) {
        const bioTop = aboutBio.getBoundingClientRect().top;
        if (bioTop < triggerBottom) {
            aboutBio.classList.add('visible');
        }
    }

    if (aboutName) {
        const nameTop = aboutName.getBoundingClientRect().top;
        if (nameTop < triggerBottom) {
            aboutName.classList.add('visible');
        }
    }
}

window.addEventListener('scroll', revealAbout);
window.addEventListener('load', revealAbout);



// Advanced resume download with notification
document.addEventListener('DOMContentLoaded', () => {
    const resumeBtn = document.querySelector('.about .cta');
    
    if (resumeBtn) {
        resumeBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            
            const url = './assets/resume/Muhrram-Gul-Resume.pdf';
            const filename = 'Muhrram-Gul-Resume.pdf';
            
            try {
                const response = await fetch(url);
                if (!response.ok) throw new Error('File not found');
                
                const blob = await response.blob();
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = filename;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(link.href);
                
                // Success feedback
                resumeBtn.innerHTML = '<span style="color:#7c3aed">✓ Downloaded!</span>';
                setTimeout(() => {
                    resumeBtn.textContent = 'Download Resume';
                }, 2500);
                
            } catch (err) {
                console.error('Resume download failed:', err);
                resumeBtn.innerHTML = '<span style="color:#ff4c60">Error – Try again</span>';
                setTimeout(() => {
                    resumeBtn.textContent = 'Download Resume';
                }, 3000);
            }
        });
    }
});