#!/usr/bin/env node
// Numeric verification: recomputes numeric answers from human-written checks.
//
//   node scripts/verify-numeric.mjs              check every question that has a `check` block
//   node scripts/verify-numeric.mjs --warn-only  same, but always exit 0 (used by `npm run build`)
//   node scripts/verify-numeric.mjs --self-test  run the EXAMPLE fixture and confirm the script works
//   node scripts/verify-numeric.mjs --record     also append passing checks to content-review/signals.csv
//
// A question opts in with a `check` block written by a person who has worked it:
//
//   check: {
//     givens: { v0: 0, v: 24, t: 6.0 },      // numbers from the stem, in the units the answer uses
//     compute: '(v0 + v) / 2 * t',           // expression for the keyed answer
//     tolerance: 0.02,                       // optional relative tolerance (default 0.02 = 2%)
//   }
//
// The script evaluates `compute` with a small built-in evaluator (no eval, no
// network, no AI), reads the first number in each choice, and reports:
//   FAIL  the computed value doesn't match the keyed choice
//   WARN  it also matches another choice (ambiguous key)
//
// A passing check is a SIGNAL only (it catches arithmetic and unit slips, not
// wrong physics or misleading distractors). It never sets `reviewed`.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, importTs, loadAllQuestions } from './lib/load-content.mjs';

// ---------- expression evaluator ----------

const DEG = Math.PI / 180;
const FUNCS = {
  sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log, log10: Math.log10, log: Math.log10,
  sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan,
  // Degree versions, since AP problems give angles in degrees.
  sind: (x) => Math.sin(x * DEG), cosd: (x) => Math.cos(x * DEG), tand: (x) => Math.tan(x * DEG),
  asind: (x) => Math.asin(x) / DEG, acosd: (x) => Math.acos(x) / DEG, atand: (x) => Math.atan(x) / DEG,
  min: Math.min, max: Math.max, hypot: Math.hypot,
};
const CONSTANTS = { pi: Math.PI };

function tokenize(src) {
  const tokens = [];
  const re = /\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(\*\*|[-+*/^(),]))/y;
  let i = 0;
  while (i < src.length) {
    if (/^\s*$/.test(src.slice(i))) break;
    re.lastIndex = i;
    const m = re.exec(src);
    if (!m) throw new Error(`unexpected character at "${src.slice(i, i + 10)}"`);
    if (m[1]) tokens.push({ t: 'num', v: Number(m[1]) });
    else if (m[2]) tokens.push({ t: 'id', v: m[2] });
    else tokens.push({ t: 'op', v: m[3] === '**' ? '^' : m[3] });
    i = re.lastIndex;
  }
  return tokens;
}

/** Evaluates an arithmetic expression: + - * / ^ (or **), unary minus, parentheses, FUNCS, givens. */
export function evaluate(expr, vars = {}) {
  const tokens = tokenize(String(expr));
  let pos = 0;
  const peek = () => tokens[pos];
  const take = (v) => {
    const tok = tokens[pos];
    if (v !== undefined && (!tok || tok.v !== v)) throw new Error(`expected "${v}"`);
    pos++;
    return tok;
  };
  // expr := term (('+'|'-') term)*
  function parseExpr() {
    let v = parseTerm();
    while (peek()?.t === 'op' && (peek().v === '+' || peek().v === '-')) v = take().v === '+' ? v + parseTerm() : v - parseTerm();
    return v;
  }
  // term := unary (('*'|'/') unary)*
  function parseTerm() {
    let v = parseUnary();
    while (peek()?.t === 'op' && (peek().v === '*' || peek().v === '/')) v = take().v === '*' ? v * parseUnary() : v / parseUnary();
    return v;
  }
  // unary := ('-'|'+') unary | power
  function parseUnary() {
    if (peek()?.t === 'op' && (peek().v === '-' || peek().v === '+')) return take().v === '-' ? -parseUnary() : parseUnary();
    return parsePower();
  }
  // power := atom ('^' unary)?   (right-associative, so -2^2 = -4 and 2^-1 = 0.5)
  function parsePower() {
    const base = parseAtom();
    if (peek()?.t === 'op' && peek().v === '^') {
      take();
      return base ** parseUnary();
    }
    return base;
  }
  function parseAtom() {
    const tok = take();
    if (!tok) throw new Error('unexpected end of expression');
    if (tok.t === 'num') return tok.v;
    if (tok.t === 'op' && tok.v === '(') {
      const v = parseExpr();
      take(')');
      return v;
    }
    if (tok.t === 'id') {
      if (peek()?.v === '(') {
        const fn = FUNCS[tok.v];
        if (!fn) throw new Error(`unknown function "${tok.v}"`);
        take('(');
        const argv = [parseExpr()];
        while (peek()?.v === ',') {
          take(',');
          argv.push(parseExpr());
        }
        take(')');
        return fn(...argv);
      }
      if (Object.hasOwn(vars, tok.v)) return Number(vars[tok.v]);
      if (Object.hasOwn(CONSTANTS, tok.v)) return CONSTANTS[tok.v];
      throw new Error(`unknown name "${tok.v}" (add it to givens)`);
    }
    throw new Error(`unexpected "${tok.v}"`);
  }
  const value = parseExpr();
  if (pos < tokens.length) throw new Error(`unexpected "${tokens[pos].v}"`);
  if (!Number.isFinite(value)) throw new Error('result is not a finite number');
  return value;
}

