"use client";
import { useEffect } from "react";

export default function TemplateInit() {
  useEffect(() => {
    const wait = setInterval(() => {
      const $ = window.jQuery;

      if (!$ || !$.fn.owlCarousel) return;

      clearInterval(wait);

      // Owl
      $(".owl-banner").owlCarousel({
        items: 1,
        loop: true,
        nav: true,
        dots: true,
      });

      // Header scroll
      $(window).on("scroll", function () {
        const scroll = $(window).scrollTop();
        const box = $(".header-text").height();
        const header = $("header").height();

        if (scroll >= box - header) {
          $("header").addClass("background-header");
        } else {
          $("header").removeClass("background-header");
        }
      });
    }, 100);
  }, []);

  return null;
}
