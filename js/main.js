// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
let header = document.getElementById("header");
const quickLinks = document.getElementById("quickLinks");
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
  header.classList.toggle("active");
  quickLinks.classList.toggle("active");
};
window.onclick = function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
    header.classList.remove("active");
    quickLinks.classList.remove("active");
  }
};
// menu end

// scroll start
function scrollFunc() {
  if (window.pageYOffset >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end
// // faq start
// const tabBtn = document.querySelectorAll(".tabBtn");
// const tabEvent = document.querySelectorAll(".tabEvent");
// tabBtn.forEach((e) => {
//   onTabClick(tabBtn, tabEvent, e);
// });
// function onTabClick(tabBtns, tabItems, item) {
//   item.addEventListener("click", function (e) {
//     let currentBtn = item;
//     let tabId = currentBtn.getAttribute("data-tab");
//     let currentTab = document.querySelector(tabId);
//     if (currentBtn.classList.contains("active")) {
//       console.log("now active");
//       const faq = currentBtn.parentElement.querySelector(".tabEvent");
//       if (faq) {
//         faq.classList.remove("active");
//         currentBtn.classList.remove("active");
//       }
//     } else if (!currentBtn.classList.contains("active")) {
//       tabBtns.forEach(function (item) {
//         item.classList.remove("active");
//       });

//       tabItems.forEach(function (item) {
//         item.classList.remove("active");
//       });
//       currentBtn.classList.add("active");
//       currentTab.classList.add("active");
//     }
//   });
// }
// // faq end
// modal start
const closeBtns = document.querySelectorAll(".modallClose").forEach((e) => {
  e.addEventListener("click", function (x) {
    var ModalId = x.target.dataset.modal;
    document.querySelector("#" + ModalId).classList.remove("active");
    document.body.classList.remove("active");
  });
});
const modallBtn = document.querySelectorAll(".modallBtn");
const modallItems = document.querySelectorAll(".modall");
modallBtn.forEach((e) => {
  onTabClick(modallBtn, modallItems, e);
});
function onTabClick(modallBtns, modallItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (e.srcElement.classList.contains("active")) {
      e.srcElement.classList.remove("active");
    } else if (!currentBtn.classList.contains("active")) {
      modallBtns.forEach(function (item) {
        item.classList.remove("active");
      });
      modallItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentTab.classList.add("active");
      document.body.classList.add("active");
    }
  });

  window.addEventListener("click", (event) => {
    modallItems.forEach((black) => {
      if (black == event.target) {
        black.classList.remove("active");
        document.body.classList.remove("active");
      }
    });
  });
}
// modal end

// sliders
$(function () {
  $(".col4-news__slider").slick({
    infinite: false,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    speed: 600,
    responsive: [
      {
        breakpoint: 1380,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 930,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 650,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
$(function () {
  $(".carousel-gallery__slider").slick({
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    dots: true,
    centerMode: true,
    focusOnSelect: true,
    dotsClass: "custom_paging",
    customPaging: function (slider, i) {
      return i + 1 + " " + "VON" + " " + slider.slideCount;
    },
    speed: 600,
  });
});
$(function () {
  $(".carousel-gallery__swiper").slick({
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    dots: false,
    speed: 600,
    asNavFor: ".carousel-gallery__slider",
    focusOnSelect: true,
    draggable: false,
    variableWidth: true,
  });
});
$(function () {
  $(".col4-interview__slider").slick({
    infinite: false,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    speed: 600,
    responsive: [
      {
        breakpoint: 1380,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 930,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 650,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });

  const $modalSlider = $(".col2-meet__slider").slick({
    infinite: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: $(".col2-meet__buttons .prev"),
    nextArrow: $(".col2-meet__buttons .next"),
    dots: false,
    fade: true,
  });

  $(".col4-interviewItem .modallBtn").on("click", function () {
    const slideIndex = $(this).closest(".col4-interviewItem").index();
    $modalSlider.slick("slickGoTo", slideIndex);
  });
});
$(".col1-article__slider").each(function (index, element) {
  let $slickElement = $(element);
  $slickElement.slick({
    infinite: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: $slickElement.next().find(".prev"),
    nextArrow: $slickElement.next().find(".next"),
    dots: false,
    fade: true,
  });
});

// video start
const playBtn = document.getElementById("videoPlay");
if (playBtn) {
  const banner = document.getElementById("banner");
  const video = document.getElementById("video");
  playBtn.addEventListener("click", function () {
    if (video.paused == true) {
      video.play();
      playBtn.classList.toggle("active");
      banner.classList.toggle("active");
    } else {
      video.pause();
      playBtn.classList.remove("active");
      banner.classList.remove("active");
    }
  });
  video.onclick = function () {
    if (video.paused == true) {
      video.play();
      playBtn.classList.toggle("active");
      banner.classList.toggle("active");
    } else {
      video.pause();
      playBtn.classList.remove("active");
      banner.classList.remove("active");
    }
  };
}
// video end

// counter start
const counter = (EL) => {
  const duration = 700;
  const start = parseInt(EL.textContent, 10);
  const end = parseInt(EL.dataset.counter, 10);
  if (start === end) return;

  const range = end - start;
  let curr = start;

  const timeStart = Date.now();
  const loop = () => {
    let elaps = Date.now() - timeStart;
    if (elaps > duration) elaps = duration;
    const frac = elaps / duration;
    const step = frac * range;
    curr = start + step;
    EL.textContent = Math.trunc(curr);
    if (elaps < duration) requestAnimationFrame(loop);
  };

  requestAnimationFrame(loop);
};

let numbers = document.getElementById("numbers");
if (numbers) {
  function scrollCount() {
    if (
      window.pageYOffset + document.documentElement.clientHeight - 100 >=
      numbers.offsetTop
    ) {
      document.querySelectorAll("[data-counter]").forEach(counter);
    }
  }
  window.onscroll = function () {
    scrollCount();
  };
  scrollCount();
}
// counter end

const mentorTabs = document.getElementById("mentorTabs");
if (mentorTabs) {
  document.addEventListener("DOMContentLoaded", function () {
    const tabButtons = document.querySelectorAll(".col1-mentor__tabs button");
    const tabContents = document.querySelectorAll(".col1-mentor__content");
    tabButtons.forEach((button) => {
      button.addEventListener("click", function () {
        tabButtons.forEach((btn) => btn.classList.remove("active"));
        tabContents.forEach((content) => content.classList.remove("active"));
        this.classList.add("active");
        const tabIndex = Array.from(tabButtons).indexOf(this);
        tabContents[tabIndex].classList.add("active");
      });
    });
    if (!document.querySelector(".col1-mentor__tabs .active")) {
      tabButtons[0].classList.add("active");
      tabContents[0].classList.add("active");
    }
  });
}
const modal = document.getElementById("modal-1");
if (modal) {
  const scrollToTopButton = modal
    ? modal.querySelector(".modall__inner-top")
    : null;
  const modalInner = modal ? modal.querySelector(".modall__inner") : null;

  if (scrollToTopButton && modalInner) {
    scrollToTopButton.addEventListener("click", (event) => {
      modal.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
}
