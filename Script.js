const activeUser = JSON.parse(localStorage.getItem("activeUser"))



let welcomeText = document.getElementById("welcomeText")

welcomeText.innerHTML = `Welcome, ${activeUser.fullName}`
console.log(activeUser)









// start of script to make nav bar collapse

    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarMenu = document.querySelector('#navbarMenu');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
            bsCollapse.hide();
        });
    });
