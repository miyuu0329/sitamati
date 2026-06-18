// ハンバーガーを押したらメニューを開く
$(".openbtn").click(function () {
    $(this).toggleClass('active');      // ハンバーガーのアニメーション
    $(".global_nav").toggleClass('active'); // メニューの表示/非表示
});

// ×ボタン or オーバーレイを押したら閉じる
$(".nav_close, .nav_overlay").click(function () {
    $(".openbtn").removeClass('active');
    $(".global_nav").removeClass('active');
});

$(function () {
    const header = $("#header");

    $(window).on("scroll", function () {
        const fv = $(".fv");

        // FV があるページ → その高さを使う
        let trigger;
        if (fv.length > 0) {
            trigger = fv.outerHeight() * 0.6;
        } else {
            // FV がないページ → 固定値で自然に出す
            trigger = 300;
        }

        if ($(this).scrollTop() > trigger) {
            header.addClass("show");
        } else {
            header.removeClass("show");
        }
    });
});


const pageTop = document.getElementById("page_top");

window.addEventListener("scroll", () => {
    if (window.scrollY > window.innerHeight * 0.6) {
        pageTop.classList.add("show");
    } else {
        pageTop.classList.remove("show");
    }
});

pageTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


window.addEventListener('DOMContentLoaded', () => {

    const ending = document.querySelector('.ending_ja');
    if (!ending) return; // ← これを入れるとエラー消える

    window.addEventListener('scroll', () => {

        const trigger = ending.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (trigger < windowHeight - 100) {
            ending.classList.add('show');
            setTimeout(() => {

                document.querySelector('.ending_en').classList.add('show');

            }, 2200);
        }

    });

});