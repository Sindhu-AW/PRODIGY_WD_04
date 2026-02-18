const navLinks = document.querySelectorAll('.nav-link');
const navbarHeight = document.querySelector('nav').offsetHeight;

navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);

        const offsetPosition =
            targetSection.offsetTop - navbarHeight;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    });
});