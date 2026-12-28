import { a as E, b as O, c as w, d as H, e as A, f as L, g as j, h as k, i as U, j as P, k as z, l as B, m as x, n as V, o as G } from "@nf-internal/chunk-PABKPVWA";
import "@nf-internal/chunk-JKOY2XUY";
import { \u0275getDOM as b, DOCUMENT as h } from "@angular/common";
import { \u0275getDOM as Ge } from "@angular/common";
import * as o from "@angular/core";
import { \u0275RuntimeError as g, \u0275global as S, ApplicationRef as $, InjectionToken as D, \u0275Console as ge, Optional as Z, Injector as Y, SecurityContext as l, \u0275allowSanitizationBypassAndThrow as p, \u0275unwrapSafeValue as f, \u0275_sanitizeUrl as F, \u0275_sanitizeHtml as J, \u0275bypassSanitizationTrustHtml as q, \u0275bypassSanitizationTrustStyle as X, \u0275bypassSanitizationTrustScript as K, \u0275bypassSanitizationTrustUrl as W, \u0275bypassSanitizationTrustResourceUrl as Q, \u0275withI18nSupport as ee, \u0275withEventReplay as te, \u0275withIncrementalHydration as ne, makeEnvironmentProviders as re, \u0275withDomHydration as oe, ENVIRONMENT_INITIALIZER as Ee, inject as we, NgZone as Se, \u0275ZONELESS_ENABLED as Te, \u0275formatRuntimeError as Me, \u0275IS_ENABLED_BLOCKING_INITIAL_NAVIGATION as be, Version as ie } from "@angular/core";
import { \u0275withHttpTransferCache as I } from "@angular/common/http";
var Ce = (() => { class n {
    _doc;
    _dom;
    constructor(e) { this._doc = e, this._dom = b(); }
    addTag(e, t = !1) { return e ? this._getOrCreateElement(e, t) : null; }
    addTags(e, t = !1) { return e ? e.reduce((r, s) => (s && r.push(this._getOrCreateElement(s, t)), r), []) : []; }
    getTag(e) { if (!e)
        return null; let t = this._doc.querySelector(`meta[${e}]`); return t?.nodeName.toLowerCase() === "meta" ? t : null; }
    getTags(e) { if (!e)
        return []; let t = this._doc.querySelectorAll(`meta[${e}]`); return t ? [].slice.call(t).filter(r => r.nodeName.toLowerCase() === "meta") : []; }
    updateTag(e, t) { if (!e)
        return null; this._validateMetaDefinition(e), t = t || this._parseSelector(e); let r = this.getTag(t); return r ? this._setMetaElementAttributes(e, r) : this._getOrCreateElement(e, !0); }
    removeTag(e) { this.removeTagElement(this.getTag(e)); }
    removeTagElement(e) { e && this._dom.remove(e); }
    _getOrCreateElement(e, t = !1) { if (this._validateMetaDefinition(e), !t) {
        let c = this._parseSelector(e), a = this.getTags(c).filter(d => this._containsAttributes(e, d))[0];
        if (a !== void 0)
            return a;
    } let r = this._dom.createElement("meta"); return this._setMetaElementAttributes(e, r), this._doc.getElementsByTagName("head")[0].appendChild(r), r; }
    _setMetaElementAttributes(e, t) { return Object.keys(e).forEach(r => t.setAttribute(this._getMetaKeyMap(r), e[r])), t; }
    _parseSelector(e) { let t = e.name ? "name" : "property"; return `${t}=${this._escapeSelectorValue(String(e[t]))}`; }
    _escapeSelectorValue(e) { return `"${e.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`; }
    _validateMetaDefinition(e) { for (let t of Object.keys(e))
        if (this._getMetaKeyMap(t).toLowerCase().startsWith("on"))
            throw new g(5203, !1); }
    _containsAttributes(e, t) { return Object.keys(e).every(r => t.getAttribute(this._getMetaKeyMap(r)) === e[r]); }
    _getMetaKeyMap(e) { return Object.hasOwn(T, e) ? T[e] : e; }
    static \u0275fac = function (t) { return new (t || n)(o.\u0275\u0275inject(h)); };
    static \u0275prov = o.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac, providedIn: "root" });
} return n; })(), T = { httpEquiv: "http-equiv" }, Ne = (() => { class n {
    _doc;
    constructor(e) { this._doc = e; }
    getTitle() { return this._doc.title; }
    setTitle(e) { this._doc.title = e || ""; }
    static \u0275fac = function (t) { return new (t || n)(o.\u0275\u0275inject(h)); };
    static \u0275prov = o.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac, providedIn: "root" });
} return n; })();
function C(n, i) { if (typeof COMPILED > "u" || !COMPILED) {
    let e = S.ng = S.ng || {};
    e[n] = i;
} }
var _ = class {
    msPerTick;
    numTicks;
    constructor(i, e) { this.msPerTick = i, this.numTicks = e; }
}, v = class {
    appRef;
    constructor(i) { this.appRef = i.injector.get($); }
    timeChangeDetection(i) { let e = i && i.record, t = "Change Detection"; e && "profile" in console && typeof console.profile == "function" && console.profile(t); let r = performance.now(), s = 0; for (; s < 5 || performance.now() - r < 500;)
        this.appRef.tick(), s++; let c = performance.now(); e && "profileEnd" in console && typeof console.profileEnd == "function" && console.profileEnd(t); let a = (c - r) / s; return console.log(`ran ${s} change detection cycles`), console.log(`${a.toFixed(2)} ms per check`), new _(a, s); }
}, N = "profiler";
function Re(n) { return C(N, new v(n)), n; }
function Oe() { C(N, null); }
var M = class {
    static all() { return () => !0; }
    static css(i) { return e => e.nativeElement != null ? se(e.nativeElement, i) : !1; }
    static directive(i) { return e => e.providerTokens.indexOf(i) !== -1; }
};
function se(n, i) { return b().isElementNode(n) ? n.matches && n.matches(i) || n.msMatchesSelector && n.msMatchesSelector(i) || n.webkitMatchesSelector && n.webkitMatchesSelector(i) : !1; }
var ae = { pan: !0, panstart: !0, panmove: !0, panend: !0, pancancel: !0, panleft: !0, panright: !0, panup: !0, pandown: !0, pinch: !0, pinchstart: !0, pinchmove: !0, pinchend: !0, pinchcancel: !0, pinchin: !0, pinchout: !0, press: !0, pressup: !0, rotate: !0, rotatestart: !0, rotatemove: !0, rotateend: !0, rotatecancel: !0, swipe: !0, swipeleft: !0, swiperight: !0, swipeup: !0, swipedown: !0, tap: !0, doubletap: !0 }, y = new D(""), R = new D(""), ce = (() => { class n {
    events = [];
    overrides = {};
    options;
    buildHammer(e) { let t = new Hammer(e, this.options); t.get("pinch").set({ enable: !0 }), t.get("rotate").set({ enable: !0 }); for (let r in this.overrides)
        t.get(r).set(this.overrides[r]); return t; }
    static \u0275fac = function (t) { return new (t || n); };
    static \u0275prov = o.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac });
} return n; })(), ue = (() => { class n extends E {
    _config;
    _injector;
    loader;
    _loaderPromise = null;
    constructor(e, t, r, s) { super(e), this._config = t, this._injector = r, this.loader = s; }
    supports(e) { return !(!ae.hasOwnProperty(e.toLowerCase()) && !this.isCustomEvent(e) || !window.Hammer && !this.loader); }
    addEventListener(e, t, r) { let s = this.manager.getZone(); if (t = t.toLowerCase(), !window.Hammer && this.loader) {
        this._loaderPromise = this._loaderPromise || s.runOutsideAngular(() => this.loader());
        let c = !1, a = () => { c = !0; };
        return s.runOutsideAngular(() => this._loaderPromise.then(() => { if (!window.Hammer) {
            a = () => { };
            return;
        } c || (a = this.addEventListener(e, t, r)); }).catch(() => { a = () => { }; })), () => { a(); };
    } return s.runOutsideAngular(() => { let c = this._config.buildHammer(e), a = function (d) { s.runGuarded(function () { r(d); }); }; return c.on(t, a), () => { c.off(t, a), typeof c.destroy == "function" && c.destroy(); }; }); }
    isCustomEvent(e) { return this._config.events.indexOf(e) > -1; }
    static \u0275fac = function (t) { return new (t || n)(o.\u0275\u0275inject(h), o.\u0275\u0275inject(y), o.\u0275\u0275inject(o.Injector), o.\u0275\u0275inject(R, 8)); };
    static \u0275prov = o.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac });
} return n; })(), He = (() => { class n {
    static \u0275fac = function (t) { return new (t || n); };
    static \u0275mod = o.\u0275\u0275defineNgModule({ type: n });
    static \u0275inj = o.\u0275\u0275defineInjector({ providers: [{ provide: w, useClass: ue, multi: !0, deps: [h, y, Y, [new Z, R]] }, { provide: y, useClass: ce }] });
} return n; })(), le = (() => { class n {
    static \u0275fac = function (t) { return new (t || n); };
    static \u0275prov = o.\u0275\u0275defineInjectable({ token: n, factory: function (t) { let r = null; return t ? r = new (t || n) : r = o.\u0275\u0275inject(de), r; }, providedIn: "root" });
} return n; })(), de = (() => { class n extends le {
    _doc;
    constructor(e) { super(), this._doc = e; }
    sanitize(e, t) { if (t == null)
        return null; switch (e) {
        case l.NONE: return t;
        case l.HTML: return p(t, "HTML") ? f(t) : J(this._doc, String(t)).toString();
        case l.STYLE: return p(t, "Style") ? f(t) : t;
        case l.SCRIPT:
            if (p(t, "Script"))
                return f(t);
            throw new g(5200, !1);
        case l.URL: return p(t, "URL") ? f(t) : F(String(t));
        case l.RESOURCE_URL:
            if (p(t, "ResourceURL"))
                return f(t);
            throw new g(5201, !1);
        default: throw new g(5202, !1);
    } }
    bypassSecurityTrustHtml(e) { return q(e); }
    bypassSecurityTrustStyle(e) { return X(e); }
    bypassSecurityTrustScript(e) { return K(e); }
    bypassSecurityTrustUrl(e) { return W(e); }
    bypassSecurityTrustResourceUrl(e) { return Q(e); }
    static \u0275fac = function (t) { return new (t || n)(o.\u0275\u0275inject(h)); };
    static \u0275prov = o.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac, providedIn: "root" });
} return n; })(), u = (function (n) { return n[n.NoHttpTransferCache = 0] = "NoHttpTransferCache", n[n.HttpTransferCacheOptions = 1] = "HttpTransferCacheOptions", n[n.I18nSupport = 2] = "I18nSupport", n[n.EventReplay = 3] = "EventReplay", n[n.IncrementalHydration = 4] = "IncrementalHydration", n; })(u || {});
function m(n, i = [], e = {}) { return { \u0275kind: n, \u0275providers: i }; }
function Ae() { return m(u.NoHttpTransferCache); }
function Le(n) { return m(u.HttpTransferCacheOptions, I(n)); }
function je() { return m(u.I18nSupport, ee()); }
function ke() { return m(u.EventReplay, te()); }
function Ue() { return m(u.IncrementalHydration, ne()); }
function Pe(...n) { let i = [], e = new Set; for (let { \u0275providers: r, \u0275kind: s } of n)
    e.add(s), r.length && i.push(r); let t = e.has(u.HttpTransferCacheOptions); return re([[], [], oe(), e.has(u.NoHttpTransferCache) || t ? [] : I({}), i]); }
