const transitionLinks = document.querySelectorAll('a[data-transition]');
const body = document.body;
const fadeDelay = 240;

function enablePageTransition() {
    if (!body) return;
    body.classList.add('fade-in');

    transitionLinks.forEach(link => {
        link.addEventListener('click', event => {
            const href = link.getAttribute('href');
            if (!href || href.startsWith('#') || event.metaKey || event.ctrlKey || event.button !== 0) {
                return;
            }
            event.preventDefault();
            body.classList.remove('fade-in');
            body.classList.add('fade-out');
            setTimeout(() => {
                window.location.href = href;
            }, fadeDelay);
        });
    });
}

window.addEventListener('DOMContentLoaded', enablePageTransition);
