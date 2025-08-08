(function ($) {
    "use strict";
    jQuery(document).ready(function ($) {

        var sliderTimer = 5000; // autoplaySpeed in ms
        var $imageSlider = $('.hero-slider');
        var $progressBar = $('.slider-progress').find('span');

        // Only initialize slider if element exists
        if ($imageSlider.length && $('.hero-prev-arrow').length && $('.hero-next-arrow').length) {
            $imageSlider.slick({
                dots: false,
                arrows: true,
                infinite: true,
                speed: 300,
                slidesToShow: 1,
                slidesToScroll: 1,
                centerMode: false,
                autoplay: true,
                autoplaySpeed: sliderTimer,
                fade: true,
                pauseOnHover: false,
                prevArrow: $('.hero-prev-arrow'),
                nextArrow: $('.hero-next-arrow'),
            });

            // Start the progress bar animation if exists
            function startProgressBar() {
                if ($progressBar.length) {
                    $progressBar.removeClass('active').removeAttr('style');
                    void $progressBar[0].offsetWidth; // force reflow
                    $progressBar.css('transition-duration', (sliderTimer / 1000) + 's');
                    $progressBar.addClass('active');
                }
            }

            // Start on load
            startProgressBar();

            // Restart on every slide change
            $imageSlider.on('beforeChange', function () {
                startProgressBar();
            });
        }


        $('.product-slider').slick({
            speed: 700,
            autoplay: true,
            autoplaySpeed: 5000,
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: true,
            swipeToSlide: true,
            centerMode: false,
            focusOnSelect: false,
            pauseOnHover: false, // disable this
            arrows: false,
            dots: false,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 991,
                    settings: {
                        slidesToShow: 3
                    }
                },
                {
                    breakpoint: 800,
                    settings: {
                        slidesToShow: 2,
                    }
                },
                {
                    breakpoint: 750,
                    settings: {
                        slidesToShow: 2,
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 2,
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                    }
                }
    ]
        });

        $('.recipe-slider').slick({
            speed: 700,
            autoplay: true,
            autoplaySpeed: 5000,
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: true,
            swipeToSlide: true,
            centerMode: false,
            focusOnSelect: false,
            pauseOnHover: false, // disable this
            arrows: false,
            dots: false,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 991,
                    settings: {
                        slidesToShow: 3
                    }
                },
                {
                    breakpoint: 800,
                    settings: {
                        slidesToShow: 2,
                    }
                },
                {
                    breakpoint: 750,
                    settings: {
                        slidesToShow: 2,
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 2,
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                    }
                }
    ]
        });

        $('.social-feed-slider').slick({
            speed: 700,
            autoplay: true,
            autoplaySpeed: 5000,
            slidesToShow: 5,
            slidesToScroll: 1,
            infinite: true,
            swipeToSlide: true,
            centerMode: false,
            focusOnSelect: false,
            pauseOnHover: false, // disable this
            arrows: true,
            centerMode: true,
            prevArrow: $('.social-prev-arrow'),
            nextArrow: $('.social-next-arrow'),
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 991,
                    settings: {
                        slidesToShow: 3
                    }
                },
                {
                    breakpoint: 800,
                    settings: {
                        slidesToShow: 3,
                    }
                },
                {
                    breakpoint: 750,
                    settings: {
                        slidesToShow: 3,
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 3,
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                    }
                }
    ]
        });

        $('.product-featured-slider').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            fade: true,
            asNavFor: '.product-featured-slider-nav'
        });
        $('.product-featured-slider-nav').slick({
            slidesToShow: 5,
            slidesToScroll: 1,
            asNavFor: '.product-featured-slider',
            dots: false,
            arrows: false,
            focusOnSelect: true,
            responsive: [

                {
                    breakpoint: 800,
                    settings: {
                        slidesToShow: 3,
                    }
                },
                {
                    breakpoint: 750,
                    settings: {
                        slidesToShow: 3,
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 3,
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 3,
                    }
                }
    ]
        });


        $('.shuffle-slider-text').slick({
            speed: 700,
            autoplay: true,
            autoplaySpeed: 5000,
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: true,
            swipeToSlide: true,
            centerMode: false,
            focusOnSelect: false,
            pauseOnHover: false, // disable this
            arrows: true,
            fade: true,
            prevArrow: $('.shuffle-prev-arrow'),
            nextArrow: $('.shuffle-next-arrow'),
        });


        $('.foodies-slider').each(function (index) {
            const $slider = $(this);

            // Create unique arrow container for this slider
            const $arrowContainer = $slider.closest('.foodies-wrapper').find('.foodies-arrows');

            $slider.slick({
                speed: 700,
                autoplay: true,
                autoplaySpeed: 5000,
                slidesToShow: 1,
                slidesToScroll: 1,
                infinite: true,
                swipeToSlide: true,
                centerMode: false,
                focusOnSelect: false,
                pauseOnHover: false,
                arrows: true,
                prevArrow: `<button class='slick-prev slick-arrow' type='button'><svg xmlns='http://www.w3.org/2000/svg' width='41' height='40' viewBox='0 0 41 40' fill='none'> <g clip-path='url(#clip0_604_6426)'> <path d='M20.5 0C24.4556 0 28.3224 1.17298 31.6114 3.37061C34.9004 5.56824 37.4638 8.69181 38.9776 12.3463C40.4913 16.0009 40.8874 20.0222 40.1157 23.9018C39.344 27.7814 37.4392 31.3451 34.6421 34.1421C31.8451 36.9392 28.2814 38.844 24.4018 39.6157C20.5222 40.3874 16.5008 39.9913 12.8463 38.4776C9.1918 36.9638 6.06823 34.4004 3.8706 31.1114C1.67297 27.8224 0.499992 23.9556 0.499992 20C0.499992 14.6957 2.60713 9.60859 6.35786 5.85786C10.1086 2.10714 15.1957 0 20.5 0ZM9.98332 21.2L19.1667 30.9C19.4782 31.2054 19.8971 31.3764 20.3333 31.3764C20.7696 31.3764 21.1884 31.2054 21.5 30.9L21.9833 30.4167C22.2831 30.0856 22.4492 29.655 22.4492 29.2083C22.4492 28.7617 22.2831 28.331 21.9833 28L18.15 23.7C17.5333 23.0167 17.7833 22.4667 18.7 22.4667H29.6167C30.0587 22.4667 30.4826 22.2911 30.7952 21.9785C31.1077 21.666 31.2833 21.242 31.2833 20.8V19.1333C31.2833 18.6913 31.1077 18.2674 30.7952 17.9548C30.4826 17.6423 30.0587 17.4667 29.6167 17.4667H18.8333C17.9167 17.4667 17.6833 16.9167 18.3 16.25L22.1667 11.9667C22.4737 11.6392 22.6445 11.2072 22.6445 10.7583C22.6445 10.3095 22.4737 9.87745 22.1667 9.55L21.6833 9.06667C21.3711 8.75625 20.9486 8.58201 20.5083 8.58201C20.068 8.58201 19.6456 8.75625 19.3333 9.06667L9.98332 18.7833C9.67258 19.1089 9.4992 19.5416 9.4992 19.9917C9.4992 20.4417 9.67258 20.8745 9.98332 21.2Z' fill='#75BB59'/> </g> <defs> <clipPath id='clip0_604_6426'> <rect width='40' height='40' fill='white' transform='matrix(-1 0 0 1 40.5 0)'/> </clipPath> </defs> </svg><span>Prev</span></button>`,
                nextArrow: `<button class='slick-next slick-arrow' type='button'><svg xmlns='http://www.w3.org/2000/svg' width='41' height='40' viewBox='0 0 41 40' fill='none'> <g clip-path='url(#clip0_604_6428)'> <path d='M20.5 0C16.5444 0 12.6776 1.17298 9.3886 3.37061C6.09962 5.56824 3.53617 8.69181 2.02242 12.3463C0.508666 16.0009 0.112599 20.0222 0.884303 23.9018C1.65601 27.7814 3.56082 31.3451 6.35787 34.1421C9.15492 36.9392 12.7186 38.844 16.5982 39.6157C20.4778 40.3874 24.4992 39.9913 28.1537 38.4776C31.8082 36.9638 34.9318 34.4004 37.1294 31.1114C39.327 27.8224 40.5 23.9556 40.5 20C40.5 14.6957 38.3929 9.60859 34.6421 5.85786C30.8914 2.10714 25.8043 0 20.5 0ZM31.0167 21.2L21.8333 30.9C21.5218 31.2054 21.1029 31.3764 20.6667 31.3764C20.2304 31.3764 19.8116 31.2054 19.5 30.9L19.0167 30.4167C18.7169 30.0856 18.5508 29.655 18.5508 29.2083C18.5508 28.7617 18.7169 28.331 19.0167 28L22.85 23.7C23.4667 23.0167 23.2167 22.4667 22.3 22.4667H11.3833C10.9413 22.4667 10.5174 22.2911 10.2048 21.9785C9.89227 21.666 9.71667 21.242 9.71667 20.8V19.1333C9.71667 18.6913 9.89227 18.2674 10.2048 17.9548C10.5174 17.6423 10.9413 17.4667 11.3833 17.4667H22.1667C23.0833 17.4667 23.3167 16.9167 22.7 16.25L18.8333 11.9667C18.5263 11.6392 18.3555 11.2072 18.3555 10.7583C18.3555 10.3095 18.5263 9.87745 18.8333 9.55L19.3167 9.06667C19.6289 8.75625 20.0514 8.58201 20.4917 8.58201C20.932 8.58201 21.3544 8.75625 21.6667 9.06667L31.0167 18.7833C31.3274 19.1089 31.5008 19.5416 31.5008 19.9917C31.5008 20.4417 31.3274 20.8745 31.0167 21.2Z' fill='#75BB59'/> </g> <defs> <clipPath id='clip0_604_6428'> <rect width='40' height='40' fill='white' transform='translate(0.5)'/> </clipPath> </defs> </svg><span>Next</span></button>`,
                appendArrows: $arrowContainer
            });
        });



        $('.banner_form select').each(function () {
            var $this = $(this),
                numberOfOptions = $(this).children('option').length;

            $this.addClass('select-hidden');
            $this.wrap('<div class="select"></div>');
            $this.after('<div class="select-styled"></div>');

            var $styledSelect = $this.next('div.select-styled');
            $styledSelect.text($this.children('option').eq(0).text());

            var $list = $('<ul />', {
                'class': 'select-options'
            }).insertAfter($styledSelect);

            for (var i = 0; i < numberOfOptions; i++) {
                $('<li />', {
                    text: $this.children('option').eq(i).text(),
                    rel: $this.children('option').eq(i).val()
                }).appendTo($list);
            }

            var $listItems = $list.children('li');

            $styledSelect.click(function (e) {
                e.stopPropagation();
                $('div.select-styled.active').not(this).each(function () {
                    $(this).removeClass('active').next('ul.select-options').hide();
                });
                $(this).toggleClass('active').next('ul.select-options').toggle();
                $(this).addClass('iss');
            });

            $listItems.click(function (e) {
                e.stopPropagation();
                $styledSelect.text($(this).text()).removeClass('active');
                $this.val($(this).attr('rel'));
                $list.hide();
            });

            $(document).click(function () {
                $styledSelect.removeClass('active');
                $list.hide();
            });
        })


        $(document).ready(function () {
            $(".menu-item-has-children").prepend("<span></span>");
        });
        $(document).on('click', '.menu-item-has-children > span', function (event) {
            $(this).parent().find("ul").toggleClass("active");
            $(this).parent().toggleClass("active");
        });

        $(".mainmenu ul li:has(ul)").addClass("has-submenu");
        $(".mainmenu ul li:has(ul)").addClass("small-submenu");
        $(".mainmenu ul li ul").addClass("sub-menu");
        $(".mainmenu ul.dropdown li").hover(function () {
            $(this).addClass("hover");
        }, function () {
            $(this).removeClass("hover");
        });
        var $menu = $("#menu"),
            $menulink = $("#menu-toggle"),
            $header = $(".header-area"),
            $searchTrigger = $(".searchToggle"),
            $menuTriggercont = $("#menu_handler"),
            $menuTrigger = $(".has-submenu > span"),
            $megamenuTrigger = $(".megamenu > li > span");
        $menulink.click(function (e) {
            $menulink.toggleClass("active");
            $menu.toggleClass("active");
            $menuTriggercont.toggleClass("active");
            $header.toggleClass("active");
        });

        $menuTrigger.click(function (e) {
            e.preventDefault();
            var t = $(this).next();
            t.toggleClass("active");
            t.toggleClass("active").next("ul").toggleClass("active");
            t.toggleClass("active").next(".megamenu-holder").toggleClass("active");
        });

        $megamenuTrigger.click(function (e) {
            e.preventDefault();
            var t = $(this).next();
            t.toggleClass("active").next(".mega-submenu").toggleClass("active");
        });

        $searchTrigger.click(function (e) {
            $menulink.removeClass("active");
            $menu.removeClass("active");

            $menuTriggercont.removeClass("active");
        });

        $(".mainmenu ul li:has(ul)");




    });


    window.addEventListener('load', () => {
        const grid = document.querySelector('.masonry-grid');

        if (grid) {
            new Masonry(grid, {
                itemSelector: '.masonry-item',
                columnWidth: '.masonry-sizer',
                gutter: 20,
                percentPosition: true
            });
        }
    });


}(jQuery));

const slides = Array.from(document.querySelectorAll('.shuffle-slider-image .slide'));
let currentIndex = 0;

function updateSlides() {
    slides.forEach((slide, i) => {
        const relativeIndex = (i - currentIndex + slides.length) % slides.length;

        // Highest zIndex on current (top)
        const zIndex = slides.length - relativeIndex; // 3, 2, 1...

        // More z-index = more translate
        const offset = zIndex * 30;

        slide.style.zIndex = zIndex;
        slide.style.transform = `translate(${offset}px, ${offset}px)`;
    });
}
document.querySelector('.shuffle-next-arrow').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlides();
});

document.querySelector('.shuffle-prev-arrow').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlides();
});

// Initial setup
updateSlides();


document.getElementById('cuts').addEventListener('change', function () {
    console.log('Selected Cut:', this.value);
});

document.getElementById('meals').addEventListener('change', function () {
    console.log('Selected Meal:', this.value);
});
