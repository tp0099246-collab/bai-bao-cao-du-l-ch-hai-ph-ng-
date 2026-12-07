/* =====================================================================
   Bài 7: Slideshow ảnh đơn giản
   - Mỗi ảnh là một .slide, chỉ .slide có class "active" được hiển thị (CSS)
   - Nút trước/sau và các chấm tròn để chuyển ảnh
   - Tự chuyển ảnh sau mỗi 5 giây
   ===================================================================== */
(function () {
    var box = document.getElementById("slideshow");
    if (!box) return;

    var slides = box.querySelectorAll(".slide");
    var dots = box.querySelectorAll(".dot");
    var current = 0;
    var timer;

    function show(n) {
        // Quay vòng: sau ảnh cuối là ảnh đầu và ngược lại
        current = (n + slides.length) % slides.length;
        for (var i = 0; i < slides.length; i++) {
            slides[i].classList.remove("active");
            dots[i].classList.remove("active");
        }
        slides[current].classList.add("active");
        dots[current].classList.add("active");
    }

    function restart() {
        clearInterval(timer);
        timer = setInterval(function () { show(current + 1); }, 5000);
    }

    box.querySelector(".prev").addEventListener("click", function () { show(current - 1); restart(); });
    box.querySelector(".next").addEventListener("click", function () { show(current + 1); restart(); });

    for (var i = 0; i < dots.length; i++) {
        dots[i].addEventListener("click", (function (k) {
            return function () { show(k); restart(); };
        })(i));
    }

    restart();
})();
