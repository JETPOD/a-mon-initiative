// Run with Playwright: node --test tests/delegations-critiques.chromium.cjs
// Set CHROMIUM_PATH to use a system Chromium.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { test } = require('node:test');
const { chromium } = require('playwright');

const index = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;

async function openGame(t) {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  t.after(() => browser.close());
  const page = await browser.newPage();
  await page.route('https://**/*', route => route.abort());
  await page.goto(index);
  return page;
}

async function runModule(t, { module = 1, situation = 0, action = 0, choice = 'AS' }) {
  const page = await openGame(t);
  await page.locator(`.module [data-act="start"][data-m="${module}"]`).click();
  const answers = await page.evaluate(id =>
    MODULES.find(m => m.id === id).situations.map(s => s.actions.map(a => a.ok[0])), module);
  answers[situation][action] = choice;
  let feedback;

  for (const [s, choices] of answers.entries()) {
    await page.evaluate(columns => {
      columns.forEach((col, i) => document.querySelector(`#a${i} [data-c="${col}"]`).click());
    }, choices);
    await page.locator('[data-act="validate"]').click();
    if (s === situation) feedback = await page.locator(`#a${action} .fb`).innerText();
    await page.locator('[data-act="next"]').click();
  }

  const kpis = await page.locator('.kpis .kpi b').allTextContents();
  const criticalItems = await page.locator('.report .alert li').allTextContents();
  const criticalHeading = await page.locator('.report .alert h3').allTextContents();
  const verdict = await page.locator('.report .lede').innerText();
  await page.locator('[data-act="attest"]').click();
  const level = await page.locator('.sga-badge').innerText();
  return { feedback, kpis, criticalItems, criticalHeading, verdict, level };
}

test('C. difficile : la délégation reste une erreur de cadre et bloque la réussite à 95 %', async t => {
  const result = await runModule(t, {});
  assert.equal(result.level, 'Palier : Participation');
  assert.deepEqual(result.kpis, ['19/20', '0', '0', '1', '0', '0']);
  assert.match(result.feedback, /Hors de votre cadre/i);
  assert.match(result.feedback, /Erreur critique/);
  assert.match(result.verdict, /Au moins une décision critique/);
  assert.deepEqual(result.criticalHeading, ['Erreurs critiques à reprendre (1)']);
  assert.equal(result.criticalItems.length, 1);
  assert.match(result.criticalItems[0], /Mettre en place les précautions complémentaires contact C\. difficile/);
  assert.match(result.criticalItems[0], /Délégation à risque/);
});

test('C. difficile : déléguer la demande de test reste une erreur de cadre seule à 95 %', async t => {
  const result = await runModule(t, { action: 1 });
  assert.equal(result.level, 'Palier : Réussite avec excellence');
  assert.deepEqual(result.kpis, ['19/20', '0', '0', '1', '0', '0']);
  assert.match(result.feedback, /Hors de votre cadre/i);
  assert.doesNotMatch(result.feedback, /Erreur critique/);
  assert.equal(result.criticalItems.length, 0);
});

test('C. difficile : déléguer le recueil non invasif est correct', async t => {
  const result = await runModule(t, { action: 2 });
  assert.equal(result.level, 'Palier : Réussite avec excellence');
  assert.deepEqual(result.kpis, ['20/20', '0', '0', '0', '0', '0']);
  assert.match(result.feedback, /Bon réflexe/i);
  assert.doesNotMatch(result.feedback, /Erreur critique/);
  assert.equal(result.criticalItems.length, 0);
});

test('Gale : une délégation déjà classée risque ne compte qu’une fois', async t => {
  const result = await runModule(t, { module: 3, situation: 1, action: 2 });
  assert.equal(result.level, 'Palier : Participation');
  assert.deepEqual(result.kpis, ['19/20', '1', '0', '0', '0', '0']);
  assert.deepEqual(result.criticalHeading, ['Erreurs critiques à reprendre (1)']);
  assert.equal(result.criticalItems.length, 1);
  assert.match(result.criticalItems[0], /Se limiter à la friction hydroalcoolique/);
});

test('Les douze délégations examinées conservent leur catégorie et suivent la criticité proposée', async t => {
  const page = await openGame(t);
  const decisions = await page.evaluate(() => MODULES.flatMap(m =>
    m.situations.flatMap((s, si) => s.actions.flatMap((a, ai) => {
      if (!a.crit) return [];
      const { kind, critical } = assessDecision(a, 'AS');
      return [[m.id, si + 1, ai + 1, kind, critical]];
    }))));
  assert.deepEqual(decisions, [
    [1, 1, 1, 'legal', true], [1, 1, 2, 'legal', false],
    [1, 2, 3, 'legal', true], [1, 3, 1, 'legal', true], [1, 4, 1, 'legal', true],
    [2, 1, 2, 'legal', true], [2, 3, 1, 'legal', true],
    [3, 1, 1, 'legal', false], [3, 1, 2, 'legal', true], [3, 2, 2, 'legal', true],
    [3, 3, 1, 'legal', true], [3, 4, 1, 'legal', true],
  ]);
});
