import assert from 'node:assert/strict';
import test from 'node:test';

globalThis.window = {curoParams: {access_token: 'login+/?', identity: 'A@P1'}};
globalThis.document = {querySelector: () => null};
const {default: ajax} = await import('../src/utils/ajax.js');
const {default: buildURLQuery} = await import('../src/utils/buildURLQuery.js');

test('file requests and bare media URLs carry login; writes carry active ambulance header', async () => {
    const calls = [];
    globalThis.fetch = async (url, init) => {
        calls.push({url: new URL(url), init});
        return {ok: true, json: async () => ({files: []})};
    };
    for (const q of ['index', 'search', 'rename', 'delete']) {
        await ajax('http://md.test/api/files', {params: {q, path: 'a b.png'}});
    }
    for (const q of ['preview', 'download', 'upload', 'save']) {
        const url = 'http://md.test/api/files?' + buildURLQuery({q, path: 'a b.png'});
        assert.equal(new URL(url).searchParams.get('access_token'), 'login+/?');
        await ajax(url, {method: 'POST', params: {q}});
    }
    for (const {url, init} of calls) {
        assert.equal(url.searchParams.get('access_token'), 'login+/?');
        assert.equal(url.searchParams.get('path'), 'a b.png');
        assert.equal(url.searchParams.has('identity'), false);
        assert.equal(init.headers.identity, 'A@P1');
    }
});
