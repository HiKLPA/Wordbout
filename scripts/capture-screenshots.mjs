import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

/**
 * 截 README 用的界面图。
 *
 * 跑在 `expo export` 出来的 web 产物上（与端到端同一份构建），视口取 iPhone 14 的 390x844、
 * DPR 2，界面语言显式切成简体中文。先往 localStorage 灌一份带学习记录的状态，
 * 否则课本的「继续学习」、练习页的三个进度环、统计页都是空态，截出来看不出功能。
 *
 *     npm run e2e:build
 *     node scripts/capture-screenshots.mjs            # 输出到 docs/screenshots
 *     E2E_CHANNEL=chromium node scripts/capture-screenshots.mjs
 *
 * 产物目录可用 `SHOT_OUT` 覆盖；服务端口用 `E2E_PORT`（默认 4173）。
 */

const OUT = path.resolve(process.env.SHOT_OUT ?? 'docs/screenshots');
const PORT = Number(process.env.E2E_PORT ?? 4173);
const BASE = `http://127.0.0.1:${PORT}`;
const CHANNEL = process.env.E2E_CHANNEL;

function newestBuild() {
  const base = os.tmpdir();
  const dirs = fs
    .readdirSync(base, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name.startsWith('wb-e2e-web-'))
    .map((d) => path.join(base, d.name))
    .filter((dir) => fs.existsSync(path.join(dir, 'index.html')))
    .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  return dirs[0] ?? path.resolve('.e2e-web');
}

const WEB_DIR = process.env.E2E_WEB_DIR ?? newestBuild();

/* ---------- 灌一份「用过一阵」的状态 ---------- */

const DAY = 86_400_000;

