
$(document).ready(function () {

    var envelope = $('#envelope');
    var bigLetter = $('#bigLetter');

    var isOpen = false;
    var busy = false;

    function open() {

        if (isOpen || busy) return;

        isOpen = true;
        busy = true;

        envelope.removeClass('close').addClass('open');

        // Konvert uchadi
        setTimeout(function () {
            envelope.addClass('fly');
        }, 500);

        // Maktub chiqadi
        setTimeout(function () {
            bigLetter.stop(true, true).fadeIn(700);
            busy = false;
        }, 1200);
    }

    function close() {

        if (!isOpen || busy) return;

        busy = true;

        // Maktub yo'qoladi
        bigLetter.stop(true, true).fadeOut(500);

        // Konvert qaytadi
        setTimeout(function () {

            envelope.removeClass('fly open')
                    .addClass('close');

            isOpen = false;
            busy = false;

        }, 600);
    }

    $('#open').on('click', open);
    $('#reset').on('click', close);
    $('#letterClose').on('click', close);

    envelope.on('click', function () {
        if (!isOpen) open();
    });

});
