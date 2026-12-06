/*!
* Start Bootstrap - Landing Page v6.0.6 (https://startbootstrap.com/theme/landing-page)
* Copyright 2013-2026 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-landing-page/blob/master/LICENSE)
*/
//
// Scripts
//

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            offset: 74,
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

     // Activate SimpleLightbox plugin for portfolio items
    new SimpleLightbox({
        elements: '#galerija a.gallery-box' });

});

document.addEventListener('DOMContentLoaded', () => {
    const storageKey = 'cukigrooms.instagram-consent';
    const panel = document.getElementById('instagram-consent');
    const bar = document.getElementById('instagram-consent-bar');
    const status = document.getElementById('instagram-consent-status');
    const allow = document.getElementById('instagram-allow');
    const deny = document.getElementById('instagram-deny');
    const revoke = document.getElementById('instagram-revoke');
    const feed = document.getElementById('instagram-feed');
    const widget = document.getElementById('instagram-widget');

    function readChoice() {
        try {
            return localStorage.getItem(storageKey);
        } catch {
            return null;
        }
    }

    function saveChoice(choice) {
        try {
            localStorage.setItem(storageKey, choice);
        } catch {
            // The choice still applies on this page if storage is unavailable.
        }
    }

    function denyFeed() {
        bar.hidden = true;
        status.textContent = 'Instagram kolačići nisu dopušteni.';
        deny.disabled = true;
    }

    function loadFeed() {
        bar.hidden = true;
        panel.hidden = true;
        revoke.hidden = false;
        feed.append(widget.content.cloneNode(true));

        const script = document.createElement('script');
        script.src = 'https://embedsocial.com/cdn/ht.js';
        script.addEventListener('error', () => {
            panel.hidden = false;
            allow.disabled = true;
            deny.disabled = true;
            status.textContent = 'Instagram feed trenutačno nije dostupan. Objave možeš otvoriti na Instagramu.';
        });
        document.head.append(script);
    }

    function allowInstagram() {
        saveChoice('allowed');
        loadFeed();
    }

    function denyInstagram() {
        saveChoice('denied');
        denyFeed();
    }

    allow.addEventListener('click', allowInstagram);
    deny.addEventListener('click', denyInstagram);
    document.getElementById('instagram-bar-allow').addEventListener('click', allowInstagram);
    document.getElementById('instagram-bar-deny').addEventListener('click', denyInstagram);

    revoke.addEventListener('click', () => {
        saveChoice('denied');
        // Reload without the vendor script and its event handlers.
        window.location.reload();
    });

    const choice = readChoice();
    if (choice === 'allowed') {
        loadFeed();
    } else if (choice === 'denied') {
        denyFeed();
    } else {
        bar.hidden = false;
    }
});
