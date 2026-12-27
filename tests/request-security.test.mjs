import test from 'node:test';
import assert from 'node:assert/strict';
import { boundedJson } from '../lib/bounded-json.ts';
const request = body => new Request('https://example.com/api/contact', {method:'POST',body});
test('accepts a normal JSON inquiry',async()=>assert.deepEqual(await boundedJson(request('{"name":"Guest"}')),{name:'Guest'}));
test('rejects malformed JSON',async()=>await assert.rejects(boundedJson(request('{')),SyntaxError));
test('enforces streamed bytes even without content-length',async()=>{
 const body=new ReadableStream({start(controller){controller.enqueue(new Uint8Array(20000));controller.close();}});
 const req=new Request('https://example.com/api/contact',{method:'POST',body,duplex:'half'});
 await assert.rejects(boundedJson(req,12000),RangeError);
});
test('rejects an oversized advertised content-length',async()=>{
 const req=new Request('https://example.com/api/contact',{method:'POST',body:'{}',headers:{'content-length':'20000'}});
 await assert.rejects(boundedJson(req,12000),RangeError);
});
