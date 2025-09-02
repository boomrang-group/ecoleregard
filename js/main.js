/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close'); // Assuming you might add a close button inside the menu

// Function to show menu
const showMenu = () => {
    navMenu.classList.add('show-menu');
};

// Function to hide menu
const hideMenu = () => {
    navMenu.classList.remove('show-menu');
};

// Event listener for toggle button
if (navToggle) {
    navToggle.addEventListener('click', () => {
        // If menu is currently shown, hide it. Otherwise, show it.
        if (navMenu.classList.contains('show-menu')) {
            hideMenu();
        } else {
            showMenu();
        }
    });
}

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('show-menu')) {
            hideMenu();
        }
    });
});


/*=============== CHANGE BACKGROUND HEADER ===============*/
const scrollHeader = () => {
    const header = document.getElementById('header');
    // When the scroll is greater than 50 viewport height, add the scroll-header class
    if (this.scrollY >= 50) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }
};
window.addEventListener('scroll', scrollHeader);

/*=============== TESTIMONIALS SWIPER ===============*/
const testimonialsSwiper = new Swiper('.testimonials__container', {
    spaceBetween: 30,
    loop: true,
    grabCursor: true,

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    breakpoints: {
        576: {
          slidesPerView: 2,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 40,
        },
    },
});

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 58; // 58px is approx header height
        const sectionId = current.getAttribute('id');
        const correspondingLink = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

        if (correspondingLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                correspondingLink.classList.add('active-link');
            } else {
                correspondingLink.classList.remove('active-link');
            }
        }
    });
};
window.addEventListener('scroll', scrollActive);

/*=============== ADD STYLES FOR ACTIVE LINK ===============*/
// It's better to add this to the CSS file, but adding it here for completeness
// as I can't edit CSS and JS in the same step easily.
const style = document.createElement('style');
style.innerHTML = `
.nav__link.active-link {
  color: var(--medium-green);
  font-weight: var(--font-bold);
}
`;
document.head.appendChild(style);

/*=============== ADMISSIONS FORM HANDLER ===============*/
const admissionForm = document.getElementById('admission-form');

if (admissionForm) {
    admissionForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const parentName = document.getElementById('parent-name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const studentName = document.getElementById('student-name').value;
        const level = document.getElementById('level').value;
        const message = document.getElementById('message').value;

        // School contact info
        const schoolEmail = 'contact@ecoleregardafrique.cd';
        const schoolWhatsApp = '243845727261'; // Number without '+' for wa.me link

        // Construct email body
        const emailBody = `
Bonjour,

Je souhaite faire une demande de pré-inscription pour mon enfant.
Voici nos informations :

- Nom du parent : ${parentName}
- Email : ${email}
- Téléphone : ${phone}

- Nom de l'élève : ${studentName}
- Niveau visé : ${level}

Message :
${message || 'Aucun message.'}

Cordialement,
${parentName}
        `;

        // Construct mailto link
        const mailtoLink = `mailto:${schoolEmail}?subject=${encodeURIComponent(`Demande de Pré-inscription: ${studentName}`)}&body=${encodeURIComponent(emailBody)}`;

        // Construct WhatsApp message
        const whatsappMessage = `Bonjour, je souhaite faire une demande de pré-inscription pour l'élève ${studentName} en ${level}. Mon nom est ${parentName}, contact: ${phone}.`;
        const whatsappLink = `https://wa.me/${schoolWhatsApp}?text=${encodeURIComponent(whatsappMessage)}`;

        // Give user the choice in a more robust way than confirm()
        // For now, let's just open the mailto link and log the whatsapp link
        // A proper implementation would use a modal.
        alert("Nous allons maintenant ouvrir votre client de messagerie pour envoyer la demande. Un lien WhatsApp a aussi été généré dans la console.");

        console.log("Lien WhatsApp:", whatsappLink);
        window.location.href = mailtoLink;

        // Optional: clear form
        admissionForm.reset();
    });
}

/*=============== CONTACT FORM HANDLER ===============*/
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const message = document.getElementById('contact-message').value;

        // School contact info
        const schoolEmail = 'contact@ecoleregardafrique.cd';

        // Construct email body
        const emailBody = `
Nouveau message de ${name} (${email}):

${message}
        `;

        // Construct mailto link
        const mailtoLink = `mailto:${schoolEmail}?subject=${encodeURIComponent(`Message depuis le site web de la part de ${name}`)}&body=${encodeURIComponent(emailBody)}`;

        // Open mail client
        alert("Nous allons maintenant ouvrir votre client de messagerie pour envoyer votre message.");
        window.location.href = mailtoLink;

        // Optional: clear form
        contactForm.reset();
    });
}
