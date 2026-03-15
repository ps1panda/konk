



$(function() {

    if (location.hash == '#fromfb') {
        window.location.href = 'http://comedy-woman.tnt-online.ru/';
    } else {}
    var arrTitles = [],
        arrText = [],
        arrVideo = [],
        arrAns = [],
        arrAnsVideo = [],
        arrRight = [],
        arrAll = [];
    var incQuest = 0,
        countR = 0,
        countRight = 0,
        timer = 4;




    $.getJSON('./test.json', function(dt) {
        for (var i = 0; i < dt.q.length; i++) {
            arrAll.push(dt.q[i])
            arrTitles.push(dt.q[i].title)
            arrVideo.push(dt.q[i].video)
            arrText.push(dt.q[i].text)
            arrAns.push(dt.q[i].ans)
            arrRight.push(dt.q[i].right)
            arrAnsVideo.push(dt.q[i].ansvideo)
        }

    });
    var addTitle = function() {
        $('.quest-title p').html(arrAll[incQuest].title)
    }
    var addVideo = function() {
        $('#questVideo').attr('src', './video/' + arrAll[incQuest].video + '.mp4')
        $('#ansVideo').attr('src', './video/' + arrAll[incQuest].ansvideo + '.mp4')
        $('#questVideo')[0].play();
        $('#questVideo')[0].pause();
        $('#ansVideo')[0].play();
        $('#ansVideo')[0].pause();

    }
    var addAns = function() {

        $('body').find('label').each(function(e) {
            $(this).html(arrAll[incQuest].ans[e].a).prop('checked', false);
        })
    }
    var changeOpacity = function(elem, num) {
        $(elem).animate({ opacity: num }, 500)
    }

    var start = function() {
        addTitle();
        addVideo();
        addAns();
        $('label').css('pointer-events', 'auto')
        $('label').removeClass('none-active')
        timer = 4;
        $('body').find('label').each(function(e) {
            $(this).prev().prop('checked', false);
        })

        setTimeout(function() {
            $('.count-quest span').html(incQuest + 1)
            $('#questVideo')[0].play();


            var vid = document.getElementById("questVideo")
            vid.addEventListener("timeupdate", updateProgressBar, false);

            function updateProgressBar() {
                var progressBar = document.getElementById('progress-bar');
                var percentage = Math.floor((100 / vid.duration) *
                    vid.currentTime);

                progressBar.value = percentage;
                $('.fake-progress').css('width', percentage + "%")
            }

            $('#questVideo').on('ended', function() {
                $(this).addClass('stoped')
            })
            var myInt = setInterval(function() {

                if ($('#questVideo').hasClass('stoped')) {

                    if ($('html').hasClass('tablet landscape')) {

                        $('.quest-video').css({ 'height': '24vh', 'bottom': $('.quest-answer').scrollTop() - 200 + $('.quest-answer .cc-logo').height() + parseInt($('.quest-answer .cc-logo').css('margin-bottom')) })
                    }
                    if ($('html').hasClass('tablet portrait')) {

                        $('.quest-video').css({ 'height': '24vh', 'bottom': $('.quest-answer').scrollTop() - 50 + $('.quest-answer .cc-logo').height() + parseInt($('.quest-answer .cc-logo').css('margin-bottom')) })
                    }
                    $(window).on("orientationchange", function(event) {

                        if ($('html').hasClass('tablet landscape')) {

                            $('.quest-video').css({ 'height': '24vh', 'bottom': $('.quest-answer').scrollTop() - 200 + $('.quest-answer .cc-logo').height() + parseInt($('.quest-answer .cc-logo').css('margin-bottom')) })
                        } else {

                            $('.quest-video').css({ 'height': '24vh', 'bottom': $('.quest-answer').scrollTop() - 50 + $('.quest-answer .cc-logo').height() + parseInt($('.quest-answer .cc-logo').css('margin-bottom')) })
                        }
                    });
                }
            }, 100)



            if ($(window).width() > 980 && !$('html').hasClass('tablet')) {
                $('.fake-progress2').css('display', 'none');
                $('.quest-title').animate({ left: '-100vw' }, 500);
                $('.quest-video').css('width', '100vw').addClass('fullscreen')
                $('.fake-progress').css('display', 'block');
                changeOpacity('.quest-video-pereb', 0);
                $('#questVideo').on('ended', function() {
                    $('.quest-video').css({ 'width': '74vw', 'right': '26vw' }).removeClass('fullscreen')
                    $('.quest-answer').css({ 'right': '0px', 'display': 'block' })
                    changeOpacity('.quest-video-pereb', 0.6)
                    $('.repeat').css('display', 'block')
                    $('.quest-title').css({ 'left': '-100vw', 'opacity': '0' })
                    $('.fake-progress').css('display', 'none');
                })
            } else {
                $('.quest-title').css('top', '-100%');
                $('.quest-video').css('height', "100%");
                changeOpacity('.quest-video-pereb', 0);
                $('#questVideo')[0].play();
                $('#questVideo').on('ended', function() {
                    $('.repeat').css('display', 'block')
                    changeOpacity('.quest-video-pereb', 0.6)
                    $('.quest-answer').css('display', 'block')

                    if ($(window).width() > 760) {
                        $('.quest-video').css({ 'height': '24vh', 'bottom': $('.quest-answer').scrollTop() - 50 + $('.quest-answer .cc-logo').height() + parseInt($('.quest-answer .cc-logo').css('margin-bottom')) })
                    } else if ($(window).width() > 410) {
                        $('.quest-video').css({ 'height': '24vh', 'bottom': $('.quest-answer').scrollTop() + 70 + $('.quest-answer .cc-logo').height() + parseInt($('.quest-answer .cc-logo').css('margin-bottom')) })
                    } else {
                        $('.quest-video').css({ 'height': '24vh', 'bottom': $('.quest-answer').scrollTop() + 50 + $('.quest-answer .cc-logo').height() + parseInt($('.quest-answer .cc-logo').css('margin-bottom')) })
                    }

                })
                $('.quest-answer').scroll(function() {
                    if ($(window).width() > 760) {
                        $('.quest-video').css({ 'height': '24vh', 'bottom': $('.quest-answer').scrollTop() - 50 + $('.quest-answer .cc-logo').height() + parseInt($('.quest-answer .cc-logo').css('margin-bottom')) })
                    } else if ($(window).width() > 410) {
                        $('.quest-video').css({ 'height': '24vh', 'bottom': $('.quest-answer').scrollTop() + 70 + $('.quest-answer .cc-logo').height() + parseInt($('.quest-answer .cc-logo').css('margin-bottom')) })
                    } else {
                        $('.quest-video').css({ 'height': '24vh', 'bottom': $('.quest-answer').scrollTop() + 50 + $('.quest-answer .cc-logo').height() + parseInt($('.quest-answer .cc-logo').css('margin-bottom')) })
                    }
                })
            }


        }, 3100);

    }
    $('.repeat').click(function() {
        changeOpacity('.quest-video-pereb', 0);
        $('.quest-video video')[0].play();
        $(this).css('display', 'none')

    })
    $('#test').on('click', '#start', function() {

        addTitle();
        addVideo();
        addAns();
        setInterval(function() {
            if (timer > 0) {
                timer--;
                $('.timer').html(timer)
            } else {}
        }, 1000)

        $('.main-test').css('display', 'block');
        $('.start-test').css('display', 'none');
        if ($(window).width() > 980 && !$('html').hasClass('tablet')) {
            changeOpacity('.quest-title', 1)
            $('.quest-title').animate({ left: '0vw' }, 500);
            $('.quest-video').animate({ right: '0vw' }, 500);

        } else {
            $('.quest-title').animate({ top: '0vw' }, 500);
            $('.quest-video').animate({ bottom: '0vw' }, 500);
        }

        start();

    })

    $(document).on('click', 'label', function(event) {
        $('#questVideo').removeClass('stoped')
        $('label').css('pointer-events', 'none')
        $('label').addClass('none-active')
        if ($(window).width() > 980 && !$('html').hasClass('tablet')) {
            changeOpacity('.quest-video-pereb', 1);
            changeOpacity('.quest-video', 0);
            $('#ansVideo')[0].play()
            $('.quest-ans-video').css({ 'display': 'block', 'width': '74vw' })
            changeOpacity('.quest-ans-video', 1);
            $('.quest-answer').css('right', '0px')
            $('.fake-progress2').css('display', 'block')
        } else {




            setTimeout(function() {
                $('#ansVideo')[0].play()
                changeOpacity('.quest-video-pereb', 1);
                $('.quest-video').css('opacity', '0')
                changeOpacity('.quest-ans-video', 1);
                $('.quest-ans-video').css('display', 'block')
                $('.quest-answer').css('display', 'none')
            }, 1500)
        }
        //прячем ответы
        var target = $(event.target);
        console.log()
        if (target.prev().attr('value') == arrRight[incQuest]) {
            target.addClass('right').removeClass('none-active')
            countRight += 1;
        } else {
            target.addClass('wrong').removeClass('none-active')

        }
        $('.fake-progress2').css('display', 'block')

        var vid2 = document.getElementById("ansVideo")
        vid2.addEventListener("timeupdate", updateProgressBar2, false);


        function updateProgressBar2() {
            var progressBar2 = document.getElementById('progress-bar2');
            var percentage2 = Math.floor((100 / vid2.duration) *
                vid2.currentTime);

            progressBar2.value = percentage2;
            $('.fake-progress2').css('width', percentage2 + "%")
        }
        $('#ansVideo').one('ended', function() {
            timer = 4;
            var sI = setInterval(function() {
                if (timer > 0) {
                    timer--;
                    $('.timer').html(timer)
                } else {}
            }, 1000)
            clearInterval(sI);
            incQuest++;

            target.prev().prop('checked', false)



            $('label').each(function() {
                $('label').removeClass('right')
                $('label').removeClass('wrong')
            })

            if ($(window).width() > 980) {
                changeOpacity('.quest-video-pereb', .6);
                //прячем видео ответ
                changeOpacity('.quest-ans-video', 0);
                changeOpacity('.quest-video', 1);
                //возвращаем видео вопрос на место
                $('.repeat').css('display', 'none')
                $('.quest-answer').css('right', '-26vw')
                $('.quest-video').css({ 'width': '26vw', 'right': '-26vw' })
                $('.quest-ans-video').css({ 'width': '74vw', 'opacity': '0' })
                changeOpacity('.quest-title', 1)
                $('.quest-title').animate({ left: '0vw' }, 500);
                $('.quest-video').animate({ right: '0vw' }, 500);
                if ((incQuest + 1) > 6) {
                    window.location.href = 'http://comedy-woman.tnt-online.ru/rez' + countRight + '.html';
                } else {
                    start();
                }
            } else {
                changeOpacity('.quest-video-pereb', .6);
                changeOpacity('.quest-ans-video', 0);
                changeOpacity('.quest-video', 1);

                $('.repeat').css('display', 'none');
                $('.quest-video').css({ 'bottom': '0px' })
                $('.quest-title').animate({ top: '0vw' }, 500);

                if ((incQuest + 1) > 6) {
                    window.location.href = 'http://comedy-woman.tnt-online.ru/rez' + countRight + '.html';

                } else {
                    start();
                }
            }

        })
    })

})