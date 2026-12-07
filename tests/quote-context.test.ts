import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyticsService, contextForPath, quoteHref, readQuoteContext } from '../lib/quote-context';

test('service and location context survive a quote link together', () => {
  const href = quoteHref({service:'pressure-washing',city:'bee-cave'});
  const url = new URL(href, 'https://example.com');
  assert.equal(url.pathname, '/contact');
  assert.equal(url.hash, '#quote');
  assert.deepEqual(readQuoteContext(url.searchParams), {service:'pressure-washing',city:'bee-cave'});
});

test('untrusted query values cannot become form defaults or analytics labels', () => {
  for (const value of ['__proto__','constructor','someone@example.com','<script>alert(1)</script>']) {
    assert.deepEqual(readQuoteContext(new URLSearchParams({service:value,city:value})), {});
    assert.equal(quoteHref({city:value}), '/contact#quote');
    assert.equal(analyticsService(value), 'unspecified');
  }
});

test('header links derive only known services and areas', () => {
  assert.deepEqual(contextForPath('/services/solar-panel-cleaning'), {service:'solar-panel-cleaning'});
  assert.deepEqual(contextForPath('/service-areas/austin'), {city:'austin'});
  assert.deepEqual(contextForPath('/services/made-up'), {});
  assert.deepEqual(contextForPath('/contact'), {});
});
