import gsap from "gsap";

gsap.to(".box", {
  x: 200,
  opacity: 1,
  rotation: 360,
  background: "#fedfee",
  borderRadius: "50%",
  scale: 1.25,
  duration: 2,

  ease: "bounce",
  repeat: -1,
});
