// Header Logo
gsap.to(".header-logo", {
	opacity: 1,
	duration: 2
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