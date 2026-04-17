    "use strict";

    if (history.scrollRestoration) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.addEventListener("beforeunload", function () {
    window.scrollTo(0, 0);
    });
    window.addEventListener("load", function () {
    window.scrollTo(0, 0);
    });

    (function () {
    var toggle = document.getElementById("hbToggle");
    var overlay = document.getElementById("mobOverlay");
    var closeBtn = document.getElementById("mobCloseBtn");
    if (!toggle || !overlay) return;
    var open = false;

    function openNav() {
        open = true;
        overlay.classList.add("is-open");
        document.body.style.overflow = "hidden";
    }
    function closeNav() {
        open = false;
        overlay.classList.remove("is-open");
        document.body.style.overflow = "";
    }
    window.closeMobNav = closeNav;

    toggle.addEventListener("click", function () {
        open ? closeNav() : openNav();
    });
    if (closeBtn) closeBtn.addEventListener("click", closeNav);

    overlay.querySelectorAll("[data-mob-link]").forEach(function (a) {
        a.addEventListener("click", function (e) {
        e.preventDefault();
        var href = a.getAttribute("href");
        closeNav();
        setTimeout(function () {
            var t = document.querySelector(href);
            if (t) {
            var y = t.getBoundingClientRect().top + window.scrollY - 70;
            window.scrollTo({ top: y, behavior: "smooth" });
            }
        }, 350);
        });
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && open) closeNav();
    });
    })();

    const obs = new IntersectionObserver(
    (entries) => {
        entries.forEach((e) => {
        if (e.isIntersecting) {
            const d = e.target.classList.contains("rd2") ? 200 : e.target.classList.contains("rd1") ? 100 : 0;
            setTimeout(() => e.target.classList.add("vis"), d);
            obs.unobserve(e.target);
        }
        });
    },
    { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

    (function () {
    const wrap = document.getElementById("stackWrap");
    if (!wrap) return;
    const cards = [...wrap.querySelectorAll(".stack-card")];
    const dotsW = document.getElementById("aboutDots");
    const offsets = [
        { r: -1, tx: 0, ty: 0, s: 1, z: 4 },
        { r: 6, tx: 12, ty: 14, s: 0.96, z: 3 },
        { r: -7, tx: -8, ty: 22, s: 0.93, z: 2 },
        { r: 10, tx: 6, ty: 32, s: 0.89, z: 1 },
    ];
    let order = [0, 1, 2, 3],
        startX = 0,
        dragging = false,
        activeCard = null;

    cards.forEach((_, i) => {
        const d = document.createElement("button");
        d.className = "sdot" + (i === 0 ? " act" : "");
        d.setAttribute("aria-label", "Image " + (i + 1));
        d.addEventListener("click", () => goTo(i));
        dotsW.appendChild(d);
    });

    function render() {
        order.forEach((ci, pos) => {
        const o = offsets[pos],
            c = cards[ci];
        c.style.transform = `rotate(${o.r}deg) translateX(${o.tx}px) translateY(${o.ty}px) scale(${o.s})`;
        c.style.zIndex = o.z;
        c.style.transition = "transform .45s cubic-bezier(.25,.8,.25,1)";
        });
        dotsW.querySelectorAll(".sdot").forEach((d, i) => d.classList.toggle("act", order[0] === i));
    }
    render();

    function goNext() {
        const front = order[0],
        c = cards[front];
        c.style.transition = "transform .35s ease";
        c.style.transform = "translateX(115%) rotate(12deg) scale(.9)";
        setTimeout(() => {
        order = [...order.slice(1), front];
        render();
        }, 320);
    }
    function goPrev() {
        const front = order[0],
        c = cards[front];
        c.style.transition = "transform .35s ease";
        c.style.transform = "translateX(-115%) rotate(-12deg) scale(.9)";
        setTimeout(() => {
        order = [order[order.length - 1], ...order.slice(0, -1)];
        render();
        }, 320);
    }
    function goTo(t) {
        while (order[0] !== t) order = [...order.slice(1), order[0]];
        render();
    }

    function onDragStart(x) {
        activeCard = cards[order[0]];
        startX = x;
        dragging = true;
        activeCard.style.transition = "none";
    }
    function onDragMove(x) {
        if (!dragging || !activeCard) return;
        const dx = x - startX;
        activeCard.style.transform = `rotate(${dx * 0.07}deg) translateX(${dx * 0.5}px) scale(1)`;
    }
    function onDragEnd(x) {
        if (!dragging || !activeCard) return;
        dragging = false;
        const dx = x - startX;
        if (dx > 60) goNext();
        else if (dx < -60) goPrev();
        else render();
        activeCard = null;
    }

    wrap.addEventListener("mousedown", (e) => onDragStart(e.clientX));
    window.addEventListener("mousemove", (e) => {
        if (dragging && activeCard) onDragMove(e.clientX);
    });
    window.addEventListener("mouseup", (e) => onDragEnd(e.clientX));
    wrap.addEventListener("touchstart", (e) => onDragStart(e.touches[0].clientX), { passive: true });
    wrap.addEventListener(
        "touchmove",
        (e) => {
        if (dragging && activeCard) onDragMove(e.touches[0].clientX);
        },
        { passive: true },
    );
    wrap.addEventListener("touchend", (e) => onDragEnd(e.changedTouches[0].clientX));

    document.getElementById("aboutPrev").addEventListener("click", goPrev);
    document.getElementById("aboutNext").addEventListener("click", goNext);
    })();

    (function () {
    const track = document.getElementById("testiTrack");
    const cards = [...track.querySelectorAll(".tcard")];
    const dotsW = document.getElementById("testiDots");
    const isMob = () => window.innerWidth < 768;
    const VIS = () => (isMob() ? 1 : 3);
    let cur = 0,
        sx = 0;
    const steps = () => Math.max(1, cards.length - VIS() + 1);
    for (let i = 0; i < cards.length; i++) {
        const d = document.createElement("button");
        d.className = "tdot" + (i === 0 ? " act" : "");
        d.setAttribute("aria-label", "Page " + (i + 1));
        d.addEventListener("click", () => go(i));
        dotsW.appendChild(d);
    }
    function cw() {
        return cards[0].getBoundingClientRect().width + 24;
    }
    function centerOffset() {
        if (!isMob()) return 0;
        const outerW = track.parentElement.getBoundingClientRect().width;
        const cardW = cards[0].getBoundingClientRect().width;
        return Math.max(0, (outerW - cardW) / 2);
    }
    function go(idx) {
        cur = ((idx % steps()) + steps()) % steps();
        const offset = centerOffset();
        track.style.transform = "translateX(" + (-cur * cw() + offset) + "px)";
        dotsW.querySelectorAll(".tdot").forEach((d, i) => d.classList.toggle("act", i === cur));
    }
    document.getElementById("testiPrev").addEventListener("click", () => go(cur - 1));
    document.getElementById("testiNext").addEventListener("click", () => go(cur + 1));
    track.addEventListener(
        "touchstart",
        (e) => {
        sx = e.touches[0].clientX;
        },
        { passive: true },
    );
    track.addEventListener(
        "touchend",
        (e) => {
        const d = sx - e.changedTouches[0].clientX;
        if (Math.abs(d) > 50) go(d > 0 ? cur + 1 : cur - 1);
        },
        { passive: true },
    );
    window.addEventListener("resize", () => go(cur));
    let timer = null;
    function startAuto() {
        if (!isMob()) return;
        timer = setInterval(() => {
        cur = cur >= steps() - 1 ? 0 : cur + 1;
        go(cur);
        }, 2800);
    }
    function stopAuto() {
        clearInterval(timer);
    }
    track.addEventListener("touchstart", stopAuto, { passive: true });
    track.addEventListener(
        "touchend",
        () => {
        stopAuto();
        startAuto();
        },
        { passive: true },
    );
    startAuto();
    window.addEventListener("resize", () => {
        stopAuto();
        startAuto();
        go(cur);
    });
    go(0);
    })();

    /* ── FORM → WHATSAPP ── */
    document.getElementById("cForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const fd = new FormData(this);
    const text =
        "Hi Glory!\n\nI found your portfolio and I'd love to work with you.\n\nName: " +
        fd.get("firstName") +
        " " +
        fd.get("lastName") +
        "\nEmail: " +
        fd.get("email") +
        "\nService: " +
        (fd.get("service") || "Not specified") +
        "\n\nMessage:\n" +
        fd.get("message") +
        "\n\nLooking forward to hearing from you!";
    window.open("https://wa.me/2348166182231?text=" + encodeURIComponent(text), "_blank");
    document.getElementById("fSuccess").style.display = "block";
    this.reset();
    });

    /* ── SMOOTH SCROLL ── */
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute("href"));
        if (t) {
        const y = t.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: y, behavior: "smooth" });
        }
    });
    });

    /* ── MOBILE PROJECT MODALS ── */
    function openMobM(id) {
    const m = document.getElementById("mob-modal-" + id);
    if (m) {
        m.style.display = "flex";
        document.body.style.overflow = "hidden";
    }
    }
    function closeMobM(id) {
    const m = document.getElementById("mob-modal-" + id);
    if (m) {
        m.style.display = "none";
        document.body.style.overflow = "";
    }
    }
    /* Close on backdrop tap */
    document.querySelectorAll(".mob-pmodal").forEach(function (m) {
    m.addEventListener("click", function (e) {
        if (e.target === m) {
        m.style.display = "none";
        document.body.style.overflow = "";
        }
    });
    });
    document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        document.querySelectorAll(".mob-pmodal").forEach(function (m) {
        m.style.display = "none";
        document.body.style.overflow = "";
        });
    }