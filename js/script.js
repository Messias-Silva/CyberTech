$(document).ready(function() {

    function carregarPagina(pagina) {
        $('#content').html('Carregando...');

        $.ajax({
            url: './pages/' + pagina,
            method: 'GET',
            success: function(data) {
                $('#content').html(data);
            },
            error: function() {
                $('#content').html('<p class="error">Erro ao carregar a página.</p>');
            }
        });
    }

    carregarPagina('home.html');

    $(".link").click(function (e){
        e.preventDefault();
        const pagina = $(this).data('page');
        carregarPagina(pagina);
    });


    $("#abrir").click(function() {
        $(".sideBar").toggleClass("active");
        $(".overlay").fadeIn();
    });
    $("#fechar").click(function() {
        $(".sideBar").removeClass("active");
        $(".overlay").fadeOut();
    });


    let drop_menu = $(".dropdown-menu");

    let ativo = $(".dropdown");

   $("#drop-toggle").click(function() {
        ativo.toggleClass("active");
        drop_menu.toggleClass("show");
    });
   

    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $(".navbar").addClass("scrolled");
            $(".nav-link").addClass("scrolled");
            $(".box-form").addClass("scrolled");
            $(".box-logo").addClass("scrolled");
            $(".logo").addClass("scrolled");
            $(".link-box").addClass("scrolled");
            $(".btn-submit").addClass("scrolled");
            $(".header").addClass("scrolled");
            $(".btn-toggle").addClass("scrolled");
            
        } else {
            $(".navbar").removeClass("scrolled");
            $(".box-form").removeClass("scrolled");
            $(".box-logo").removeClass("scrolled");
            $(".logo").removeClass("scrolled");
            $(".link-box").removeClass("scrolled");
            $(".btn-submit").removeClass("scrolled");
            $(".header").removeClass("scrolled");
            $(".nav-link").removeClass("scrolled");
            $(".btn-toggle").removeClass("scrolled");
            
        }
    });


    // $('.btn-toggle').click(function() {
    //     $('.sideBar').toggleClass('active');
    //     $('.overlay').fadeIn();
    // });

    // $('.overlay').click(function() {
    //     $('.sideBar').removeClass('active');
    //     $(this).fadeOut();
    // });

    // const btn_drop = $('#drop-btn');

    // btn_drop.click(function() {
    //     $(this).toggleClass('active_drop');
    //     $("display").addClass('activo');
    // });
    
    $("#btn-login-open").on('click', function (e){
        e.preventDefault();
        $('#loginModal').addClass('active-modal');
    });

    $(".close-login").on('click', function () {
        $('#loginModal').removeClass('active-modal')
    })
});