

const tl = gsap.timeline();


tl.fromTo(".header h2", {
    y: -40,
    opacity: 0
}, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: "power2.out"

})

    .fromTo(".navbar a", {
        opacity: 0,
        y: -20
    }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"

    }, "-=0.5")
    .fromTo(".home-content h1", {
        x: -30,
        opacity: 0
    }, {
        x: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power2.out"
    }, "-=0.6")
    .fromTo(".home-content h4", {
        x: -30,
        opacity: 0
    }, {
        x: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power2.out"
    }, "-=0.7")
    .fromTo(".home-content .btn", {
        y: 30,
        opacity: 0
    }, {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power2.out"
    }, "-=0.6");

gsap.from(".about-content h2", {
    x: -100,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".about-content h2",
        scroller: "body",
        start: "top 60%",
        end: "top 30%",
        scrub: 1
    },
    ease: "power2.out"
}, "-=0.5")
gsap.from(".about-content p", {
    x: -100,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".about-content p",
        scroller: "body",
        markers: false,
        start: "top 60%",
        end: "top 30%",
        scrub: 2
    },
    ease: "power2.out"
}, "-=0.6");

gsap.from(".about-right img", {
    x: 100,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".about-right img",
        scroller: "body",
        markers: false,
        start: "top 50%",
        end: "top 30%",
        scrub: 2
    },
    ease: "power2.out"
}, "-=0.5");



gsap.from(".education-heading h1", {
    y: -100,
    opacity: 0,
    duration: 1.2,
    scrollTrigger: {
        trigger: ".education-heading h1",
        scroller: "body",
        markers: false,
        start: "top 60%",
        end: "top 30%",
        scrub: 2
    },
    ease: "power2.out",
}, "-=0.5");

gsap.from(".education-image img", {
    x: -100,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".education-image img",
        scroller: "body",
        markers: false,
        start: "top 60%",
        end: "top 30%",
        scrub: 2
    },
    ease: "power2.out",
}, "-=0.6");

gsap.from(".education-info .box", {
    y: -50,
    opacity: 0,
    duration: 1,
    stagger: 0.3,
    scrollTrigger: {
        trigger: ".education-info .box",
        scroller: "body",
        markers: false,
        start: "top 60%",
        end: "top 30%",
        scrub: 2
    },
    ease: "power2.out",
}, "-=0.5");

gsap.from(".project-page h1", {
    y: -30,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".project-page h1",
        scroller: "body",
        start: "top 50%",
        end: "top 40%",
        scrub: 2
    },
    ease: "power2.out"
}, "-=0.5")

gsap.from(".p-box",{
      y: -20,
    opacity: 0,
    duration: 1,
    stagger:0.3,
    scrollTrigger: {
        trigger: ".p-box",
        scroller: "body",
        start: "top 60%",
        end: "top 30%",
        scrub: 2
    },
    ease: "power2.out"
})

gsap.from(".motion", {
    y: -20,
    opacity: 0,
    duration: 0.9,
    stagger:0.3,
    scrollTrigger: {
        trigger: ".motion",
        scroller: "body",
        start: "top 60%",
        end: "top 30%",
        scrub: 2
    },
    ease: "power2.out"
}, "-=0.6")

// gsap.from(".project-box-2", {
//     y: 100,
//     opacity: 0,
//     duration: 0.9,
//     scrollTrigger: {
//         trigger: ".project-box-2",
//         scroller: "body",
//         start: "top 60%",
//         end: "top 30%",
//         scrub: 2
//     },
//     ease: "power2.out"
// }, "-=0.6")

// gsap.from(".project-box-3", {
//     x: 100,
//     opacity: 0,
//     duration: 0.9,
//     scrollTrigger: {
//         trigger: ".project-box-3",
//         scroller: "body",
//         start: "top 60%",
//         end: "top 30%",
//         scrub: 2
//     },
//     ease: "power2.out"
// }, "-=0.6")

gsap.from(".skill-title h1", {
    x: -60,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".skill-title h1",
        scroller: "body",
        start: "top 60%",
        end: "top 30%",
        scrub: 2

    },
    ease: "power2.out"
}, "-=0.6")


gsap.from(".contact-page h1", {
    y: -30,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".contact-page h1",
        scroller: "body",
        start: "top 60%",
        end: "top 30%",
        scrub: 2

    },
    ease: "power2.out"
}, "-=0.5")


gsap.from(".contact-details .detail-1", {
    y: -20,
    opacity: 0,
    duraction: 0.8,
    stagger: 0.3,
    scrollTrigger: {
        trigger: ".contact-details .detail-1",
        scroller: "body",
        start: "top 60%",
        end: "top 30%",
        scrub: 2

    },
    ease: "power2.out"
}, "-=0.5")


