import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ADB =
  process.env.ADB ??
  join(process.env.LOCALAPPDATA ?? '', 'Android', 'Sdk', 'platform-tools', 'adb.exe');
const OUT = 'docs/screenshots';
const PKG = 'com.alexafiallo.ambar';
const ACTIVITY = `${PKG}/.MainActivity`;

mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const adb = (args, options = {}) =>
  execFileSync(ADB, args, { maxBuffer: 64 * 1024 * 1024, ...options });

function screenshot(name) {
  const buffer = adb(['exec-out', 'screencap', '-p'], { encoding: 'buffer' });
  writeFileSync(join(OUT, `${name}.png`), buffer);
  console.log(`  · captura ${name}.png`);
}

function hierarchy() {
  adb(['shell', 'uiautomator', 'dump', '/sdcard/window.xml'], {
    stdio: 'ignore',
  });
  return adb(['exec-out', 'cat', '/sdcard/window.xml'], {
    encoding: 'utf8',
  });
}

function findNode(xml, label) {
  const nodes = xml.match(/<node[^>]*>/g) ?? [];
  for (const node of nodes) {
    const text = /text="([^"]*)"/.exec(node)?.[1] ?? '';
    const desc = /content-desc="([^"]*)"/.exec(node)?.[1] ?? '';
    if (text.trim() === label || desc.trim() === label) {
      const bounds = /bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(node);
      if (!bounds) continue;
      const [, x1, y1, x2, y2] = bounds.map(Number);
      return { x: (x1 + x2) / 2, y: (y1 + y2) / 2 };
    }
  }
  return null;
}

async function tapLabel(label) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const node = findNode(hierarchy(), label);
    if (node) {
      adb(['shell', 'input', 'tap', `${Math.round(node.x)}`, `${Math.round(node.y)}`]);
      await sleep(700);
      return true;
    }
    await sleep(500);
  }
  console.log(`  ! no encontré «${label}»`);
  return false;
}

async function waitFor(label, timeoutMs = 15000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (findNode(hierarchy(), label)) return true;
    await sleep(600);
  }
  return false;
}

function tapPoint(x, y) {
  adb(['shell', 'input', 'tap', `${Math.round(x)}`, `${Math.round(y)}`]);
}

(async () => {
  console.log('ÁMBAR · QA en Android');

  const size = adb(['shell', 'wm', 'size'], { encoding: 'utf8' });
  const [, w, h] = /(\d+)x(\d+)/.exec(size)?.map(Number) ?? [];
  console.log(`  · pantalla ${w}x${h}`);

  adb(['logcat', '-c']);
  adb(['shell', 'am', 'force-stop', PKG]);
  adb(['shell', 'am', 'start', '-n', ACTIVITY]);
  await sleep(6000);

  const museo = await waitFor('Museo', 12000);
  console.log(museo ? 'OK    abre en Museo' : 'FALLA abre en Museo');
  screenshot('museo');

  if (await tapLabel('Galería')) {
    await sleep(1400);
    screenshot('galeria');
    const ficha = await tapLabel('Tyrannosaurus');
    if (ficha) {
      await sleep(1200);
      screenshot('ficha');
      await tapLabel('Cerrar ficha');
      await sleep(800);
    }
  }

  if (await tapLabel('Jugar')) {
    await sleep(1000);
    screenshot('juego-inicio');
    if (await tapLabel('Empezar a excavar')) {
      await sleep(2200);
      screenshot('juego');
      for (let i = 0; i < 3; i += 1) {
        tapPoint(w * 0.5, h * 0.5);
        await sleep(900);
      }
      screenshot('juego-salto');
      const over = await waitFor('Otra partida', 20000);
      console.log(over ? 'OK    el juego termina y ofrece repetir' : 'FALLA fin de partida');
      if (over) {
        await sleep(400);
        screenshot('resultado');
        await tapLabel('Otra partida');
        await sleep(600);
      }
    }
  }

  if (await tapLabel('Perfil')) {
    await sleep(1200);
    screenshot('perfil');
  }

  const log = adb(['logcat', '-d', '-t', '400'], { encoding: 'utf8' });
  const errors = log
    .split(/\r?\n/)
    .filter((line) => /ReactNativeJS.*(Error|error)|AndroidRuntime.*FATAL|FATAL EXCEPTION/.test(line));

  if (errors.length) {
    console.log(`FALLA ${errors.length} errores en logcat`);
    console.log(errors.slice(0, 8).join('\n'));
    process.exitCode = 1;
  } else {
    console.log('OK    sin errores nativos ni de JS');
  }

  console.log('Listo. Capturas en docs/screenshots');
})();
