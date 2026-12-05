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

  // Static, read-only code block (used for quiz question code snippets).
  function staticCodeBlock(code, lang) {
    const lineCount = code.split("\n").length;
    const linesText = Array.from({ length: lineCount }, (_, i) => i + 1).join("\n");
    const linesEl = el("div", { class: "lines" });
    linesEl.textContent = linesText;
    const pre = el("pre", { html: highlight(code, lang) });
    const wrap = el("div", { class: "code-wrap" }, [linesEl, pre]);
    return el("div", { class: "codeblock" }, [wrap]);
  }

  // Runs code for real against a free, no-key online compiler (Wandbox).
  const WANDBOX_COMPILERS = { java: "openjdk-jdk-21+35", c: "gcc-13.2.0-c" };
  async function runOnWandbox(code, lang) {
    const compiler = WANDBOX_COMPILERS[lang] || WANDBOX_COMPILERS.java;
    const body = { code: code, compiler: compiler };
    if (lang === "c") body["compiler-option-raw"] = "-std=c17";
    const res = await fetch("https://wandbox.org/api/compile.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.status === 429) {
      const err = new Error("rate-limited");
      err.rateLimited = true;
      throw err;
    }
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const ranOk = data.status === "0" || data.status === 0;
    const out = (data.program_output || "").replace(/\n+$/, "");
    if (ranOk) {
      return { text: out || "(no output)", kind: out ? "success" : "neutral" };
    }
    const err = (data.compiler_error || data.program_error || "The program did not run successfully.").trim();
    return { text: (out ? out + "\n\n" : "") + err, kind: "error" };
  }

  // --- cursor-offset + text-model helpers for the contenteditable code editor ---
  // Every newline in the editor is represented as a real <br> element (never a
  // literal "\n" character inside a text node). That is the key design choice:
  // placing a DOM caret at the exact end of a text node that itself ends in "\n"
  // is a genuine cross-browser ambiguity (end-of-line-N vs. start-of-line-N+1),
  // and engines resolve it inconsistently once you start typing again. A <br>
  // element has no such ambiguity: "before it" and "after it" are distinct,
  // well-defined DOM positions in every engine. Each <br> has a fixed "weight"
  // of 1 (matching the single "\n" character it stands for); text nodes weigh
  // their character length. getCursorOffset/setCursorOffset/domToText all share
  // this same weight model so they can never disagree with one another.
  // A lone trailing <br> with nothing after it is ALSO an ambiguous caret position
  // in every engine (this is exactly why native contenteditable keeps a double
  // <br> for an empty trailing line). renderHighlight() appends one of these
  // whenever the code ends in "\n"; it must never count as a real character.
  function isEofPad(node) {
    return node.nodeType === 1 && node.nodeName === "BR" && node.classList.contains("eof-pad");
  }
  function weightOf(node) {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent.length;
    if (isEofPad(node)) return 0;
    if (node.nodeName === "BR") return 1;
    let sum = 0;
    for (const child of node.childNodes) sum += weightOf(child);
    return sum;
  }
  function domToText(container) {
    let out = "";
    for (const child of container.childNodes) {
      if (child.nodeType === Node.TEXT_NODE) out += child.textContent.replace(/\u00a0/g, " ");
      else if (isEofPad(child)) { /* placeholder only, not real content */ }
      else if (child.nodeName === "BR") out += "\n";
      else out += domToText(child);
    }
    return out;
  }
  function getCursorOffset(container) {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) return null;
    const range = sel.getRangeAt(0);
    if (!container.contains(range.startContainer)) return null;
    function resolve(node) {
      if (node === range.startContainer && node.nodeType === Node.TEXT_NODE) {
        return range.startOffset;
      }
      if (node.nodeType === Node.TEXT_NODE || node.nodeName === "BR") return null;
      let sum = 0;
      const kids = node.childNodes;
      for (let i = 0; i < kids.length; i++) {
        const child = kids[i];
        if (node === range.startContainer && i === range.startOffset) return sum;
        if (child === range.startContainer || child.contains(range.startContainer)) {
          const inner = resolve(child);
          if (inner !== null) return sum + inner;
        }
        sum += weightOf(child);
      }
      if (node === range.startContainer && range.startOffset >= kids.length) return sum;
      return null;
    }
    return resolve(container);
  }
  function setCursorOffset(container, offset) {
    const sel = window.getSelection();
    const range = document.createRange();
    let remaining = offset;
    function place(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        const len = node.textContent.length;
        if (remaining <= len) { range.setStart(node, Math.max(remaining, 0)); return true; }
        remaining -= len;
        return false;
      }
      if (node.nodeName === "BR") {
        if (remaining <= 0) { range.setStartBefore(node); return true; }
        if (remaining === 1) { range.setStartAfter(node); return true; }
        remaining -= 1;
        return false;
      }
      for (const child of Array.from(node.childNodes)) {
        if (place(child)) return true;
      }
      return false;
    }
    if (!place(container)) {
      range.selectNodeContents(container);
      range.collapse(false);
    } else {
      range.collapse(true);
    }
    sel.removeAllRanges();
    sel.addRange(range);
  }

  // Editable + runnable code block (used for lesson examples).
  // Uses a single contenteditable <pre> (re-highlighted on every keystroke,
  // with the caret position saved/restored by plain character offset) instead
  // of a textarea-over-highlight overlay, since overlay techniques are prone
  // to drifting out of alignment between browser engines.
  function interactiveCodeBlock(originalCode, lang, output, noRun) {
    const box = el("div", { class: "codeblock" });
    const linesEl = el("div", { class: "lines" });
    const editor = document.createElement("pre");
    editor.className = "code-editor";
    editor.contentEditable = "true";
    editor.spellcheck = false;
    editor.setAttribute("autocapitalize", "off");
    editor.setAttribute("autocorrect", "off");
    editor.setAttribute("translate", "no");

    let currentCode = originalCode;

    function renderHighlight() {
      // Convert every literal newline in the highlighted markup into a real <br>
      // element (see the big comment above getCursorOffset for why). When the
      // code ends in a newline, the trailing line is empty, so add one more
      // placeholder <br> purely so the caret has a real, unambiguous DOM
      // position to land on at the very end (see isEofPad above).
      let html = highlight(currentCode, lang).replace(/\n/g, "<br>");
      if (currentCode.endsWith("\n")) html += '<br class="eof-pad">';
      editor.innerHTML = html;
    }
    function updateLines() {
      const lineCount = currentCode.split("\n").length;
      linesEl.textContent = Array.from({ length: lineCount }, (_, i) => i + 1).join("\n");
    }
    function syncScroll() {
      linesEl.scrollTop = editor.scrollTop;
    }
    function applyEdit(newCode, caretAt) {
      currentCode = newCode;
      renderHighlight();
      updateLines();
      setCursorOffset(editor, caretAt);
      box.classList.toggle("edited", currentCode !== originalCode);
    }

    editor.addEventListener("input", () => {
      const offset = getCursorOffset(editor);
      // Selecting everything and deleting it leaves the browser's OWN bare <br>
      // placeholder behind (not ours - it has no eof-pad class) just so the
      // region stays clickable. Normalize that specific case back to "".
      const isBarePlaceholder = editor.childNodes.length === 1 &&
        editor.firstChild.nodeName === "BR" && !isEofPad(editor.firstChild);
      const text = isBarePlaceholder ? "" : domToText(editor);
      const clampedOffset = offset === null ? text.length : Math.min(offset, text.length);
      applyEdit(text, clampedOffset);
    });
    editor.addEventListener("scroll", syncScroll);
    editor.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        // Handle the newline ourselves instead of letting contenteditable insert
        // its own <br>: at end-of-content the browser inserts TWO <br> elements
        // (one real break, one invisible placeholder), and Range.toString() counts
        // <br> as 0 chars while innerText counts each as 1 newline - that mismatch
        // silently corrupts the cursor offset. Same approach as Tab below.
        e.preventDefault();
        const offset = getCursorOffset(editor);
        if (offset === null) return;
        applyEdit(currentCode.slice(0, offset) + "\n" + currentCode.slice(offset), offset + 1);
      } else if (e.key === "Tab") {
        e.preventDefault();
        const offset = getCursorOffset(editor);
        if (offset === null) return;
        applyEdit(currentCode.slice(0, offset) + "    " + currentCode.slice(offset), offset + 4);
      }
    });
    editor.addEventListener("paste", (e) => {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData("text/plain");
      const offset = getCursorOffset(editor);
      if (offset === null) return;
      applyEdit(currentCode.slice(0, offset) + text + currentCode.slice(offset), offset + text.length);
    });

    const codeArea = el("div", { class: "code-area" }, [editor]);
    const wrapRow = el("div", { class: "code-wrap" }, [linesEl, codeArea]);
    box.appendChild(wrapRow);
    renderHighlight();
    updateLines();

    const runRow = el("div", { class: "run-row" });
    if (!noRun) {
      const runBtn = el("button", { class: "run-btn" });
      runBtn.textContent = "Run \u25B6";
      const resetBtn = el("button", { class: "reset-btn" });
      resetBtn.textContent = "Reset";
      resetBtn.style.display = "none";
      const hint = el("span", { class: "run-hint" });
      hint.textContent = "Edit the code, then Run it \u2014 real compiler, real output.";

      const outPanel = el("div", { class: "output-panel" });
      const label = el("span", { class: "label" }); label.textContent = "Output";
      const body = document.createElement("pre");
      body.className = "output-body";
      outPanel.appendChild(label);
      outPanel.appendChild(body);

      runBtn.addEventListener("click", async () => {
        runBtn.disabled = true;
        runBtn.textContent = "Running\u2026";
        outPanel.classList.add("show");
        body.className = "output-body neutral";
        body.textContent = "Compiling and running\u2026";
        try {
          const result = await runOnWandbox(currentCode, lang);
          body.textContent = result.text;
          body.className = "output-body " + result.kind;
        } catch (err) {
          body.textContent = err && err.rateLimited
            ? "The free code runner is busy right now (rate-limited). Wait a few seconds and press Run again."
            : "Couldn't reach the code runner. Check your connection and try again.";
          body.className = "output-body error";
        }
        runBtn.disabled = false;
        runBtn.textContent = "Run \u25B6";
      });

      resetBtn.addEventListener("click", () => {
        applyEdit(originalCode, 0);
        resetBtn.style.display = "none";
        outPanel.classList.remove("show");
      });
      editor.addEventListener("input", () => {
        resetBtn.style.display = currentCode !== originalCode ? "inline-block" : "none";
      });

      runRow.appendChild(runBtn);
      runRow.appendChild(resetBtn);
      runRow.appendChild(hint);
      box.appendChild(runRow);
      box.appendChild(outPanel);
    } else {
      const hint = el("span", { class: "run-hint" });
      hint.textContent = "This shows a debugger session, not standalone code \u2014 displayed for reference.";
      runRow.appendChild(hint);
      box.appendChild(runRow);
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
      section.appendChild(interactiveCodeBlock(lesson.code, lang, lesson.output, lesson.noRun));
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
      if (q.code) qWrap.appendChild(staticCodeBlock(q.code, lang));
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
