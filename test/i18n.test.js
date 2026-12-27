const test = require("node:test");
const assert = require("node:assert/strict");
const { createTranslator, isolate } = require("../wwwroot/js/i18n.js");

const LRI = "⁦";
const PDI = "⁩";

function sample() {
  const t = createTranslator();
  t.add("ar", {
    Ready: "جاهز",
    empty: "فارغ",
    "Bubble Sort": "الفرز الفقاعي",
    "Visit {0}; queue: {1}": "زيارة {0}؛ الطابور: {1}",
    "Visit {0}": "زيارة {0} فقط",
    "Compare {0} and {1}": "قارن {0} و{1}",
    "Compare {0} with pivot {1}": "قارن {0} بالمحور {1}",
    "Complexity O(n log n)": "التعقيد O(n log n)",
  });
  return t;
}

test("English is returned untouched", () => {
  const t = sample();
  assert.equal(t.translate("en", "Ready"), "Ready");
});

test("exact entries translate and keep surrounding whitespace", () => {
  const t = sample();
  assert.equal(t.translate("ar", "  Ready\n"), "  جاهز\n");
  assert.equal(t.translate("ar", "Bubble\n    Sort"), "الفرز الفقاعي");
});

test("unknown text is returned unchanged and recorded as missing", () => {
  const t = sample();
  assert.equal(t.translate("ar", "Something new here"), "Something new here");
  assert.deepEqual([...t.missing], ["Something new here"]);
});

test("patterns capture and translate the captured parts", () => {
  const t = sample();
  assert.equal(t.translate("ar", "Compare 3 and 4"), "قارن 3 و4");
  assert.equal(
    t.translate("ar", "Visit A; queue: empty"),
    `زيارة ${LRI}A${PDI}؛ الطابور: فارغ`,
  );
});

test("the most specific pattern wins regardless of registration order", () => {
  const t = sample();
  assert.equal(t.translate("ar", "Compare 5 with pivot 9"), "قارن 5 بالمحور 9");
  assert.equal(t.translate("ar", "Visit A; queue: B, C"), `زيارة ${LRI}A${PDI}؛ الطابور: ${LRI}B, C${PDI}`);
});

test("Latin code inside a translation is isolated so brackets do not flip", () => {
  assert.equal(isolate("التعقيد O(n log n) دائما"), `التعقيد ${LRI}O(n log n)${PDI} دائما`);
  assert.equal(isolate("استخدم BFS."), `استخدم ${LRI}BFS${PDI}.`);
  assert.equal(isolate("بدون لاتيني"), "بدون لاتيني");
  // the brackets around an English name stay paired with it
  assert.equal(isolate("الفرز الفقاعي (Bubble Sort)"), `الفرز الفقاعي ${LRI}(Bubble Sort)${PDI}`);
  const t = sample();
  assert.equal(t.translate("ar", "Complexity O(n log n)"), `التعقيد ${LRI}O(n log n)${PDI}`);
});

test("text without letters is never looked up", () => {
  const t = sample();
  assert.equal(t.translate("ar", "12 / 34"), "12 / 34");
  assert.equal(t.missing.size, 0);
});

// ── Arabic dictionaries ──────────────────────────────────────────────────────────────────

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const AlgorithmCore = require("../wwwroot/js/algorithm-core.js");

const LOCALES = path.join(__dirname, "..", "wwwroot", "js", "locales");
const PAGES = ["home", "sorting", "trees", "graphs", "dp", "greedy", "textbook"];

/** Runs the dictionary files the way the browser does and returns the translator plus the raw entries. */
function loadArabic(...names) {
  const translator = createTranslator();
  const raw = [];
  const sandbox = {
    VSI18n: {
      add(lang, entries) {
        raw.push(entries);
        translator.add(lang, entries);
      },
    },
  };
  for (const name of names) {
    vm.runInNewContext(fs.readFileSync(path.join(LOCALES, `ar.${name}.js`), "utf8"), sandbox, {
      filename: `ar.${name}.js`,
    });
  }
  return { translator, raw };
}

const placeholders = (text) => (text.match(/\{\d+\}/g) || []).sort().join(",");

test("every Arabic dictionary file loads", () => {
  for (const name of ["common", ...PAGES]) {
    assert.doesNotThrow(() => loadArabic(name), `ar.${name}.js`);
  }
});

test("every Arabic translation keeps the placeholders of its English key", () => {
  for (const name of ["common", ...PAGES]) {
    const { raw } = loadArabic(name);
    for (const entries of raw) {
      for (const [key, value] of Object.entries(entries)) {
        assert.equal(placeholders(value), placeholders(key), `ar.${name}.js: ${key}`);
        assert.ok(value.trim().length > 0, `ar.${name}.js: empty translation for ${key}`);
      }
    }
  }
});

test("Arabic text is really Arabic: every translation contains an Arabic letter or is code", () => {
  for (const name of ["common", ...PAGES]) {
    const { raw } = loadArabic(name);
    for (const entries of raw) {
      for (const [key, value] of Object.entries(entries)) {
        if (/[؀-ۿ]/.test(value)) continue;
        // allowed to stay Latin: a code-like identifier such as "DP" or "O(n)"
        assert.match(value, /^[\w\s.:/()[\]+*=<>|%{}-]+$/, `ar.${name}.js: ${key} -> ${value}`);
      }
    }
  }
});

