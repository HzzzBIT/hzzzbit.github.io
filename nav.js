$(document).ready(function () {
    $('#show-selected').click(function () {
        $('.papers-container').removeClass('papers-by-date');
        $('.papers-container').removeClass('book-chapters');
        $('.papers-container').addClass('papers-selected');
    });

    $('#show-by-date').click(function () {
        $('.papers-container').removeClass('papers-selected');
        $('.papers-container').removeClass('book-chapters');
        $('.papers-container').addClass('papers-by-date');
    });

    $('#book-chapters').click(function () {
        $('.papers-container').removeClass('papers-selected');
        $('.papers-container').removeClass('papers-by-date');
        $('.papers-container').addClass('book-chapters');
    });

    $('.papers-container').addClass('papers-selected');




    // ---------- main page navigation ------------
    var homePage = "./index.html"
    // home
    $("#home-nav").click(function () {
        window.location.href=homePage
    });
    // news
    $("#news-nav").click(function () {
        document.querySelector("#news").scrollIntoView({
            block: "center",
            behavior: "smooth"
        })
        // window.location.href='./publication.html'
    });
    // publications
    $("#publication-nav").click(function () {
        document.querySelector("#publication").scrollIntoView({
            block: "center",
            behavior: "smooth"
        })
    });
    // awards
    $("#award-nav").click(function () {
        document.querySelector("#award").scrollIntoView({
            block: "center",
            behavior: "smooth"
        })
    });
    // talks
    $("#talk-nav").click(function () {
        document.querySelector("#talk").scrollIntoView({
            block: "center",
            behavior: "smooth"
        })
    });

    // students
    // $("#student-nav").click(function () {
    //     // document.querySelector("#student").scrollIntoView({
    //     //     block: "center",
    //     //     behavior: "smooth"
    //     // });
    //     window.location.href="./team.html"
    //     // window.open("./team.html")
    // });

    // teaching
    $("#teaching-nav").click(function () {
        document.querySelector("#teaching").scrollIntoView({
            block: "center",
            behavior: "smooth"
        })
    });
    // more
    $("#more-nav").click(function () {
        document.querySelector("#more").scrollIntoView({
            block: "center",
            behavior: "smooth"
        })
    });
    // vacany
    $("#vacancy-nav").click(function () {
        window.location.href="./vacancy.html"
    });

    // ------------------------ other pages ------------------------

    $("#news-nav-1").click(function () {
        window.location.href = homePage + "#news"
    });

    $("#publication-nav-1").click(function () {
        window.location.href = homePage + "#publication"
    });

    $("#teaching-nav-1").click(function () {
        window.location.href = homePage + "#teaching"
    });

    $("#more-nav-1").click(function () {
        window.location.href = homePage + "#more"
    });    


    // ----------------------- links ----------------------------
    $(".link-page").click(function () {
        window.location.href = "./misc.html"
    });    

});
