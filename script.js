(function initializeTheme() {
    var saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
        document.documentElement.setAttribute("data-theme", saved);
    } else {
        document.documentElement.setAttribute("data-theme", "light");
    }
})();

document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("themeToggle");
    if (toggle) {
        toggle.addEventListener("click", function () {
            var current = document.documentElement.getAttribute("data-theme") || "light";
            var next = current === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            localStorage.setItem("theme", next);
        });
    }

    var yearSpan = document.getElementById("year");
    if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

    renderProjects();

    populateSkills(["HTML", "CSS", "JavaScript", "Node.js", ".NET C#", "MVC", "Blazor", "UI/UX", "Animations", "Accessibility", "Performance"]);
    var skillsData = [
        { name: "JavaScript", value: 92 },
        { name: "Node.js", value: 85 },
        { name: ".NET C#", value: 80 },
        { name: "MVC", value: 78 },
        { name: "Blazor", value: 75 },
        { name: "Tailwind CSS", value: 88 },
        { name: "HTML5", value: 95 },
        { name: "CSS3", value: 90 },
        { name: "Git & GitHub", value: 85 },
        { name: "Figma", value: 80 }
    ];
    renderSkillProgress(skillsData);
    // animate skills items in
    var skillsContainer = document.getElementById('skillsProgress');
    if (skillsContainer) {
        var items = skillsContainer.children;
        Array.prototype.forEach.call(items, function (el, idx) {
            el.style.transitionDelay = (idx * 80) + 'ms';
            el.classList.add('in');
        });
    }

    setupReveal();
    setupParallax();
    setupHeroTyping(["Full‑Stack Developer", "Node.js Developer", ".NET C# Developer"]);
    setupConfetti();
});

function renderProjects() {
    var grid = document.getElementById("projectsGrid");
    if (!grid) return;
    fetch("data/projects.json", { cache: "no-store" })
        .then(function (r) { return r.json(); })
        .then(function (items) {
            if (!Array.isArray(items)) return;
            grid.innerHTML = "";
            items.forEach(function (item) {
                var card = document.createElement("article");
                card.className = "project-card";

                var img = document.createElement("img");
                img.loading = "lazy";
                img.src = item.image || "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=800&q=80&auto=format&fit=crop";
                img.alt = item.title || "Project";

                var content = document.createElement("div");
                content.className = "content";

                var h3 = document.createElement("h3");
                h3.textContent = item.title || "Project";

                var p = document.createElement("p");
                p.textContent = item.description || "";

                var tags = document.createElement("div");
                tags.className = "tags";
                if (Array.isArray(item.tags)) {
                    item.tags.forEach(function (t) {
                        var s = document.createElement("span");
                        s.textContent = t;
                        tags.appendChild(s);
                    });
                }

                var actions = document.createElement("div");
                actions.className = "actions";
                if (item.demo) {
                    var demo = document.createElement("a");
                    demo.href = item.demo;
                    demo.target = "_blank";
                    demo.rel = "noopener";
                    demo.className = "btn primary";
                    demo.textContent = "Live Demo";
                    actions.appendChild(demo);
                }
                if (item.code) {
                    var code = document.createElement("a");
                    code.href = item.code;
                    code.target = "_blank";
                    code.rel = "noopener";
                    code.className = "btn";
                    code.textContent = "Code";
                    actions.appendChild(code);
                }

                content.appendChild(h3);
                content.appendChild(p);
                content.appendChild(tags);
                content.appendChild(actions);

                card.appendChild(img);
                card.appendChild(content);
                grid.appendChild(card);
            });
        })
        .catch(function () { });
}

function populateSkills(skills) {
    var list = document.getElementById("skillsList");
    if (!list || !Array.isArray(skills)) return;
    list.innerHTML = "";
    skills.forEach(function (s) {
        var li = document.createElement("li");
        li.textContent = s;
        list.appendChild(li);
    });
}

