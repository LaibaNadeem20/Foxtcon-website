const toggleBtn = $("#menuToggleBtn");
const sidebar = $("#mobileSidebar");
const overlay = $("#sidebarOverlay");

toggleBtn.on("click", function () {
  sidebar.toggleClass("active");
  overlay.toggleClass("active");
  toggleBtn.toggleClass("active");
});

overlay.on("click", function () {
  sidebar.removeClass("active");
  overlay.removeClass("active");
  toggleBtn.removeClass("active");
});

$(window).on("scroll", function () {
  if ($(this).scrollTop() > 50) {
    $(".navbar").addClass("scrolled");
  } else {
    $(".navbar").removeClass("scrolled");
  }
});
// crousel js portion 7 js

$(document).ready(function () {
  let clickCount = 0;
  const maxClicks = 3;

  const $prevBtn = $(".slick-prev");
  const $nextBtn = $(".slick-next");

  // Disable previous on load
  $prevBtn.css({ opacity: 0.5, pointerEvents: "none" });

  $(".slick-slider").on("init", function () {
    // Also in case needed on init
    $prevBtn.css({ opacity: 0.5, pointerEvents: "none" });
  });

  $(".slick-slider").slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    autoplay: false,
    prevArrow: $prevBtn,
    nextArrow: $nextBtn,
    responsive: [
      {
        breakpoint: 1399,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1199,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  });

  // Handle next click
  $nextBtn.on("click", function () {
    clickCount++;

    // Enable previous after any forward click
    $prevBtn.css({ opacity: 1, pointerEvents: "auto" });

    if (clickCount >= maxClicks) {
      // Disable next
      $nextBtn.css({ opacity: 0.5, pointerEvents: "none" });
    }
  });

  // Handle previous click
  $prevBtn.on("click", function () {
    if (clickCount > 0) {
      clickCount--;

      // Re-enable next button
      $nextBtn.css({ opacity: 1, pointerEvents: "auto" });

      if (clickCount <= 0) {
        // Disable previous if at beginning
        $prevBtn.css({ opacity: 0.5, pointerEvents: "none" });
      }
    }
  });
});
    

// team portion js
// document.addEventListener("DOMContentLoaded", () => {
//   const buttons = document.querySelectorAll(".tabs-btn button");
//   const cards = document.querySelectorAll("[data-role]");
//   const seeMoreBtn = document.querySelector(".team-btn");
//   const extraCards = document.querySelectorAll(".extra-card");

//   // Tab filtering
//   buttons.forEach((btn) => {
//     btn.addEventListener("click", () => {
//       // Active state
//       buttons.forEach((b) => b.classList.toggle("active", b === btn));

//       const filter = btn.dataset.filter;

//       // Show/hide team cards
//       cards.forEach((card) => {
//         const match = filter === "all" || card.dataset.role === filter;
//         card.classList.toggle("d-none", !match);
//       });

//       // Hide extra cards when not on 'all' tab
//       if (filter === "all") {
//         seeMoreBtn.classList.remove("d-none");
//       } else {
//         seeMoreBtn.classList.add("d-none");
//       }

//       // Always hide extra cards and reset button label
//       extraCards.forEach((card) => card.classList.add("d-none"));
//       seeMoreBtn.textContent = "See More";
//     });
//   });

//   // Load More / Load Less toggle
//   seeMoreBtn.addEventListener("click", () => {
//     const isHidden = extraCards[0].classList.contains("d-none");
//     extraCards.forEach((card) => card.classList.toggle("d-none", !isHidden));
//     seeMoreBtn.textContent = isHidden ? "Load Less" : "See More";
//   });
// });