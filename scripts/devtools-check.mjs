import { chromium } from '@playwright/test';
import { writeFile, mkdir } from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await cdp.send('Tracing.start', {
    categories: 'devtools.timeline,blink.user_timing',
    transferMode: 'ReturnAsStream',
  });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1600);
  for (let i = 0; i < 30; i++) {
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(150);
  }
  await page.waitForTimeout(1200);
  const metrics = await cdp.send('Performance.getMetrics');
  const done = new Promise((resolve) => cdp.once('Tracing.tracingComplete', resolve));
  await cdp.send('Tracing.end');
  const { stream } = await done;
  let trace = '';
  for (;;) {
    const r = await cdp.send('IO.read', { handle: stream });
    trace += r.data;
    if (r.eof) break;
  }
  await cdp.send('IO.close', { handle: stream });
  await mkdir('test-results', { recursive: true });
  await writeFile('test-results/devtools-trace.json', trace);
  await writeFile('test-results/devtools-metrics.json', JSON.stringify(metrics, null, 2));
  const events = JSON.parse(trace).traceEvents;
  const longTasks = events.filter((e) => e.name === 'RunTask' && e.dur > 50000);
  console.log(
    JSON.stringify({
      cpuThrottle: 4,
      traceEvents: events.length,
      longTasks: longTasks.length,
      metrics: metrics.metrics.filter((m) =>
        ['LayoutCount', 'RecalcStyleCount', 'JSHeapUsedSize', 'TaskDuration'].includes(m.name),
      ),
    }),
  );
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'test-results/rebrand-desktop.png' });
  await page.locator('.manifesto-gallery').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1600);
  await page.screenshot({ path: 'test-results/rebrand-gallery.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'test-results/rebrand-mobile.png' });
} finally {
  await browser.close();
}
