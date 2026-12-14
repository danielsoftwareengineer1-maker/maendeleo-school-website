document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });

        // Close mobile menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
            });
        });
    }

    if (navLinks) {
        const sectionLinks = Array.from(navLinks.querySelectorAll('a[href^="#"]'))
            .map(link => ({
                link,
                section: document.getElementById(link.getAttribute('href').slice(1))
            }))
            .filter(item => item.section);

        const updateActiveLink = () => {
            if (!sectionLinks.length) return;

            const header = document.querySelector('.main-header');
            const activationLine = (header ? header.getBoundingClientRect().bottom : 0) + 1;
            let activeLink = sectionLinks[0].link;

            sectionLinks.forEach(({ link, section }) => {
                if (section.getBoundingClientRect().top <= activationLine) {
                    activeLink = link;
                }
            });

            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
                activeLink = sectionLinks[sectionLinks.length - 1].link;
            }

            sectionLinks.forEach(({ link }) => {
                link.classList.toggle('active', link === activeLink);
            });
        };

        window.addEventListener('scroll', updateActiveLink, { passive: true });
        window.addEventListener('resize', updateActiveLink);
        updateActiveLink();
    }
});