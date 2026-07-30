


import '../scss/styles.scss';
import * as bootstrap from 'bootstrap';

import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Register Swiper Modules
Swiper.use([Navigation, Pagination, Autoplay]);

document.addEventListener('DOMContentLoaded', function () {


  // ------------------1. EXPERTISE SWIPER----------------------//
  
  const prevBtn = document.querySelector('.swiper-button-prev-custom');
  const nextBtn = document.querySelector('.swiper-button-next-custom');

  if (document.querySelector('.expertise-swiper')) {
    new Swiper('.expertise-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: '.swiper-button-next-custom',
        prevEl: '.swiper-button-prev-custom',
      },
      pagination: {
        el: '.swiper-pagination-custom',
        clickable: true,
        bulletActiveClass: 'swiper-pagination-bullet-active',
      },
      breakpoints: {
        576: { slidesPerView: 2, spaceBetween: 20 },
        992: { slidesPerView: 3, spaceBetween: 24 },
      },
      on: {
        slidePrevTransitionStart: () => {
          if (prevBtn && nextBtn) {
            prevBtn.classList.add('active');
            nextBtn.classList.remove('active');
          }
        },
        slideNextTransitionStart: () => {
          if (prevBtn && nextBtn) {
            nextBtn.classList.add('active');
            prevBtn.classList.remove('active');
          }
        },
      },
    });

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        prevBtn.classList.add('active');
        nextBtn.classList.remove('active');
      });
      nextBtn.addEventListener('click', () => {
        nextBtn.classList.add('active');
        prevBtn.classList.remove('active');
      });
    }
  }


  
  // ---------------------2. TESTIMONIALS SWIPER-------------------------//



  
  const testPrevBtn = document.querySelector('.swiper-button-prev-testimonial');
  const testNextBtn = document.querySelector('.swiper-button-next-testimonial');

  if (document.querySelector('.testimonial-swiper')) {
    new Swiper('.testimonial-swiper', {
      slidesPerView: 1.05,
      spaceBetween: 20,
      loop: false,
      navigation: {
        nextEl: '.swiper-button-next-testimonial',
        prevEl: '.swiper-button-prev-testimonial',
      },
      pagination: {
        el: '.swiper-pagination-testimonial',
        clickable: true,
      },
      breakpoints: {
        768: { slidesPerView: 1.2, spaceBetween: 24 },
        1024: { slidesPerView: 1.4, spaceBetween: 24 }
      },
      on: {
        slidePrevTransitionStart: () => {
          if (testPrevBtn && testNextBtn) {
            testPrevBtn.classList.add('active');
            testNextBtn.classList.remove('active');
          }
        },
        slideNextTransitionStart: () => {
          if (testPrevBtn && testNextBtn) {
            testNextBtn.classList.add('active');
            testPrevBtn.classList.remove('active');
          }
        },
      }
    });

    if (testPrevBtn && testNextBtn) {
      testPrevBtn.addEventListener('click', () => {
        testPrevBtn.classList.add('active');
        testNextBtn.classList.remove('active');
      });
      testNextBtn.addEventListener('click', () => {
        testNextBtn.classList.add('active');
        testPrevBtn.classList.remove('active');
      });
    }
  }


  
  //--------------- BLOGS / HEALTH ADVICE SWIPER------------------//
  
  const blogPrevBtn = document.querySelector('.swiper-button-prev-blog');
  const blogNextBtn = document.querySelector('.swiper-button-next-blog');

  if (document.querySelector('.blog-swiper')) {
    new Swiper('.blog-swiper', {
      slidesPerView: 1.1,
      spaceBetween: 20,
      loop: false,
      navigation: {
        nextEl: '.swiper-button-next-blog',
        prevEl: '.swiper-button-prev-blog',
      },
      pagination: {
        el: '.swiper-pagination-blog',
        clickable: true,
      },
      breakpoints: {
        576: { slidesPerView: 2, spaceBetween: 20 },
        992: { slidesPerView: 3.2, spaceBetween: 24 }
      },
      on: {
        slidePrevTransitionStart: () => {
          if (blogPrevBtn && blogNextBtn) {
            blogPrevBtn.classList.add('active');
            blogNextBtn.classList.remove('active');
          }
        },
        slideNextTransitionStart: () => {
          if (blogPrevBtn && blogNextBtn) {
            blogNextBtn.classList.add('active');
            blogPrevBtn.classList.remove('active');
          }
        },
      }
    });

    if (blogPrevBtn && blogNextBtn) {
      blogPrevBtn.addEventListener('click', () => {
        blogPrevBtn.classList.add('active');
        blogNextBtn.classList.remove('active');
      });
      blogNextBtn.addEventListener('click', () => {
        blogNextBtn.classList.add('active');
        blogPrevBtn.classList.remove('active');
      });
    }
  }

});

































































































































