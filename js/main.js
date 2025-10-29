// Hide Spinner on Load
window.addEventListener('load', () => {
    document.getElementById('spinner').style.display = 'none';
});

// Mobile Menu Toggle
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

// Back to Top
window.onscroll = () => {
    const btn = document.getElementById('backToTop');
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        btn.classList.remove('hidden');
    } else {
        btn.classList.add('hidden');
    }
};
document.getElementById('backToTop').onclick = (e) => {
    e.preventDefault();
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
};