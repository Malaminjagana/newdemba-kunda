(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner(0);
    
    
    // Initiate the wowjs
    new WOW().init();


    // Fixed Navbar
    $(window).scroll(function () {
        if ($(window).width() < 992) {
            if ($(this).scrollTop() > 45) {
                $('.fixed-top').addClass('bg-white shadow');
            } else {
                $('.fixed-top').removeClass('bg-white shadow');
            }
        } else {
            if ($(this).scrollTop() > 45) {
                $('.fixed-top').addClass('bg-white shadow').css('top', -45);
            } else {
                $('.fixed-top').removeClass('bg-white shadow').css('top', 0);
            }
        }
    });
    
    
   // Back to top button
   $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
        $('.back-to-top').fadeIn('slow');
    } else {
        $('.back-to-top').fadeOut('slow');
    }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

    var villageHistoryEntries = [
        { date: '1905 / 1909', description: 'New Demba Kunda village was established in the early twentieth century.' },
        { date: '1923', description: 'Jawrou Kurubally assumed chieftaincy in the area.' },
        { date: '1926', description: 'Baba Jagana son of the founder Foday Jagana, he passed away at around 1926.' },
        { date: '1937', description: 'DIBIROU: It is located in Senegal ten (10) kilometers south east of New Demba Kunda. It was established by Kase Khore Jagana around 1937.' },
        { date: '1946', description: 'JIDDA MOUDOU: This village is located in Senegal six (6) kilometers south of New Demba Kunda. It was founded by Moudou Tunkara.' },
        { date: '1949', description: 'Marry Kaara is in Senegal. It was established by Marry Jebo. it is not considered as being outgrown from New Demba Kunda.' },
        { date: '1950', description: 'SIMBI: This village is in Senegal located twelve (12) kilometers south west of New Demba Kunda. Foday Jankeh Jagana, from Numuyel Jaganara family established it.' },
        { date: '1953', description: 'Moundo Foday Jagana son of the founder Foday Jagana died around 1953.' },
        { date: '1953', description: 'Uncle Sharif Jagana (known as Sirihi Jagana) was the first person to build a shop in the village in 1953.' },
        { date: '1966', description: 'KHOLI KHORE: It is located in the west on the road heading to Gambisara village. There is a bridge built on it around 1966 to allow people cross the stream.' },
        { date: '1968 / 1969', description: "During the tenure (Alkaloship) of Uncle Kardiggeh Jagana, the mosque was reconstructed with cement and concrete ceiling. The project was planned in 1968, but the construction ended the next year, and the mosque was inaugurated in September 1969." },
        { date: '1984 / 1986', description: "the village’s first modern Arab-Islamic School Jama’a Al-Salafiya Al-Islamiya School (The Greater School). In 1984, the construction started. The school was inaugurated around 1986." },
        { date: '1995', description: 'the village’s second Arabic School, Dar AL-Islam Al-Salafiya School was inaugurated in 1415 H corresponding to 1995.' },
        { date: '1998', description: 'Dar AL-Islam Al-Salafiya Mosque. The construction was completed in 1418H, corresponding to 1998, and the mosque was inaugurated on Friday the 24th of July 1998.' },
        { date: '1998', description: "The village’s English School was inaugurated by the former president Yahya Jammeh in 1998." },
        { date: '2003', description: 'the village’s health center was built by the expatriates in 2003.' },
        { date: '2004', description: "The village's water supply project. Pumping water started on Friday the 14th of Ramadan 1425H corresponding to the 29th of October 2004, but people were advised not to drink the water that day because it was not clean. They started using it the next day which was on Saturday the 15th of Ramadan 1425 H, corresponding to the 30th of October 2004." },
        { date: '2016 / 2017', description: "the residents decided to rebuild the mosque and expand it eastward. The project’s foundation stone was laid on Tuesday the 2nd of February 2016. The construction completed less than a year. The mosque was inaugurated on Friday the 20th of January 2017." },
        { date: '2017 / 2019', description: "Tobali Kunda Mosque (Hosan Bun Rabbah Thawab Al-Moutairy), We launched the project on Tuesday the 7th of November 2017. It was inaugurated on Friday the 19th of Jumadal’ Oulah 1440H, corresponding to the 25th of January 2019." }
    ];

    var villageLeadershipRecords = [
        { date: '1924', name: 'Foday Jagana', details: 'Ruled about 12, 15, or 19 years. He passed away around 1924.' },
        { date: '1954', name: 'Kase Khore Jagana', details: 'Ruled about 4 or 9 years. He passed away in Dibirou, 1954.' },
        { date: '1956', name: 'Kase Tugunneh Jagana', details: 'Ruled about 30 years. He passed away on Monday 26 November 1956.' },
        { date: '1986', name: 'Kardiggeh Jagana', details: 'Ruled about 30 years. He passed away on Friday 12 September 1986.' },
        { date: '2003', name: 'Sharif (Sirihi) Jagana', details: 'He ruled about 17 years, an passed away on Tuesday 16 December 2003.' },
        { date: '2003 / 2007', name: 'Bangally Sippa Jagana', details: 'He ruled about 4 years. He passed away on Wednesday evening, the 2nd of Zhul-Hijjah 1428H, corresponding to the 12th of December 2007. He assumed the role (12) days after the death of Sharif Jagana; that was on Sunday, the 5th of Zhul Qa’dah 1424 H, corresponding to the 28th of December 2003.' },
        { date: '2008 / 2020', name: 'Al-Husain (Gasamma) Jagana', details: 'He spent (13) years as head of the village. He passed away on Thursday evening, the 12th of Rabi’e Al-Awwal 1442 H, corresponding to the 29th of October 2020. He was appointed Alkalo (3) months after the death of his cousin, Bangally Sippa. His appointment was on Sunday, the 2nd of Rabi’e Al-Awwal 1429 H, corresponding to the 9th of March 2008.' },
        { date: '2020 / 2021', name: 'Al-Hasan (Tamba) Jagana', details: 'He spent (3) months as head of the village. He passed away in Dakar on Sunday, the 18th of Jumada Al-Akhira 1442 H, corresponding to the 31st of January 2021. His appointment took place two weeks after the death of his successor; that was on Thursday, the 26th Rabi’e Al-Awwal 1442H, corresponding to 12th November 2020.' },
        { date: '2021 / 2022', name: 'Baba (Sarjo) Jagana', details: 'He served as head of the village for one (1) year. He passed away in Dakar on Saturday, the 17th Rajab 1443 H, corresponding to the 19th February 2022. His appointment took place on Monday, the 16th of Sha’baan 1442 H, corresponding to the 2nd of March 2021.' },
        { date: '2022 / 2026', name: 'Marry Jagana', details: 'He ruled for 4 year. He died in 2026. He assumed this role on Sunday, the 22nd of May 2022.' },
        { date: '2026', name: 'Kisima Khulleh Jagana', details: 'He is the current Alkalo of New Demba Kunda village. He assumed the role in 2026.' }
    ];

    function yearsInPeriod(period) {
        return period.match(/\d{4}/g).map(Number);
    }

    function entriesForMilestone(entries, year, isDecade) {
        var selectedYears = yearsInPeriod(year);

        return entries.filter(function (entry) {
            var entryYears = yearsInPeriod(entry.date);

            if (isDecade) {
                var decadeStart = selectedYears[0];
                var entryStart = Math.min.apply(Math, entryYears);
                var entryEnd = Math.max.apply(Math, entryYears);
                return entryStart < decadeStart + 10 && entryEnd >= decadeStart;
            }

            if (year.indexOf('/') !== -1) {
                return entry.date.replace(/\s/g, '') === year.replace(/\s/g, '');
            }

            return entryYears.indexOf(selectedYears[0]) !== -1;
        });
    }

    $('#timelineDetailModal').on('show.bs.modal', function (event) {
        var trigger = $(event.relatedTarget);
        var year = trigger.attr('data-timeline-record');
        var isDecade = trigger.data('timeline-decade') === true;
        var historyEntries = entriesForMilestone(villageHistoryEntries, year, isDecade);
        var leadershipRecords = entriesForMilestone(villageLeadershipRecords, year, isDecade);

        $('#timelineModalYear').text(trigger.text().trim());
        $('#timelineModalDescription').text(historyEntries.length
            ? historyEntries.map(function (entry) {
                return entry.date + '\n' + entry.description;
            }).join('\n\n')
            : 'No village-history entry in the supplied document is dated in this period.');
        $('#timelineModalHistoricalAudio').text('[ AUDIO – HISTORICAL AUDIO COMING SOON ]');
        $('#timelineModalImage').text('[ HISTORICAL IMAGE COMING SOON ]');
        $('#timelineModalVideo').text('[ HISTORICAL VIDEO COMING SOON ]');
        $('#timelineModalAudio').text('[  HISTORICAL AUDIO COMING SOON ]');
        if (year === '1905/1909') {
            $('#timelineModalImage').empty().append($('<img>', {
                src: 'img/sambu-jagana.web.jpeg',
                alt: 'Historical image for ' + year,
                class: 'img-fluid'
            }));
        }

        var leadershipSection = document.getElementById('timelineLeadershipSection');
        var leadershipList = document.getElementById('timelineModalLeadership');
        leadershipList.textContent = '';
        leadershipSection.hidden = leadershipRecords.length === 0;
        leadershipRecords.forEach(function (record) {
            var item = document.createElement('li');
            var name = document.createElement('strong');
            var details = document.createElement('p');

            name.textContent = record.date + ' - ' + record.name;
            details.className = 'mb-3';
            details.textContent = record.details;
            item.appendChild(name);
            item.appendChild(details);
            leadershipList.appendChild(item);
        });
    });

    function drawTimelineSnake() {
        var timeline = document.querySelector('.village-timeline');
        var path = timeline && timeline.querySelector('.timeline-snake path');

        if (!timeline || !path) {
            return;
        }

        var timelineBox = timeline.getBoundingClientRect();
        var points = Array.prototype.map.call(timeline.querySelectorAll('.timeline-point'), function (point) {
            var pointBox = point.getBoundingClientRect();
            return {
                x: pointBox.left - timelineBox.left + (pointBox.width / 2),
                y: pointBox.top - timelineBox.top + (pointBox.height / 2)
            };
        });

        if (points.length < 2) {
            return;
        }

        var commands = ['M ' + points[0].x + ' ' + points[0].y];
        for (var index = 1; index < points.length; index += 1) {
            var previousPoint = points[index - 1];
            var currentPoint = points[index];
            var controlY = (previousPoint.y + currentPoint.y) / 2;
            commands.push('C ' + previousPoint.x + ' ' + controlY + ', ' + currentPoint.x + ' ' + controlY + ', ' + currentPoint.x + ' ' + currentPoint.y);
        }

        path.setAttribute('d', commands.join(' '));
        path.closest('svg').setAttribute('viewBox', '0 0 ' + timelineBox.width + ' ' + timelineBox.height);
    }

    drawTimelineSnake();
    $(window).on('resize', drawTimelineSnake);


    // Testimonial carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            768:{
                items:1
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });

})(jQuery);

