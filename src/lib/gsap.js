"use client";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { getLenis } from "./lenis";

let initialized = false;

export function initGSAP() {
  if (initialized) return;
  initialized = true;

  gsap.registerPlugin(ScrollTrigger);

  const lenis = getLenis();

  if (lenis) {
    lenis.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        return arguments.length
          ? lenis.scrollTo(value, { immediate: true })
          : lenis.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    ScrollTrigger.addEventListener("refresh", () => lenis.resize());
    ScrollTrigger.refresh();
  }
}
