'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const classroom = read('index.html');
const extension = read('interactive.html');

for (const id of ['home', 'journey', 'slides', 'experiment', 'downloads', 'sources', 'slide-count']) {
    assert.ok(classroom.includes(`id="${id}"`), id);
}
for (const id of ['observe', 'fair', 'model', 'challenge', 'check-fair', 'show-model']) {
    assert.ok(extension.includes(`id="${id}"`), id);
    assert.ok(!classroom.includes(`id="${id}"`), id);
}
for (const page of [classroom, extension]) {
    for (const id of ['page-prev', 'page-next', 'fullscreen']) {
        assert.ok(page.includes(`id="${id}"`), id);
    }
}
const css = read('fullscreen.css');
const js = read('fullscreen.js');
assert.match(css, /html,body\{[^}]*overflow:hidden/);
assert.match(css, /prefers-reduced-motion:reduce/);
assert.match(js, /requestFullscreen/);
assert.match(js, /fitScreen/);
assert.match(js, /aria-hidden/);
console.log('PASS 公開授課、課後延伸、全螢幕與導覽結構。');