// ---------- reading numbers from answer choices ----------

/** The first number in a choice, e.g. "$1.2 \times 10^{3}\ \text{N}$" → 1200, "−4.9 m/s²" → -4.9. */
export function choiceNumber(choice) {
  const s = String(choice)
    .replace(/[\u2212\u2013]/g, '-')
    .replace(/\\,|\\ |\\!|~/g, ' ')
    .replace(/\{,\}/g, '');
  const m = s.match(/(-?\s*\d+(?:,\d{3})*(?:\.\d+)?|-?\s*\.\d+)(?:\s*(?:\\times|×|x|\\cdot)\s*10\^\{?\s*([-+−]?\d+)\s*\}?|[eE]([-+]?\d+))?/);
  if (!m) return null;
  let v = Number(m[1].replace(/\s|,/g, ''));
  const exp = m[2] ?? m[3];
  if (exp !== undefined) v *= 10 ** Number(String(exp).replace('−', '-'));
  return Number.isFinite(v) ? v : null;
}

const close = (a, b, tol) => (b === 0 ? Math.abs(a) <= tol : Math.abs(a - b) / Math.abs(b) <= tol);

/** Runs one item's check. Returns { status: 'pass'|'fail'|'warn'|'error', message, value }. */
export function runCheck(item) {
  const { check } = item;
  try {
    if (!check || typeof check.compute !== 'string') throw new Error('check.compute must be a string');
    const tol = check.tolerance ?? 0.02;
    const value = evaluate(check.compute, check.givens ?? {});
    const keyed = choiceNumber(item.choices[item.answer]);
    if (keyed === null) return { status: 'error', value, message: `keyed choice "${item.choices[item.answer]}" has no number` };
    if (!close(value, keyed, tol)) {
      const better = item.choices.findIndex((c) => {
        const n = choiceNumber(c);
        return n !== null && close(value, n, tol);
      });
      const hint = better >= 0 ? `; it matches choice ${'ABCDEFGH'[better]} instead` : '';
      return { status: 'fail', value, message: `computed ${fmt(value)} but the key is ${fmt(keyed)} (choice ${'ABCDEFGH'[item.answer]})${hint}` };
    }
    const others = item.choices
      .map((c, i) => [i, choiceNumber(c)])
      .filter(([i, n]) => i !== item.answer && n !== null && close(value, n, tol));
    if (others.length)
      return { status: 'warn', value, message: `computed ${fmt(value)} matches the key but also choice ${others.map(([i]) => 'ABCDEFGH'[i]).join(', ')}` };
    return { status: 'pass', value, message: `computed ${fmt(value)} matches choice ${'ABCDEFGH'[item.answer]}` };
  } catch (err) {
    return { status: 'error', message: err.message };
  }
}

const fmt = (v) => (Math.abs(v) >= 1e4 || (Math.abs(v) < 1e-2 && v !== 0) ? v.toExponential(3) : String(Number(v.toPrecision(4))));

