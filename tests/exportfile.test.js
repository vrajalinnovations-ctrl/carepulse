import test from 'node:test';
import assert from 'node:assert/strict';
import { downloadCsv, downloadJson } from '../src/utils/exportfile.js';

function withMockDom(fn) {
  const prevDocument = globalThis.document;
  const prevUrl = globalThis.URL;
  const captured = { blobs: [], links: [], revoked: [] };

  const link = {
    href: '',
    download: '',
    clicked: false,
    click() {
      this.clicked = true;
    },
  };

  globalThis.document = {
    body: {
      appended: [],
      removed: [],
      appendChild(node) {
        this.appended.push(node);
      },
      removeChild(node) {
        this.removed.push(node);
      },
    },
    createElement(tag) {
      assert.equal(tag, 'a');
      captured.links.push(link);
      return link;
    },
  };

  globalThis.URL = {
    createObjectURL(blob) {
      captured.blobs.push(blob);
      return 'blob:mock-url';
    },
    revokeObjectURL(url) {
      captured.revoked.push(url);
    },
  };

  return Promise.resolve()
    .then(() => fn(captured))
    .finally(() => {
      globalThis.document = prevDocument;
      globalThis.URL = prevUrl;
    });
}

test('downloadCsv escapes quotes, commas, and nullish cells per RFC-4180', async () => {
  await withMockDom(async (captured) => {
    downloadCsv('report.csv', ['ID', 'Notes'], [
      ['1', 'Contains "quotes", and commas'],
      [2, null],
    ]);

    assert.equal(captured.links.length, 1);
    assert.equal(captured.links[0].download, 'report.csv');
    assert.equal(captured.links[0].clicked, true);
    assert.deepEqual(captured.revoked, ['blob:mock-url']);

    const csvText = await captured.blobs[0].text();
    assert.equal(
      csvText,
      '"ID","Notes"\n"1","Contains ""quotes"", and commas"\n"2",""'
    );
  });
});

test('downloadJson formats payload with 2-space indentation', async () => {
  await withMockDom(async (captured) => {
    downloadJson('audit.json', { ok: true, count: 2 });

    assert.equal(captured.links[0].download, 'audit.json');
    assert.equal(captured.blobs[0].type, 'application/json');
    const jsonText = await captured.blobs[0].text();
    assert.equal(jsonText, '{\n  "ok": true,\n  "count": 2\n}');
  });
});