function renderSkillProgress(items) {
    var wrap = document.getElementById("skillsProgress");
    if (!wrap || !Array.isArray(items)) return;
    wrap.innerHTML = "";
    items.forEach(function (item) {
        var row = document.createElement("div");
        row.className = "skill";

        var header = document.createElement("div");
        header.className = "skill-header";
        var title = document.createElement("strong");
        title.textContent = item.name;
        var val = document.createElement("span");
        val.textContent = (item.value || 0) + "%";
        header.appendChild(title);
        header.appendChild(val);

        var progress = document.createElement("div");
        progress.className = "progress";
        var bar = document.createElement("div");
        bar.className = "bar";
        bar.setAttribute('data-value', String(Math.max(0, Math.min(100, item.value || 0))))
        progress.appendChild(bar);

        row.appendChild(header);
        row.appendChild(progress);
        wrap.appendChild(row);

        requestAnimationFrame(function () { bar.style.width = '0%'; });
    });
}

function setupReveal() {
    var elements = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (elements.length) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                } else {
                    entry.target.classList.remove("is-visible");
                }
            });
        }, { threshold: 0.15 });
        elements.forEach(function (el) { io.observe(el); });
    }

    var anims = Array.prototype.slice.call(document.querySelectorAll('[data-anim]'));
    if (anims.length) {
        var io2 = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                } else {
                    entry.target.classList.remove('in');
                }
            });
        }, { threshold: 0.2 });
        anims.forEach(function (el, idx) { el.style.transitionDelay = (idx * 90) + 'ms'; io2.observe(el); });
    }

    var skillsSection = document.getElementById('skills');
    if (skillsSection) {
        var bars = Array.prototype.slice.call(skillsSection.querySelectorAll('.progress .bar'));
        var io3 = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    bars.forEach(function (bar, idx) {
                        var val = parseInt(bar.getAttribute('data-value') || '0', 10);
                        bar.style.transitionDelay = (idx * 80) + 'ms';
                        bar.style.width = Math.max(0, Math.min(100, val)) + '%';
                    });
                } else {
                    bars.forEach(function (bar) { bar.style.transitionDelay = '0ms'; bar.style.width = '0%'; });
                }
            });
        }, { threshold: 0.3 });
        io3.observe(skillsSection);
    }
}

function setupParallax() {
    var el = document.querySelector(".parallax");
    if (!el) return;
    var strength = 12;
    document.addEventListener("mousemove", function (e) {
        var cx = window.innerWidth / 2;
        var cy = window.innerHeight / 2;
        var dx = (e.clientX - cx) / cx;
        var dy = (e.clientY - cy) / cy;
        el.style.transform = "translate(" + (-dx * strength) + "px, " + (-dy * strength) + "px)";
    });
}

function setupHeroTyping(words) {
    var p = document.querySelector("#home .hero-center p");
    if (!p || !Array.isArray(words) || !words.length) return;
    var base = "Turning ideas into beautiful & modern websites";
    var i = 0;
    p.innerHTML = "";
    var line = document.createElement("span");
    line.textContent = words[0];
    var br = document.createElement("br");
    var second = document.createElement("span");
    second.textContent = "✨ " + base;
    p.appendChild(line);
    p.appendChild(br);
    p.appendChild(second);

    setInterval(function () {
        i = (i + 1) % words.length;
        line.classList.add("flip-out");
        setTimeout(function () {
            line.textContent = words[i];
            line.classList.remove("flip-out");
            line.classList.add("flip-in");
            setTimeout(function () { line.classList.remove("flip-in"); }, 400);
        }, 220);
    }, 2200);
}

function setupConfetti() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll(".btn.primary"));
    buttons.forEach(function (btn) {
        btn.addEventListener("click", function (e) {
            for (var i = 0; i < 12; i++) {
                var particle = document.createElement("span");
                particle.className = "confetti";
                particle.style.left = e.clientX + "px";
                particle.style.top = e.clientY + "px";
                document.body.appendChild(particle);
                (function (p) {
                    setTimeout(function () { p.remove(); }, 900);
                })(particle);
            }
        });
    });
}


