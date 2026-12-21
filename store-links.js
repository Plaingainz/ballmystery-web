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
   */
  function playStoreUrl(androidPackage, token) {
    if (!isRealPackage(androidPackage)) return null;
    var url = 'https://play.google.com/store/apps/details?id=' + androidPackage;
    var t = cleanToken(token);
    return t ? url + '&referrer=' + encodeURIComponent('invite=' + t) : url;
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
  function storeButtons(config, platform, token, campaign) {
    var c = config || {};
    var ct = cleanToken(token) ? 'invite' : cleanCampaign(campaign) || 'web';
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
      href: c.playStoreLive === true ? playStoreUrl(c.androidPackage, token) : null,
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
  function smartBannerContent(appStoreId, token) {
    if (!isRealAppStoreId(appStoreId)) return null;
    var t = cleanToken(token);
    return 'app-id=' + appStoreId + (t ? ', app-argument=' + SITE + '/i/?invite=' + t : '');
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
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.BallmysteryStoreLinks = api;
})(typeof window !== 'undefined' ? window : this);