// ---------- main ----------

function report(items) {
  const results = items.map((q) => ({ q, r: runCheck(q.item) }));
  for (const { q, r } of results) if (r.status !== 'pass') console.log(`  ${r.status.toUpperCase().padEnd(5)} ${q.id}: ${r.message}`);
  const n = (s) => results.filter((x) => x.r.status === s).length;
  return { results, pass: n('pass'), fail: n('fail'), warn: n('warn'), error: n('error') };
}

async function selfTest() {
  const mod = await importTs(`export { EXAMPLE_ITEMS } from './scripts/fixtures/numeric-examples.ts';`);
  console.log('verify-numeric self-test (EXAMPLE fixture, not site content):');
  const items = mod.EXAMPLE_ITEMS.map((item) => ({ id: item.id, item }));
  const { results } = report(items);
  let ok = true;
  for (const { q, r } of results) {
    const expected = q.item.expect;
    const good = r.status === expected;
    ok &&= good;
    console.log(`  ${good ? 'ok  ' : 'BAD '} ${q.id}: expected ${expected}, got ${r.status}`);
  }
  // Evaluator spot checks.
  const cases = [
    ['2 + 3 * 4', 14], ['(2 + 3) * 4', 20], ['-2^2', -4], ['2^-1', 0.5], ['2^3^2', 512],
    ['sqrt(2 * 20 / 9.8)', Math.sqrt(40 / 9.8)], ['sind(30)', 0.5], ['max(1, 4, 2)', 4], ['1.5e3 / 3', 500],
  ];
  for (const [expr, want] of cases) {
    const got = evaluate(expr);
    const good = Math.abs(got - want) < 1e-9;
    ok &&= good;
    if (!good) console.log(`  BAD  evaluate("${expr}") = ${got}, expected ${want}`);
  }
  for (const [choice, want] of [['72 m', 72], ['$-4.9\\ \\text{m/s}^2$', -4.9], ['$1.2 \\times 10^{3}\\ \\text{N}$', 1200], ['−3.0 J', -3]]) {
    const got = choiceNumber(choice);
    const good = got !== null && Math.abs(got - want) < 1e-9;
    ok &&= good;
    if (!good) console.log(`  BAD  choiceNumber("${choice}") = ${got}, expected ${want}`);
  }
  for (const bad of ['process.exit()', 'constructor', '2 +', 'foo(1)']) {
    let threw = false;
    try {
      evaluate(bad);
    } catch {
      threw = true;
    }
    ok &&= threw;
    if (!threw) console.log(`  BAD  evaluate("${bad}") should have been rejected`);
  }
  console.log(ok ? 'self-test passed.' : 'self-test FAILED.');
  return ok;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) {
    process.exitCode = (await selfTest()) ? 0 : 1;
    return;
  }
  const all = await loadAllQuestions();
  const withCheck = all.filter((q) => q.item.check);
  console.log(`verify-numeric: ${withCheck.length} of ${all.length} questions have a human-written check.`);
  const { results, pass, fail, warn, error } = report(withCheck);
  console.log(`  ${pass} pass, ${fail} fail, ${warn} ambiguous, ${error} error. (A pass is a signal, never a review.)`);
  if (args.includes('--record') && results.length) {
    const file = path.join(ROOT, 'content-review/signals.csv');
    if (!fs.existsSync(file)) fs.writeFileSync(file, 'id,signal,date,result,note\n');
    const today = new Date().toISOString().slice(0, 10);
    const rows = results.map(({ q, r }) => [q.id, 'verify-numeric', today, r.status, JSON.stringify(r.message)].join(','));
    fs.appendFileSync(file, rows.join('\n') + '\n');
    console.log(`  Recorded ${rows.length} result(s) in content-review/signals.csv.`);
  }
  if (fail || error) process.exitCode = 1;
}

const warnOnly = process.argv.includes('--warn-only');
main()
  .catch((err) => {
    console.error('verify-numeric could not run:', err.message);
    process.exitCode = 1;
  })
  .finally(() => {
    if (warnOnly && process.exitCode) {
      console.warn('verify-numeric: problems found (warning only; the build continues).');
      process.exitCode = 0;
    }
  });