var ze = new ie("20.3.34");
export { G as BrowserModule, M as By, le as DomSanitizer, w as EVENT_MANAGER_PLUGINS, H as EventManager, E as EventManagerPlugin, y as HAMMER_GESTURE_CONFIG, R as HAMMER_LOADER, ce as HammerGestureConfig, He as HammerModule, u as HydrationFeatureKind, Ce as Meta, L as REMOVE_STYLES_ON_COMPONENT_DESTROY, Ne as Title, ze as VERSION, z as bootstrapApplication, B as createApplication, Oe as disableDebugTools, Re as enableDebugTools, V as platformBrowser, Pe as provideClientHydration, x as provideProtractorTestingSupport, ke as withEventReplay, Le as withHttpTransferCacheOptions, je as withI18nSupport, Ue as withIncrementalHydration, Ae as withNoHttpTransferCache, k as \u0275BrowserDomAdapter, U as \u0275BrowserGetTestability, O as \u0275DomEventsPlugin, j as \u0275DomRendererFactory2, de as \u0275DomSanitizerImpl, ue as \u0275HammerGesturesPlugin, P as \u0275KeyEventsPlugin, A as \u0275SharedStylesHost, Ge as \u0275getDOM };
/*! Bundled license information:

@angular/platform-browser/fesm2022/platform-browser.mjs:
  (**
   * @license Angular v20.3.34
   * (c) 2010-2025 Google LLC. https://angular.dev/
   * License: MIT
   *)
*/
