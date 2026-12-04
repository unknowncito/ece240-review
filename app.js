// Shared render engine for the review site (CMU CS Academy-style docs layout).
// Expects a global COURSE object (see content.js) with:
// { title, subtitle, lang: "java"|"c", footer, storageKey, units: [...] }

(function () {
  "use strict";

  const KEYWORDS = {
    java: ["abstract","assert","boolean","break","byte","case","catch","char","class","const",
      "continue","default","do","double","else","enum","extends","final","finally","float","for",
      "goto","if","implements","import","instanceof","int","interface","long","native","new",
      "package","private","protected","public","return","short","static","strictfp","super",
      "switch","synchronized","this","throw","throws","transient","try","void","volatile","while",
      "var","true","false","null"],
    c: ["auto","break","case","char","const","continue","default","do","double","else","enum",
      "extern","float","for","goto","if","inline","int","long","register","restrict","return",
      "short","signed","sizeof","static","struct","switch","typedef","union","unsigned","void",
      "volatile","while","NULL","uint8_t","uint16_t","uint32_t","int8_t","int16_t","int32_t",
      "FILE","size_t"],
  };

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlight(code, lang) {
    const kws = KEYWORDS[lang] || KEYWORDS.java;
    const kwPattern = kws.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    const master = new RegExp(
      "(//[^\\n]*)" +                               // 1 line comment
      "|(/\\*[\\s\\S]*?\\*/)" +                       // 2 block comment
      '|("(?:\\\\.|[^"\\\\])*")' +                    // 3 double-quoted string
      "|('(?:\\\\.|[^'\\\\])*')" +                    // 4 char/single-quoted
      "|(^\\s*#\\s*\\w+)" +                           // 5 C preprocessor directive (line start)
      "|\\b(" + kwPattern + ")\\b" +                  // 6 keyword
      "|\\b(\\d+\\.?\\d*[lLfFdD]?)\\b" +               // 7 number
      "|\\b([A-Za-z_]\\w*)(?=\\()",                    // 8 function call name
      "gm"
    );
    let out = "";
    let last = 0;
    let m;
    while ((m = master.exec(code)) !== null) {
      out += escapeHtml(code.slice(last, m.index));
      if (m[1] !== undefined) out += '<span class="tok-cmt">' + escapeHtml(m[1]) + "</span>";
      else if (m[2] !== undefined) out += '<span class="tok-cmt">' + escapeHtml(m[2]) + "</span>";
      else if (m[3] !== undefined) out += '<span class="tok-str">' + escapeHtml(m[3]) + "</span>";
      else if (m[4] !== undefined) out += '<span class="tok-str">' + escapeHtml(m[4]) + "</span>";
      else if (m[5] !== undefined) out += '<span class="tok-pp">' + escapeHtml(m[5]) + "</span>";
      else if (m[6] !== undefined) out += '<span class="tok-kw">' + escapeHtml(m[6]) + "</span>";
      else if (m[7] !== undefined) out += '<span class="tok-num">' + escapeHtml(m[7]) + "</span>";
      else if (m[8] !== undefined) out += '<span class="tok-fn">' + escapeHtml(m[8]) + "</span>";
      last = master.lastIndex;
    }
    out += escapeHtml(code.slice(last));
    return out;
  }

  function el(tag, attrs, children) {
    const e = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else e.setAttribute(k, v);
    }
    (children || []).forEach(c => { if (c) e.appendChild(c); });
    return e;
  }

  function codeBlock(code, lang, output) {
    const lineCount = code.split("\n").length;
    const linesText = Array.from({ length: lineCount }, (_, i) => i + 1).join("\n");
    const linesEl = el("div", { class: "lines" });
    linesEl.textContent = linesText;
    const pre = el("pre", { html: highlight(code, lang) });
    const wrap = el("div", { class: "code-wrap" }, [linesEl, pre]);
    const box = el("div", { class: "codeblock" }, [wrap]);

    if (output !== undefined && output !== null) {
      const outPanel = el("div", { class: "output-panel" });
      const label = el("span", { class: "label" }); label.textContent = "Output";
      const body = document.createElement("span");
      body.textContent = output;
      outPanel.appendChild(label);
      outPanel.appendChild(body);

      const btn = el("button", { class: "run-btn" });
      btn.textContent = "Run Example \u25B6";
      btn.addEventListener("click", () => {
        const showing = outPanel.classList.toggle("show");
        btn.textContent = showing ? "Hide Output" : "Run Example \u25B6";
      });
      const runRow = el("div", { class: "run-row" }, [btn]);
      box.appendChild(runRow);
      box.appendChild(outPanel);
    }
    return box;
  }

  function trackCheckbox(storageKey, id) {
    const wrap = el("label", { class: "track" });
    const input = document.createElement("input");
    input.type = "checkbox";
    const span = document.createElement("span");
    span.textContent = "Mark reviewed";
    wrap.appendChild(input);
    wrap.appendChild(span);

    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    if (saved[id]) { input.checked = true; wrap.classList.add("done"); }
    input.addEventListener("change", () => {
      const state = JSON.parse(localStorage.getItem(storageKey) || "{}");
      state[id] = input.checked;
      localStorage.setItem(storageKey, JSON.stringify(state));
      wrap.classList.toggle("done", input.checked);
    });
    return wrap;
  }

  function renderLesson(lesson, lang, storageKey, idPrefix) {
    const id = idPrefix + "-" + lesson.id;
    const h3 = el("h3", { id });
    const titleSpan = document.createElement("span");
    titleSpan.textContent = lesson.heading;
    h3.appendChild(titleSpan);
    h3.appendChild(trackCheckbox(storageKey, id));

    const body = el("div", { html: lesson.html });
    const section = el("div", { class: "lesson" }, [h3, body]);
    if (lesson.code) {
      section.appendChild(codeBlock(lesson.code, lang, lesson.output));
    }
    return section;
  }

  function renderQuiz(quiz, idPrefix, storageKey, lang) {
    const id = idPrefix + "-quiz";
    const head = el("div", { class: "quiz-head" });
    const h3 = el("h3", { id });
    h3.textContent = "Check your understanding";
    const scorePill = el("span", { class: "quiz-score" });
    scorePill.textContent = "0 / " + quiz.length;
    head.appendChild(h3);
    head.appendChild(scorePill);

    const box = el("div", { class: "quiz-box" }, [head]);
    let correctCount = 0;

    quiz.forEach((q, qi) => {
      const qWrap = el("div", { class: "qitem" });
      const stem = el("p", { class: "qstem" });
      stem.textContent = (qi + 1) + ". " + q.stem;
      qWrap.appendChild(stem);
      if (q.code) qWrap.appendChild(codeBlock(q.code, lang, null));
      const optsWrap = el("div", { class: "options" });
      const letters = "ABCDE";
      let answered = false;
      q.options.forEach((optText, oi) => {
        const btn = el("button", { class: "qoption" });
        const let_ = el("span", { class: "let" });
        let_.textContent = letters[oi];
        const txt = document.createElement("span");
        txt.textContent = optText;
        btn.appendChild(let_);
        btn.appendChild(txt);

        const explain = el("div", { class: "qexplain" });
        explain.textContent = q.rationale;

        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const correct = oi === q.correct;
          if (correct) correctCount++;
          scorePill.textContent = correctCount + " / " + quiz.length;
          Array.from(optsWrap.children).forEach((child, ci) => {
            child.classList.add("locked");
            if (ci === q.correct) child.classList.add("correct");
            else if (ci === oi) child.classList.add("incorrect");
          });
          qWrap.appendChild(explain);
          explain.classList.add("show");
        });
        optsWrap.appendChild(btn);
      });
      qWrap.appendChild(optsWrap);
      box.appendChild(qWrap);
    });
    return box;
  }

  function buildToc(course) {
    const toc = document.getElementById("toc");
    course.units.forEach((unit, ui) => {
      const uLink = el("a", { href: "#" + unit.id, class: "unit-link toc-link" });
      uLink.textContent = unit.title;
      toc.appendChild(uLink);
      unit.lessons.forEach(lesson => {
        const id = unit.id + "-" + lesson.id;
        const a = el("a", { href: "#" + id, class: "lesson-link toc-link" });
        a.textContent = lesson.heading;
        toc.appendChild(a);
      });
      if (unit.quiz && unit.quiz.length) {
        const a = el("a", { href: "#" + unit.id + "-quiz", class: "lesson-link quiz-link toc-link" });
        a.textContent = "Check your understanding";
        toc.appendChild(a);
      }
    });
  }

  function setupScrollSpy() {
    const links = Array.from(document.querySelectorAll(".toc-link"));
    const map = new Map();
    links.forEach(l => {
      const id = l.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (target) map.set(target, l);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const link = map.get(entry.target);
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.remove("active"));
          link.classList.add("active");
        }
      });
    }, { rootMargin: "-80px 0px -75% 0px", threshold: 0 });
    map.forEach((_, target) => io.observe(target));
  }

  function render(course) {
    document.title = course.title;
    document.getElementById("bannerTitle").textContent = course.title;
    document.getElementById("bannerSub").textContent = course.subtitle;
    document.getElementById("footerNote").textContent = course.footer;

    const main = document.getElementById("main");
    course.units.forEach(unit => {
      const h2 = el("h2", { id: unit.id });
      h2.textContent = unit.title;
      const unitEl = el("div", { class: "unit" }, [h2]);
      if (unit.intro) {
        const p = el("p", { class: "unit-intro" });
        p.textContent = unit.intro;
        unitEl.appendChild(p);
      }
      unit.lessons.forEach(lesson => {
        unitEl.appendChild(renderLesson(lesson, course.lang, course.storageKey, unit.id));
      });
      if (unit.quiz && unit.quiz.length) {
        unitEl.appendChild(renderQuiz(unit.quiz, unit.id, course.storageKey, course.lang));
      }
      main.appendChild(unitEl);
    });

    buildToc(course);
    setupScrollSpy();
  }

  window.addEventListener("DOMContentLoaded", () => render(COURSE));
})();
