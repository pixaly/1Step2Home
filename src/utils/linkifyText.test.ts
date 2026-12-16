import test from 'node:test';
import assert from 'node:assert/strict';
import { OFFICIAL_URLS, getDisplayDomain, tokenizeOfficialLinks } from './linkifyText';

test('tokenizeOfficialLinks maps portal.scchousingauthority.org to the official portal URL', () => {
  const segments = tokenizeOfficialLinks(
    'Go directly to portal.scchousingauthority.org (verify .org domain).'
  );
  const links = segments.filter((s) => s.type === 'link');
  assert.equal(links.length, 1);
  assert.equal(links[0].text, 'portal.scchousingauthority.org');
  assert.equal(links[0].href, OFFICIAL_URLS.scchaPortal);
  assert.equal(links[0].domain, 'portal.scchousingauthority.org');
  assert.equal(segments.map((s) => s.text).join(''), 'Go directly to portal.scchousingauthority.org (verify .org domain).');
});

test('tokenizeOfficialLinks maps SCCHA, Santa Clara County Housing Authority, WeHOPE, and HomeFirst', () => {
  const input =
    'WeHOPE handles shelter, SCCHA and Santa Clara County Housing Authority manage vouchers, and HomeFirst covers security deposits.';
  const segments = tokenizeOfficialLinks(input);
  const links = segments.filter((s) => s.type === 'link');

  assert.deepEqual(
    links.map((l) => [l.text, l.href]),
    [
      ['WeHOPE', 'https://wehope.org/'],
      ['SCCHA', 'https://www.scchousingauthority.org/'],
      ['Santa Clara County Housing Authority', 'https://www.scchousingauthority.org/'],
      ['HomeFirst', 'https://www.homefirstservices.org/'],
    ]
  );
  assert.equal(segments.map((s) => s.text).join(''), input);
});

test('tokenizeOfficialLinks merges combined SCCHA (Santa Clara County Housing Authority) label cleanly', () => {
  const segments = tokenizeOfficialLinks('SCCHA (Santa Clara County Housing Authority)');
  assert.equal(segments.length, 1);
  assert.equal(segments[0].type, 'link');
  if (segments[0].type === 'link') {
    assert.equal(segments[0].href, 'https://www.scchousingauthority.org/');
  }
});

test('tokenizeOfficialLinks links Santa Clara County Office of Supportive Housing and Santa Clara County Housing Authority (SCCHA)', () => {
  const oshSegments = tokenizeOfficialLinks('Santa Clara County Office of Supportive Housing');
  assert.equal(oshSegments.length, 1);
  assert.equal(oshSegments[0].type, 'link');
  if (oshSegments[0].type === 'link') {
    assert.equal(oshSegments[0].href, OFFICIAL_URLS.sccOsh);
  }

  const scchaSegments = tokenizeOfficialLinks('Santa Clara County Housing Authority (SCCHA)');
  assert.equal(scchaSegments.length, 1);
  assert.equal(scchaSegments[0].type, 'link');
  if (scchaSegments[0].type === 'link') {
    assert.equal(scchaSegments[0].href, OFFICIAL_URLS.scchaMain);
  }
});

test('tokenizeOfficialLinks does not break email addresses containing scchousingauthority.org or homefirstservices.org', () => {
  const input =
    'Email fairhousing@scchousingauthority.org or ce@homefirstservices.org · osh.santaclaracounty.gov';
  const segments = tokenizeOfficialLinks(input);
  const links = segments.filter((s) => s.type === 'link');

  assert.equal(links.length, 1);
  assert.equal(links[0].text, 'osh.santaclaracounty.gov');
  assert.equal(links[0].href, 'https://osh.santaclaracounty.gov/');
  assert.equal(segments.map((s) => s.text).join(''), input);
});

test('tokenizeOfficialLinks handles possessive forms and domain-only mentions', () => {
  const input =
    "Official SCCHA portal links end in scchousingauthority.org; HomeFirst's HOPE program and WeHOPE's vans help.";
  const segments = tokenizeOfficialLinks(input);
  const links = segments.filter((s) => s.type === 'link');

  assert.deepEqual(
    links.map((l) => [l.text, l.href]),
    [
      ['SCCHA', 'https://www.scchousingauthority.org/'],
      ['scchousingauthority.org', 'https://www.scchousingauthority.org/'],
      ['HomeFirst', 'https://www.homefirstservices.org/'],
      ['WeHOPE', 'https://wehope.org/'],
    ]
  );
  assert.equal(segments.map((s) => s.text).join(''), input);
});

test('getDisplayDomain extracts clean hostname from official URLs', () => {
  assert.equal(getDisplayDomain('https://portal.scchousingauthority.org/'), 'portal.scchousingauthority.org');
  assert.equal(getDisplayDomain('https://www.scchousingauthority.org/'), 'www.scchousingauthority.org');
  assert.equal(getDisplayDomain('https://wehope.org/'), 'wehope.org');
  assert.equal(getDisplayDomain('https://www.homefirstservices.org/'), 'www.homefirstservices.org');
});
