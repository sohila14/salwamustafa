
$(document).ready(function () {
  let targetOffset = $(".site-footer").offset().top; // The section where div should hide
  let $toggleDiv = $(".sticky-cta");

  $(window).scroll(function () {
      if ($(window).scrollTop() >= targetOffset) {
          $toggleDiv.fadeOut(); // Hide div when scrolling to the section
      } else {
          $toggleDiv.fadeIn(); // Show div when scrolling up
      }
  });
});

 $(document).ready(function() {

  $(".tab-nav-item").on("click", function () {
    let target = $(this).attr("data-target");
  
    $(this).addClass("active").siblings().removeClass("active");
    $(target).siblings().fadeOut();
    $(target).addClass("active").siblings().removeClass("active");
    $(target).fadeIn()
  });
  



// ************Mobile-menu******
  
setTimeout(function(){
  if($(window).width() < 992){
    $(".mobile-menu").show();
    $(".mobile-menu").slideUp();
  }
  setTimeout(function(){
    $(".mobile-menu").css("opacity","1");
  },500)
},1000)
  $(".mobile-menu-trigger").on("click",function(){
    
    
    $(this).toggleClass("open");
    if($(this).hasClass("open")){
      $(".mobile-menu").slideDown();
    }else{
      $(".mobile-menu").slideUp();
    }
  })

 });

function initSwipers() {
// ************content-slider******
	const contentSlider = new Swiper('.content-slider', {
	  // Optional parameters
	  // centeredSlides: true,
	  slidesPerView: "auto",
	  spaceBetween: 16,
	  slidesPerGroup: 1,
	  loop:false,
	  // freeMode:true,
	  navigation: {
		nextEl: ".content-slider-navigation .button-next",
		prevEl: ".content-slider-navigation .button-prev",
	  },
	  breakpoints: {
		768: {
		  spaceBetween: 30,
		  slidesPerView: "auto",
		  slidesPerGroup: 1,
		  loop:true,
		}
	  },
	});
	// ************partners-ticker ******
	const reviewTicker = new Swiper('.ticker', {
	  effect: 'slide',
	  slidesPerView: "auto",
	  spaceBetween: 12,
	  loop:true,
	  speed: 5000,
	  freeMode: true,
		autoplay: {
		  delay: 1,
		  disableOnInteraction: false,
	  },
	  breakpoints: {

		991: {
		  spaceBetween: 16,
		}
	  }
	});
	// ************partners-ticker ******
	const tickerReverse = new Swiper('.ticker-reverse ', {
	  // Optional parameters
	  // centeredSlides: true,
	  effect: 'slide',
	  slidesPerView: "auto",
	  spaceBetween: 20,
	  loop:true,
	  speed: 5000,
	  freeMode: true,
		autoplay: {
		  delay: 1,
		  pauseOnMouseEnter: true,
		  disableOnInteraction: false,
		  waitForTransition: true,
		  stopOnLastSlide: false,
		  reverseDirection: true
	  }

	});
}

if ('requestIdleCallback' in window) {
  requestIdleCallback(initSwipers);
} else {
  let swiperInitialized = false;
  window.addEventListener('scroll', function lazyInitSwiper() {
    if (!swiperInitialized && window.scrollY > 200) {
      initSwipers();
      swiperInitialized = true;
      window.removeEventListener('scroll', lazyInitSwiper);
    }
  });
}

//  *********faq********
$(document).ready(function () {
  // Show first accordion content and set correct icons
  $(".accordion-content").first().show();
  $(".accordion-header").first().find(".accordion-open-icon").show();
  $(".accordion-header").first().find(".accordion-close-icon").hide();

  // Hide open icons for all except the first
  $(".accordion-open-icon").not($(".accordion-header").first().find(".accordion-open-icon")).hide();
  $(".accordion-close-icon").not($(".accordion-header").first().find(".accordion-close-icon")).show();

  $(".accordion-header").click(function () {
    const content = $(this).next(".accordion-content");
    const openIcon = $(this).find(".accordion-open-icon");
    const closeIcon = $(this).find(".accordion-close-icon");

    if (!content.is(":visible")) {
      // Close all accordion contents and reset icons
      $(".accordion-content").slideUp();
      $(".accordion-open-icon").hide();
      $(".accordion-close-icon").show();

      // Open the clicked accordion and toggle its icons
      content.stop(true, true).slideDown();
      openIcon.show();
      closeIcon.hide();
    } else {
      // Close the clicked accordion and toggle its icons
      content.stop(true, true).slideUp();
      openIcon.hide();
      closeIcon.show();
    }
  });
});