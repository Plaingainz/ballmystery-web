/*
 * Butikklenker for ballmystery.com – én kilde for landingssiden /i/<TOKEN>, forsiden og byggescriptet.
 * Ren JavaScript uten avhengigheter: fungerer i nettleseren (window.BallmysteryStoreLinks)
 * og i Node (module.exports), så den testes sammen med appens egen lenkelogikk.
 *
 * Verdiene (App Store-ID, Android-pakkenavn, appStoreLive, playStoreLive) står i /i/config.js. Så lenge
 * en butikk ikke er klar, lager vi ingen ødelagt lenke – knappen vises som «Kommer snart i …».
 */
(function (root) {
  'use strict';

  var SITE = 'https://ballmystery.com';
  /** Samme alfabet som profiles.referral_code / appens parseInviteUrl. */
  var TOKEN_RE = /^[A-Z2-9]{6}$/;
  var PACKAGE_RE = /^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/;
  /** Utfordrings-ID (uuid) for /c/?challenge=<ID> – samme form som appens parseChallengeUrl. */
  var CHALLENGE_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

  /** App Store Connect «Apple ID»: bare sifre (typisk 9–10). */
  function isRealAppStoreId(id) {
    return typeof id === 'string' && /^\d{6,12}$/.test(id);
  }

  function isRealPackage(pkg) {
    return typeof pkg === 'string' && PACKAGE_RE.test(pkg);
  }

  /** Kampanjenavn fra ?c= (f.eks. «tiktok», «bio»); ugyldig → ''. Brukes som App Store-«ct». */
  function cleanCampaign(c) {
    var v = String(c || '').toLowerCase();
    return /^[a-z0-9_-]{1,40}$/.test(v) ? v : '';
  }

  /** Normaliserer en invitasjonstoken; ugyldig → ''. */
  function cleanToken(token) {
    var t = String(token || '').toUpperCase();
    return TOKEN_RE.test(t) ? t : '';
  }

  /** Normaliserer en utfordrings-ID; ugyldig → ''. */
  function cleanChallenge(id) {
    var v = String(id || '').trim().toLowerCase();
    return CHALLENGE_RE.test(v) ? v : '';
  }

  /**
   * App Store-lenke. `ct` er kampanjetoken (vises i App Store Connect → Analyse → Kilder),
   * slik at installasjoner fra invitasjoner kan skilles fra forsiden. null hvis ID mangler.
   */
  function appStoreUrl(appStoreId, campaign) {
    if (!isRealAppStoreId(appStoreId)) return null;
    var url = 'https://apps.apple.com/app/id' + appStoreId;
    return campaign ? url + '?ct=' + encodeURIComponent(campaign) : url;
  }

  /**
   * Google Play-lenke. Med gyldig token får Play Install Referrer «invite=<TOKEN>»
   * (identisk med appens playStoreInviteUrl), ellers en ren butikklenke.
   * Med utfordring (valgfri) får referreren også «challenge=<ID>», så appen kan åpne utfordringen etter installasjon.
   */
  function playStoreUrl(androidPackage, token, challenge) {
    if (!isRealPackage(androidPackage)) return null;
    var url = 'https://play.google.com/store/apps/details?id=' + androidPackage;
    var parts = [];
    var t = cleanToken(token);
    var c = cleanChallenge(challenge);
    if (t) parts.push('invite=' + t);
    if (c) parts.push('challenge=' + c);
    return parts.length ? url + '&referrer=' + encodeURIComponent(parts.join('&')) : url;
  }

  /** 'ios' | 'android' | 'other' (iPadOS melder seg som Mac med berøring). */
  function detectPlatform(userAgent, hasTouch) {
    var ua = String(userAgent || '');
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && hasTouch)) return 'ios';
    if (/Android/.test(ua)) return 'android';
    return 'other';
  }

  /**
   * Knappene som skal vises. Telefonens egen butikk først; på datamaskin begge.
   * href null = butikken er ikke klar ennå (vises deaktivert som «Kommer snart …»).
   */
  function storeButtons(config, platform, token, campaign, challenge) {
    var c = config || {};
    var ct = cleanChallenge(challenge) ? 'challenge' : cleanToken(token) ? 'invite' : cleanCampaign(campaign) || 'web';
    var ios = {
      store: 'appstore',
      // appStoreLive: false → «Kommer snart» (appen er ikke ute ennå, så lenken ville gitt «ikke tilgjengelig»).
      href: c.appStoreLive === false ? null : appStoreUrl(c.appStoreId, ct),
      label: 'Last ned i App Store',
      soonLabel: 'Kommer snart i App Store',
    };
    var android = {
      store: 'play',
      // Lenken lages bare når appen er publisert (playStoreLive: true i config.js).
      href: c.playStoreLive === true ? playStoreUrl(c.androidPackage, token, challenge) : null,
      label: 'Last ned på Google Play',
      soonLabel: 'Kommer snart på Google Play',
    };
    if (platform === 'ios') return [ios];
    if (platform === 'android') return [android];
    return [ios, android];
  }

  /**
   * Hvor /download skal sende besøkende automatisk: telefonens egen butikk hvis den er live, ellers null
   * (da viser siden knappene). Datamaskin sendes aldri videre automatisk.
   */
  function downloadTarget(config, platform, campaign) {
    if (platform !== 'ios' && platform !== 'android') return null;
    var b = storeButtons(config, platform, '', campaign || 'download')[0];
    return b && b.href ? b.href : null;
  }

  /**
   * Innhold for Safaris smartbanner (<meta name="apple-itunes-app">), eller null hvis ID mangler.
   * app-argument gir appen invitasjonslenken når den åpnes fra banneret.
   */
  function smartBannerContent(appStoreId, token, challenge, code) {
    if (!isRealAppStoreId(appStoreId)) return null;
    var t = cleanToken(token);
    var ch = cleanChallenge(challenge);
    if (ch) return 'app-id=' + appStoreId + ', app-argument=' + challengeUrl(ch, t, code);
    return 'app-id=' + appStoreId + (t ? ', app-argument=' + SITE + '/i/?invite=' + t : '');
  }

  /** Kort utfordringskode (8 tegn uten 0/O/1/I/L) – samme alfabet som appen og databasen. */
  var CODE_RE = /^[ABCDEFGHJKMNPQRSTUVWXYZ2-9]{8}$/;

  function cleanCode(code) {
    var v = String(code || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    return CODE_RE.test(v) ? v : '';
  }

  /** «ABCD2345» → «ABCD-2345» (visning). */
  function formatCode(code) {
    var c = cleanCode(code);
    return c ? c.slice(0, 4) + '-' + c.slice(4) : '';
  }

  /** Kode fra ?code=<KODE>. */
  function codeFromLocation(search) {
    var q = String(search || '').match(/[?&]code=([A-Za-z0-9-]{8,9})(?:&|$)/);
    return q ? cleanCode(q[1]) : '';
  }

  /**
   * Delbar utfordringslenke (samme form som appens buildChallengeUrl). Alltid spørreform
   * /c/?challenge=… (katalogindeksen gir direkte HTTP 200), aldri /c/<ID> (bare via 404.html).
   */
  function challengeUrl(challenge, token, code) {
    var ch = cleanChallenge(challenge);
    if (!ch) return SITE + '/c/';
    var t = cleanToken(token);
    var c = cleanCode(code);
    return SITE + '/c/?challenge=' + ch + (c ? '&code=' + c : '') + (t ? '&invite=' + t : '');
  }

  /**
   * «Åpne i appen» for en utfordring: ballmystery://challenge/<ID>[?invite=<TOKEN>]. Egen URL-ordning i stedet
   * for universal link, fordi AASA gjelder alle installerte iOS-versjoner (1.0.x kjenner ikke utfordringer og
   * ignorerer stien trygt; vervenøkkelen i ?invite= fanges som før).
   */
  function openChallengeUrl(challenge, token) {
    var ch = cleanChallenge(challenge);
    if (!ch) return openAppUrl(token);
    var t = cleanToken(token);
    return 'ballmystery://challenge/' + ch + (t ? '?invite=' + t : '');
  }

  /** Utfordrings-ID fra ?challenge=<ID>. */
  function challengeFromLocation(search) {
    var q = String(search || '').match(/[?&]challenge=([0-9A-Fa-f-]{36})(?:&|$)/);
    return q ? cleanChallenge(q[1]) : '';
  }

  /** «Åpne appen»-lenke: custom scheme (universal link åpner appen direkte når den er installert). */
  function openAppUrl(token) {
    var t = cleanToken(token);
    return t ? 'ballmystery://invite/' + t : 'ballmystery://';
  }

  /** Token fra /i/<TOKEN> eller ?invite=<TOKEN>. */
  function tokenFromLocation(pathname, search) {
    var m = String(pathname || '').match(/\/i\/([A-Za-z2-9]{6})(?:\/|$)/);
    if (m) return cleanToken(m[1]);
    var q = String(search || '').match(/[?&]invite=([A-Za-z2-9]{6})(?:&|$)/);
    return q ? cleanToken(q[1]) : '';
  }

  var api = {
    SITE: SITE,
    isRealAppStoreId: isRealAppStoreId,
    isRealPackage: isRealPackage,
    cleanToken: cleanToken,
    cleanCampaign: cleanCampaign,
    appStoreUrl: appStoreUrl,
    playStoreUrl: playStoreUrl,
    detectPlatform: detectPlatform,
    storeButtons: storeButtons,
    downloadTarget: downloadTarget,
    smartBannerContent: smartBannerContent,
    openAppUrl: openAppUrl,
    tokenFromLocation: tokenFromLocation,
    cleanChallenge: cleanChallenge,
    challengeUrl: challengeUrl,
    openChallengeUrl: openChallengeUrl,
    challengeFromLocation: challengeFromLocation,
    cleanCode: cleanCode,
    formatCode: formatCode,
    codeFromLocation: codeFromLocation,
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.BallmysteryStoreLinks = api;
})(typeof window !== 'undefined' ? window : this);
