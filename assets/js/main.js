/**
 * Main Theme JS
 * ---------------------------------------------------------
 * INDEX
 * ---------------------------------------------------------
 * 01. Language Selector (Select2)
 * 02. Offcanvas Menu & Overlay
 * 03. Preloader Js
 * 04. Header Sticky Js
 * 05. Back To Top Js
 * 06. Highlight Scroll Animation
 * 07. Mobile Menu & Accordion
 * 08. Search Overlay
 * 09. Subscribe Image Reveal on Scroll
 * 10. Team Details Progress Bar
 * 11. Services Section Tabs
 * 12. Testimonial Carousel (Swiper)
 * 13. Animated Counters
 * 14. Service Bottom Slider (Swiper)
 * 15. Milestone Slider (Swiper)
 * 16. Testimonial Bottom Slider (Swiper)
 * 17. Main Slider with Progress Bar & Animation (Swiper, GSAP)
 * 18. Project Carousel (Swiper, Horizontal Scroll)
 * ---------------------------------------------------------
 */

(function ($) {
  "use strict";

  /*------------------------------------------------------
  01. Language Selector (Select2)
  ------------------------------------------------------*/
  $('#language').select2();

  /*------------------------------------------------------
  02. Offcanvas Menu & Overlay
  ------------------------------------------------------*/
  function initOffcanvas() {
    $(".offcanvas-open-btn").on("click", function () {
      $(".offcanvas-area, .body-overlay").addClass("opened");
    });
    $(".offcanvas-close-btn, .body-overlay").on("click", function () {
      $(".offcanvas-area, .body-overlay").removeClass("opened");
    });
  }
  initOffcanvas();

  /*------------------------------------------------------
  03. Preloader Js
  ------------------------------------------------------*/
  $(window).on('load', function () {
    $('#preloader').fadeOut(500, function () {
      $(this).remove();
    });
  });

  /*------------------------------------------------------
  04. Header Sticky Js
  ------------------------------------------------------*/
  $(window).on('scroll', function () {
    const header = $('.sticky-header');
    if ($(window).scrollTop() > 200) {
      header.addClass('sticky');
    } else {
      header.removeClass('sticky');
    }
  });

  /*------------------------------------------------------
  05. Back To Top Js
  ------------------------------------------------------*/
  const backToTopButton = $('.back-to-top');
  $(window).on('scroll', () => {
    if ($(window).scrollTop() > 300) {
      backToTopButton.addClass('show');
    } else {
      backToTopButton.removeClass('show');
    }
  });
  backToTopButton.on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 'smooth');
  });

  /*------------------------------------------------------
  06. Highlight Scroll Animation
  ------------------------------------------------------*/
  $(document).ready(function () {
    var $buttons = $('.highlight-tabs__btn');
    var $panes = $('.tab-pane');
    $buttons.on('click', function () {
      var $this = $(this);
      var tabId = $this.data('tab');
      $buttons.removeClass('active');
      $panes.removeClass('active');
      $this.addClass('active');
      $('#' + tabId).addClass('active');
    });
  });

  /*------------------------------------------------------
  07. Mobile Menu & Accordion
  ------------------------------------------------------*/
  function initMobileMenu() {
    var $stMenuWrap = $('.mobile-menu-active > ul').clone();
    var $stSideMenu = $('.offcanvas-menu nav');
    $stSideMenu.append($stMenuWrap);

    $stSideMenu.find('ul ul').each(function () {
      if (!$(this).siblings('.menu-close').length) {
        $(this).parent().addClass('has-dropdown').append('<button class="menu-close"><i class="ri-arrow-right-s-line"></i></button>');
      }
    });

    $('.offcanvas-menu').on('click', 'button.menu-close, li.has-dropdown > a', function (e) {
      e.preventDefault();
      const $li = $(this).closest('li');
      const $submenu = $li.children('ul, ul ul');
      if (!$li.hasClass('active')) {
        $li.siblings('.active').removeClass('active').children('ul, ul ul').slideUp(300);
        $li.addClass('active'); $submenu.slideDown(300);
      } else {
        $li.removeClass('active'); $submenu.slideUp(300);
      }
    });
  }
  initMobileMenu();

  /*------------------------------------------------------
  08. Search Overlay
  ------------------------------------------------------*/
  function initializeSearchOverlay() {
    const searchIcon = $(".search-icon");
    const searchOverlay = $(".search-overlay");
    const closeSearch = $(".close-search");

    searchIcon.on("click", function (e) {
      e.preventDefault();
      searchOverlay.addClass("active");
    });

    closeSearch.on("click", function (e) {
      e.preventDefault();
      searchOverlay.removeClass("active");
    });

    $(window).on("click", function (event) {
      if ($(event.target).is(searchOverlay)) {
        searchOverlay.removeClass("active");
      }
    });
  }
  initializeSearchOverlay();

  /*------------------------------------------------------
  09. Subscribe Image Reveal on Scroll
  ------------------------------------------------------*/
  function initSubscribeReveal() {
    const $subImage = $('.subscribe-image');
    if (!$subImage.length) return;

    function checkReveal() {
      const triggerPoint = $(window).height() / 1.6;
      if ($subImage.offset().top - $(window).scrollTop() < triggerPoint) {
        $subImage.addClass('reveal');
      }
    }
    $(window).on('scroll', checkReveal);
    checkReveal();
  }
  initSubscribeReveal();

  /*------------------------------------------------------
  10. Team Details Progress Bar
  ------------------------------------------------------*/
  $('.team-details-page .fill').each(function () {
    $(this).css('width', $(this).data('value') + '%');
  });

  /*------------------------------------------------------
  11. Services Section Tabs
  ------------------------------------------------------*/
  function activateTab(_self) {
    $('.tab').removeClass('active');
    const $tab = _self.parent().addClass('active');
    let tabClass = $tab.attr('class').split(/\s+/).find(cls => cls !== 'tab' && cls !== 'active') || '';
    $('.tab-right-area .tab-content').removeClass('active');
    $('.tab-right-area .tab-content.' + tabClass).addClass('active');
  }
  $('.tab-link-area .tab-title').on('click mouseenter', function (e) {
    e.preventDefault(); activateTab($(this));
  });

  /*------------------------------------------------------
  12. Testimonial Carousel (Swiper)
  ------------------------------------------------------*/
  var swiperTestimonial = new Swiper(".testimonalCarrousel", {
    loop: true,
    slidesPerview: 1,
    speed: 600,
    spaceBetween: 30,
    effect: "slide",
    navigation: {
      nextEl: ".swiper-button-next-custom",
      prevEl: ".swiper-button-prev-custom",
    },
    autoplay: { delay: 7000, disableOnInteraction: false },
    on: {
      slideChange: function () {
        const realIndex = this.realIndex;
        document.querySelectorAll('.testimonial-img-wrapper .testimonial-img').forEach((img, idx) => {
          img.classList.toggle('active', idx === realIndex);
        });
      }
    }
  });

  /*------------------------------------------------------
  13. Animated Counters
  ------------------------------------------------------*/
  function initCounters() {
    $(".single-counter").each(function () {
      let $item = $(this);
      let target = parseInt($item.data('number'));
      let current = 0, duration = 1500, interval = 10, steps = duration / interval;
      let increment = target / steps;
      let stop = setInterval(function () {
        current += increment;
        if (current >= target) {
          current = target; clearInterval(stop);
        }
        $item.html(Math.floor(current) + "+");
      }, interval);
    });
  }
  initCounters();

  /*------------------------------------------------------
  14. Service Bottom Slider (Swiper)
  ------------------------------------------------------*/
  function setMiddleSlideScale(swiper) {
    swiper.slides.forEach(slide => slide.classList.remove("is-scaled"));
    const activeIndex = swiper.activeIndex;
    const slidesPerView = swiper.params.slidesPerView > 1 ? swiper.params.slidesPerView : 1;
    const middleIndex = activeIndex + Math.floor(slidesPerView / 2);
    if (swiper.slides[middleIndex]) {
      swiper.slides[middleIndex].classList.add("is-scaled");
    }
  }
  const serviceSwiper = new Swiper(".service-bottom-slider", {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: { delay: 3000, disableOnInteraction: false },
    pagination: { el: ".service-pagination", clickable: true },
    breakpoints: { 640: { slidesPerView: 2 }, 992: { slidesPerView: 3 } },
    on: {
      slideChangeTransitionEnd: function () { setMiddleSlideScale(this); },
      init: function () { setMiddleSlideScale(this); }
    },
  });

  /*------------------------------------------------------
  15. Milestone Slider (Swiper)
  ------------------------------------------------------*/
  function updateVisibleSlideClasses(swiper) {
    swiper.slides.forEach(slide => slide.classList.remove('pos-1', 'pos-2', 'pos-3', 'pos-4', 'pos-5', 'pos-6'));
    const activeSlide = swiper.slides[swiper.activeIndex];
    if (!activeSlide) return;
    const slidesPerView = swiper.params.slidesPerView;
    let slideElements = Array.from(swiper.slides), activePosition = slideElements.indexOf(activeSlide);
    for (let i = 0; i < slidesPerView; i++) {
      const slideIndex = (activePosition + i) % swiper.slides.length;
      if (swiper.slides[slideIndex]) swiper.slides[slideIndex].classList.add(`pos-${i + 1}`);
    }
    if (swiper.params.loop) {
      swiper.slides[0]?.classList.add('loop-first');
      swiper.slides[swiper.slides.length - 1]?.classList.add('loop-last');
    }
  }
  const milestoneSwiper = new Swiper(".milestone-bottom-slider", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: { delay: 3000, disableOnInteraction: false },
    pagination: { el: ".milestone-pagination", clickable: true },
    navigation: { nextEl: '.milestone-next', prevEl: '.milestone-prev' },
    breakpoints: {
      575: { slidesPerView: 2, spaceBetween: 20 },
      992: { slidesPerView: 4, spaceBetween: 30 },
      1600: { slidesPerView: 6, spaceBetween: 40 },
    },
    on: {
      init: function () { updateVisibleSlideClasses(this); },
      slideChangeTransitionStart: function () { updateVisibleSlideClasses(this); },
      slideChangeTransitionEnd: function () { updateVisibleSlideClasses(this); },
      resize: function () { updateVisibleSlideClasses(this); },
      setTranslate: function () { updateVisibleSlideClasses(this); }
    }
  });

  /*------------------------------------------------------
  16. Testimonial Bottom Slider (Swiper)
  ------------------------------------------------------*/
  const testimonialSwiper = new Swiper(".testimonial-bottom-slider", {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: { delay: 3000, disableOnInteraction: false },
    breakpoints: { 640: { slidesPerView: 1 }, 992: { slidesPerView: 2 } },
  });

  /*------------------------------------------------------
  17. Main Slider with Progress Bar & Animation (Swiper, GSAP)
  ------------------------------------------------------*/
  function progressBar() {
    const $bar = $('.slider-progress').find('span');
    $bar.removeAttr('style').removeClass('active');
    setTimeout(() => {
      $bar.css('transition-duration', '5s').addClass('active');
    }, 100);
  }
  var sliderThumbnail = new Swiper('.slider-thumbnail', {
    slidesPerView: 1, freeMode: true, watchSlidesVisibility: true, watchSlidesProgress: true, loop: true, effect: 'fade',
  });
  var mainSlider = new Swiper('.slider', {
    loop: true,
    effect: 'slide',
    autoplay: { delay: 7000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    thumbs: { swiper: sliderThumbnail },
    on: {
      slideChangeTransitionStart: function () {
        progressBar(); animateSlideContent();
      }
    }
  });
  progressBar();

  function animateSlideContent() {
    const activeSlide = document.querySelector('.swiper-slide-active');
    if (!activeSlide) return;
    const title = activeSlide.querySelector('.hero-title-wrapper h1');
    const paragraph = activeSlide.querySelector('.hero-banner-content p');
    const clientCount = activeSlide.querySelector('.client-count-wrapper');
    if (!title && !paragraph && !clientCount) return;
    gsap.set([title, paragraph, clientCount], { opacity: 0, y: 100 });
    gsap.to(title, { opacity: 1, y: 0, duration: 1, delay: 0.1, ease: "power3.out" });
    gsap.to(paragraph, { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: "power3.out" });
    gsap.to(clientCount, { opacity: 1, y: 0, duration: 1, delay: 0.5, ease: "power3.out" });
  }
  setTimeout(animateSlideContent, 200);

  /*------------------------------------------------------
  18. Project Carousel (Swiper, Horizontal Scroll)
  ------------------------------------------------------*/
  var swiper = new Swiper('.project-swiper', {
    slidesPerView: 3,
    spaceBetween: 32,
    loop: true,
    allowTouchMove: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
      1200: {
        slidesPerView: 3,
        spaceBetween: 32,
      },
      900: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      0: {
        slidesPerView: 1,
        spaceBetween: 12,
      }
    }
  });



})(jQuery);

/**
 * End of Main JS
 */