function engineStrings(runs) {
  const out = new Set();
  const add = (text) => {
    if (typeof text === "string" && /[A-Za-z]{3,}/.test(text)) out.add(text);
  };
  for (const result of runs) {
    for (const step of result.steps || []) {
      add(step.message);
      add(step.caption);
      for (const item of step.items || []) {
        add(item.meta);
        add(item.label);
      }
    }
  }
  return [...out];
}

// Sample data the visualizers run on (patterns over the alphabet A-D, a few words): the same in every language.
const SAMPLE_WORDS = new Set(["she", "hers"]);
const isSampleData = (text) => SAMPLE_WORDS.has(text) || /^[A-D]+$/i.test(text);

function assertAllTranslated(translator, strings, label) {
  const untranslated = strings.filter(
    (text) => !isSampleData(text) && translator.translate("ar", text) === text,
  );
  assert.deepEqual(untranslated, [], `${label}: no Arabic for these engine messages`);
}

test("every sorting step message has an Arabic translation", () => {
  const { translator } = loadArabic("common", "sorting");
  const keys = ["bubble", "selection", "insertion", "merge", "quick", "heap", "shell", "counting", "radix"];
  const runs = keys.flatMap((key) => [
    AlgorithmCore.sorting.run(key, [5, 3, 8, 1, 9, 2, 7]),
    AlgorithmCore.sorting.run(key, [1, 2, 3, 4]),
  ]);
  const strings = engineStrings(runs);
  assert.ok(strings.length > 20);
  assertAllTranslated(translator, strings, "sorting");
});

test("every DP and greedy step message has an Arabic translation", () => {
  const dp = loadArabic("common", "dp");
  const dpRuns = ["fib", "coin", "knapsack", "lcs", "edit", "matrix", "lis"].map((k) => AlgorithmCore.dp.run(k));
  assertAllTranslated(dp.translator, engineStrings(dpRuns), "dp");

  const greedy = loadArabic("common", "greedy");
  const greedyRuns = ["activity", "interval", "fractional", "jobs", "setcover", "huffman"].map((k) =>
    AlgorithmCore.greedy.run(k),
  );
  assertAllTranslated(greedy.translator, engineStrings(greedyRuns), "greedy");
});

test("every textbook topic step message has an Arabic translation", () => {
  const { translator } = loadArabic("common", "textbook");
  const runs = [];
  for (const [topic, keys] of Object.entries(textbookKeys())) {
    for (const key of keys) {
      runs.push(AlgorithmCore.topics.run(topic, key));
      // a larger item count makes the engine invent extra, "generated" items
      runs.push(AlgorithmCore.topics.run(topic, key, { size: 14 }));
      runs.push(AlgorithmCore.topics.run(topic, key, { size: 5, randomize: true }));
    }
  }
  assertAllTranslated(translator, engineStrings(runs), "textbook");
});

/** The topic/key pairs the textbook pages offer, as asserted by the engine test suite. */
function textbookKeys() {
  const testSource = fs.readFileSync(path.join(__dirname, "algorithm-core.test.js"), "utf8");
  const block = testSource.slice(testSource.indexOf("const keys = {"), testSource.indexOf("for (const [topic, topicKeys]"));
  const keys = {};
  for (const m of block.matchAll(/(\w+): \[([^\]]*)\]/g)) {
    keys[m[1]] = [...m[2].matchAll(/"([^"]+)"/g)].map((k) => k[1]);
  }
  return keys;
}

test("every text on the privacy page and in the footer has an Arabic translation", () => {
  const { translator } = loadArabic("common", "privacy");
  const views = ["Views/Home/Privacy.cshtml", "Views/Shared/_Footer.cshtml", "Views/Shared/_OpenSource.cshtml"];
  const sources = views.map((view) => fs.readFileSync(path.join(__dirname, "..", view), "utf8"));
  const settings = [...sources[0].matchAll(/ViewData\["(?:Title|Description)"\] = "([^"]+)"/g)].map((m) => m[1]);
  const texts = sources
    .flatMap((source) => [...source.matchAll(/>([^<>]+)</g)].map((m) => m[1].replace(/\s+/g, " ").trim()))
    // "@@" is an email address in Razor; it and the site's name stay as they are.
    .filter((text) => /[A-Za-z]{3,}/.test(text) && !text.includes("@@") && text !== "VisualizedAlgorithms");
  assert.equal(settings.length, 2);
  assert.ok(texts.length > 30);
  assertAllTranslated(translator, [...settings, ...texts], "privacy");
});

test("the privacy page keeps the statements US and EU law ask for", () => {
  const page = fs.readFileSync(path.join(__dirname, "..", "Views/Home/Privacy.cshtml"), "utf8").replace(/\s+/g, " ");
  for (const part of ["run by Cobaltwright, based in the United States", "vs-lang", "Cloudflare Web Analytics", "IONOS hosts our mailbox", "withdraw your consent", "no automated decisions", "HTTPS only", "legal grounds", "within one month", "data protection authority", "Global Privacy Control", "Children"]) {
    assert.ok(page.includes(part), part);
  }
});
