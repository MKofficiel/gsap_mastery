import gsap from "gsap";

const showToast = () => {
  gsap.to(".toast", {
    opacity: 1,
    scale: 1,
    y: -120,
    duration: 0.5,
    power: "power4.out",

    onComplete: () => {
      gsap.to(".toast", {
        delay: 2.5,
        y: 0,
        opacity: 0,
        scale: 0.95,
        duration: 0.7,
        ease: "power2.in",
      });
    },
  });
};

showToast();
