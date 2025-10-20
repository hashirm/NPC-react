// $(function () {
//     document.addEventListener("DOMContentLoaded", function () {
//         var video = document.getElementsByClassName("video");
//         video.removeAttribute("controls");
//     });
    
    
        
//     console.log("common pages");

//     var $affectedElements = $("div, p, a, button, h1, h2, h3, h4, h5, h6");

//     $affectedElements.each(function () {
//         var $this = $(this);
//         $this.data("orig-size", $this.css("font-size"));
//     });

//     var countI = 1;
//     $(".increasetext").click(function (i) {
//         $(".decreasetext").removeClass('disabled');
//         if (countI++ == 4) {
//             countI = 1;
//             $(this).addClass('disabled');
//         }
//         changeFontSize(1);
//     })

//     var countD = 1;
//     $(".decreasetext").click(function () {
//         changeFontSize(-1);
//         $(".increasetext").removeClass('disabled');
//         if (countD++ == 4) {
//             countD = 1;
//             $(this).addClass('disabled');
//         }
//     })

//     $(".resettext").click(function () {
//         $(".increasetext, .decreasetext").removeClass('disabled');
//         $affectedElements.each(function () {
//             var $this = $(this);
//             $(this).parents('.nav-item').siblings().find('.nav-link').removeClass('disabled');
//             $this.css("font-size", $this.data("orig-size"));
//         });
//     })

//     function changeFontSize(direction) {
//         $affectedElements.each(function () {
//             var $this = $(this);
//             $this.css("font-size", parseInt($this.css("font-size")) + direction);
//         });
//     }



//     $('.contrast').on('click', function (e) {
//         if ($(this).attr('data-cc') == 1) {
//             $(this).attr('data-cc', 0);
//             $("body").addClass("highcontrast");
//             $(this).addClass("active");
//             localStorage.setItem("contrast", 'highcontrast');
//         } else {
//             $(this).attr('data-cc', 1);
//             $("body").removeClass('highcontrast');
//             $(this).removeClass("active");
//             localStorage.setItem("contrast", '');
//         }
//         e.preventDefault();
//     });
//     var contrast = localStorage.getItem("contrast");
//     if ((contrast != undefined || contrast != null) && contrast == 'highcontrast') {
//         $('.contrast').attr('data-cc', 0);
//         $("body").addClass("highcontrast");
//         $(".contrast a.highcontrast").addClass("active");
//         // $("body").attr("class", 'highcontrast');
//     }
//     localStorage.setItem("mode", "highcontrast");

// })



// $(document).ready(function () {

//     $(".show-toggle").click(function () {
//         $(".banner-social").toggleClass("show-all");
//     });
//     $(window).scroll(function () {
//         var scroll = $(window).scrollTop();
//         // var widthh = $(window).width();
//         if (scroll >= 50) {
//             $(".navbar").addClass("bg-color");