function dayKey(offset) {
  const d = new Date(Date.now() + offset * DAY);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function seedState() {
  const now = Date.now();
  const daily = {};
  for (let i = 0; i < 9; i += 1) {
    const d = new Date(now - i * DAY);
    daily[dayKey(-i)] = {
      date: dayKey(-i),
      durationSec: i === 0 ? 1240 : 900 + i * 60,
      taskCount: i === 0 ? 7 : 5,
      qualified: true,
      completedItemIds: [],
      byType: {},
    };
    void d;
  }

  const grading = (total) => ({
    total,
    breakdown: [
      { label: '内容完成度', score: Math.round(total * 0.4), max: 40 },
      { label: '语言准确性', score: Math.round(total * 0.35), max: 35 },
      { label: '结构连贯', score: Math.round(total * 0.25), max: 25 },
    ],
    issues: [{ quote: 'in order to improve', note: '可改为 to improve，更简洁' }],
    advice: ['把长句拆成两句，先给结论再给理由。', '注意第三人称单数的动词形式。'],
    gradedAt: now,
  });

  const typeSeed = [
    { typeId: 'writing-passage', board: 'writing', title: '作文：城市生活', score: 86, ans: 'Living in a big city brings both chances and pressure...' },
    { typeId: 'dictation', board: 'listening', title: '听写：第 12 组', score: 92, ans: 'abandon benefit curious' },
    { typeId: 'reading-genre', board: 'reading', title: '阅读理解：科技与教育', score: 78, ans: 'B A C D' },
    { typeId: 'translating-genre', board: 'translating', title: '翻译：句子翻译', score: 81, ans: '这座城市的夜景让人流连忘返。' },
  ];

  const attempts = typeSeed.map((t, i) => ({
    id: `attempt_seed_${i}`,
    typeId: t.typeId,
    board: t.board,
    levelId: i % 2 ? 'cet4' : 'daily',
    itemId: `seed-item-${i}`,
    promptTitle: t.title,
    prompt: '按题目要求完成作答。',
    answer: t.ans,
    scoreRate: t.score,
    durationSec: 320 + i * 40,
    status: 'succeeded',
    result: grading(t.score),
    createdAt: now - (i + 1) * DAY,
    finishedAt: now - (i + 1) * DAY + 300_000,
  }));

  return {
    version: 1,
    profile: { id: 'WB-000001', nickname: 'TGIF', method: 'phone', signedIn: true },
    settings: {
      fontScaleIndex: 1,
      colorScheme: 'light',
      highContrast: false,
      reduceMotion: true,
      locale: 'zh-Hans',
      privacyAccepted: true,
      onboarded: true,
      dailyTimeThreshold: 20,
      dailyTaskThreshold: 5,
      reminderEnabled: true,
      reminderHour: 20,
      reminderMinute: 30,
      reminderAsked: true,
      analyticsEnabled: true,
    },
    levelId: 'cet4',
    daily,
    makeups: {},
    attempts,
    favorites: [
      { id: 'fav_1', word: 'abandon', definition: '(v.) 放弃；抛弃', source: 'wordbook', folderId: 'fav-default', createdAt: now - DAY },
      { id: 'fav_2', word: 'benefit', definition: '(n.) 好处；(v.) 有益于', source: 'translate', folderId: 'fav-default', createdAt: now - 2 * DAY },
      { id: 'fav_3', word: 'curious', definition: '(adj.) 好奇的', source: 'wordbook', folderId: 'fav-default', createdAt: now - 3 * DAY },
      { id: 'fav_4', word: 'diligent', definition: '(adj.) 勤奋的', source: 'explore', folderId: 'folder_exam', createdAt: now - 4 * DAY },
      { id: 'fav_5', word: 'enhance', definition: '(v.) 提高；增强', source: 'translate', folderId: 'folder_read', createdAt: now - 5 * DAY },
    ],
    favoriteFolders: [
      { id: 'fav-default', name: '默认', createdAt: 0 },
      { id: 'folder_exam', name: 'CET4 高频', color: 'yellow', createdAt: now - 6 * DAY },
      { id: 'folder_read', name: '阅读生词', color: 'blue', createdAt: now - 7 * DAY },
    ],
    readingPositions: {
      'popular-cet4': { bookId: 'popular-cet4', wordId: 'popular-cet4-12', index: 11, updatedAt: now - 3_600_000 },
    },
    downloadedBookIds: ['popular-cet4', 'recommended-daily'],
    writingBook: [],
    savedItems: [
      { itemId: 'dictation-daily-1', savedAt: now - DAY, source: 'practice' },
      { itemId: 'dictation-cet4-1', savedAt: now - DAY, source: 'practice' },
      { itemId: 'comprehension-cet4-1', savedAt: now - 2 * DAY, source: 'practice' },
      { itemId: 'writing-sentence-cet4-1', savedAt: now - 2 * DAY, source: 'practice' },
      { itemId: 'speaking-word-daily-1', savedAt: now - 3 * DAY, source: 'practice' },
      { itemId: 'reading-genre-cet4-1', savedAt: now - 4 * DAY, source: 'practice' },
      { itemId: 'translating-genre-cet4-1', savedAt: now - 4 * DAY, source: 'practice' },
      { itemId: 'writing-passage-cet4-1', savedAt: now - 5 * DAY, source: 'quiz' },
      { itemId: 'speaking-passage-daily-1', savedAt: now - 6 * DAY, source: 'accumulation' },
    ],
    lastPractice: null,
    lastSyncedAt: now,
    pendingSync: false,
  };
}

/* ---------- 截图清单 ---------- */

const SHOTS = [
  { name: '01-onboarding', path: '/onboarding', note: '引导页' },
  { name: '02-home', path: '/' },
  { name: '03-explore-ai', path: '/explore' },
  {
    name: '04-explore-random',
    path: '/explore',
    prepare: async (page) => {
      await page.getByRole('tab', { name: /随机探索|Random/ }).first().click();
    },
  },
  { name: '05-textbook', path: '/textbook' },
  { name: '06-practice', path: '/exercise' },
  {
    name: '07-practice-quiz',
    path: '/exercise',
    prepare: async (page) => {
      await page.getByRole('tab', { name: /^测验$/ }).first().click();
    },
  },
  {
    name: '08-practice-sets',
    path: '/exercise',
    prepare: async (page) => {
      await page.getByRole('tab', { name: /^题集$/ }).first().click();
    },
  },
  {
    name: '09-practice-trend',
    path: '/exercise',
    prepare: async (page) => {
      await page.getByRole('tab', { name: /能力趋势/ }).first().click();
      await page.getByRole('button', { name: '近7天' }).first().click();
    },
  },
  { name: '10-library', path: '/library/popular-cet4' },
  { name: '11-practice-answer', path: '/practice/dictation' },
  { name: '12-translate', path: '/translate', translate: true },
  { name: '13-favorites', path: '/favorites/fav-default' },
  { name: '14-folders', path: '/folders' },
  { name: '15-calendar', path: '/practice-calendar' },
  { name: '16-stats', path: '/stats' },
  { name: '17-more', path: '/more' },
  { name: '18-settings', path: '/settings' },
  { name: '19-qr-login', path: '/qr-login' },
  { name: '20-about', path: '/about' },
];

async function waitForServer() {
  for (let i = 0; i < 60; i += 1) {
    try {
      const res = await fetch(`${BASE}/index.html`);
      if (res.ok) return;
    } catch {
      /* 还没起来 */
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`静态服务器没有在 ${BASE} 起来`);
}

const server = spawn(process.execPath, [path.resolve('tests/e2e/server.mjs'), WEB_DIR], {
  env: { ...process.env, E2E_PORT: String(PORT) },
  stdio: 'ignore',
});

let browser;
try {
  await waitForServer();
  fs.mkdirSync(OUT, { recursive: true });

  browser = await chromium.launch(CHANNEL ? { channel: CHANNEL } : {});
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    locale: 'zh-CN',
    timezoneId: 'Asia/Shanghai',
    colorScheme: 'light',
  });
  await context.addInitScript((state) => {
    window.localStorage.setItem('wordbout:v1:state', JSON.stringify(state));
  }, seedState());

  const page = await context.newPage();
  for (const shot of SHOTS) {
    await page.goto(`${BASE}${shot.path}`, { waitUntil: 'load' });
    await page.waitForTimeout(900);
    if (shot.translate) {
      await page.getByLabel('待翻译文本').fill('abandon');
      await page.getByRole('button', { name: '翻译', exact: true }).click();
      await page.waitForTimeout(1200);
    }
    if (shot.prepare) {
      await shot.prepare(page);
      await page.waitForTimeout(600);
    }
    await page.screenshot({ path: path.join(OUT, `${shot.name}.png`) });
    process.stdout.write(`✓ ${shot.name}.png\n`);
  }
} finally {
  await browser?.close();
  server.kill();
}
