/* sledz.timbernet.pl/?dhl=NUMER - przekierowanie na strone sledzenia kuriera.
   Bezpieczenstwo: tylko kurierzy z tej listy i tylko numery pasujace do wzoru; zadnych innych adresow. */
(function () {
  'use strict';
  var pl = /^pl/i.test(navigator.language || '');
  var K = {
    dhl:    [/^(\d{10,12}|JJD\d{12,24}|JVGL\d{10,24})$/, function (n) { return 'https://www.dhl.com/' + (pl ? 'pl-pl' : 'global-en') + '/home/tracking.html?submit=1&tracking-id=' + n; }],
    raben:  [/^\d{15}$/, function (n) { return 'https://oftc.myraben.com/link/ShipmentInformation?ShipmentNumber=' + n + '&Language=' + (pl ? 'PL' : 'EN'); }],
    inpost: [/^\d{24}$/, function (n) { return 'https://inpost.pl/sledzenie-przesylek?number=' + n; }],
    dpd:    [/^\d{13,14}[A-Z]?$/, function (n) { return 'https://tracktrace.dpd.com.pl/parcelDetails?p1=' + n; }],
    ups:    [/^1Z[0-9A-Z]{16}$/, function (n) { return 'https://www.ups.com/track?loc=' + (pl ? 'pl_PL' : 'en_US') + '&tracknum=' + n; }],
    orlen:  [/^\d{13}$/, function (n) { return 'https://www.orlenpaczka.pl/sledz-paczke/?numer=' + n; }]
  };
  var m = /^\?([a-z]{2,8})=([0-9A-Za-z]{8,30})(?:&|$)/.exec(location.search);
  var t = document.getElementById('t'), l = document.getElementById('l');
  var k = m && Object.prototype.hasOwnProperty.call(K, m[1]) ? K[m[1]] : null, n = m ? m[2].toUpperCase() : '';
  if (!k || !k[0].test(n)) {
    t.textContent = pl ? 'Ten link do śledzenia jest niepełny. Sprawdź, czy został skopiowany w całości.' : 'This tracking link is incomplete. Please check that you copied all of it.';
    return;
  }
  var u = k[1](n);
  t.textContent = pl ? 'Otwieramy śledzenie przesyłki…' : 'Opening your parcel tracking…';
  l.textContent = pl ? 'Zobacz przesyłkę' : 'View parcel';
  l.href = u; l.hidden = false;
  location.replace(u);
})();