//             $(".navbar .navbar-brand .white-logo").css({
//                 "display": "none"
//             })
//             $(".navbar .navbar-brand .dark-logo").css({
//                 "display": "block"
//             })
//         }
//         if (scroll <= 50) {
//             $(".navbar").removeClass("bg-color");
//             $(".navbar .navbar-brand .white-logo").css({
//                 "display": "block"
//             })
//             $(".navbar .navbar-brand .dark-logo").css({
//                 "display": "none"
//             })
//             $("a.toggle-link").css({
//                 // "transition": "all .3s",
//                 // "width": "0",
//                 // "opacity": "0"
//             })
//             $(".navbar.index").css({
//                 // "transition": "all .3s",
//                 // "height": "144",
//                 // "opacity": "1"
//             })
//             $(".navbar.inner").css({
//                 // "transition": "all .3s",
//                 // "height": "100",
//                 // "opacity": "1"
//             })
//             $(".social-media .social-media-inner a img.side-logo").css({
//                 // "transition": "all .3s",
//                 // "transition-delay": "0.1s",
//                 // "width": "0",
//                 // "opacity": "0"
//             })
//         }
//     });
//         $(window).scroll(function () {
//             var scrolll = $(window).scrollTop();
//             var widthhh = $(window).width();
//             if (scrolll >= 100 && widthhh <= 767) {
//                 $(".navbar.index").css({
//                     // "box-shadow": "#8b8b8b45 1px 1px 5px 1px",
//                     // "transition": "all .3s",
//                     // "background": "#fff"
//                 })
//                 $(".navbar.index .navbar-brand").css({
//                     // "background": "transparent",
//                     // "transition": "all .3s"
//                 })
//                 $(".navbar.inner").css({
//                     // "box-shadow": "#8b8b8b45 1px 1px 5px 1px",
//                     // "transition": "all .3s",
//                     // "background": "#fff"
//                 });
//             }
//             if (scrolll <= 100 && widthhh <= 767) {
//                 $(".navbar.index").css({
//                     // "box-shadow": "none",
//                     // "transition": "all .3s",
//                     // "background": "transparent"
//                 });
//                 $(".navbar.inner").css({
//                     // "box-shadow": "none",
//                     // "transition": "all .3s",
//                     // "background": "#fff"
//                 });
//             }
//         });


//         var swiperTwo = new Swiper(".hackathon-judges-swiper", {
//             spaceBetween:30,
//             loop:false,
//                 pagination: {
//                 el: ".swiper-pagination",
//                 type: "progressbar",
//                 clickable: 'true',
//             },
//             navigation: {
//                 nextEl: ".custom-next",
//                 prevEl: ".custom-prev",
//             },
//             breakpoints: {
//                 640: {
//                 slidesPerView: 1,
//                 },
//                 768: {
//                 slidesPerView: 2,
//                 },
//                 1024: {
//                 slidesPerView: 3,
//                 },
//                 1200: {
//                 slidesPerView: 4,
//                 },
//             },
//         });

      

//         var mySwiper = new Swiper('.gallery-swiper-wrapper.swiper', {
//             effect: "coverflow",
//             grabCursor: true,
//             centeredSlides: true,
//             slidesPerView: "auto",
//             autoplay: false,
//             loop: true,
//             navigation: {
//                         nextEl: ".custom-next",
//                         prevEl: ".custom-prev",
//             },
//                 coverflowEffect: {
//                     rotate: 0,
//                     stretch: 0,
//                     depth: 113,
//                     modifier: 2,
//                     slideShadows: true
//                 },
//                 spaceBetween: 20,
                
//         });

//         var developerSwiper = new Swiper(".developer-slider", {

//             spaceBetween:30,
//             loop:false,
//             navigation: {
//                 nextEl: '.custom-next-02',
//                 prevEl: '.custom-prev-02',
//             },
//             breakpoints: {
//                 640: {
//                     slidesPerView: 1,
//                 },
//                 768: {
//                     slidesPerView: 2,
//                 },
//                 1024: {
//                     slidesPerView: 2,
//                 },
//                 1200: {
//                     slidesPerView: 2,
//                 },
//                 1400:{
//                     slidesPerView: 3,
//                 }
//             },

//         })

//         Fancybox.bind('[data-fancybox="gallery"]', {
//             placeFocusBack: false,
//             Carousel: {
//                 transition: 'slide',
//             },
//         });

//         // $(".swiper-nav-wrapper").find(".swiper-button-disabled").removeClass("swiper-button-disabled");

// });


document.addEventListener('DOMContentLoaded', () => {
      const tabEl = document.querySelectorAll('.nav-link');
      tabEl.forEach(tab => {
        tab.addEventListener('shown.bs.tab', (event) => {
          const target = event.target.getAttribute('data-bs-target');
          const tabContent = document.querySelector(target);
          tabContent.classList.add('fade-in'); // Trigger the fade-in animation
          // Remove the class after animation to reset for next time
          setTimeout(() => tabContent.classList.remove('fade-in'), 500);
        });
      });

});

  

