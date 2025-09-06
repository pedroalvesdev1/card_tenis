$(".coresProduto span").click(function () {
    $(".coresProduto span").removeClass("active");
    $(this).addClass("active");
    $("body").css("background", $(this).attr("data-color"));
    $(".precoProduto").css("color", $(this).attr("data-color"));
    $(".imagemProduto").css("background-image", "url(" + $(this).attr("data-pic") + ")");
});