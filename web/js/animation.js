// Header Logo
gsap.to(".header-logo", {
    opacity: 1,
    duration: 2
});

// Home and Pricing marquees
const marqueeMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll(".bowling-banner-row, .pricing-running-bar-track").forEach((track) => {
    const banner = track.parentElement;
    const item = track.firstElementChild;
    let tween;

    function updateMarquee() {
        tween?.kill();
        gsap.set(track, { x: 0 });

        const itemWidth = item.getBoundingClientRect().width;
        const copyCount = marqueeMotion.matches || !itemWidth
            ? 1
            : Math.ceil(banner.clientWidth / itemWidth) + 1;

        while (track.children.length > copyCount) {
            track.lastElementChild.remove();
        }
        while (track.children.length < copyCount) {
            const copy = item.cloneNode(true);
            copy.setAttribute("aria-hidden", "true");
            track.append(copy);
        }

        // After one item width, the same content is back in view.
        if (copyCount > 1) {
            tween = gsap.to(track, {
                x: -itemWidth,
                duration: itemWidth / 100,
                repeat: -1,
                ease: "none"
            });
        }
    }

    const resizeObserver = new ResizeObserver(updateMarquee);
    resizeObserver.observe(banner);
    resizeObserver.observe(item);
    marqueeMotion.addEventListener("change", updateMarquee);
});

// Eat and Drink Section Fade In Animation

gsap.from(".eat-drink-title, .drink-images, .eat-drink-section .food-menu", {
    opacity: 0,
    y: 40,
    duration: 1,
    stagger: 0.2,
    ease: "power2.out"
});

// Eat and Drink Running Bar

document.querySelectorAll(".eat-drink-promo-banner").forEach((banner) => {

    const item = banner.firstElementChild;

    const copy = item.cloneNode(true);
    banner.append(copy);

});

// Blue Running Bar

gsap.to(".promo-banner-blue .eat-drink-promo-text", {
    xPercent: -100,
    duration: 35,
    repeat: -1,
    ease: "none"
});


// Orange Running Bar

gsap.from(".promo-banner-orange .eat-drink-promo-text", {
    xPercent: -100,
    duration: 35,
    repeat: -1,
    ease: "none"
});

// Parties and Events Section Fade In Animation

gsap.to(".parties-events-section .fade-in", {
    opacity: 1,
    duration: 1,
    stagger: 0.2,
    ease: "power2.out"
});

// Events Running Bar

const eventsTrack = document.querySelector(".events-running-bar-track");

if (eventsTrack) {

    const eventsItem = eventsTrack.firstElementChild;

    const eventsCopy = eventsItem.cloneNode(true);
    eventsTrack.append(eventsCopy);

    gsap.to(eventsTrack, {
        x: -eventsItem.offsetWidth,
        duration: eventsItem.offsetWidth / 100,
        repeat: -1,
        ease: "none"
    });

}

// Locations Section Fade In Animation

gsap.from(".location-container", {
    opacity: 0,
    y: 30,
    duration: 1,
    ease: "power2.out"
});

// Footer Fade In
gsap.registerPlugin(ScrollTrigger);

gsap.from(".footer-container", {
    scrollTrigger: {
        trigger: ".footer",
        start: "top bottom"
    },
    opacity: 0,
    duration: 1
});