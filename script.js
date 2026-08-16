/* =====================================================
   PB Performance
   script.js
===================================================== */

document.addEventListener("DOMContentLoaded", () => {


  /* =====================================================
     HEADER
     スクロール時に背景を追加
  ===================================================== */

  const header = document.querySelector(".header");

  if (header) {

    const handleHeader = () => {

      if (window.scrollY > 50) {

        header.classList.add("is-scrolled");

      } else {

        header.classList.remove("is-scrolled");

      }

    };

    window.addEventListener("scroll", handleHeader);

    handleHeader();

  }



  /* =====================================================
     SMOOTH SCROLL
     ページ内リンクをなめらかに移動
  ===================================================== */

  const anchorLinks = document.querySelectorAll(
    'a[href^="#"]'
  );

  anchorLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

      const href = link.getAttribute("href");

      if (!href || href === "#") {
        return;
      }

      const target = document.querySelector(href);

      if (!target) {
        return;
      }

      event.preventDefault();

      const headerHeight =
        header ? header.offsetHeight : 0;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.pageYOffset -
        headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });

    });

  });



  /* =====================================================
     FADE UP
     スクロールで要素を表示
  ===================================================== */

  const fadeElements = document.querySelectorAll(
    ".fadeUp, .problem-card, .reason-item, .trainer-wrapper, .trainer-message, .shop-wrapper, .gallery-item, .flow-item, .voice-card, .price-card, .cta-box, .section-title"
  );


  if ("IntersectionObserver" in window) {

    const fadeObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
      }
    );


    fadeElements.forEach((element) => {

      element.classList.add("scroll-fade");

      fadeObserver.observe(element);

    });

  } else {

    fadeElements.forEach((element) => {

      element.classList.add("is-visible");

    });

  }



  /* =====================================================
     FIXED CTA
     スクロール後に表示
  ===================================================== */

  const fixedCta =
    document.querySelector(".fixed-cta");

  const hero =
    document.querySelector(".hero");


  if (fixedCta) {

    const updateFixedCta = () => {

      const scrollPosition = window.scrollY;

      const heroHeight =
        hero ? hero.offsetHeight : 500;


      if (scrollPosition > heroHeight * 0.5) {

        fixedCta.classList.add("is-visible");

      } else {

        fixedCta.classList.remove("is-visible");

      }

    };


    window.addEventListener(
      "scroll",
      updateFixedCta
    );

    updateFixedCta();

  }



  /* =====================================================
     HERO PARALLAX
     FVを少しだけ動かす
  ===================================================== */

  const heroBg =
    document.querySelector(".hero-bg");


  if (heroBg) {

    const handleParallax = () => {

      const scrollY = window.scrollY;

      if (scrollY <= window.innerHeight) {

        heroBg.style.transform =
          `scale(1.05) translateY(${scrollY * 0.08}px)`;

      }

    };


    window.addEventListener(
      "scroll",
      handleParallax,
      { passive: true }
    );

    handleParallax();

  }



  /* =====================================================
     CAMPAIGN
     キャンペーンを少し遅れて表示
  ===================================================== */

  const campaign =
    document.querySelector(".campaign");


  if (campaign) {

    setTimeout(() => {

      campaign.classList.add("is-visible");

    }, 700);

  }



  /* =====================================================
     HERO CONTENT
     FVの文字を順番に表示
  ===================================================== */

  const heroContent =
    document.querySelector(".hero-content");


  if (heroContent) {

    setTimeout(() => {

      heroContent.classList.add("is-visible");

    }, 200);

  }



  /* =====================================================
     CURRENT YEAR
     コピーライト自動更新
  ===================================================== */

  const copyright =
    document.querySelector(".copyright");


  if (copyright) {

    const currentYear =
      new Date().getFullYear();

    copyright.textContent =
      `© ${currentYear} PB Performance All Rights Reserved.`;

  }



  /* =====================================================
     IMAGE LOAD
     画像読み込み完了後に表示
  ===================================================== */

  const images =
    document.querySelectorAll("img");


  images.forEach((image) => {

    if (image.complete) {

      image.classList.add("is-loaded");

    } else {

      image.addEventListener(
        "load",
        () => {

          image.classList.add("is-loaded");

        },
        { once: true }
      );

    }

  });


});