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