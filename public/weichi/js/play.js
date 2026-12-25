$(function() {
    function ga() {
        $("#caution").remove();
        n.length = 0;
        k.length = 0;
        I = H = Q = J = ba = ca = A = g = void 0;
        U = x = "";
        V = v = ha = void 0;
        K = 3E4;
        w = 0;
        location.href.match(/seven\.html/) ? (t(7), B()) : location.href.match(/(onecolor|blindfold)\.html/) ? (m = ["9", "11", "13", "15", "19"], C("Board Size"), $("#choice-9").css({
            left: "22px",
            top: "238px"
        }).on(b, function() {
            t(9);
            m = ["1", "2", "3", "4", "5"];
            C("Level");
            $("#choice-1").css({
                left: "22px",
                top: "238px"
            }).on(b, function() {
                g = 1;
                d()
            });
            $("#choice-2").css({
                left: "188px",
                top: "238px"
            }).on(b, function() {
                g =
                    2;
                d()
            });
            $("#choice-3").css({
                left: "354px",
                top: "238px"
            }).on(b, function() {
                g = 3;
                d()
            });
            $("#choice-4").css({
                left: "520px",
                top: "238px"
            }).on(b, function() {
                g = 4;
                d()
            });
            $("#choice-5").css({
                left: "22px",
                top: "404px"
            }).on(b, function() {
                g = 5;
                d()
            })
        }), $("#choice-11").css({
            left: "188px",
            top: "238px"
        }).on(b, function() {
            t(11);
            m = ["1", "2", "3", "4"];
            C("Level");
            $("#choice-1").css({
                left: "22px",
                top: "321px"
            }).on(b, function() {
                g = 1;
                d()
            });
            $("#choice-2").css({
                left: "188px",
                top: "321px"
            }).on(b, function() {
                g = 2;
                d()
            });
            $("#choice-3").css({
                left: "354px",
                top: "321px"
            }).on(b, function() {
                g = 3;
                d()
            });
            $("#choice-4").css({
                left: "520px",
                top: "321px"
            }).on(b, function() {
                g = 4;
                d()
            })
        }), $("#choice-13").css({
            left: "354px",
            top: "238px"
        }).on(b, function() {
            t(13);
            m = ["1", "2", "3", "4"];
            C("Level");
            $("#choice-1").css({
                left: "22px",
                top: "321px"
            }).on(b, function() {
                g = 1;
                d()
            });
            $("#choice-2").css({
                left: "188px",
                top: "321px"
            }).on(b, function() {
                g = 2;
                d()
            });
            $("#choice-3").css({
                left: "354px",
                top: "321px"
            }).on(b, function() {
                g = 3;
                d()
            });
            $("#choice-4").css({
                left: "520px",
                top: "321px"
            }).on(b, function() {
                g = 4;
                d()
            })
        }), $("#choice-15").css({
            left: "520px",
            top: "238px"
        }).on(b, function() {
            t(15);
            d()
        }), $("#choice-19").css({
            left: "22px",
            top: "404px"
        }).on(b, function() {
            t(19);
            d()
        })) : location.href.match(/jungo\.html/) ? (m = ["5", "6", "7", "8", "9"], C("Board Size"), $("#choice-5").css({
            left: "22px",
            top: "238px"
        }).on(b, function() {
            t(5);
            d()
        }), $("#choice-6").css({
            left: "188px",
            top: "238px"
        }).on(b, function() {
            t(6);
            d()
        }), $("#choice-7").css({
            left: "354px",
            top: "238px"
        }).on(b, function() {
            t(7);
            d()
        }), $("#choice-8").css({
            left: "520px",
            top: "238px"
        }).on(b,
            function() {
                t(8);
                d()
            }), $("#choice-9").css({
            left: "22px",
            top: "404px"
        }).on(b, function() {
            t(9);
            d()
        })) : location.href.match(/challenge\.html/) ? ($("#currentstatus").html("\u73fe\u5728\u3001<em>" + ka[Number(localStorage.getItem("cosumi_rank"))] + "</em>\u3067\u3059\u3002\u30b3\u30df\u306f<em>" + la[Number(localStorage.getItem("cosumi_rank"))] + "\u76ee</em>\u3067\u3059"), $("#currentstatus em").css({
                fontSize: "140%",
                color: "#881144"
            }), $("#timebar-2").animate({
                width: "692px",
                backgroundColor: "rgb(150, 170, 100)"
            }, 800, "swing"),
            t(9), m = ["start"], C(""), $("#choice-start").css({
                left: "246px",
                top: "266px"
            }).on(b, function() {
                d()
            })) : (m = "5 6 7 8 9 11 13 15 19".split(" "), C("Board Size"), $("#choice-5").css({
            left: "22px",
            top: "155px"
        }).on(b, function() {
            t(5);
            d()
        }), $("#choice-6").css({
            left: "188px",
            top: "155px"
        }).on(b, function() {
            t(6);
            d()
        }), $("#choice-7").css({
            left: "354px",
            top: "155px"
        }).on(b, function() {
            t(7);
            d()
        }), $("#choice-8").css({
            left: "520px",
            top: "155px"
        }).on(b, function() {
            t(8);
            d()
        }), $("#choice-9").css({
            left: "22px",
            top: "321px"
        }).on(b, function() {
            t(9);
            m = "012345".split("");
            C("Level");
            $("#choice-0").css({
                left: "22px",
                top: "238px"
            }).on(b, function() {
                g = 0;
                d()
            });
            $("#choice-1").css({
                left: "188px",
                top: "238px"
            }).on(b, function() {
                g = 1;
                d()
            });
            $("#choice-2").css({
                left: "354px",
                top: "238px"
            }).on(b, function() {
                g = 2;
                d()
            });
            $("#choice-3").css({
                left: "520px",
                top: "238px"
            }).on(b, function() {
                g = 3;
                d()
            });
            $("#choice-4").css({
                left: "22px",
                top: "404px"
            }).on(b, function() {
                g = 4;
                d()
            });
            $("#choice-5").css({
                left: "188px",
                top: "404px"
            }).on(b, function() {
                g = 5;
                d()
            })
        }), $("#choice-11").css({
            left: "188px",
            top: "321px"
        }).on(b, function() {
            t(11);
            m = ["1", "2", "3", "4"];
            C("Level");
            $("#choice-1").css({
                left: "22px",
                top: "321px"
            }).on(b, function() {
                g = 1;
                d()
            });
            $("#choice-2").css({
                left: "188px",
                top: "321px"
            }).on(b, function() {
                g = 2;
                d()
            });
            $("#choice-3").css({
                left: "354px",
                top: "321px"
            }).on(b, function() {
                g = 3;
                d()
            });
            $("#choice-4").css({
                left: "520px",
                top: "321px"
            }).on(b, function() {
                g = 4;
                d()
            })
        }), $("#choice-13").css({
            left: "354px",
            top: "321px"
        }).on(b, function() {
            t(13);
            m = ["1", "2", "3", "4"];
            C("Level");
            $("#choice-1").css({
                left: "22px",
                top: "321px"
            }).on(b,
                function() {
                    g = 1;
                    d()
                });
            $("#choice-2").css({
                left: "188px",
                top: "321px"
            }).on(b, function() {
                g = 2;
                d()
            });
            $("#choice-3").css({
                left: "354px",
                top: "321px"
            }).on(b, function() {
                g = 3;
                d()
            });
            $("#choice-4").css({
                left: "520px",
                top: "321px"
            }).on(b, function() {
                g = 4;
                d()
            })
        }), $("#choice-15").css({
            left: "520px",
            top: "321px"
        }).on(b, function() {
            t(15);
            m = ["0", "2", "3", "4", "5"];
            C("Handicap");
            $("#choice-0").css({
                left: "22px",
                top: "238px"
            }).on(b, function() {
                d()
            });
            $("#choice-2").css({
                left: "22px",
                top: "404px"
            }).on(b, function() {
                G(2);
                B()
            });
            $("#choice-3").css({
                left: "188px",
                top: "404px"
            }).on(b, function() {
                G(3);
                B()
            });
            $("#choice-4").css({
                left: "354px",
                top: "404px"
            }).on(b, function() {
                G(4);
                B()
            });
            $("#choice-5").css({
                left: "520px",
                top: "404px"
            }).on(b, function() {
                G(5);
                B()
            })
        }), $("#choice-19").css({
            left: "22px",
            top: "487px"
        }).on(b, function() {
            t(19);
            m = "023456789".split("");
            C("Handicap");
            $("#choice-0").css({
                left: "22px",
                top: "155px"
            }).on(b, function() {
                d()
            });
            $("#choice-2").css({
                left: "22px",
                top: "321px"
            }).on(b, function() {
                G(2);
                B()
            });
            $("#choice-3").css({
                left: "188px",
                top: "321px"
            }).on(b, function() {
                G(3);
                B()
            });
            $("#choice-4").css({
                left: "354px",
                top: "321px"
            }).on(b, function() {
                G(4);
                B()
            });
            $("#choice-5").css({
                left: "520px",
                top: "321px"
            }).on(b, function() {
                G(5);
                B()
            });
            $("#choice-6").css({
                left: "22px",
                top: "487px"
            }).on(b, function() {
                G(6);
                B()
            });
            $("#choice-7").css({
                left: "188px",
                top: "487px"
            }).on(b, function() {
                G(7);
                B()
            });
            $("#choice-8").css({
                left: "354px",
                top: "487px"
            }).on(b, function() {
                G(8);
                B()
            });
            $("#choice-9").css({
                left: "520px",
                top: "487px"
            }).on(b, function() {
                G(9);
                B()
            })
        }))
    }

    function B() {
        m = ["black", "white"];
        C("Your Color");
        $("#choice-black").css({
            left: "126px",
            top: "266px"
        }).on(b, function() {
            v = 1;
            d()
        });
        $("#choice-white").css({
            left: "366px",
            top: "266px"
        }).on(b, function() {
            v = 2;
            d()
        })
    }

    function W() {
        $("#darkener").fadeOut(400, function() {
            $("#clickable").on(b, function(a) {
                null === window.ontouchstart ? ma(Math.floor((a.originalEvent.changedTouches[0].pageX - $("#clickable").offset().left - u) / c), Math.floor((a.originalEvent.changedTouches[0].pageY - $("#clickable").offset().top - u) / c)) : ma(Math.floor((a.pageX - $("#clickable").offset().left - u) / c),
                    Math.floor((a.pageY - $("#clickable").offset().top - u) / c))
            });
            Ha()
        })
    }

    function ma(a, e) {
        R(a, e) ? location.href.match(/blindfold\.html/) ? X ? k[k.length - 1] == String.fromCharCode(a + 97) + String.fromCharCode(e + 97) ? L() : void 0 == J ? na(a, e) : a == J && e == Q && (fa(a, e) ? ($("#clickable").off(b), da(a, e), S()) : ($("#clickable").off(b), M(), $("#darkener").fadeIn(400), setTimeout(oa, 300))) : k[k.length - 1] != String.fromCharCode(a + 97) + String.fromCharCode(e + 97) && (fa(a, e) ? ($("#clickable").off(b), da(a, e), S()) : ($("#clickable").off(b), M(), $("#darkener").fadeIn(400),
            setTimeout(oa, 300))) : fa(a, e) ? X ? void 0 == J ? na(a, e) : a == J && e == Q ? ($("#clickable").off(b), da(a, e), S()) : L() : ($("#clickable").off(b), da(a, e), S()) : L() : L()
    }

    function S() {
        $("#clickable").off(b);
        M();
        $("#darkener").fadeOut(400);
        0 == k.length ? setTimeout(ia, 2E3, ha, 0) : pa()
    }

    function qa() {
        for (var a = 0; a < f; ++a)
            for (var e = 0; e < f; ++e) 1 == n[a][e] ? q.drawImage(document.getElementById("blackstone"), h[a], h[e]) : 2 == n[a][e] && q.drawImage(document.getElementById("whitestone"), h[a], h[e]);
        if (location.href.match(/jungo\.html/)) {
            for (a = H =
                0; a < f; ++a)
                for (e = 0; e < f; ++e) 1 == n[a][e] && ++H, 2 == n[a][e] && --H;
            setTimeout(ra, 2E3)
        } else sa()
    }

    function ea() {
        $("#lastmove").hide();
        0 == k.length ? ta() : ($("#darkener").fadeIn(400), D("Replay the Game?"), l("yes", function() {
            (location.href.match(/play\.html/) || location.href.match(/\/(zh|en|ko)\//)) && (8 >= f || 0 == g) && 2 <= k.length && "" == U ? (D("Please Wait..."), ua()) : va()
        }), l("no", ta))
    }

    function va() {
        $("#message").remove();
        var a = "replay/?";
        location.href.match(/(seven|onecolor|blindfold|jungo|challenge)\.html/) && (a += "f=" + RegExp.$1.substr(0,
            1) + "&");
        a = 1 == v ? a + "b=You&w=COSUMI" : a + "b=COSUMI&w=You";
        a += "&k=";
        a = location.href.match(/seven\.html/) ? a + "9" : 8 >= f || 0 == g || A || location.href.match(/jungo\.html/) ? a + "0" : location.href.match(/challenge\.html/) ? a + String(la[Number(V)]) : a + "6.5";
        a = a + "&r=" + I;
        a = a + "&bs=" + String(f);
        A && (a = a + "&h=" + String(A));
        void 0 != g && (a = a + "&l=" + String(g));
        location.href.match(/challenge\.html/) && (a = a + "&ra=" + V);
        a = a + "&gr=" + k.join("");
        x && (a = a + "&ds=" + x);
        "" != U && "0" != U && (a = a + "&bm=" + U);
        location.href = a;
        wa()
    }

    function ta() {
        $("#darkener").fadeIn(400);
        D("Play a New Game?");
        l("yes", ga);
        l("no", wa)
    }

    function wa() {
        $("#darkener").fadeOut(400, function() {
            $("#clickable").on(b, function(a) {
                $("#clickable").off(b);
                ea()
            })
        })
    }

    function d() {
        var a, e = (new Date).getTime() + 300;
        ++w;
        location.href.match(/seven\.html/) ? E = "s" : location.href.match(/jungo\.html/) ? (E = "j" + String(f), v = 1) : location.href.match(/challenge\.html/) ? (E = "c" + localStorage.getItem("cosumi_rank"), v = 2) : E = String(f);
        void 0 != g && (E += "l" + String(g));
        A && (E = 1 == v ? E + ("h" + String(A)) : E + ("h-" + String(A)));
        void 0 == v && (v =
            8 >= f || 0 == g ? 1 : .5 > Math.random() ? 1 : 2);
        Y = location.href.match(/onecolor\.html/) ? "1" : location.href.match(/blindfold\.html/) ? "2" : "0";
        F = A ? 2 : 1;
        location.href.match(/challenge\.html/) && localStorage.setItem("cosumi_game_started", "1");
        $.post("server/id.php?m=" + E + "&cm=" + Y, {
            m: E,
            cm: Y,
            c: 1 == v ? "b" : "w",
            f: "j",
            dummy: (new Date).getTime()
        }, function(b) {
            w = 0;
            N = b.i;
            ha = b.m;
            Z = Math.floor(16 * Math.random()).toString(16);
            for (b = 0; 10 > b; ++b) Z += (parseInt(N.charAt(b + 2), 16) ^ parseInt(N.charAt(24 - b), 16) ^ Ia[b]).toString(16);
            Z += Math.floor(16 * Math.random()).toString(16);
            a = (new Date).getTime();
            e > a ? setTimeout(xa, e - a) : xa()
        }, "json").fail(function(a) {
            "503" == a.status ? T("Sorry, Server is Busy Now", 1) : 3 > w ? setTimeout(d, 1E3 * w) : T("Sorry, an Error Occurred", 1)
        })
    }

    function xa() {
        8 >= f || 0 == g || A || location.href.match(/jungo\.html/) || location.href.match(/challenge\.html/) ? F == v ? W() : S() : 1 == v ? (D("Your Color is Black"), l("ok", W)) : (D("Your Color is White"), l("ok", S))
    }

    function pa() {
        var a = (new Date).getTime(),
            e, b;
        ++w;
        $.post("server/move.php?m=" + E + "&cm=" + Y, {
                m: String(k[k.length - 1]),
                r: String(k.length),
                i: N,
                z: Z,
                f: "j",
                dummy: (new Date).getTime()
            },
            function(c) {
                w = 0;
                e = (new Date).getTime();
                b = 1 == k.length || "tt" == c.m ? a + 3E3 : 2 == k.length ? a + 3800 : 3 == k.length || "tt" == k[k.length - 1] || location.href.match(/challenge\.html/) ? a + 4500 : 4 == k.length ? a + 4500 + Math.floor(300 * Math.random() + (e - a) / 6) : 5 == k.length ? a + 4500 + Math.floor(600 * Math.random() + (e - a) / 3) : a + 4500 + Math.floor(900 * Math.random() + (e - a) / 2);
                19 == f ? b = a + Math.floor(80 * (b - a) / 100) : 15 == f ? b = a + Math.floor(86 *
                    (b - a) / 100) : 13 == f && (b = a + Math.floor(92 * (b - a) / 100));
                b > e ? setTimeout(ia, b - e, c.m, c.r) : ia(c.m, c.r)
            }, "json").fail(function() {
            3 > w ? setTimeout(pa, 1E3 * w) : T("Sorry, an Error Occurred", 1)
        })
    }

    function ia(a, e) {
        e == k.length && ("tt" == a ? ya() : fa(p(a.charAt(0)), p(a.charAt(1))) ? (da(p(a.charAt(0)), p(a.charAt(1))), location.href.match(/challenge\.html/) && za(), W()) : T("Sorry, an Error Occurred", 1))
    }

    function sa() {
        var a = (new Date).getTime() + 2E3,
            e;
        ++w;
        $.post("http://" + playServer + "/play/score.cgi?m=" + E + "&cm=" + Y, {
                i: N,
                z: Z,
                f: "j",
                dummy: (new Date).getTime()
            },
            function(b) {
                w = 0;
                e = (new Date).getTime();
                H = Number(b.s);
                "0" != b.d && (x = b.d);
                a > e ? setTimeout(Aa, a - e) : Aa()
            }, "json").fail(function() {
            3 > w ? setTimeout(sa, 1E3 * w) : T("Sorry, an Error Occurred", 1)
        })
    }

    function Aa() {
        Ba[N] || (Ba[N] = !0, location.href.match(/challenge\.html/) && (localStorage.setItem("cosumi_game_started", "0"), V = localStorage.getItem("cosumi_rank"), "0" == localStorage.getItem("cosumi_rank") && 20 < H && $("<div id='caution' />").prependTo("#challenge").css({
                borderRadius: "10px",
                backgroundColor: "#fff2f2",
                margin: "0px auto 35px",
                border: "dashed 3px #ffaaaa",
                padding: "20px",
                color: "#443333",
                fontSize: "20px",
                lineHeight: "160%"
            }).html("\u3053\u306e\u30c1\u30e3\u30ec\u30f3\u30b8\u30e2\u30fc\u30c9\u306f\u3001\u5165\u9580\u8005\u5411\u3051\u306e\u30b3\u30f3\u30c6\u30f3\u30c4\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002\u56f2\u7881\u3092\u59cb\u3081\u3066\u9593\u3082\u306a\u3044\u65b9\u306f\u3001<a href='../play.html'>\u901a\u5e38\u7248\u306e\u56f2\u7881\u5bfe\u5c40\u30b2\u30fc\u30e0</a>\u30925\u8def\u76e4\u304b\u3089\u9806\u306b\u3084\u3063\u3066\u3044\u3063\u3066\u307f\u3066\u304f\u3060\u3055\u3044"),
            0 == H ? localStorage.setItem("cosumi_win", "0") : 0 < H ? (localStorage.setItem("cosumi_win", "0"), "0" != localStorage.getItem("cosumi_rank") && localStorage.setItem("cosumi_rank", String(Number(localStorage.getItem("cosumi_rank")) - 1))) : Number(localStorage.getItem("cosumi_win")) + 1 == Ja[Number(localStorage.getItem("cosumi_rank"))] && localStorage.getItem("cosumi_rank") != ka.length - 1 ? (localStorage.setItem("cosumi_win", "0"), localStorage.setItem("cosumi_rank", String(Number(localStorage.getItem("cosumi_rank")) + 1))) : localStorage.setItem("cosumi_win",
                String(Number(localStorage.getItem("cosumi_win")) + 1))), ra())
    }

    function ua() {
        ++w;
        $.post("http://" + playServer + "/play/badmove.cgi?m=" + E + "&cm=" + Y, {
            i: N,
            z: Z,
            f: "j",
            dummy: (new Date).getTime()
        }, function(a) {
            w = 0;
            U = a.b;
            va()
        }, "json").fail(function() {
            3 > w ? setTimeout(ua, 1E3 * w) : T("Sorry, an Error Occurred", 1)
        })
    }

    function C(a) {
        $("<div id='choicetitle' />").appendTo("#thearea").hide().text(a).css({
            top: "50px",
            fontSize: "60px",
            width: 692,
            color: "#eeeeff"
        }).fadeIn(600);
        for (var e = 0; e < m.length; ++e) $("<div id='choice-" + m[e] + "' class='choice' />").appendTo("#thearea").hide().text(m[e].toUpperCase());
        "Your Color" == a || "" == a ? $("#thearea .choice").css({
            width: "200px",
            height: "200px",
            fontSize: "50px",
            lineHeight: "200px"
        }) : $("#thearea .choice").css({
            width: "150px",
            height: "150px",
            fontSize: "130px",
            lineHeight: "150px"
        });
        $("#thearea .choice").css({
            borderRadius: "8px",
            backgroundColor: "#eeeeff",
            color: "#645f55"
        }).on(b, function() {
            $("#choicetitle, #thearea .choice").remove()
        }).fadeIn(600)
    }

    function ra() {
        var a, e = Math.abs(H);
        for (a = 0; a < x.length; a += 2) q.clearRect(h[p(x.charAt(a))], h[p(x.charAt(a + 1))], c, c), 1 == n[p(x.charAt(a))][p(x.charAt(a +
            1))] && (q.globalAlpha = .62, q.drawImage(document.getElementById("blackstone"), h[p(x.charAt(a))], h[p(x.charAt(a + 1))])), 2 == n[p(x.charAt(a))][p(x.charAt(a + 1))] && (q.globalAlpha = .76, q.drawImage(document.getElementById("whitestone"), h[p(x.charAt(a))], h[p(x.charAt(a + 1))])), q.globalAlpha = 1;
        0 == H ? (a = "Draw", I = "0") : (0 < H ? (a = 1 == v ? "You Win by " : "You Lose by ", I = "b") : (a = 1 == v ? "You Lose by " : "You Win by ", I = "w"), a += String(e), a += 1 >= e ? " Point" : " Points", I += String(e));
        D(a);
        l("ok", ea)
    }

    function Ka() {
        I = 1 == v ? "wr" : "br";
        location.href.match(/challenge\.html/) &&
            (ja(), V = localStorage.getItem("cosumi_rank"), localStorage.setItem("cosumi_game_started", "0"), localStorage.setItem("cosumi_win", "0"), "0" != localStorage.getItem("cosumi_rank") && localStorage.setItem("cosumi_rank", String(Number(localStorage.getItem("cosumi_rank")) - 1)));
        setTimeout(function() {
            if (location.href.match(/(onecolor|blindfold)\.html/))
                for (var a = 0; a < f; ++a)
                    for (var e = 0; e < f; ++e) 1 == n[a][e] ? q.drawImage(document.getElementById("blackstone"), h[a], h[e]) : 2 == n[a][e] && q.drawImage(document.getElementById("whitestone"),
                        h[a], h[e]);
            D("You Lose");
            l("ok", ea)
        }, 300)
    }

    function oa() {
        I = 1 == v ? "w" : "b";
        for (var a = 0; a < f; ++a)
            for (var e = 0; e < f; ++e) 1 == n[a][e] ? q.drawImage(document.getElementById("blackstone"), h[a], h[e]) : 2 == n[a][e] && q.drawImage(document.getElementById("whitestone"), h[a], h[e]);
        D("You Lose");
        l("ok", ea)
    }

    function La() {
        I = 1 == v ? "w" : "b";
        V = localStorage.getItem("cosumi_rank");
        localStorage.setItem("cosumi_game_started", "0");
        localStorage.setItem("cosumi_win", "0");
        "0" != localStorage.getItem("cosumi_rank") && localStorage.setItem("cosumi_rank",
            String(Number(localStorage.getItem("cosumi_rank")) - 1));
        D("Time is Up");
        l("ok", ea)
    }

    function Ca() {
        0 != k.length && "tt" != k[k.length - 1] && q.clearRect(h[p(k[k.length - 1].charAt(0))], h[p(k[k.length - 1].charAt(1))], c, c)
    }

    function Da(a, e) {
        for (var b = Array(f), c = 0; c < f; ++c) b[c] = Array(f);
        for (var d = b[a][e] = !0; d;)
            for (d = !1, c = 0; c < f; ++c)
                for (var h = 0; h < f; ++h)
                    if (b[c][h])
                        for (var g = 0; 4 > g; ++g)
                            if (R(c + y[g], h + z[g])) {
                                if (0 == n[c + y[g]][h + z[g]]) return !0;
                                n[c + y[g]][h + z[g]] != n[a][e] || b[c + y[g]][h + z[g]] || (d = b[c + y[g]][h + z[g]] = !0)
                            }
        return !1
    }

    function fa(a,
        e) {
        var b = 1 == F ? 2 : 1;
        if (!R(a, e) || 0 != n[a][e]) return !1;
        n[a][e] = F;
        if (Da(a, e)) return n[a][e] = 0, !0;
        for (var c = 0; 4 > c; ++c) {
            var f = a + y[c],
                g = e + z[c];
            if (R(f, g) && n[f][g] == b && !Da(f, g)) {
                if (a != ca || e != ba) return n[a][e] = 0, !0;
                for (c = 0; 4 > c; ++c) {
                    var d = f + y[c],
                        h = g + z[c];
                    if (R(d, h) && n[d][h] == b) return n[a][e] = 0, !0
                }
                n[a][e] = 0;
                return !1
            }
        }
        n[a][e] = 0;
        return !1
    }

    function da(a, b) {
        for (var g = Array(f), d = 0; d < f; ++d) g[d] = Array(f);
        var t = 1 == F ? 2 : 1,
            r, u, w = 0;
        location.href.match(/challenge\.html/) && F == v && Ea();
        n[a][b] = F;
        2 == F || location.href.match(/onecolor\.html/) ?
            q.drawImage(document.getElementById("whitestone"), h[a], h[b]) : q.drawImage(document.getElementById("blackstone"), h[a], h[b]);
        for (d = 0; 4 > d; ++d)
            if (R(a + y[d], b + z[d]) && n[a + y[d]][b + z[d]] == t) {
                g[a + y[d]][b + z[d]] = d;
                r = !1;
                for (u = !0; !r && u;) {
                    u = !1;
                    for (var l = 0; l < f; ++l)
                        for (var m = 0; m < f; ++m)
                            if (g[l][m] == d)
                                for (var p = 0; 4 > p; ++p) R(l + y[p], m + z[p]) && (0 == n[l + y[p]][m + z[p]] ? r = !0 : n[l + y[p]][m + z[p]] == t && g[l + y[p]][m + z[p]] != d && (g[l + y[p]][m + z[p]] = d, u = !0))
                }
                if (!r)
                    for (l = 0; l < f; ++l)
                        for (m = 0; m < f; ++m) g[l][m] == d && (q.clearRect(h[l], h[m], c, c), n[l][m] =
                            0, ca = l, ba = m, ++w)
            }
        1 != w && (ba = ca = void 0);
        location.href.match(/blindfold\.html/) ? Ca() : $("#lastmove").css({
            left: h[a] + "px",
            top: h[b] + 20 + "px"
        }).show();
        k.push(String.fromCharCode(a + 97) + String.fromCharCode(b + 97));
        F = 1 == F ? 2 : 1;
        Q = J = void 0
    }

    function ya() {
        location.href.match(/blindfold\.html/) && Ca();
        $("#lastmove").hide();
        k.push("tt");
        F = 1 == F ? 2 : 1;
        ba = ca = void 0;
        F == v ? ($("#darkener").fadeIn(400), D("COSUMI Passed"), 2 <= k.length && "tt" == k[k.length - 2] ? l("ok", qa) : (location.href.match(/challenge\.html/) && za(), l("ok", W))) : 2 <= k.length &&
            "tt" == k[k.length - 2] ? (location.href.match(/challenge\.html/) && ja(), qa()) : (location.href.match(/challenge\.html/) && Ea(), S())
    }

    function za() {
        Fa = (new Date).getTime();
        Ga = setTimeout(function() {
            $("#timebar-2").animate({
                width: "0",
                backgroundColor: "rgb(250, 10, 10)"
            }, 3E4 > K ? K : 3E4, "linear", function() {
                $("#clickable").off(b);
                M();
                L();
                $("#message, #yes, #no").remove();
                $("#darkener").fadeIn(400);
                setTimeout(La, 300)
            })
        }, 3E4 > K ? 0 : K - 3E4)
    }

    function Ea() {
        var a;
        ja();
        K += Fa - (new Date).getTime() + 3E3;
        a = 3E4 > K ? K : 3E4;
        $("#timebar-2").animate({
            width: 692 *
                a / 3E4 + "px",
            backgroundColor: "rgb(" + String(Math.round(250 - 100 * a / 3E4)) + "," + String(Math.round(10 + 160 * a / 3E4)) + "," + String(Math.round(10 + 90 * a / 3E4)) + ")"
        }, 500, "swing")
    }

    function ja() {
        $("#timebar-2").stop();
        clearTimeout(Ga)
    }

    function Ha() {
        $("#pass-2").on(b, function(a) {
            $("#clickable").off(b);
            M();
            L();
            $("#darkener").fadeIn(400);
            D("Are You Sure to Pass?");
            l("yes", ya);
            l("no", W)
        });
        $("#resign-2").on(b, function(a) {
            $("#clickable").off(b);
            M();
            L();
            $("#darkener").fadeIn(400);
            D("Are You Sure to Resign?");
            l("yes", Ka);
            l("no",
                W)
        });
        $("#pass-2, #resign-2").show()
    }

    function M() {
        $("#pass-2, #resign-2").off(b).hide()
    }

    function na(a, b) {
        2 == v || location.href.match(/onecolor\.html/) ? (q.globalAlpha = .76, q.drawImage(document.getElementById("whitestone"), h[a], h[b])) : (q.globalAlpha = .62, q.drawImage(document.getElementById("blackstone"), h[a], h[b]));
        q.globalAlpha = 1;
        J = a;
        Q = b
    }

    function L() {
        q.clearRect(h[J], h[Q], c, c);
        Q = J = void 0
    }

    function t(a) {
        var b = [];
        f = a;
        for (a = 0; a < f; ++a) {
            n[a] = [];
            for (var d = 0; d < f; ++d) n[a][d] = 0
        }
        c = Math.floor(690 / f);
        100 < c && (c = 100);
        1 == c % 2 && --c;
        u = (692 - c * f) / 2;
        for (a = 0; a < f; ++a) h[a] = c * a + u;
        $("#blackstone, #whitestone, #lastmove").attr({
            width: c,
            height: c
        });
        $("#lastmove").hide();
        O.clearRect(0, 0, c, c);
        P.clearRect(0, 0, c, c);
        aa.clearRect(0, 0, c, c);
        var d = O.createRadialGradient(c / 2, c / 2, 0, c / 2, c / 2, .95 * c / 2),
            g = P.createRadialGradient(c / 2, c / 2, c / 10, c / 2, c / 2, .95 * c / 2),
            k = [0, .33, .57, .76, .9, 1];
        for (a = 0; a < k.length; ++a) {
            var l = String(110 - 15 * a),
                m = String(255 - 14 * a);
            d.addColorStop(k[a], "rgb(" + l + "," + l + "," + l + ")");
            g.addColorStop(k[a], "rgb(" + m + "," + m + "," + m + ")")
        }
        O.fillStyle =
            "#cfa444";
        O.fillRect(0, 0, c, c);
        O.fillStyle = d;
        O.beginPath();
        O.arc(c / 2, c / 2, .95 * c / 2, 0, 2 * Math.PI, !1);
        O.fill();
        P.fillStyle = "#cfa444";
        P.fillRect(0, 0, c, c);
        P.fillStyle = g;
        P.beginPath();
        P.arc(c / 2, c / 2, .95 * c / 2, 0, 2 * Math.PI, !1);
        P.fill();
        aa.clearRect(0, 0, c, c);
        aa.fillStyle = "#b8a4b6";
        aa.beginPath();
        aa.arc(c / 2, c / 2, .08 * c + 2, 0, 2 * Math.PI, !1);
        aa.fill();
        r.fillStyle = "#cfa444";
        r.fillRect(0, 0, 692, 692);
        r.strokeStyle = "#2a2a2a";
        r.lineCap = "square";
        r.lineJoin = "round";
        r.lineWidth = .02 * c + 1;
        r.beginPath();
        for (a = 0; a < f; ++a) r.moveTo(c * (a +
            .5) + u, c / 2 + u), r.lineTo(c * (a + .5) + u, c * (f - .5) + u), r.moveTo(c / 2 + u, c * (a + .5) + u), r.lineTo(c * (f - .5) + u, c * (a + .5) + u);
        r.closePath();
        r.stroke();
        r.fillStyle = "#2a2a2a";
        19 == f ? b = [3.5 * c + u, c * (f - 3.5) + u, 9.5 * c + u] : 11 <= f && (b = [3.5 * c + u, c * (f - 3.5) + u]);
        for (a = 0; a < b.length; ++a)
            for (d = 0; d < b.length; ++d) r.beginPath(), r.arc(b[a], b[d], 1.8 * r.lineWidth, 0, 2 * Math.PI, !1), r.fill();
        q.clearRect(0, 0, 692, 692)
    }

    function G(a) {
        var b;
        A = a;
        5 >= A ? (a = [f - 4, 3, f - 4, 3, (f - 1) / 2, 0, 0, 0, 0], b = [3, f - 4, f - 4, 3, (f - 1) / 2, 0, 0, 0, 0]) : 7 >= A ? (a = [f - 4, 3, f - 4, 3, f - 4, 3, (f - 1) / 2, 0, 0], b = [3, f - 4, f - 4, 3, (f - 1) / 2, (f - 1) / 2, (f - 1) / 2, 0, 0]) : (a = [f - 4, 3, f - 4, 3, f - 4, 3, (f - 1) / 2, (f - 1) / 2, (f - 1) / 2], b = [3, f - 4, f - 4, 3, (f - 1) / 2, (f - 1) / 2, 3, f - 4, (f - 1) / 2]);
        for (var c = 0; c < A; ++c) n[a[c]][b[c]] = 1, location.href.match(/onecolor\.html/) ? q.drawImage(document.getElementById("whitestone"), h[a[c]], h[b[c]]) : q.drawImage(document.getElementById("blackstone"), h[a[c]], h[b[c]])
    }

    function D(a) {
        $("#message").remove();
        $("<div id='message' />").appendTo("#thearea").hide().text(a).css({
            top: "280px",
            width: "692px",
            fontSize: "48px",
            color: "#eeeeff"
        }).fadeIn(600)
    }

    function l(a, c) {
        $("<div id='" + a + "' />").appendTo("#thearea").hide().text(a.toUpperCase()).css({
            top: "360px",
            left: {
                yes: "150px",
                no: "372px",
                ok: "261px"
            }[a],
            width: "170px",
            height: "120px",
            borderRadius: "8px",
            backgroundColor: "#eeeeff",
            fontSize: "72px",
            color: "#645f55",
            lineHeight: "120px"
        }).on(b, function(a) {
            $("#message, #yes, #no, #ok").remove();
            c()
        }).fadeIn(600)
    }

    function R(a, b) {
        return 0 <= a && a < f && 0 <= b && b < f ? !0 : !1
    }

    function p(a) {
        return a.charCodeAt(0) - 97
    }

    function T(a, c) {
        $("#clickable").off(b);
        M();
        $("#darkener").fadeIn(400);
        D(a);
        c && l("ok", ga)
    }
    "undefined" === typeof playServer && (playServer = location.hostname);

    var y = [0, 1, 0, -1],
        z = [-1, 0, 1, 0],
        Ia = [13, 8, 0, 3, 6, 9, 0, 4, 12, 0],
        c, u, h = [],
        f, A, g, v, F, J, Q, ca, ba, E, Y, N, Z, H, x, U, I, ha, X, K, Fa, Ga, w, n = [],
        k = [],
        m = [],
        Ba = [],
        ka = "\u5341\u4e94\u7d1a \u5341\u56db\u7d1a \u5341\u4e09\u7d1a \u5341\u4e8c\u7d1a \u5341\u4e00\u7d1a \u5341\u7d1a \u4e5d\u7d1a \u516b\u7d1a \u4e03\u7d1a \u516d\u7d1a \u4e94\u7d1a \u56db\u7d1a \u4e09\u7d1a \u4e8c\u7d1a \u4e00\u7d1a \u521d\u6bb5 \u4e8c\u6bb5 \u4e09\u6bb5 \u56db\u6bb5 \u4e94\u6bb5 \u516d\u6bb5 \u4e03\u6bb5 \u68cb\u795e".split(" "),
        la = "20 18 16 14 12 10 9 8 7 6 5 4 3 2 2 2 2 2 2 2 2 2 2".split(" "),
        Ja = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 3, 10, 999],
        V, b = null === window.ontouchstart ? "touchstart" : "mousedown";
    $("#thearea").on(b, function(a) {
        a.preventDefault()
    });
    $("#thearea").append("<canvas id='blackstone' />").append("<canvas id='whitestone' />").append("<canvas id='board' width='692px' height='692px' />").append("<canvas id='stone' width='692px' height='692px' />").append("<canvas id='lastmove' />").append("<div id='clickable' />").append("<div id='darkener' />").append("<div id='passbutton' />").append("<div id='resignbutton' />");
    $("#blackstone, #whitestone").hide();
    var O = document.getElementById("blackstone").getContext("2d"),
        P = document.getElementById("whitestone").getContext("2d");
    $("#board, #stone, #clickable, #darkener").css({
        left: "0px",
        top: "20px",
        width: "692px",
        height: "692px",
        borderRadius: "8px"
    });
    $("#clickable").css({
        backgroundColor: "#000000",
        opacity: "0"
    });
    $("#darkener").css({
        backgroundColor: "#5f5c56",
        opacity: "0.95"
    });
    $("#lastmove").hide();
    var r = document.getElementById("board").getContext("2d"),
        q = document.getElementById("stone").getContext("2d"),
        aa = document.getElementById("lastmove").getContext("2d");
    $("#passbutton").append("<img id='pass-1' src='./image/mobile/pass-1.png' width='230px' height='100px'>").append("<img id='pass-2' src='./image/mobile/pass-2.png' width='230px' height='100px'>").css({
        left: "90px"
    });
    $("#resignbutton").append("<img id='resign-1' src='./image/mobile/resign-1.png' width='230px' height='100px'>").append("<img id='resign-2' src='./image/mobile/resign-2.png' width='230px' height='100px'>").css({
        left: "372px"
    });
    $("#passbutton, #resignbutton").css({
        top: "722px"
    });
    $("#passbutton img, #resignbutton img").css({
        left: "0px",
        top: "0px"
    });
    r.fillStyle = "#cfa444";
    r.fillRect(0, 0, 692, 692);
    (function() {
        $("<div id='clickbutton' />").appendTo("#thearea").append("<img id='2click' src='./image/mobile/2click.png' width='73px' height='20px'>").append("<img id='1click' src='./image/mobile/1click.png' width='73px' height='20px'>").css({
            left: "610px",
            top: "0px",
            width: "73px",
            height: "20px"
        });
        $("#2click, #1click").css({
            left: "0px",
            top: "0px"
        });
        Number(localStorage.getItem("cosumi_twoclick")) ? (X = !0, $("#1click").hide()) : X = !1;
        $("#clickbutton").on(b, function(a) {
            if (X = !X) {
                $("#1click").hide();
                try {
                    localStorage.setItem("cosumi_twoclick", "1")
                } catch (b) {}
            } else {
                $("#1click").show();
                L();
                try {
                    localStorage.setItem("cosumi_twoclick", "0")
                } catch (b) {}
            }
        });
        null !== window.ontouchstart && $("#clickbutton").hover(function(a) {
            $(this).css("opacity", "0.6")
        }, function(a) {
            $(this).css("opacity",
                "1")
        })
    })();
    M();
    if (location.href.match(/challenge\.html/)) {
        if (null == localStorage.getItem("cosumi_rank")) try {
            localStorage.setItem("cosumi_rank", "0"), localStorage.getItem("cosumi_rank")
        } catch (a) {
            T("Sorry, an Error Occurred", 0);
            return
        }
        "1" == localStorage.getItem("cosumi_game_started") && (localStorage.setItem("cosumi_game_started", "0"), "0" != localStorage.getItem("cosumi_rank") && localStorage.setItem("cosumi_rank", String(Number(localStorage.getItem("cosumi_rank")) - 1)));
        $("#challenge").append("<div id='currentstatus' />").append("<div id='timebar' />");
        $("#currentstatus").css({
            width: "692px",
            textAlign: "center",
            color: "#404038"
        });
        $("#timebar").append("<div id='timebar-1' />").append("<div id='timebar-2' />");
        $("#timebar, #timebar-1, #timebar-2").css({
            width: "692px",
            height: "20px"
        });
        $("#timebar").css({
            position: "relative"
        });
        $("#timebar-1, #timebar-2").css({
            position: "absolute",
            left: "0px",
            top: "0px",
            borderRadius: "4px"
        });
        $("#timebar-1").css({
            backgroundColor: "#d8d4d2"
        });
        $("#timebar-2").css({
            backgroundColor: "rgb(150, 170, 100)"
        })
    }
    setTimeout(ga, 300)
});