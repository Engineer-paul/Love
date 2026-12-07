alert("welcome to my page");







// start of script to make nav bar collapse

    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarMenu = document.querySelector('#navbarMenu');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
            bsCollapse.hide();
        });
    });
