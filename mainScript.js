const projects = document.querySelectorAll('.projects');
const navbar = document.querySelector('.navbar');
const links = document.querySelectorAll('.offer__link');
const allDropdowns = document.querySelectorAll('.nav__dropdown');
const menu = document.querySelectorAll('.navbar__toggle');
const burger = document.getElementById('first-mobile-menu');
const navigation = document.querySelector('.navigation');
const darkening = document.getElementById('all');
const rightAngle = document.querySelectorAll('i.fa-angle-down');
const leftAngle = document.querySelector('i.fa-angle-left');
const header = document.querySelector('.header__container');

let headerHeight = header.offsetHeight;
let navHeight = navbar.offsetHeight;
let width;
let previousWidth= window.innerWidth;
let i = 1;

function calculateWidth() {
    width = window.innerWidth;
}

window.addEventListener('resize', () => {
    calculateWidth();
    updateDropdownForWidth();
    headerHeight = header.offsetHeight;
    navHeight = navbar.offsetHeight;
})

window.onscroll = function (){
    if (window.scrollY > headerHeight) {
        navbar.style.Top = '0';
        navbar.style.transition = `all 0.3s linear`
        navbar.style.opacity = '1';
        navbar.style.position = 'sticky'
        navbar.style.background = 'rgba(34, 34, 34, 0.9)';
    }

    else if (window.scrollY > navHeight && window.scrollY < headerHeight ) {
        navbar.style.transition = `all 0.2s`
        navbar.style.opacity = '0';
    }

    else {
        navbar.style.position = 'relative'
        navbar.style.opacity = '1';
        navbar.style.background = '#222222';
           navbar.style.transition = `all 0s`
    }
}
function updateDropdownForWidth()  {
    if (width >= 1050 && previousWidth < 1050) {
        applyDesktopDropdownSettings();
    }

    else if (width < 1050 && previousWidth >= 1050) {
        applyMobileDropdownSettings();
    }
}

function applyDesktopDropdownSettings() {
    navigation.style.transition = 'transform 0s';
    rightAngle.forEach((item) => {
        item.classList.remove('fa-angle-right');
        item.classList.add('fa-angle-down');
    });

    allDropdowns.forEach(item => {
        let dropdownContainer = item.querySelector('.dropdown__container');
        dropdownContainer.classList.remove('activation');
        dropdownContainer.style.transform = 'translateX(0)';
    })

    leftAngle.classList.remove('is-active');
    leftAngle.style.transition = 'transform 0s';
    previousWidth = width;

}
function applyMobileDropdownSettings() {
    rightAngle.forEach((item) => {
            item.classList.remove('fa-angle-down');
            item.classList.add('fa-angle-right');
    });

    allDropdowns.forEach(item => {
            let dropdownContainer = item.querySelector('.dropdown__container');
            dropdownContainer.style.transition = 'transform 0s';
            dropdownContainer.classList.remove('activation');
            dropdownContainer.style.transform = 'translateX(100%)';
            setTimeout(() => {
                dropdownContainer.style.transition = 'transform 0.2s';
            },300);
    })
    burger.classList.remove('is-active');
    navigation.classList.remove('active');
    darkening.classList.remove('active');
    previousWidth = width;
}
function headerSlider() {
    setInterval(() => {
    if (i < projects.length-1) {
        projects.forEach((item, index) => {
         item.style.transition = `all 1s linear`
         item.style.transform = `translateX(-${i*100}%)`
    })
        i++;
    }

    else {
        i=0;
        projects.forEach((item, index) => {
            item.style.transition = `all 0s`
            item.style.transform = `translateX(-${i*100}%)`
        })
    }
    }, 5000)
}

allDropdowns.forEach(item => {
    let dropdown = item.querySelector('.nav__items');
    let dropdownContainer = item.querySelector('.dropdown__container');
    console.log(width);

    dropdown.addEventListener('click', () => {
        calculateWidth();
        if (width > 1050) {
            dropdownContainer.classList.toggle('activation');
            dropdown.addEventListener('mouseout', changeDropdownDisplay);
            dropdownContainer.addEventListener('mouseout', changeDropdownDisplay);
            dropdownContainer.style.transform = 'translateX(0)';
            previousWidth = width;
        }

        else {
            dropdownContainer.style.transform = "translateX(0)";
            leftAngle.style.right = (navigation.offsetWidth * 0.9) +'px';
            leftAngle.classList.toggle('is-active');
        }
    })

    leftAngle.addEventListener('click', () => {
                leftAngle.classList.toggle('is-active');
                dropdownContainer.style.transform = 'translateX(100%)';
    })

    function changeDropdownDisplay(event) {
        const related = event.relatedTarget;
        if (!dropdownContainer.contains(related) && !dropdown.contains(related)) {
            dropdownContainer.classList.remove('activation')
        }
    }
})

links.forEach((item) => {
    item.addEventListener('mouseover', (e) => {
        item.previousElementSibling.style.transform = 'scale(1.2)';
    })
    item.addEventListener('mouseout', () => {
        item.previousElementSibling.style.transform = 'scale(1)';
    })
})

function toggleBurgerMenu() {
    burger.addEventListener('click', () => {
        burger.classList.toggle('is-active');
        navigation.classList.toggle('active');
        darkening.classList.toggle('active');
        navigation.style.transition = 'transform 0.2s ease-in-out';

        if (burger.classList.contains('is-active')) {
            rightAngle.forEach((item) => {
                item.classList.remove('fa-angle-down');
                item.classList.add('fa-angle-right');
            });
        }
        else {
            rightAngle.forEach((item) => {
                item.classList.remove('fa-angle-right');
                item.classList.add('fa-angle-down');
            });

            leftAngle.classList.remove('is-active');

            allDropdowns.forEach(item => {
                let dropdownContainer = item.querySelector('.dropdown__container');
                dropdownContainer.style.transform = 'translateX(100%)';
            });
        }
    })
}


calculateWidth();
headerSlider();
toggleBurgerMenu();