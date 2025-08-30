/*===== MENU SHOW =====*/ 

const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
          nav = document.getElementById(navId);

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show');
        });
    }
}
showMenu('nav-toggle','nav-menu');

/*===== REMOVE MENU MOBILE =====*/
const navLink = document.querySelectorAll('.nav__link');

function linkAction(){
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.remove('show');
}
navLink.forEach(n => n.addEventListener('click', linkAction));

/*===== SCROLL SECTIONS ACTIVE LINK =====*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () =>{
    const scrollDown = window.scrollY;

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']');
        
        if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
            sectionsClass.classList.add('active-link');
        }else{
            sectionsClass.classList.remove('active-link');
        }                                                    
    });
}
window.addEventListener('scroll', scrollActive);

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
    // reset: true
});

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text',{}); 
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img',{delay: 400}); 
sr.reveal('.home__social-icon',{ interval: 200}); 
sr.reveal('.skills__data, .work__img, .contact__input',{interval: 200});  

/*===== DARK/LIGHT THEME =====*/
const themeButton = document.getElementById('theme-button');
const body = document.body;
const themeIcon = document.getElementById('theme-icon');

// Check if user previously selected a theme
const selectedTheme = localStorage.getItem('selected-theme');

if(selectedTheme){
    if(selectedTheme === 'dark'){
        body.classList.add('dark-theme');
        themeIcon.classList.replace('bx-moon', 'bx-sun');
    }
}

themeButton.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    if(body.classList.contains('dark-theme')){
        themeIcon.classList.replace('bx-moon', 'bx-sun');
        localStorage.setItem('selected-theme', 'dark');
    } else {
        themeIcon.classList.replace('bx-sun', 'bx-moon');
        localStorage.setItem('selected-theme', 'light');
    }
});
/*===== TYPEWRITER EFFECT FOR NAME =====*/
document.addEventListener("DOMContentLoaded", () => {
    const typewriterText = 'Rahul Srivastava';
    const typingSpeed = 120;
    const erasingSpeed = 80;
    const delayBetweenLoops = 2000; // wait before erasing

    let charIndex = 0;
    let isErasing = false;
    const typeElement = document.getElementById('typewriter');

    function typeLoop() {
        if (!typeElement) return; // safety check
        if (!isErasing && charIndex <= typewriterText.length) {
            typeElement.textContent = typewriterText.substring(0, charIndex);
            charIndex++;
            setTimeout(typeLoop, typingSpeed);
        } else if (isErasing && charIndex >= 0) {
            typeElement.textContent = typewriterText.substring(0, charIndex);
            charIndex--;
            setTimeout(typeLoop, erasingSpeed);
        } else {
            isErasing = !isErasing;
            setTimeout(typeLoop, delayBetweenLoops);
        }
    }

    typeLoop();
});
