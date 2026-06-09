$(document).ready(function(){

$("#toggleConteudo").click(function(){
    $("#conteudoExtra").slideToggle();
});

$("#modoEscuro").click(function(){
    $("body").toggleClass("dark-mode");
});


$("#contador").text($(".curso-card").length);


$("#pesquisa").keyup(function(){

    let valor = $(this).val().toLowerCase();

    $(".curso-card").filter(function(){

        $(this).toggle(
            $(this).text().toLowerCase().indexOf(valor) > -1
        );

    });

});

$("#formContato").submit(function(e){

    e.preventDefault();

    alert("Obrigado por entrar em contato!");

});

$("#topo").click(function(){

    $("html, body").animate({
        scrollTop:0
    },800);

});

$(".curso-card").hide().fadeIn(1500);

});