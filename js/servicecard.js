// servicecard.js

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".service-card");

  cards.forEach((card) => {
    const img = card.querySelector(".service-img img");
    const titleEl = card.querySelector(".service-title");
    const descContainer = card.querySelector(".service-desc");
    const descText = descContainer.querySelector("p");

    // prepare split text for description
    const split = new SplitType(descText, { types: "words, chars" });
    gsap.set(split.chars, { y: 20, opacity: 0 });

    // --- SCROLL REVEAL FOR IMAGE ---
    gsap.fromTo(
      img,
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // --- CLICK HANDLER FOR DESCRIPTION ---
    card.addEventListener("click", () => {
      const isOpen = descContainer.classList.contains("open");

      if (isOpen) {
        const tl = gsap.timeline();
        tl.to(split.chars, {
          y: 20,
          opacity: 0,
          stagger: 0.02,
          duration: 0.3,
          ease: "power2.out",
        })
          .to(
            descContainer,
            {
              height: 0,
              opacity: 0,
              duration: 0.4,
              ease: "power2.inOut",
            },
            "<0.1"
          )
          .set(descContainer, { clearProps: "height" });

        descContainer.classList.remove("open");
      } else {
        descContainer.classList.add("open");
        descContainer.style.height = "auto";
        const fullHeight = descContainer.clientHeight + "px";
        descContainer.style.height = "0px";

        const tl = gsap.timeline();
        tl.to(descContainer, {
          height: fullHeight,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        }).to(
          split.chars,
          {
            y: 0,
            opacity: 1,
            stagger: 0.03,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.2"
        );
      }
    });

    // --- SCROLL REVEAL (optional for auto description animation) ---
    ScrollTrigger.create({
      trigger: card,
      start: "top 80%",
      onEnter: () => {
        gsap.to(titleEl, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        });
      },
    });
  });
});
