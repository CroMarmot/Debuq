import { a as _c, b as Je, f as Sc } from "@nf-internal/chunk-45GFNIZS";
import { B as Rc, E as Ac, F as xc, G as ih, H as sh, I as ah, J as ch, K as lh, L as DN, a as ae, b as A, c as Ci, f as bc, g as Ni, n as Wo, p as Mi, r as wi, s as Lt, w as _i, x as oh, y as rh } from "@nf-internal/chunk-ILDABMAQ";
import { a as W, b as Ce, d as Pt } from "@nf-internal/chunk-4CLCTAJ7";
import { BehaviorSubject as TN, Observable as CN } from "rxjs";
import { setActiveConsumer as On } from "@angular/core/primitives/signals";
import { isNotFound as NN } from "@angular/core/primitives/di";
var Ri = class {
    full;
    major;
    minor;
    patch;
    constructor(t) { this.full = t; let n = t.split("."); this.major = n[0], this.minor = n[1], this.patch = n.slice(2).join("."); }
}, MN = new Ri("20.3.34");
var xi = "https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss", T = class extends Error {
    code;
    constructor(t, n) { super(Ko(t, n)), this.code = t; }
};
function wN(e) { return `NG0${Math.abs(e)}`; }
function Ko(e, t) { return `${wN(e)}${t ? ": " + t : ""}`; }
var be = globalThis;
function F(e) { for (let t in e)
    if (e[t] === F)
        return t; throw Error(""); }
function ph(e, t) { for (let n in t)
    t.hasOwnProperty(n) && !e.hasOwnProperty(n) && (e[n] = t[n]); }
function $e(e) {
    if (typeof e == "string")
        return e;
    if (Array.isArray(e))
        return `[${e.map($e).join(", ")}]`;
    if (e == null)
        return "" + e;
    let t = e.overriddenName || e.name;
    if (t)
        return `${t}`;
    let n = e.toString();
    if (n == null)
        return "" + n;
    let o = n.indexOf(`
`);
    return o >= 0 ? n.slice(0, o) : n;
}
function Oi(e, t) { return e ? t ? `${e} ${t}` : e : t || ""; }
function _N(e, t = 100) { if (!e || t < 1 || e.length <= t)
    return e; if (t == 1)
    return e.substring(0, 1) + "..."; let n = Math.round(t / 2); return e.substring(0, n) + "..." + e.substring(e.length - n); }
var SN = F({ __forward_ref__: F });
function Jo(e) { return e.__forward_ref__ = Jo, e.toString = function () { return $e(this()); }, e; }
function O(e) { return Xo(e) ? e() : e; }
function Xo(e) { return typeof e == "function" && e.hasOwnProperty(SN) && e.__forward_ref__ === Jo; }
function hh(e, t, n) { e != t && Gc(n, e, t, "=="); }
function Gc(e, t, n, o) { throw new Error(`ASSERTION ERROR: ${e}` + (o == null ? "" : ` [Expected=> ${n} ${o} ${t} <=Actual]`)); }
function j(e) { return { token: e.token, providedIn: e.providedIn || null, factory: e.factory, value: void 0 }; }
var bN = j;
function er(e) { return { providers: e.providers || [], imports: e.imports || [] }; }
function tr(e) { return AN(e, Ln); }
function RN(e) { return tr(e) !== null; }
function AN(e, t) { return e.hasOwnProperty(t) && e[t] || null; }
function xN(e) { let t = e?.[Ln] ?? null; return t || null; }
function kc(e) { return e && e.hasOwnProperty(Qo) ? e[Qo] : null; }
var Ln = F({ \u0275prov: F }), Qo = F({ \u0275inj: F }), C = class {
    _desc;
    ngMetadataName = "InjectionToken";
    \u0275prov;
    constructor(t, n) { this._desc = t, this.\u0275prov = void 0, typeof n == "number" ? this.__NG_ELEMENT_ID__ = n : n !== void 0 && (this.\u0275prov = j({ token: this, providedIn: n.providedIn || "root", factory: n.factory })); }
    get multi() { return this; }
    toString() { return `InjectionToken ${this._desc}`; }
}, uh;
function ON(e) { Gc("setInjectorProfilerContext should never be called in production mode"); let t = uh; return uh = e, t; }
function qc(e) { return e && !!e.\u0275providers; }
var nn = F({ \u0275cmp: F }), nr = F({ \u0275dir: F }), or = F({ \u0275pipe: F }), ki = F({ \u0275mod: F }), Xe = F({ \u0275fac: F }), on = F({ __NG_ELEMENT_ID__: F }), dh = F({ __NG_ENV_ID__: F });
function b(e) { return typeof e == "string" ? e : e == null ? "" : String(e); }
function Re(e) { return typeof e == "function" ? e.name || e.toString() : typeof e == "object" && e != null && typeof e.type == "function" ? e.type.name || e.type.toString() : b(e); }
var gh = F({ ngErrorCode: F }), kN = F({ ngErrorMessage: F }), PN = F({ ngTokenPath: F });
function Wc(e, t) { return mh("", -200, t); }
function Pi(e, t) { throw new T(-201, !1); }
function mh(e, t, n) { let o = new T(t, e); return o[gh] = t, o[kN] = e, n && (o[PN] = n), o; }
function LN(e) { return e[gh]; }
var Pc;
function vh() { return Pc; }
function Ie(e) { let t = Pc; return Pc = e, t; }
function zc(e, t, n) { let o = tr(e); if (o && o.providedIn == "root")
    return o.value === void 0 ? o.value = o.factory() : o.value; if (n & 8)
    return null; if (t !== void 0)
    return t; Pi(e, "Injector"); }
var FN = {}, Jt = FN, Lc = "__NG_DI_FLAG__", Fc = class {
    injector;
    constructor(t) { this.injector = t; }
    retrieve(t, n) { let o = Xt(n) || 0; try {
        return this.injector.get(t, o & 8 ? null : Jt, o);
    }
    catch (r) {
        if (Sc(r))
            return r;
        throw r;
    } }
};
function jN(e, t = 0) { let n = _c(); if (n === void 0)
    throw new T(-203, !1); if (n === null)
    return zc(e, void 0, t); {
    let o = VN(t), r = n.retrieve(e, o);
    if (Sc(r)) {
        if (o.optional)
            return null;
        throw r;
    }
    return r;
} }
function fe(e, t = 0) { return (vh() || jN)(O(e), t); }
function Li(e) { throw new T(202, !1); }
function E(e, t) { return fe(e, Xt(t)); }
function Xt(e) { return typeof e > "u" || typeof e == "number" ? e : 0 | (e.optional && 8) | (e.host && 1) | (e.self && 2) | (e.skipSelf && 4); }
function VN(e) { return { optional: !!(e & 8), host: !!(e & 1), self: !!(e & 2), skipSelf: !!(e & 4) }; }
function jc(e) { let t = []; for (let n = 0; n < e.length; n++) {
    let o = O(e[n]);
    if (Array.isArray(o)) {
        if (o.length === 0)
            throw new T(900, !1);
        let r, i = 0;
        for (let s = 0; s < o.length; s++) {
            let a = o[s], c = HN(a);
            typeof c == "number" ? c === -1 ? r = a.token : i |= c : r = a;
        }
        t.push(fe(r, i));
    }
    else
        t.push(fe(o));
} return t; }
function Fn(e, t) { return e[Lc] = t, e.prototype[Lc] = t, e; }
function HN(e) { return e[Lc]; }
function jt(e, t) { let n = e.hasOwnProperty(Xe); return n ? e[Xe] : null; }
function yh(e, t, n) { if (e.length !== t.length)
    return !1; for (let o = 0; o < e.length; o++) {
    let r = e[o], i = t[o];
    if (n && (r = n(r), i = n(i)), i !== r)
        return !1;
} return !0; }
function Ue(e) { return e.flat(Number.POSITIVE_INFINITY); }
function Fi(e, t) { e.forEach(n => Array.isArray(n) ? Fi(n, t) : t(n)); }
function Qc(e, t, n) { t >= e.length ? e.push(n) : e.splice(t, 0, n); }
function rr(e, t) { return t >= e.length - 1 ? e.pop() : e.splice(t, 1)[0]; }
function ir(e, t) { let n = []; for (let o = 0; o < e; o++)
    n.push(t); return n; }
function Zc(e, t, n) { let o = e.length - n; for (; t < o;)
    e[t] = e[t + n], t++; for (; n--;)
    e.pop(); }
function Yc(e, t, n, o) { let r = e.length; if (r == t)
    e.push(n, o);
else if (r === 1)
    e.push(o, e[0]), e[0] = n;
else {
    for (r--, e.push(e[r - 1], e[r]); r > t;) {
        let i = r - 2;
        e[r] = e[i], r--;
    }
    e[t] = n, e[t + 1] = o;
} }
function sr(e, t, n) { let o = jn(e, t); return o >= 0 ? e[o | 1] = n : (o = ~o, Yc(e, o, t, n)), o; }
function ji(e, t) { let n = jn(e, t); if (n >= 0)
    return e[n | 1]; }
function jn(e, t) { return BN(e, t, 1); }
function BN(e, t, n) { let o = 0, r = e.length >> n; for (; r !== o;) {
    let i = o + (r - o >> 1), s = e[i << n];
    if (t === s)
        return i << n;
    s > t ? r = i : o = i + 1;
} return ~(r << n); }
var Le = {}, L = [], Fe = new C(""), Kc = new C("", -1), Jc = new C(""), Zo = class {
    get(t, n = Jt) { if (n === Jt) {
        let r = mh("", -201);
        throw r.name = "\u0275NotFound", r;
    } return n; }
};
function rn(e) { return e[ki] || null; }
function Vi(e) { let t = rn(e); if (!t)
    throw new T(915, !1); return t; }
function z(e) { return e[nn] || null; }
function Ae(e) { return e[nr] || null; }
function Ge(e) { return e[or] || null; }
function ar(e) { let t = z(e) || Ae(e) || Ge(e); return t !== null && t.standalone; }
function qe(e) { return { \u0275providers: e }; }
function Eh(e) { return qe([{ provide: Fe, multi: !0, useValue: e }]); }
function Ih(...e) { return { \u0275providers: Hi(!0, e), \u0275fromNgModule: !0 }; }
function Hi(e, ...t) { let n = [], o = new Set, r, i = s => { n.push(s); }; return Fi(t, s => { let a = s; Ai(a, i, [], o) && (r ||= [], r.push(a)); }), r !== void 0 && Dh(r, i), n; }
function Dh(e, t) { for (let n = 0; n < e.length; n++) {
    let { ngModule: o, providers: r } = e[n];
    Xc(r, i => { t(i, o); });
} }
function Ai(e, t, n, o) { if (e = O(e), !e)
    return !1; let r = null, i = kc(e), s = !i && z(e); if (!i && !s) {
    let c = e.ngModule;
    if (i = kc(c), i)
        r = c;
    else
        return !1;
}
else {
    if (s && !s.standalone)
        return !1;
    r = e;
} let a = o.has(r); if (s) {
    if (a)
        return !1;
    if (o.add(r), s.dependencies) {
        let c = typeof s.dependencies == "function" ? s.dependencies() : s.dependencies;
        for (let l of c)
            Ai(l, t, n, o);
    }
}
else if (i) {
    if (i.imports != null && !a) {
        o.add(r);
        let l;
        try {
            Fi(i.imports, u => { Ai(u, t, n, o) && (l ||= [], l.push(u)); });
        }
        finally { }
        l !== void 0 && Dh(l, t);
    }
    if (!a) {
        let l = jt(r) || (() => new r);
        t({ provide: r, useFactory: l, deps: L }, r), t({ provide: Jc, useValue: r, multi: !0 }, r), t({ provide: Fe, useValue: () => fe(r), multi: !0 }, r);
    }
    let c = i.providers;
    if (c != null && !a) {
        let l = e;
        Xc(c, u => { t(u, l); });
    }
}
else
    return !1; return r !== e && e.providers !== void 0; }
function Xc(e, t) { for (let n of e)
    qc(n) && (n = n.\u0275providers), Array.isArray(n) ? Xc(n, t) : t(n); }
var $N = F({ provide: String, useValue: F });
function Th(e) { return e !== null && typeof e == "object" && $N in e; }
function UN(e) { return !!(e && e.useExisting); }
function GN(e) { return !!(e && e.useFactory); }
function en(e) { return typeof e == "function"; }
function Ch(e) { return !!e.useClass; }
var el = new C(""), Si = {}, fh = {}, Oc;
function Vn() { return Oc === void 0 && (Oc = new Zo), Oc; }
var Se = class {
}, tn = class extends Se {
    parent;
    source;
    scopes;
    records = new Map;
    _ngOnDestroyHooks = new Set;
    _onDestroyHooks = [];
    get destroyed() { return this._destroyed; }
    _destroyed = !1;
    injectorDefTypes;
    constructor(t, n, o, r) { super(), this.parent = n, this.source = o, this.scopes = r, Hc(t, s => this.processProvider(s)), this.records.set(Kc, kn(void 0, this)), r.has("environment") && this.records.set(Se, kn(void 0, this)); let i = this.records.get(el); i != null && typeof i.value == "string" && this.scopes.add(i.value), this.injectorDefTypes = new Set(this.get(Jc, L, { self: !0 })); }
    retrieve(t, n) { let o = Xt(n) || 0; try {
        return this.get(t, Jt, o);
    }
    catch (r) {
        if (NN(r))
            return r;
        throw r;
    } }
    destroy() { zo(this), this._destroyed = !0; let t = On(null); try {
        for (let o of this._ngOnDestroyHooks)
            o.ngOnDestroy();
        let n = this._onDestroyHooks;
        this._onDestroyHooks = [];
        for (let o of n)
            o();
    }
    finally {
        this.records.clear(), this._ngOnDestroyHooks.clear(), this.injectorDefTypes.clear(), On(t);
    } }
    onDestroy(t) { return zo(this), this._onDestroyHooks.push(t), () => this.removeOnDestroy(t); }
    runInContext(t) { zo(this); let n = Je(this), o = Ie(void 0), r; try {
        return t();
    }
    finally {
        Je(n), Ie(o);
    } }
    get(t, n = Jt, o) { if (zo(this), t.hasOwnProperty(dh))
        return t[dh](this); let r = Xt(o), i, s = Je(this), a = Ie(void 0); try {
        if (!(r & 4)) {
            let l = this.records.get(t);
            if (l === void 0) {
                let u = ZN(t) && tr(t);
                u && this.injectableDefInScope(u) ? l = kn(Vc(t), Si) : l = null, this.records.set(t, l);
            }
            if (l != null)
                return this.hydrate(t, l, r);
        }
        let c = r & 2 ? Vn() : this.parent;
        return n = r & 8 && n === Jt ? null : n, c.get(t, n);
    }
    catch (c) {
        let l = LN(c);
        throw l === -200 || l === -201 ? new T(l, null) : c;
    }
    finally {
        Ie(a), Je(s);
    } }
    resolveInjectorInitializers() { let t = On(null), n = Je(this), o = Ie(void 0), r; try {
        let i = this.get(Fe, L, { self: !0 });
        for (let s of i)
            s();
    }
    finally {
        Je(n), Ie(o), On(t);
    } }
    toString() { let t = [], n = this.records; for (let o of n.keys())
        t.push($e(o)); return `R3Injector[${t.join(", ")}]`; }
    processProvider(t) { t = O(t); let n = en(t) ? t : O(t && t.provide), o = WN(t); if (!en(t) && t.multi === !0) {
        let r = this.records.get(n);
        r || (r = kn(void 0, Si, !0), r.factory = () => jc(r.multi), this.records.set(n, r)), n = t, r.multi.push(t);
    } this.records.set(n, o); }
    hydrate(t, n, o) { let r = On(null); try {
        if (n.value === fh)
            throw Wc($e(t));
        return n.value === Si && (n.value = fh, n.value = n.factory(void 0, o)), typeof n.value == "object" && n.value && QN(n.value) && this._ngOnDestroyHooks.add(n.value), n.value;
    }
    finally {
        On(r);
    } }
    injectableDefInScope(t) { if (!t.providedIn)
        return !1; let n = O(t.providedIn); return typeof n == "string" ? n === "any" || this.scopes.has(n) : this.injectorDefTypes.has(n); }
    removeOnDestroy(t) { let n = this._onDestroyHooks.indexOf(t); n !== -1 && this._onDestroyHooks.splice(n, 1); }
};
function Vc(e) { let t = tr(e), n = t !== null ? t.factory : jt(e); if (n !== null)
    return n; if (e instanceof C)
    throw new T(204, !1); if (e instanceof Function)
    return qN(e); throw new T(204, !1); }
function qN(e) { if (e.length > 0)
    throw new T(204, !1); let n = xN(e); return n !== null ? () => n.factory(e) : () => new e; }
function WN(e) { if (Th(e))
    return kn(void 0, e.useValue); {
    let t = tl(e);
    return kn(t, Si);
} }
function tl(e, t, n) { let o; if (en(e)) {
    let r = O(e);
    return jt(r) || Vc(r);
}
else if (Th(e))
    o = () => O(e.useValue);
else if (GN(e))
    o = () => e.useFactory(...jc(e.deps || []));
else if (UN(e))
    o = (r, i) => fe(O(e.useExisting), i !== void 0 && i & 8 ? 8 : void 0);
else {
    let r = O(e && (e.useClass || e.provide));
    if (zN(e))
        o = () => new r(...jc(e.deps));
    else
        return jt(r) || Vc(r);
} return o; }
function zo(e) { if (e.destroyed)
    throw new T(205, !1); }
function kn(e, t, n = !1) { return { factory: e, value: t, multi: n ? [] : void 0 }; }
function zN(e) { return !!e.deps; }
function QN(e) { return e !== null && typeof e == "object" && typeof e.ngOnDestroy == "function"; }
function ZN(e) { return typeof e == "function" || typeof e == "object" && e.ngMetadataName === "InjectionToken"; }
function Hc(e, t) { for (let n of e)
    Array.isArray(n) ? Hc(n, t) : n && qc(n) ? Hc(n.\u0275providers, t) : t(n); }
function Bi(e, t) { let n; e instanceof tn ? (zo(e), n = e) : n = new Fc(e); let o, r = Je(n), i = Ie(void 0); try {
    return t();
}
finally {
    Je(r), Ie(i);
} }
function $i() { return vh() !== void 0 || _c() != null; }
function YN(e) { if (!$i())
    throw new T(-203, !1); }
var $ = 0, m = 1, N = 2, Q = 3, pe = 4, le = 5, ue = 6, Vt = 7, H = 8, k = 9, We = 10, w = 11, Ht = 12, cr = 13, sn = 14, X = 15, gt = 16, an = 17, tt = 18, Hn = 19, nl = 20, pt = 21, Ui = 22, mt = 23, xe = 24, cn = 25, vt = 26, I = 27, ol = 1, Oe = 6, ze = 7, lr = 8, ln = 9, G = 10;
function ee(e) { return Array.isArray(e) && typeof e[ol] == "object"; }
function K(e) { return Array.isArray(e) && e[ol] === !0; }
function rl(e) { return (e.flags & 4) !== 0; }
function Me(e) { return e.componentOffset > -1; }
function Bn(e) { return (e.flags & 1) === 1; }
function we(e) { return !!e.template; }
function nt(e) { return (e[N] & 512) !== 0; }
function il(e) { return (e.type & 16) === 16; }
function Nh(e) { return (e[N] & 32) === 32; }
function ot(e) { return (e[N] & 256) === 256; }
var U = (function (e) { return e[e.NONE = 0] = "NONE", e[e.HTML = 1] = "HTML", e[e.STYLE = 2] = "STYLE", e[e.SCRIPT = 3] = "SCRIPT", e[e.URL = 4] = "URL", e[e.RESOURCE_URL = 5] = "RESOURCE_URL", e[e.ATTRIBUTE_NO_BINDING = 6] = "ATTRIBUTE_NO_BINDING", e; })(U || {}), bi, Pn = "svg", Gi = "math";
function sl() { return bi || (bi = {}, Ft(U.HTML, void 0, [["iframe", ["srcdoc"]], ["*", ["innerHTML", "outerHTML"]]]), Ft(U.STYLE, void 0, [["*", ["style"]]]), Ft(U.URL, void 0, [["*", ["formAction"]], ["area", ["href"]], ["a", ["href", "xlink:href"]], ["form", ["action"]], ["img", ["src"]], ["video", ["src"]]]), Ft(U.URL, Gi, [["*", ["href", "xlink:href"]], ["annotation", ["href", "xlink:href"]], ["annotation-xml", ["href", "xlink:href"]], ["maction", ["href", "xlink:href"]], ["malignmark", ["href", "xlink:href"]], ["math", ["href", "xlink:href"]], ["mroot", ["href", "xlink:href"]], ["msqrt", ["href", "xlink:href"]], ["merror", ["href", "xlink:href"]], ["mfrac", ["href", "xlink:href"]], ["mglyph", ["href", "xlink:href"]], ["msub", ["href", "xlink:href"]], ["msup", ["href", "xlink:href"]], ["msubsup", ["href", "xlink:href"]], ["mmultiscripts", ["href", "xlink:href"]], ["mprescripts", ["href", "xlink:href"]], ["mi", ["href", "xlink:href"]], ["mn", ["href", "xlink:href"]], ["mo", ["href", "xlink:href"]], ["mpadded", ["href", "xlink:href"]], ["mphantom", ["href", "xlink:href"]], ["mrow", ["href", "xlink:href"]], ["ms", ["href", "xlink:href"]], ["mspace", ["href", "xlink:href"]], ["mstyle", ["href", "xlink:href"]], ["mtable", ["href", "xlink:href"]], ["mtd", ["href", "xlink:href"]], ["mtr", ["href", "xlink:href"]], ["mtext", ["href", "xlink:href"]], ["mover", ["href", "xlink:href"]], ["munder", ["href", "xlink:href"]], ["munderover", ["href", "xlink:href"]], ["semantics", ["href", "xlink:href"]], ["none", ["href", "xlink:href"]]]), Ft(U.RESOURCE_URL, void 0, [["base", ["href"]], ["embed", ["src"]], ["frame", ["src"]], ["iframe", ["src"]], ["link", ["href"]], ["object", ["codebase", "data"]]]), Ft(U.URL, Pn, [["a", ["href", "xlink:href"]]]), Ft(U.ATTRIBUTE_NO_BINDING, Pn, [["animate", ["attributeName", "values", "to", "from"]], ["set", ["to", "attributeName"]], ["animateMotion", ["attributeName"]], ["animateTransform", ["attributeName"]]]), Ft(U.ATTRIBUTE_NO_BINDING, void 0, [["unknown", ["attributeName", "values", "to", "from", "sandbox", "allow", "allowFullscreen", "referrerPolicy", "csp", "fetchPriority"]], ["iframe", ["sandbox", "allow", "allowFullscreen", "referrerPolicy", "csp", "fetchPriority"]]])), bi; }
function Ft(e, t, n) { for (let [o, r] of n) {
    let i = t && o !== "unknown" ? `:${t}:${o}` : o;
    i = i.toLowerCase();
    for (let s of r)
        bi[`${i}|${s.toLowerCase()}`] = e;
} }
function al(e, t, n) { let o = sl(), r = e.toLowerCase(), i = t.toLowerCase(), s = n && r !== "*" && r !== "unknown" ? o[`:${n}:${r}|${i}`] : void 0, a = n ? o[`:${n}:*|${i}`] : void 0; return s ?? a ?? o[`${r}|${i}`] ?? o[`*|${i}`] ?? U.NONE; }
function P(e) { for (; Array.isArray(e);)
    e = e[$]; return e; }
function ur(e) { for (; Array.isArray(e);) {
    if (typeof e[ol] == "object")
        return e;
    e = e[$];
} return null; }
function un(e, t) { return P(t[e]); }
function oe(e, t) { return P(t[e.index]); }
function Mh(e, t) { let n = e === null ? -1 : e.index; return n !== -1 ? P(t[n]) : null; }
function yt(e, t) { return e.data[t]; }
function Bt(e, t) { return e[t]; }
function dr(e, t, n, o) { n >= e.data.length && (e.data[n] = null, e.blueprint[n] = null), t[n] = o; }
function me(e, t) { let n = t[e]; return ee(n) ? n : n[$]; }
function wh(e) { return (e[N] & 4) === 4; }
function qi(e) { return (e[N] & 128) === 128; }
function _h(e) { return K(e[Q]); }
function he(e, t) { return t == null ? null : e[t]; }
function cl(e) { e[an] = 0; }
function Wi(e) { e[N] & 1024 || (e[N] |= 1024, qi(e) && $t(e)); }
function ll(e, t) { for (; e > 0;)
    t = t[sn], e--; return t; }
function $n(e) { return !!(e[N] & 9216 || e[xe]?.dirty); }
function zi(e) { e[We].changeDetectionScheduler?.notify(8), e[N] & 64 && (e[N] |= 1024), $n(e) && $t(e); }
function $t(e) { e[We].changeDetectionScheduler?.notify(0); let t = ht(e); for (; t !== null && !(t[N] & 8192 || (t[N] |= 8192, !qi(t)));)
    t = ht(t); }
function fr(e, t) { if (ot(e))
    throw new T(911, !1); e[pt] === null && (e[pt] = []), e[pt].push(t); }
function Qi(e, t) { if (e[pt] === null)
    return; let n = e[pt].indexOf(t); n !== -1 && e[pt].splice(n, 1); }
function ht(e) { let t = e[Q]; return K(t) ? t[Q] : t; }
function ul(e) { return e[Vt] ??= []; }
function dl(e) { return e.cleanup ??= []; }
function Sh(e, t, n, o) { let r = ul(t); r.push(n), e.firstCreatePass && dl(e).push(o, r.length - 1); }
var S = { lFrame: Lh(null), bindingsEnabled: !0, skipHydrationRootTNode: null };
var Bc = !1;
function bh() { return S.lFrame.elementDepthCount; }
function Rh() { S.lFrame.elementDepthCount++; }
function fl() { S.lFrame.elementDepthCount--; }
function Zi() { return S.bindingsEnabled; }
function pr() { return S.skipHydrationRootTNode !== null; }
function pl(e) { return S.skipHydrationRootTNode === e; }
function hl() { S.bindingsEnabled = !0; }
function Ah(e) { S.skipHydrationRootTNode = e; }
function gl() { S.bindingsEnabled = !1; }
function ml() { S.skipHydrationRootTNode = null; }
function g() { return S.lFrame.lView; }
function R() { return S.lFrame.tView; }
function vl(e) { return S.lFrame.contextLView = e, e[H]; }
function yl(e) { return S.lFrame.contextLView = null, e; }
function _() { let e = El(); for (; e !== null && e.type === 64;)
    e = e.parent; return e; }
function El() { return S.lFrame.currentTNode; }
function Un() { let e = S.lFrame, t = e.currentTNode; return e.isParent ? t : t.parent; }
function rt(e, t) { let n = S.lFrame; n.currentTNode = e, n.isParent = t; }
function Il() { return S.lFrame.isParent; }
function Dl() { S.lFrame.isParent = !1; }
function Tl() { return S.lFrame.contextLView; }
function Cl() { return Bc; }
function Gn(e) { let t = Bc; return Bc = e, t; }
function ve() { let e = S.lFrame, t = e.bindingRootIndex; return t === -1 && (t = e.bindingRootIndex = e.tView.bindingStartIndex), t; }
function it() { return S.lFrame.bindingIndex; }
function Nl(e) { return S.lFrame.bindingIndex = e; }
function ye() { return S.lFrame.bindingIndex++; }
function st(e) { let t = S.lFrame, n = t.bindingIndex; return t.bindingIndex = t.bindingIndex + e, n; }
function xh() { return S.lFrame.inI18n; }
function Ml(e) { S.lFrame.inI18n = e; }
function Oh(e, t) { let n = S.lFrame; n.bindingIndex = n.bindingRootIndex = e, Yi(t); }
function kh() { return S.lFrame.currentDirectiveIndex; }
function Yi(e) { S.lFrame.currentDirectiveIndex = e; }
function Ki(e) { let t = S.lFrame.currentDirectiveIndex; return t === -1 ? null : e[t]; }
function Ji() { return S.lFrame.currentQueryIndex; }
function hr(e) { S.lFrame.currentQueryIndex = e; }
function KN(e) { let t = e[m]; return t.type === 2 ? t.declTNode : t.type === 1 ? e[le] : null; }
function wl(e, t, n) { if (n & 4) {
    let r = t, i = e;
    for (; r = r.parent, r === null && !(n & 1);)
        if (r = KN(i), r === null || (i = i[sn], r.type & 10))
            break;
    if (r === null)
        return !1;
    t = r, e = i;
} let o = S.lFrame = Ph(); return o.currentTNode = t, o.lView = e, !0; }
function Xi(e) { let t = Ph(), n = e[m]; S.lFrame = t, t.currentTNode = n.firstChild, t.lView = e, t.tView = n, t.contextLView = e, t.bindingIndex = n.bindingStartIndex, t.inI18n = !1; }
function Ph() { let e = S.lFrame, t = e === null ? null : e.child; return t === null ? Lh(e) : t; }
function Lh(e) { let t = { currentTNode: null, isParent: !0, lView: null, tView: null, selectedIndex: -1, contextLView: null, elementDepthCount: 0, currentNamespace: null, currentDirectiveIndex: -1, bindingRootIndex: -1, bindingIndex: -1, currentQueryIndex: 0, parent: e, child: null, inI18n: !1 }; return e !== null && (e.child = t), t; }
function Fh() { let e = S.lFrame; return S.lFrame = e.parent, e.currentTNode = null, e.lView = null, e; }
var _l = Fh;
function es() { let e = Fh(); e.isParent = !0, e.tView = null, e.selectedIndex = -1, e.contextLView = null, e.elementDepthCount = 0, e.currentDirectiveIndex = -1, e.currentNamespace = null, e.bindingRootIndex = -1, e.bindingIndex = -1, e.currentQueryIndex = 0; }
function jh(e) { return (S.lFrame.contextLView = ll(e, S.lFrame.contextLView))[H]; }
function te() { return S.lFrame.selectedIndex; }
function at(e) { S.lFrame.selectedIndex = e; }
function ke() { let e = S.lFrame; return yt(e.tView, e.selectedIndex); }
function Sl() { S.lFrame.currentNamespace = Pn; }
function bl() { S.lFrame.currentNamespace = Gi; }
function Rl() { JN(); }
function JN() { S.lFrame.currentNamespace = null; }
function ts() { return S.lFrame.currentNamespace; }
var Vh = !0;
function gr() { return Vh; }
function Qe(e) { Vh = e; }
function $c(e, t = null, n = null, o) { let r = Al(e, t, n, o); return r.resolveInjectorInitializers(), r; }
function Al(e, t = null, n = null, o, r = new Set) { let i = [n || L, Ih(e)]; return o = o || (typeof e == "object" ? void 0 : $e(e)), new tn(i, t || Vn(), o || null, r); }
var ce = class e {
    static THROW_IF_NOT_FOUND = Jt;
    static NULL = new Zo;
    static create(t, n) { if (Array.isArray(t))
        return $c({ name: "" }, n, t, ""); {
        let o = t.name ?? "";
        return $c({ name: o }, t.parent, t.providers, o);
    } }
    static \u0275prov = j({ token: e, providedIn: "any", factory: () => fe(Kc) });
    static __NG_ELEMENT_ID__ = -1;
}, Hh = new C(""), je = (() => { class e {
    static __NG_ELEMENT_ID__ = XN;
    static __NG_ENV_ID__ = n => n;
} return e; })(), Yo = class extends je {
    _lView;
    constructor(t) { super(), this._lView = t; }
    get destroyed() { return ot(this._lView); }
    onDestroy(t) { let n = this._lView; return fr(n, t), () => Qi(n, t); }
};
function XN() { return new Yo(g()); }
var et = class {
    _console = console;
    handleError(t) { this._console.error("ERROR", t); }
}, ct = new C("", { providedIn: "root", factory: () => { let e = E(Se), t; return n => { e.destroyed && !t ? setTimeout(() => { throw n; }) : (t ??= e.get(et), t.handleError(n)); }; } }), xl = { provide: Fe, useValue: () => void E(et), multi: !0 }, eM = new C("", { providedIn: "root", factory: () => { if (typeof ngServerMode < "u" && ngServerMode)
        return; let e = E(Hh).defaultView; if (!e)
        return; let t = E(ct), n = i => { t(i.reason), i.preventDefault(); }, o = i => { i.error ? t(i.error) : t(new Error(i.message, { cause: i })), i.preventDefault(); }, r = () => { e.addEventListener("unhandledrejection", n), e.addEventListener("error", o); }; typeof Zone < "u" ? Zone.root.run(r) : r(), E(je).onDestroy(() => { e.removeEventListener("error", o), e.removeEventListener("unhandledrejection", n); }); } });
function tM() { return qe([Eh(() => void E(eM))]); }
function Ol(e) { return typeof e == "function" && e[ae] !== void 0; }
function nM(e) { return null; }
function Ut(e, t) { let [n, o, r] = rh(e, t?.equal), i = n, s = i[ae]; return i.set = o, i.update = r, i.asReadonly = qn.bind(i), i; }
function qn() { let e = this[ae]; if (e.readonlyFn === void 0) {
    let t = () => this();
    t[ae] = e, e.readonlyFn = t;
} return e.readonlyFn; }
function kl(e) { return Ol(e) && typeof e.set == "function"; }
function oM(e, t) { if (Ci() !== null)
    throw new T(-602, !1); }
var dn = (() => { class e {
    view;
    node;
    constructor(n, o) { this.view = n, this.node = o; }
    static __NG_ELEMENT_ID__ = rM;
} return e; })();
function rM() { return new dn(g(), _()); }
var Ne = class {
}, Wn = new C("", { providedIn: "root", factory: () => !1 });
var Pl = new C(""), ns = new C(""), Et = (() => { class e {
    taskId = 0;
    pendingTasks = new Set;
    destroyed = !1;
    pendingTask = new TN(!1);
    get hasPendingTasks() { return this.destroyed ? !1 : this.pendingTask.value; }
    get hasPendingTasksObservable() { return this.destroyed ? new CN(n => { n.next(!1), n.complete(); }) : this.pendingTask; }
    add() { !this.hasPendingTasks && !this.destroyed && this.pendingTask.next(!0); let n = this.taskId++; return this.pendingTasks.add(n), n; }
    has(n) { return this.pendingTasks.has(n); }
    remove(n) { this.pendingTasks.delete(n), this.pendingTasks.size === 0 && this.hasPendingTasks && this.pendingTask.next(!1); }
    ngOnDestroy() { this.pendingTasks.clear(), this.hasPendingTasks && this.pendingTask.next(!1), this.destroyed = !0, this.pendingTask.unsubscribe(); }
    static \u0275prov = j({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), mr = (() => { class e {
    internalPendingTasks = E(Et);
    scheduler = E(Ne);
    errorHandler = E(ct);
    add() { let n = this.internalPendingTasks.add(); return () => { this.internalPendingTasks.has(n) && (this.scheduler.notify(11), this.internalPendingTasks.remove(n)); }; }
    run(n) { let o = this.add(); n().catch(this.errorHandler).finally(o); }
    static \u0275prov = j({ token: e, providedIn: "root", factory: () => new e });
} return e; })();
function fn(...e) { }
var vr = (() => { class e {
    static \u0275prov = j({ token: e, providedIn: "root", factory: () => new Uc });
} return e; })(), Uc = class {
    dirtyEffectCount = 0;
    queues = new Map;
    add(t) { this.enqueue(t), this.schedule(t); }
    schedule(t) { t.dirty && this.dirtyEffectCount++; }
    remove(t) { let n = t.zone, o = this.queues.get(n); o.has(t) && (o.delete(t), t.dirty && this.dirtyEffectCount--); }
    enqueue(t) { let n = t.zone; this.queues.has(n) || this.queues.set(n, new Set); let o = this.queues.get(n); o.has(t) || o.add(t); }
    flush() { for (; this.dirtyEffectCount > 0;) {
        let t = !1;
        for (let [n, o] of this.queues)
            n === null ? t ||= this.flushQueue(o) : t ||= n.run(() => this.flushQueue(o));
        t || (this.dirtyEffectCount = 0);
    } }
    flushQueue(t) { let n = !1; for (let o of t)
        o.dirty && (this.dirtyEffectCount--, n = !0, o.run()); return n; }
};
import { Subject as fd, Subscription as pd } from "rxjs";
import { setActiveConsumer as Bh } from "@angular/core/primitives/signals";
import { map as iM } from "rxjs/operators";
var zn = { JSACTION: "jsaction" };
function ut(e) { return { toString: e }.toString(); }
var Yn = "__annotations__", Kn = "__parameters__", Jn = "__prop__metadata__";
function Qr(e, t, n, o, r) { return ut(() => { let i = hd(t); function s(...a) { if (this instanceof s)
    return i.call(this, ...a), this; let c = new s(...a); return function (u) { return r && r(u, ...a), (u.hasOwnProperty(Yn) ? u[Yn] : Object.defineProperty(u, Yn, { value: [] })[Yn]).push(c), u; }; } return n && (s.prototype = Object.create(n.prototype)), s.prototype.ngMetadataName = e, s.annotationCls = s, s; }); }
function hd(e) { return function (...n) { if (e) {
    let o = e(...n);
    for (let r in o)
        this[r] = o[r];
} }; }
function Mo(e, t, n) { return ut(() => { let o = hd(t); function r(...i) { if (this instanceof r)
    return o.apply(this, i), this; let s = new r(...i); return a.annotation = s, a; function a(c, l, u) { let d = c.hasOwnProperty(Kn) ? c[Kn] : Object.defineProperty(c, Kn, { value: [] })[Kn]; for (; d.length <= u;)
    d.push(null); return (d[u] = d[u] || []).push(s), c; } } return r.prototype.ngMetadataName = e, r.annotationCls = r, r; }); }
function wt(e, t, n, o) { return ut(() => { let r = hd(t); function i(...s) { if (this instanceof i)
    return r.apply(this, s), this; let a = new i(...s); function c(l, u) { if (l === void 0)
    throw new Error("Standard Angular field decorators are not supported in JIT mode."); let d = l.constructor, f = d.hasOwnProperty(Jn) ? d[Jn] : Object.defineProperty(d, Jn, { value: {} })[Jn]; f[u] = f.hasOwnProperty(u) && f[u] || [], f[u].unshift(a); } return c; } return n && (i.prototype = Object.create(n.prototype)), i.prototype.ngMetadataName = e, i.annotationCls = i, i; }); }
var em = Fn(Mo("Inject", e => ({ token: e })), -1), tm = Fn(Mo("Optional"), 8), nm = Fn(Mo("Self"), 2), om = Fn(Mo("SkipSelf"), 4), rm = Fn(Mo("Host"), 1);
function ie(e) { let t = be.ng; if (t && t.\u0275compilerFacade)
    return t.\u0275compilerFacade; throw new Error("JIT compiler unavailable"); }
var $h = { \u0275\u0275defineInjectable: j, \u0275\u0275defineInjector: er, \u0275\u0275inject: fe, \u0275\u0275invalidFactoryDep: Li, resolveForwardRef: O }, im = Function;
function Er(e) { return typeof e == "function"; }
var sM = /^function\s+\S+\(\)\s*{[\s\S]+\.apply\(this,\s*(arguments|(?:[^()]+\(\[\],)?[^()]+\(arguments\).*)\)/, aM = /^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{/, cM = /^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{[\s\S]*constructor\s*\(/, lM = /^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{[\s\S]*constructor\s*\(\)\s*{[^}]*super\(\.\.\.arguments\)/;
function uM(e) { return sM.test(e) || lM.test(e) || aM.test(e) && !cM.test(e); }
var Ns = class {
    _reflect;
    constructor(t) { this._reflect = t || be.Reflect; }
    factory(t) { return (...n) => new t(...n); }
    _zipTypesAndAnnotations(t, n) { let o; typeof t > "u" ? o = ir(n.length) : o = ir(t.length); for (let r = 0; r < o.length; r++)
        typeof t > "u" ? o[r] = [] : t[r] && t[r] != Object ? o[r] = [t[r]] : o[r] = [], n && n[r] != null && (o[r] = o[r].concat(n[r])); return o; }
    _ownParameters(t, n) { let o = t.toString(); if (uM(o))
        return null; if (t.parameters && t.parameters !== n.parameters)
        return t.parameters; let r = t.ctorParameters; if (r && r !== n.ctorParameters) {
        let a = typeof r == "function" ? r() : r, c = a.map(u => u && u.type), l = a.map(u => u && Ll(u.decorators));
        return this._zipTypesAndAnnotations(c, l);
    } let i = t.hasOwnProperty(Kn) && t[Kn], s = this._reflect && this._reflect.getOwnMetadata && this._reflect.getOwnMetadata("design:paramtypes", t); return s || i ? this._zipTypesAndAnnotations(s, i) : ir(t.length); }
    parameters(t) { if (!Er(t))
        return []; let n = os(t), o = this._ownParameters(t, n); return !o && n !== Object && (o = this.parameters(n)), o || []; }
    _ownAnnotations(t, n) { if (t.annotations && t.annotations !== n.annotations) {
        let o = t.annotations;
        return typeof o == "function" && o.annotations && (o = o.annotations), o;
    } return t.decorators && t.decorators !== n.decorators ? Ll(t.decorators) : t.hasOwnProperty(Yn) ? t[Yn] : null; }
    annotations(t) { if (!Er(t))
        return []; let n = os(t), o = this._ownAnnotations(t, n) || []; return (n !== Object ? this.annotations(n) : []).concat(o); }
    _ownPropMetadata(t, n) { if (t.propMetadata && t.propMetadata !== n.propMetadata) {
        let o = t.propMetadata;
        return typeof o == "function" && o.propMetadata && (o = o.propMetadata), o;
    } if (t.propDecorators && t.propDecorators !== n.propDecorators) {
        let o = t.propDecorators, r = {};
        return Object.keys(o).forEach(i => { r[i] = Ll(o[i]); }), r;
    } return t.hasOwnProperty(Jn) ? t[Jn] : null; }
    propMetadata(t) { if (!Er(t))
        return {}; let n = os(t), o = {}; if (n !== Object) {
        let i = this.propMetadata(n);
        Object.keys(i).forEach(s => { o[s] = i[s]; });
    } let r = this._ownPropMetadata(t, n); return r && Object.keys(r).forEach(i => { let s = []; o.hasOwnProperty(i) && s.push(...o[i]), s.push(...r[i]), o[i] = s; }), o; }
    ownPropMetadata(t) { return Er(t) ? this._ownPropMetadata(t, os(t)) || {} : {}; }
    hasLifecycleHook(t, n) { return t instanceof im && n in t.prototype; }
};
function Ll(e) { return e ? e.map(t => { let o = t.type.annotationCls, r = t.args ? t.args : []; return new o(...r); }) : []; }
function os(e) { let t = e.prototype ? Object.getPrototypeOf(e.prototype) : null; return (t ? t.constructor : null) || Object; }
var Ms = class {
    previousValue;
    currentValue;
    firstChange;
    constructor(t, n, o) { this.previousValue = t, this.currentValue = n, this.firstChange = o; }
    isFirstChange() { return this.firstChange; }
};
function sm(e, t, n, o) { t !== null ? t.applyValueToInputSignal(t, o) : e[n] = o; }
var am = (() => { let e = () => cm; return e.ngInherit = !0, e; })();
function cm(e) { return e.type.prototype.ngOnChanges && (e.setInput = fM), dM; }
function dM() { let e = um(this), t = e?.current; if (t) {
    let n = e.previous;
    if (n === Le)
        e.previous = t;
    else
        for (let o in t)
            n[o] = t[o];
    e.current = null, this.ngOnChanges(t);
} }
function fM(e, t, n, o, r) { let i = this.declaredInputs[o], s = um(e) || pM(e, { previous: Le, current: null }), a = s.current || (s.current = {}), c = s.previous, l = c[i]; a[i] = new Ms(l && l.currentValue, n, c === Le), sm(e, t, r, n); }
var lm = "__ngSimpleChanges__";
function um(e) { return e[lm] || null; }
function pM(e, t) { return e[lm] = t; }
var Uh = [];
var V = function (e, t = null, n) { for (let o = 0; o < Uh.length; o++) {
    let r = Uh[o];
    r(e, t, n);
} };
function hM(e, t, n) { let { ngOnChanges: o, ngOnInit: r, ngDoCheck: i } = t.type.prototype; if (o) {
    let s = cm(t);
    (n.preOrderHooks ??= []).push(e, s), (n.preOrderCheckHooks ??= []).push(e, s);
} r && (n.preOrderHooks ??= []).push(0 - e, r), i && ((n.preOrderHooks ??= []).push(e, i), (n.preOrderCheckHooks ??= []).push(e, i)); }
function dm(e, t) { for (let n = t.directiveStart, o = t.directiveEnd; n < o; n++) {
    let i = e.data[n].type.prototype, { ngAfterContentInit: s, ngAfterContentChecked: a, ngAfterViewInit: c, ngAfterViewChecked: l, ngOnDestroy: u } = i;
    s && (e.contentHooks ??= []).push(-n, s), a && ((e.contentHooks ??= []).push(n, a), (e.contentCheckHooks ??= []).push(n, a)), c && (e.viewHooks ??= []).push(-n, c), l && ((e.viewHooks ??= []).push(n, l), (e.viewCheckHooks ??= []).push(n, l)), u != null && (e.destroyHooks ??= []).push(n, u);
} }
function hs(e, t, n) { fm(e, t, 3, n); }
function gs(e, t, n, o) { (e[N] & 3) === n && fm(e, t, n, o); }
function Fl(e, t) { let n = e[N]; (n & 3) === t && (n &= 16383, n += 1, e[N] = n); }
function fm(e, t, n, o) { let r = o !== void 0 ? e[an] & 65535 : 0, i = o ?? -1, s = t.length - 1, a = 0; for (let c = r; c < s; c++)
    if (typeof t[c + 1] == "number") {
        if (a = t[c], o != null && a >= o)
            break;
    }
    else
        t[c] < 0 && (e[an] += 65536), (a < i || i == -1) && (gM(e, n, t, c), e[an] = (e[an] & 4294901760) + c + 2), c++; }
function Gh(e, t) { V(4, e, t); let n = A(null); try {
    t.call(e);
}
finally {
    A(n), V(5, e, t);
} }
function gM(e, t, n, o) { let r = n[o] < 0, i = n[o + 1], s = r ? -n[o] : n[o], a = e[s]; r ? e[N] >> 14 < e[an] >> 16 && (e[N] & 3) === t && (e[N] += 16384, Gh(a, i)) : Gh(a, i); }
var oo = -1, yn = class {
    factory;
    name;
    injectImpl;
    resolving = !1;
    canSeeViewProviders;
    multi;
    componentProviders;
    index;
    providerFactory;
    constructor(t, n, o, r) { this.factory = t, this.name = r, this.canSeeViewProviders = n, this.injectImpl = o; }
};
function na(e) { return e != null && typeof e == "object" && (e.insertBeforeIndex === null || typeof e.insertBeforeIndex == "number" || Array.isArray(e.insertBeforeIndex)); }
function pm(e) { return !!(e.type & 128); }
function mM(e) { return (e.flags & 8) !== 0; }
function vM(e) { return (e.flags & 16) !== 0; }
function yM(e, t, n) { let o = 0; for (; o < n.length;) {
    let r = n[o];
    if (typeof r == "number") {
        if (r !== 0)
            break;
        o++;
        let i = n[o++], s = n[o++], a = n[o++];
        e.setAttribute(t, s, a, i);
    }
    else {
        let i = r, s = n[++o];
        EM(i) ? e.setProperty(t, i, s) : e.setAttribute(t, i, s), o++;
    }
} return o; }
function hm(e) { return e === 3 || e === 4 || e === 6; }
function EM(e) { return e.charCodeAt(0) === 64; }
function fo(e, t) { if (!(t === null || t.length === 0))
    if (e === null || e.length === 0)
        e = t.slice();
    else {
        let n = -1;
        for (let o = 0; o < t.length; o++) {
            let r = t[o];
            typeof r == "number" ? n = r : n === 0 || (n === -1 || n === 2 ? qh(e, n, r, null, t[++o]) : qh(e, n, r, null, null));
        }
    } return e; }
function qh(e, t, n, o, r) { let i = 0, s = e.length; if (t === -1)
    s = -1;
else
    for (; i < e.length;) {
        let a = e[i++];
        if (typeof a == "number") {
            if (a === t) {
                s = -1;
                break;
            }
            else if (a > t) {
                s = i - 1;
                break;
            }
        }
    } for (; i < e.length;) {
    let a = e[i];
    if (typeof a == "number")
        break;
    if (a === n) {
        r !== null && (e[i + 1] = r);
        return;
    }
    i++, r !== null && i++;
} s !== -1 && (e.splice(s, 0, t), i = s + 1), e.splice(i++, 0, n), r !== null && e.splice(i++, 0, r); }
function gm(e) { return e !== oo; }
function ws(e) { return e & 32767; }
function IM(e) { return e >> 16; }
function _s(e, t) { let n = IM(e), o = t; for (; n > 0;)
    o = o[sn], n--; return o; }
var cu = !0;
function Ss(e) { let t = cu; return cu = e, t; }
var DM = 256, mm = DM - 1, vm = 5, TM = 0, lt = {};
function CM(e, t, n) { let o; typeof n == "string" ? o = n.charCodeAt(0) || 0 : n.hasOwnProperty(on) && (o = n[on]), o == null && (o = n[on] = TM++); let r = o & mm, i = 1 << r; t.data[e + (r >> vm)] |= i; }
function bs(e, t) { let n = ym(e, t); if (n !== -1)
    return n; let o = t[m]; o.firstCreatePass && (e.injectorIndex = t.length, jl(o.data, e), jl(t, null), jl(o.blueprint, null)); let r = gd(e, t), i = e.injectorIndex; if (gm(r)) {
    let s = ws(r), a = _s(r, t), c = a[m].data;
    for (let l = 0; l < 8; l++)
        t[i + l] = a[s + l] | c[s + l];
} return t[i + 8] = r, i; }
function jl(e, t) { e.push(0, 0, 0, 0, 0, 0, 0, 0, t); }
function ym(e, t) { return e.injectorIndex === -1 || e.parent && e.parent.injectorIndex === e.injectorIndex || t[e.injectorIndex + 8] === null ? -1 : e.injectorIndex; }
function gd(e, t) { if (e.parent && e.parent.injectorIndex !== -1)
    return e.parent.injectorIndex; let n = 0, o = null, r = t; for (; r !== null;) {
    if (o = Nm(r), o === null)
        return oo;
    if (n++, r = r[sn], o.injectorIndex !== -1)
        return o.injectorIndex | n << 16;
} return oo; }
function lu(e, t, n) { CM(e, t, n); }
function NM(e, t) { if (t === "class")
    return e.classes; if (t === "style")
    return e.styles; let n = e.attrs; if (n) {
    let o = n.length, r = 0;
    for (; r < o;) {
        let i = n[r];
        if (hm(i))
            break;
        if (i === 0)
            r = r + 2;
        else if (typeof i == "number")
            for (r++; r < o && typeof n[r] == "string";)
                r++;
        else {
            if (i === t)
                return n[r + 1];
            r = r + 2;
        }
    }
} return null; }
function Em(e, t, n) { if (n & 8 || e !== void 0)
    return e; Pi(t, "NodeInjector"); }
function Im(e, t, n, o) { if (n & 8 && o === void 0 && (o = null), (n & 3) === 0) {
    let r = e[k], i = Ie(void 0);
    try {
        return r ? r.get(t, o, n & 8) : zc(t, o, n & 8);
    }
    finally {
        Ie(i);
    }
} return Em(o, t, n); }
function Dm(e, t, n, o = 0, r) { if (e !== null) {
    if (t[N] & 2048 && !(o & 2)) {
        let s = SM(e, t, n, o, lt);
        if (s !== lt)
            return s;
    }
    let i = Tm(e, t, n, o, lt);
    if (i !== lt)
        return i;
} return Im(t, n, o, r); }
function Tm(e, t, n, o, r) { let i = wM(n); if (typeof i == "function") {
    if (!wl(t, e, o))
        return o & 1 ? Em(r, n, o) : Im(t, n, o, r);
    try {
        let s;
        if (s = i(o), s == null && !(o & 8))
            Pi(n);
        else
            return s;
    }
    finally {
        _l();
    }
}
else if (typeof i == "number") {
    let s = null, a = ym(e, t), c = oo, l = o & 1 ? t[X][le] : null;
    for ((a === -1 || o & 4) && (c = a === -1 ? gd(e, t) : t[a + 8], c === oo || !zh(o, !1) ? a = -1 : (s = t[m], a = ws(c), t = _s(c, t))); a !== -1;) {
        let u = t[m];
        if (Wh(i, a, u.data)) {
            let d = MM(a, t, n, s, o, l);
            if (d !== lt)
                return d;
        }
        c = t[a + 8], c !== oo && zh(o, t[m].data[a + 8] === l) && Wh(i, a, t) ? (s = u, a = ws(c), t = _s(c, t)) : a = -1;
    }
} return r; }
function MM(e, t, n, o, r, i) { let s = t[m], a = s.data[e + 8], c = o == null ? Me(a) && cu : o != s && (a.type & 3) !== 0, l = r & 1 && i === a, u = ms(a, s, n, c, l); return u !== null ? xr(t, s, u, a, r) : lt; }
function ms(e, t, n, o, r) { let i = e.providerIndexes, s = t.data, a = i & 1048575, c = e.directiveStart, l = e.directiveEnd, u = i >> 20, d = o ? a : a + u, f = r ? a + u : l; for (let p = d; p < f; p++) {
    let h = s[p];
    if (p < c && n === h || p >= c && h.type === n)
        return p;
} if (r) {
    let p = s[c];
    if (p && we(p) && p.type === n)
        return c;
} return null; }
function xr(e, t, n, o, r) { let i = e[n], s = t.data; if (i instanceof yn) {
    let a = i;
    if (a.resolving) {
        let p = Re(s[n]);
        throw Wc(p);
    }
    let c = Ss(a.canSeeViewProviders);
    a.resolving = !0;
    let l = s[n].type || s[n], u, d = a.injectImpl ? Ie(a.injectImpl) : null, f = wl(e, o, 0);
    try {
        i = e[n] = a.factory(void 0, r, s, e, o), t.firstCreatePass && n >= o.directiveStart && hM(n, s[n], t);
    }
    finally {
        d !== null && Ie(d), Ss(c), a.resolving = !1, _l();
    }
} return i; }
function wM(e) { if (typeof e == "string")
    return e.charCodeAt(0) || 0; let t = e.hasOwnProperty(on) ? e[on] : void 0; return typeof t == "number" ? t >= 0 ? t & mm : _M : t; }
function Wh(e, t, n) { let o = 1 << e; return !!(n[t + (e >> vm)] & o); }
function zh(e, t) { return !(e & 2) && !(e & 1 && t); }
var qt = class {
    _tNode;
    _lView;
    constructor(t, n) { this._tNode = t, this._lView = n; }
    get(t, n, o) { return Dm(this._tNode, this._lView, t, Xt(o), n); }
};
function _M() { return new qt(_(), g()); }
function Cm(e) { return ut(() => { let t = e.prototype.constructor, n = t[Xe] || uu(t), o = Object.prototype, r = Object.getPrototypeOf(e.prototype).constructor; for (; r && r !== o;) {
    let i = r[Xe] || uu(r);
    if (i && i !== n)
        return i;
    r = Object.getPrototypeOf(r);
} return i => new i; }); }
function uu(e) { return Xo(e) ? () => { let t = uu(O(e)); return t && t(); } : jt(e); }
function SM(e, t, n, o, r) { let i = e, s = t; for (; i !== null && s !== null && s[N] & 2048 && !nt(s);) {
    let a = Tm(i, s, n, o | 2, lt);
    if (a !== lt)
        return a;
    let c = i.parent;
    if (!c) {
        let l = s[nl];
        if (l) {
            let u = l.get(n, lt, o);
            if (u !== lt)
                return u;
        }
        c = Nm(s), s = s[sn];
    }
    i = c;
} return r; }
function Nm(e) { let t = e[m], n = t.type; return n === 2 ? t.declTNode : n === 1 ? e[le] : null; }
function oa(e) { return NM(_(), e); }
var Mm = Mo("Attribute", e => ({ attributeName: e, __NG_ELEMENT_ID__: () => oa(e) })), Qh = null;
function md() { return Qh = Qh || new Ns; }
function ra(e) { return wm(md().parameters(e)); }
function wm(e) { return e.map(t => bM(t)); }
function bM(e) { let t = { token: null, attribute: null, host: !1, optional: !1, self: !1, skipSelf: !1 }; if (Array.isArray(e) && e.length > 0)
    for (let n = 0; n < e.length; n++) {
        let o = e[n];
        if (o === void 0)
            continue;
        let r = Object.getPrototypeOf(o);
        if (o instanceof tm || r.ngMetadataName === "Optional")
            t.optional = !0;
        else if (o instanceof om || r.ngMetadataName === "SkipSelf")
            t.skipSelf = !0;
        else if (o instanceof nm || r.ngMetadataName === "Self")
            t.self = !0;
        else if (o instanceof rm || r.ngMetadataName === "Host")
            t.host = !0;
        else if (o instanceof em)
            t.token = o.token;
        else if (o instanceof Mm) {
            if (o.attributeName === void 0)
                throw new T(204, !1);
            t.attribute = o.attributeName;
        }
        else
            t.token = o;
    }
else
    e === void 0 || Array.isArray(e) && e.length === 0 ? t.token = null : t.token = e; return t; }
function RM(e, t) { let n = null, o = null; e.hasOwnProperty(Ln) || Object.defineProperty(e, Ln, { get: () => (n === null && (n = ie({ usage: 0, kind: "injectable", type: e }).compileInjectable($h, `ng:///${e.name}/\u0275prov.js`, kM(e, t))), n) }), e.hasOwnProperty(Xe) || Object.defineProperty(e, Xe, { get: () => { if (o === null) {
        let r = ie({ usage: 0, kind: "injectable", type: e });
        o = r.compileFactory($h, `ng:///${e.name}/\u0275fac.js`, { name: e.name, type: e, typeArgumentCount: 0, deps: ra(e), target: r.FactoryTarget.Injectable });
    } return o; }, configurable: !0 }); }
var AM = F({ provide: String, useValue: F });
function Zh(e) { return e.useClass !== void 0; }
function xM(e) { return AM in e; }
function Yh(e) { return e.useFactory !== void 0; }
function OM(e) { return e.useExisting !== void 0; }
function kM(e, t) { let n = t || { providedIn: null }, o = { name: e.name, type: e, typeArgumentCount: 0, providedIn: n.providedIn }; return (Zh(n) || Yh(n)) && n.deps !== void 0 && (o.deps = wm(n.deps)), Zh(n) ? o.useClass = n.useClass : xM(n) ? o.useValue = n.useValue : Yh(n) ? o.useFactory = n.useFactory : OM(n) && (o.useExisting = n.useExisting), o; }
var PM = Qr("Injectable", void 0, void 0, void 0, (e, t) => RM(e, t));
function LM() { return wo(_(), g()); }
function wo(e, t) { return new Zr(oe(e, t)); }
var Zr = (() => { class e {
    nativeElement;
    constructor(n) { this.nativeElement = n; }
    static __NG_ELEMENT_ID__ = LM;
} return e; })();
function _m(e) { return e instanceof Zr ? e.nativeElement : e; }
function FM() { return this._results[Symbol.iterator](); }
var Rs = class {
    _emitDistinctChangesOnly;
    dirty = !0;
    _onDirty = void 0;
    _results = [];
    _changesDetected = !1;
    _changes = void 0;
    length = 0;
    first = void 0;
    last = void 0;
    get changes() { return this._changes ??= new fd; }
    constructor(t = !1) { this._emitDistinctChangesOnly = t; }
    get(t) { return this._results[t]; }
    map(t) { return this._results.map(t); }
    filter(t) { return this._results.filter(t); }
    find(t) { return this._results.find(t); }
    reduce(t, n) { return this._results.reduce(t, n); }
    forEach(t) { this._results.forEach(t); }
    some(t) { return this._results.some(t); }
    toArray() { return this._results.slice(); }
    toString() { return this._results.toString(); }
    reset(t, n) { this.dirty = !1; let o = Ue(t); (this._changesDetected = !yh(this._results, o, n)) && (this._results = o, this.length = o.length, this.last = o[this.length - 1], this.first = o[0]); }
    notifyOnChanges() { this._changes !== void 0 && (this._changesDetected || !this._emitDistinctChangesOnly) && this._changes.next(this); }
    onDirty(t) { this._onDirty = t; }
    setDirty() { this.dirty = !0, this._onDirty?.(); }
    destroy() { this._changes !== void 0 && (this._changes.complete(), this._changes.unsubscribe()); }
    [Symbol.iterator] = FM;
}, _o = "ngSkipHydration", jM = "ngskiphydration";
function vd(e) { let t = e.mergedAttrs; if (t === null)
    return !1; for (let n = 0; n < t.length; n += 2) {
    let o = t[n];
    if (typeof o == "number")
        return !1;
    if (typeof o == "string" && o.toLowerCase() === jM)
        return !0;
} return !1; }
function Sm(e) { return e.hasAttribute(_o); }
function Or(e) { return (e.flags & 128) === 128; }
function So(e) { if (Or(e))
    return !0; let t = e.parent; for (; t;) {
    if (Or(e) || vd(t))
        return !0;
    t = t.parent;
} return !1; }
function bm(e) { return Or(e) || vd(e) || So(e); }
var ia = (function (e) { return e[e.OnPush = 0] = "OnPush", e[e.Default = 1] = "Default", e; })(ia || {}), sa = new Map, VM = 0;
function HM() { return VM++; }
function BM(e) { sa.set(e[Hn], e); }
function Rm(e) { return sa.get(e) || null; }
function du(e) { sa.delete(e[Hn]); }
function $M() { return sa; }
var As = class {
    lViewId;
    nodeIndex;
    native;
    component;
    directives;
    localRefs;
    get lView() { return Rm(this.lViewId); }
    constructor(t, n, o) { this.lViewId = t, this.nodeIndex = n, this.native = o; }
};
function _e(e) { let t = vs(e); if (t) {
    if (ee(t)) {
        let n = t, o, r, i;
        if (xm(e)) {
            if (o = qM(n, e), o == -1)
                throw new Error("The provided component was not found in the application");
            r = e;
        }
        else if (UM(e)) {
            if (o = WM(n, e), o == -1)
                throw new Error("The provided directive was not found in the application");
            i = Om(o, n);
        }
        else if (o = Jh(n, e), o == -1)
            return null;
        let s = P(n[o]), a = vs(s), c = a && !Array.isArray(a) ? a : Kh(n, o, s);
        if (r && c.component === void 0 && (c.component = r, Ve(c.component, c)), i && c.directives === void 0) {
            c.directives = i;
            for (let l = 0; l < i.length; l++)
                Ve(i[l], c);
        }
        Ve(c.native, c), t = c;
    }
}
else {
    let n = e, o = n;
    for (; o = o.parentNode;) {
        let r = vs(o);
        if (r) {
            let i = Array.isArray(r) ? r : r.lView;
            if (!i)
                return null;
            let s = Jh(i, n);
            if (s >= 0) {
                let a = P(i[s]), c = Kh(i, s, a);
                Ve(a, c), t = c;
                break;
            }
        }
    }
} return t || null; }
function Kh(e, t, n) { return new As(e[Hn], t, n); }
var fu = "__ngContext__";
function Ve(e, t) { ee(t) ? (e[fu] = t[Hn], BM(t)) : e[fu] = t; }
function vs(e) { let t = e[fu]; return typeof t == "number" ? Rm(t) : t || null; }
function Am(e) { let t = vs(e); return t ? ee(t) ? t : t.lView : null; }
function xm(e) { return e && e.constructor && e.constructor.\u0275cmp; }
function UM(e) { return e && e.constructor && e.constructor.\u0275dir; }
function Jh(e, t) { let n = e[m]; for (let o = I; o < n.bindingStartIndex; o++)
    if (P(e[o]) === t)
        return o; return -1; }
function GM(e) { if (e.child)
    return e.child; if (e.next)
    return e.next; for (; e.parent && !e.parent.next;)
    e = e.parent; return e.parent && e.parent.next; }
function qM(e, t) { let n = e[m].components; if (n)
    for (let o = 0; o < n.length; o++) {
        let r = n[o];
        if (me(r, e)[H] === t)
            return r;
    }
else if (me(I, e)[H] === t)
    return I; return -1; }
function WM(e, t) { let n = e[m].firstChild; for (; n;) {
    let o = n.directiveStart, r = n.directiveEnd;
    for (let i = o; i < r; i++)
        if (e[i] === t)
            return n.index;
    n = GM(n);
} return -1; }
function Om(e, t) { let n = t[m].data[e]; if (n.directiveStart === 0)
    return L; let o = []; for (let r = n.directiveStart; r < n.directiveEnd; r++) {
    let i = t[r];
    xm(i) || o.push(i);
} return o; }
function zM(e, t) { let n = t[m].data[e]; return Me(n) ? t[n.directiveStart + n.componentOffset] : null; }
function QM(e, t) { let n = e[m].data[t]; if (n && n.localNames) {
    let o = {}, r = n.index + 1;
    for (let i = 0; i < n.localNames.length; i += 2)
        o[n.localNames[i]] = e[r], r++;
    return o;
} return null; }
function km(e) { return Lm(e[Ht]); }
function Pm(e) { return Lm(e[pe]); }
function Lm(e) { for (; e !== null && !K(e);)
    e = e[pe]; return e; }
function Xh(e) { let t = _e(e); if (t === null)
    return null; if (t.component === void 0) {
    let n = t.lView;
    if (n === null)
        return null;
    t.component = zM(t.nodeIndex, n);
} return t.component; }
function ZM(e) { iw(e); let t = _e(e), n = t ? t.lView : null; return n === null ? null : n[H]; }
function YM(e) { let t = _e(e), n = t ? t.lView : null; if (n === null)
    return null; let o; for (; n[m].type === 2 && (o = ht(n));)
    n = o; return nt(n) ? null : n[H]; }
function KM(e) { let t = _e(e), n = t ? t.lView : null; if (n === null)
    return ce.NULL; let o = n[m].data[t.nodeIndex]; return new qt(o, n); }
function JM(e) { let t = _e(e), n = t ? t.lView : null; if (n === null)
    return []; let o = n[m], r = o.data[t.nodeIndex], i = [], s = r.providerIndexes & 1048575, a = r.directiveEnd; for (let c = s; c < a; c++) {
    let l = o.data[c];
    rw(l) && (l = l.type), i.push(l);
} return i; }
function XM(e) { if (e instanceof Text)
    return []; let t = _e(e), n = t ? t.lView : null; if (n === null)
    return []; let o = n[m], r = t.nodeIndex; return o?.data[r] ? (t.directives === void 0 && (t.directives = Om(r, n)), t.directives === null ? [] : [...t.directives]) : []; }
var Fm = (function (e) { return e.Angular = "angular", e.ACX = "acx", e.Wiz = "wiz", e; })(Fm || {}), jm = (function (e) { return e[e.Default = 0] = "Default", e[e.OnPush = 1] = "OnPush", e; })(jm || {}), Vm = (function (e) { return e[e.Emulated = 0] = "Emulated", e[e.None = 1] = "None", e; })(Vm || {});
function ew(e) { let t = _e(e); if (t === null)
    return {}; if (t.localRefs === void 0) {
    let n = t.lView;
    if (n === null)
        return {};
    t.localRefs = QM(n, t.nodeIndex);
} return t.localRefs || {}; }
function tw(e) { return _e(e).native; }
function nw(e) { let t = _e(e), n = t === null ? null : t.lView; if (n === null)
    return []; let o = n[m], r = n[Vt], i = o.cleanup, s = []; if (i && r)
    for (let a = 0; a < i.length;) {
        let c = i[a++], l = i[a++];
        if (typeof c == "string") {
            let u = c, d = P(n[l]), f = r[i[a++]], p = i[a++], h = typeof p == "boolean" || p >= 0 ? "dom" : "output", v = typeof p == "boolean" ? p : !1;
            e == d && s.push({ element: e, name: u, callback: f, useCapture: v, type: h });
        }
    } return s.sort(ow), s; }
function ow(e, t) { return e.name == t.name ? 0 : e.name < t.name ? -1 : 1; }
function rw(e) { return e.type !== void 0 && e.declaredInputs !== void 0 && e.resolveHostDirectives !== void 0; }
function iw(e) { if (typeof Element < "u" && !(e instanceof Element))
    throw new Error("Expecting instance of DOM Element"); }
var pu;
function sw(e) { pu = e; }
function _t() { if (pu !== void 0)
    return pu; if (typeof document < "u")
    return document; throw new T(210, !1); }
var St = new C("", { providedIn: "root", factory: () => aw }), aw = "ng", yd = new C(""), cw = new C("", { providedIn: "platform", factory: () => "unknown" }), lw = new C(""), uw = new C(""), dw = new C("", { providedIn: "root", factory: () => _t().body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce") || null }), Hm = { breakpoints: [16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840], placeholderResolution: 30, disableImageSizeWarning: !1, disableImageLazyLoadWarning: !1 }, fw = new C("", { providedIn: "root", factory: () => Hm });
function pw(e) { return e; }
function hw() { let e = new _n; return (typeof ngServerMode > "u" || !ngServerMode) && (e.store = Bm(_t(), E(St))), e; }
var _n = (() => { class e {
    static \u0275prov = j({ token: e, providedIn: "root", factory: hw });
    store = {};
    onSerializeCallbacks = {};
    get(n, o) { return this.store[n] !== void 0 ? this.store[n] : o; }
    set(n, o) { this.store[n] = o; }
    remove(n) { delete this.store[n]; }
    hasKey(n) { return this.store.hasOwnProperty(n); }
    get isEmpty() { return Object.keys(this.store).length === 0; }
    onSerialize(n, o) { this.onSerializeCallbacks[n] = o; }
    toJson() { for (let n in this.onSerializeCallbacks)
        if (this.onSerializeCallbacks.hasOwnProperty(n))
            try {
                this.store[n] = this.onSerializeCallbacks[n]();
            }
            catch (o) {
                console.warn("Exception in onSerialize callback: ", o);
            } return JSON.stringify(this.store).replace(/</g, "\\u003C"); }
} return e; })();
function Bm(e, t) { let n = e.getElementById(t + "-state"); if (n?.tagName === "SCRIPT" && n.textContent)
    try {
        return JSON.parse(n.textContent);
    }
    catch (o) {
        console.warn("Exception while restoring TransferState for app " + t, o);
    } return {}; }
var Ed = "h", Id = "b", $m = "f", Um = "n", Yr = "e", aa = "t", bo = "c", Kr = "x", Ct = "r", ca = "i", Jr = "n", Ro = "d", la = "l", ua = "di", Xr = "s", Dd = "p", da = "t", Sn = new C(""), Gm = !1, Td = new C("", { providedIn: "root", factory: () => Gm }), Cd = new C(""), fa = new C(""), Nd = !1, Md = new C(""), ei = new C("", { providedIn: "root", factory: () => new Map }), gw = new C("");
var xs = { passive: !0, capture: !0 }, Vl = new WeakMap, Hl = new WeakMap, Xn = new WeakMap, Os = ["click", "keydown"], ks = ["mouseenter", "mouseover", "focusin"], Qn = null, Bl = 0, kr = class {
    callbacks = new Set;
    listener = () => { for (let t of this.callbacks)
        t(); };
};
function qm(e, t) { let n = Hl.get(e); if (!n) {
    n = new kr, Hl.set(e, n);
    for (let o of Os)
        e.addEventListener(o, n.listener, xs);
} return n.callbacks.add(t), () => { let { callbacks: o, listener: r } = n; if (o.delete(t), o.size === 0) {
    Hl.delete(e);
    for (let i of Os)
        e.removeEventListener(i, r, xs);
} }; }
function Wm(e, t) { let n = Vl.get(e); if (!n) {
    n = new kr, Vl.set(e, n);
    for (let o of ks)
        e.addEventListener(o, n.listener, xs);
} return n.callbacks.add(t), () => { let { callbacks: o, listener: r } = n; if (o.delete(t), o.size === 0) {
    for (let i of ks)
        e.removeEventListener(i, r, xs);
    Vl.delete(e);
} }; }
function mw() { return new IntersectionObserver(e => { for (let t of e)
    t.isIntersecting && Xn.has(t.target) && Xn.get(t.target).listener(); }); }
function vw(e, t, n) { let o = Xn.get(e); return Qn = Qn || n(), o || (o = new kr, Qn.observe(e), Xn.set(e, o), Bl++), o.callbacks.add(t), () => { Xn.has(e) && (o.callbacks.delete(t), o.callbacks.size === 0 && (Qn?.unobserve(e), Xn.delete(e), Bl--), Bl === 0 && (Qn?.disconnect(), Qn = null)); }; }
var Ao = "ngb";
function wd(e, t, n = null) { if (t.length === 0 || e.nodeType !== Node.ELEMENT_NODE)
    return; let o = e.getAttribute(zn.JSACTION), r = t.reduce((s, a) => (o?.indexOf(a) ?? -1) === -1 ? s + a + ":;" : s, ""); e.setAttribute(zn.JSACTION, `${o ?? ""}${r}`); let i = n ?? ""; i !== "" && r.length > 0 && e.setAttribute(Ao, i); }
var zm = (e, t, n) => { let o = e, r = o.__jsaction_fns ?? new Map, i = r.get(t) ?? []; i.push(n), r.set(t, i), o.__jsaction_fns = r; }, _d = (e, t) => { let n = e, o = n.getAttribute(Ao) ?? "", r = t.get(o) ?? new Set; r.has(n) || r.add(n), t.set(o, r); };
function yw(e, t) { if (e.length > 0) {
    let n = [];
    for (let r of e)
        t.has(r) && (n = [...n, ...t.get(r)]);
    new Set(n).forEach(Sd);
} }
var Sd = e => { e.removeAttribute(zn.JSACTION), e.removeAttribute(Ao), e.__jsaction_fns = void 0; }, bd = new C("", { providedIn: "root", factory: () => ({}) });
function Rd(e, t) { let n = t?.__jsaction_fns?.get(e.type); if (!(!n || !t?.isConnected))
    for (let o of n)
        o(e); }
var hu = new Map;
function Qm(e, t) { return hu.set(e, t), () => hu.delete(e); }
var eg = !1, Zm = (e, t, n, o) => { };
function Ew(e, t, n, o) { Zm(e, t, n, o); }
function Ym() { eg || (Zm = (e, t, n, o) => { let r = e[k].get(St); hu.get(r)?.(t, n, o); }, eg = !0); }
var bt = new C(""), Km = (() => { class e {
    registry = new Map;
    cleanupFns = new Map;
    jsActionMap = E(ei);
    contract = E(bd);
    add(n, o) { if (this.registry.set(n, o), this.awaitingCallbacks.has(n)) {
        let r = this.awaitingCallbacks.get(n);
        for (let i of r)
            i();
    } }
    get(n) { return this.registry.get(n) ?? null; }
    has(n) { return this.registry.has(n); }
    cleanup(n) { yw(n, this.jsActionMap); for (let o of n)
        this.registry.delete(o), this.jsActionMap.delete(o), this.invokeTriggerCleanupFns(o), this.hydrating.delete(o), this.awaitingCallbacks.delete(o); this.size === 0 && this.contract.instance?.cleanUp(); }
    get size() { return this.registry.size; }
    addCleanupFn(n, o) { let r = []; this.cleanupFns.has(n) && (r = this.cleanupFns.get(n)), r.push(o), this.cleanupFns.set(n, r); }
    invokeTriggerCleanupFns(n) { let o = this.cleanupFns.get(n) ?? []; for (let r of o)
        r(); this.cleanupFns.delete(n); }
    hydrating = new Map;
    awaitingCallbacks = new Map;
    awaitParentBlock(n, o) { let r = this.awaitingCallbacks.get(n) ?? []; r.push(o), this.awaitingCallbacks.set(n, r); }
    static \u0275prov = j({ token: e, providedIn: null, factory: () => new e });
} return e; })();
function xo(e) { return (e.flags & 32) === 32; }
var Jm = "__nghData__", pa = Jm, Xm = "__nghDeferData__", ha = Xm;
function Iw(e) { return e === Jm || e === Xm; }
var ro = "ngh", ev = "nghm", tv = () => null;
function Dw(e, t, n = !1) { let o = e.getAttribute(ro); if (o == null)
    return null; let [r, i] = o.split("|"); if (o = n ? i : r, !o)
    return null; let s = i ? `|${i}` : "", a = n ? r : s, c = {}; if (o !== "") {
    let u = t.get(_n, null, { optional: !0 });
    u !== null && (c = u.get(pa, [])[Number(o)]);
} let l = { data: c, firstChild: e.firstChild ?? null }; return n && (l.firstChild = e, ga(l, 0, e.nextSibling)), a ? e.setAttribute(ro, a) : e.removeAttribute(ro), l; }
function nv() { tv = Dw; }
function ov(e, t, n = !1) { return tv(e, t, n); }
function Ad(e) { let t = e._lView; return t[m].type === 2 ? null : (nt(t) && (t = t[I]), t); }
function Tw(e) { return e.textContent?.replace(/\s/gm, ""); }
function Cw(e) { let t = _t(), n = t.createNodeIterator(e, NodeFilter.SHOW_COMMENT, { acceptNode(i) { let s = Tw(i); return s === "ngetn" || s === "ngtns" ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } }), o, r = []; for (; o = n.nextNode();)
    r.push(o); for (let i of r)
    i.textContent === "ngetn" ? i.replaceWith(t.createTextNode("")) : i.remove(); }
var rv = (function (e) { return e.Hydrated = "hydrated", e.Skipped = "skipped", e.Mismatched = "mismatched", e; })(rv || {}), Nw = "__ngDebugHydrationInfo__";
function Mw(e) { return e[Nw] ?? null; }
function ga(e, t, n) { e.segmentHeads ??= {}, e.segmentHeads[t] = n; }
function gu(e, t) { return e.segmentHeads?.[t] ?? null; }
function ti(e) { return e.get(Md, !1, { optional: !0 }); }
var ww = !1;
function _w() { ww = !1; }
function iv(e, t) { let n = e.data, o = n[Yr]?.[t] ?? null; return o === null && n[bo]?.[t] && (o = xd(e, t)), o; }
function Sw(e, t) { return e.data[Yr]?.[t] !== void 0; }
function sv(e, t) { return e.data[bo]?.[t] ?? null; }
function xd(e, t) { let n = sv(e, t) ?? [], o = 0; for (let r of n)
    o += r[Ct] * (r[Kr] ?? 1); return o; }
function av(e) { if (typeof e.disconnectedNodes > "u") {
    let t = e.data[Ro];
    e.disconnectedNodes = t ? new Set(t) : null;
} return e.disconnectedNodes; }
function ma(e, t) { if (typeof e.disconnectedNodes > "u") {
    let n = e.data[Ro];
    e.disconnectedNodes = n ? new Set(n) : null;
} return !!av(e)?.has(t); }
function va(e, t) { let n = e[ue]; return n !== null && !pr() && !xo(t) && !ma(n, t.index - I); }
function Od(e, t) { let n = t, o = e.corruptedTextNodes; n.textContent === "" ? o.set(n, "ngetn") : n.nextSibling?.nodeType === Node.TEXT_NODE && o.set(n, "ngtns"); }
function cv(e) { let t = []; return e !== null && (e.has(4) && t.push(...ks), e.has(3) && t.push(...Os)), t; }
function bw(e, t) { let n = t.get(bt), r = t.get(_n).get(ha, {}), i = !1, s = e, a = null, c = []; for (; !i && s;) {
    i = n.has(s);
    let l = n.hydrating.get(s);
    if (a === null && l != null) {
        a = l.promise;
        break;
    }
    c.unshift(s), s = r[s][Dd];
} return { parentBlockPromise: a, hydrationQueue: c }; }
function Rw(e) { let t = e.body.querySelectorAll("[jsaction]"), n = new Set, o = [ks.join(":;"), Os.join(":;")].join("|"); for (let r of t) {
    let i = r.getAttribute("jsaction"), s = r.getAttribute("ngb");
    i?.match(o) && s !== null && n.add(r);
} return n; }
function lv(e, t) { let n = Rw(e), o = t.get(ei); for (let r of n)
    _d(r, o); }
var uv = () => ({});
function Aw(e) { let t = e.get(_n, null, { optional: !0 }); return t !== null ? t.get(ha, {}) : {}; }
function dv() { uv = Aw; }
function xw(e) { return uv(e); }
function Ow(e) { return typeof e == "object" && e.trigger === 5; }
function kw(e) { return e[da]?.find(n => Ow(n))?.delay ?? null; }
function $l(e, t) { return e[da]?.includes(t) ?? !1; }
function Pw(e) { return { data: e, hydrate: { idle: $l(e, 0), immediate: $l(e, 1), timer: kw(e), viewport: $l(e, 2) } }; }
function fv(e) { let t = xw(e), n = new Map; for (let o in t)
    n.set(o, Pw(t[o])); return n; }
function Ul(e) { return !!e && e.nodeType === Node.COMMENT_NODE && e.textContent?.trim() === ev; }
function tg(e) { for (; e && e.nodeType === Node.TEXT_NODE;)
    e = e.previousSibling; return e; }
function pv(e) { for (let o of e.body.childNodes)
    if (Ul(o))
        return; let t = tg(e.body.previousSibling); if (Ul(t))
    return; let n = tg(e.head.lastChild); if (!Ul(n))
    throw new T(-507, !1); }
function hv(e, t) { let n = e.contentQueries; if (n !== null) {
    let o = A(null);
    try {
        for (let r = 0; r < n.length; r += 2) {
            let i = n[r], s = n[r + 1];
            if (s !== -1) {
                let a = e.data[s];
                hr(i), a.contentQueries(2, t[s], s);
            }
        }
    }
    finally {
        A(o);
    }
} }
function mu(e, t, n) { hr(0); let o = A(null); try {
    t(e, n);
}
finally {
    A(o);
} }
function kd(e, t, n) { if (rl(t)) {
    let o = A(null);
    try {
        let r = t.directiveStart, i = t.directiveEnd;
        for (let s = r; s < i; s++) {
            let a = e.data[s];
            if (a.contentQueries) {
                let c = n[s];
                a.contentQueries(1, c, s);
            }
        }
    }
    finally {
        A(o);
    }
} }
var Nt = (function (e) { return e[e.Emulated = 0] = "Emulated", e[e.None = 2] = "None", e[e.ShadowDom = 3] = "ShadowDom", e; })(Nt || {}), Lw = { name: "custom-elements" }, Fw = { name: "no-errors-schema" }, gv = !1;
function jw(e) { gv = e; }
function Vw() { return gv; }
var mv = !1;
function Hw(e) { mv = e; }
function Bw() { return mv; }
var vv = "svg", yv = "math", Ev = { "http://www.w3.org/2000/svg": vv, "http://www.w3.org/1998/Math/MathML": yv }, rs;
function Iv() { if (rs === void 0 && (rs = null, be.trustedTypes))
    try {
        rs = be.trustedTypes.createPolicy("angular", { createHTML: e => e, createScript: e => e, createScriptURL: e => e });
    }
    catch { } return rs; }
function Oo(e) { return Iv()?.createHTML(e) || e; }
function $w(e) { return Iv()?.createScriptURL(e) || e; }
var is;
function Pd() { if (is === void 0 && (is = null, be.trustedTypes))
    try {
        is = be.trustedTypes.createPolicy("angular#unsafe-bypass", { createHTML: e => e, createScript: e => e, createScriptURL: e => e });
    }
    catch { } return is; }
function ng(e) { return Pd()?.createHTML(e) || e; }
function og(e) { return Pd()?.createScript(e) || e; }
function rg(e) { return Pd()?.createScriptURL(e) || e; }
var Mt = class {
    changingThisBreaksApplicationSecurity;
    constructor(t) { this.changingThisBreaksApplicationSecurity = t; }
    toString() { return `SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${xi})`; }
}, vu = class extends Mt {
    getTypeName() { return "HTML"; }
}, yu = class extends Mt {
    getTypeName() { return "Style"; }
}, Eu = class extends Mt {
    getTypeName() { return "Script"; }
}, Iu = class extends Mt {
    getTypeName() { return "URL"; }
}, Du = class extends Mt {
    getTypeName() { return "ResourceURL"; }
};
function Rt(e) { return e instanceof Mt ? e.changingThisBreaksApplicationSecurity : e; }
function ko(e, t) { let n = Dv(e); if (n != null && n !== t) {
    if (n === "ResourceURL" && t === "URL")
        return !0;
    throw new Error(`Required a safe ${t}, got a ${n} (see ${xi})`);
} return n === t; }
function Dv(e) { return e instanceof Mt && e.getTypeName() || null; }
function Uw(e) { return new vu(e); }
function Gw(e) { return new yu(e); }
function qw(e) { return new Eu(e); }
function Ww(e) { return new Iu(e); }
function zw(e) { return new Du(e); }
function Tv(e) { let t = new Cu(e); return Qw() ? new Tu(t) : t; }
var Tu = class {
    inertDocumentHelper;
    constructor(t) { this.inertDocumentHelper = t; }
    getInertBodyElement(t) { t = "<body><remove></remove>" + t; try {
        let n = new window.DOMParser().parseFromString(Oo(t), "text/html").body;
        return n === null ? this.inertDocumentHelper.getInertBodyElement(t) : (n.firstChild?.remove(), n);
    }
    catch {
        return null;
    } }
}, Cu = class {
    defaultDoc;
    inertDocument;
    constructor(t) { this.defaultDoc = t, this.inertDocument = this.defaultDoc.implementation.createHTMLDocument("sanitization-inert"); }
    getInertBodyElement(t) { let n = this.inertDocument.createElement("template"); return n.innerHTML = Oo(t), n; }
};
function Qw() { try {
    return !!new window.DOMParser().parseFromString(Oo(""), "text/html");
}
catch {
    return !1;
} }
var Zw = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;
function ya(e) { return e = String(e), e.match(Zw) ? e : "unsafe:" + e; }
function At(e) { let t = {}; for (let n of e.split(","))
    t[n] = !0; return t; }
function ni(...e) { let t = {}; for (let n of e)
    for (let o in n)
        n.hasOwnProperty(o) && (t[o] = !0); return t; }
var Cv = At("area,br,col,hr,img,wbr"), Nv = At("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"), Mv = At("rp,rt"), Yw = ni(Mv, Nv), Kw = ni(Nv, At("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")), Jw = ni(Mv, At("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")), Nu = ni(Cv, Kw, Jw, Yw), wv = At("background,cite,href,itemtype,longdesc,poster,src,xlink:href"), Xw = At("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"), e_ = At("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"), Mu = ni(wv, Xw, e_), t_ = At("script,style,template"), wu = class {
    sanitizedSomething = !1;
    buf = [];
    sanitizeChildren(t) { let n = t.firstChild, o = !0, r = []; for (; n;) {
        if (n.nodeType === Node.ELEMENT_NODE ? o = this.startElement(n) : n.nodeType === Node.TEXT_NODE ? this.chars(n.nodeValue) : this.sanitizedSomething = !0, o && n.firstChild) {
            r.push(n), n = r_(n);
            continue;
        }
        for (; n;) {
            n.nodeType === Node.ELEMENT_NODE && this.endElement(n);
            let i = o_(n);
            if (i) {
                n = i;
                break;
            }
            n = r.pop();
        }
    } return this.buf.join(""); }
    startElement(t) { let n = ig(t).toLowerCase(); if (!Nu.hasOwnProperty(n))
        return this.sanitizedSomething = !0, !t_.hasOwnProperty(n); this.buf.push("<"), this.buf.push(n); let o = t.attributes; for (let r = 0; r < o.length; r++) {
        let i = o.item(r), s = i.name, a = s.toLowerCase();
        if (!Mu.hasOwnProperty(a)) {
            this.sanitizedSomething = !0;
            continue;
        }
        let c = i.value;
        wv[a] && (c = ya(c)), this.buf.push(" ", s, '="', sg(c), '"');
    } return this.buf.push(">"), !0; }
    endElement(t) { let n = ig(t).toLowerCase(); Nu.hasOwnProperty(n) && !Cv.hasOwnProperty(n) && (this.buf.push("</"), this.buf.push(n), this.buf.push(">")); }
    chars(t) { this.buf.push(sg(t)); }
};
function n_(e, t) { return (e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY) !== Node.DOCUMENT_POSITION_CONTAINED_BY; }
function o_(e) { let t = e.nextSibling; if (t && e !== t.previousSibling)
    throw _v(t); return t; }
function r_(e) { let t = e.firstChild; if (t && n_(e, t))
    throw _v(t); return t; }
function ig(e) { let t = e.nodeName; return typeof t == "string" ? t : "FORM"; }
function _v(e) { return new Error(`Failed to sanitize html because the element is clobbered: ${e.outerHTML}`); }
var i_ = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, s_ = /([^\#-~ |!])/g;
function sg(e) { return e.replace(/&/g, "&amp;").replace(i_, function (t) { let n = t.charCodeAt(0), o = t.charCodeAt(1); return "&#" + ((n - 55296) * 1024 + (o - 56320) + 65536) + ";"; }).replace(s_, function (t) { return "&#" + t.charCodeAt(0) + ";"; }).replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
var ss;
function Sv(e, t) { let n = null; try {
    ss = ss || Tv(e);
    let o = t ? String(t) : "";
    n = ss.getInertBodyElement(o);
    let r = 5, i = o;
    do {
        if (r === 0)
            throw new Error("Failed to sanitize html because the input is unstable");
        r--, o = i, i = n.innerHTML, n = ss.getInertBodyElement(o);
    } while (o !== i);
    let a = new wu().sanitizeChildren(_u(n) || n);
    return Oo(a);
}
finally {
    if (n) {
        let o = _u(n) || n;
        for (; o.firstChild;)
            o.firstChild.remove();
    }
} }
function _u(e) { return "content" in e && a_(e) ? e.content : null; }
function a_(e) { return e.nodeType === Node.ELEMENT_NODE && e.nodeName === "TEMPLATE"; }
var c_ = /^>|^->|<!--|-->|--!>|<!-$/g, l_ = /(<|>)/g, u_ = "\u200B$1\u200B";
function d_(e) { return e.replace(c_, t => t.replace(l_, u_)); }
function Ld(e, t) { return e.createText(t); }
function bv(e, t, n) { e.setValue(t, n); }
function Fd(e, t) { return e.createComment(d_(t)); }
function Ea(e, t, n) { return e.createElement(t, n); }
function En(e, t, n, o, r) { e.insertBefore(t, n, o, r); }
function Rv(e, t, n) { e.appendChild(t, n); }
function ag(e, t, n, o, r) { o !== null ? En(e, t, n, o, r) : Rv(e, t, n); }
function oi(e, t, n, o) { e.removeChild(null, t, n, o); }
function Av(e) { e.textContent = ""; }
function f_(e, t, n) { e.setAttribute(t, "style", n); }
function p_(e, t, n) { n === "" ? e.removeAttribute(t, "class") : e.setAttribute(t, "class", n); }
function xv(e, t, n) { let { mergedAttrs: o, classes: r, styles: i } = n; o !== null && yM(e, t, o), r !== null && p_(e, t, r), i !== null && f_(e, t, i); }
function h_(e) { let t = g(); e.src = "", e.srcdoc = Oo(""), oi(t[w], e); }
function jd(e, t = !0) { if (e[0] != ":")
    return [null, e]; let n = e.indexOf(":", 1); if (n === -1) {
    if (t)
        throw new Error(`Unsupported format "${e}" expecting ":namespace:name"`);
    return [null, e];
} return [e.slice(1, n), e.slice(n + 1)]; }
function Vd(e, t, n) { if (t !== void 0 && n !== void 0 && Lv(t, n) !== U.HTML)
    return e; let o = ri(); return o ? ng(o.sanitize(U.HTML, e) || "") : ko(e, "HTML") ? ng(Rt(e)) : Sv(_t(), b(e)); }
function Hd(e) { let t = ri(); return t ? t.sanitize(U.STYLE, e) || "" : ko(e, "Style") ? Rt(e) : b(e); }
function Bd(e) { let t = ri(); return t ? t.sanitize(U.URL, e) || "" : ko(e, "URL") ? Rt(e) : ya(b(e)); }
function Ia(e) { let t = ri(); if (t)
    return rg(t.sanitize(U.RESOURCE_URL, e) || ""); if (ko(e, "ResourceURL"))
    return rg(Rt(e)); throw new T(904, !1); }
function $d(e) { let t = ri(); if (t)
    return og(t.sanitize(U.SCRIPT, e) || ""); if (ko(e, "Script"))
    return og(Rt(e)); throw new T(905, !1); }
function Ov(e) { return Oo(e[0]); }
function kv(e) { return $w(e[0]); }
function g_(e, t) { switch (Lv(e, t)) {
    case U.RESOURCE_URL: return Ia;
    case U.URL: return Bd;
    default: return null;
} }
function Pv(e, t, n) { return g_(t, n)?.(e) ?? e; }
function ri() { let e = g(); return e && e[We].sanitizer; }
function Lv(e, t) { let [n, o] = Fv(e); return al(o, t, n); }
function Fv(e) { e = e.toLowerCase(); let t = jd(e, !1); if (t[0])
    return t; let o = te() === -1 ? null : ke(), r = o?.namespace; if (e === "#host" && o?.type === 2) {
    let i = oe(o, g());
    if (i.tagName && (e = i.tagName.toLowerCase()), r == null) {
        let s = i.namespaceURI;
        r = s && Ev[s];
    }
} return [r, e]; }
var as = new Set(["href", "xlink:href"]), m_ = { animate: { to: as, values: as, from: as }, set: { to: as } };
function Ud(e, t, n) { let r = te() === -1 ? null : ke(); if (r && r.type !== 2)
    return e; let [i, s] = Fv(t); if (al(s, n, i) !== U.ATTRIBUTE_NO_BINDING)
    return e; let c = g(); if (r) {
    if (s === "iframe") {
        let u = oe(r, c);
        h_(u);
    }
    else if (i === Pn) {
        let u = m_[s]?.[n.toLowerCase()];
        if (u) {
            let d = oe(r, c);
            if (v_(d, u))
                throw new T(-910, !1);
            return e;
        }
    }
} let l = !1; throw new T(-910, l); }
function v_(e, t) { for (let n of e.getAttributeNames()) {
    if (n.toLowerCase() !== "attributename")
        continue;
    let o = e.getAttribute(n);
    if (o !== null && t.has(o.toLowerCase()))
        return o;
} return null; }
function y_() { return qe([]); }
function jv(e) { return e.ownerDocument.defaultView; }
function Vv(e) { return e.ownerDocument; }
function Gd(e) { return e.ownerDocument.body; }
var E_ = "\uFFFD";
function eo(e) { return e instanceof Function ? e() : e; }
function I_(e, t, n) { let o = e.length; for (;;) {
    let r = e.indexOf(t, n);
    if (r === -1)
        return r;
    if (r === 0 || e.charCodeAt(r - 1) <= 32) {
        let i = t.length;
        if (r + i === o || e.charCodeAt(r + i) <= 32)
            return r;
    }
    n = r + 1;
} }
var Hv = "ng-template";
function D_(e, t, n, o) { let r = 0; if (o) {
    for (; r < t.length && typeof t[r] == "string"; r += 2)
        if (t[r] === "class" && I_(t[r + 1].toLowerCase(), n, 0) !== -1)
            return !0;
}
else if (qd(e))
    return !1; if (r = t.indexOf(1, r), r > -1) {
    let i;
    for (; ++r < t.length && typeof (i = t[r]) == "string";)
        if (i.toLowerCase() === n)
            return !0;
} return !1; }
function qd(e) { return e.type === 4 && e.value !== Hv; }
function T_(e, t, n) { let o = e.type === 4 && !n ? Hv : e.value; return t === o; }
function C_(e, t, n) { let o = 4, r = e.attrs, i = r !== null ? w_(r) : 0, s = !1; for (let a = 0; a < t.length; a++) {
    let c = t[a];
    if (typeof c == "number") {
        if (!s && !Ze(o) && !Ze(c))
            return !1;
        if (s && Ze(c))
            continue;
        s = !1, o = c | o & 1;
        continue;
    }
    if (!s)
        if (o & 4) {
            if (o = 2 | o & 1, c !== "" && !T_(e, c, n) || c === "" && t.length === 1) {
                if (Ze(o))
                    return !1;
                s = !0;
            }
        }
        else if (o & 8) {
            if (r === null || !D_(e, r, c, n)) {
                if (Ze(o))
                    return !1;
                s = !0;
            }
        }
        else {
            let l = t[++a], u = N_(c, r, qd(e), n);
            if (u === -1) {
                if (Ze(o))
                    return !1;
                s = !0;
                continue;
            }
            if (l !== "") {
                let d;
                if (u > i ? d = "" : d = r[u + 1].toLowerCase(), o & 2 && l !== d) {
                    if (Ze(o))
                        return !1;
                    s = !0;
                }
            }
        }
} return Ze(o) || s; }
function Ze(e) { return (e & 1) === 0; }
function N_(e, t, n, o) { if (t === null)
    return -1; let r = 0; if (o || !n) {
    let i = !1;
    for (; r < t.length;) {
        let s = t[r];
        if (s === e)
            return r;
        if (s === 3 || s === 6)
            i = !0;
        else if (s === 1 || s === 2) {
            let a = t[++r];
            for (; typeof a == "string";)
                a = t[++r];
            continue;
        }
        else {
            if (s === 4)
                break;
            if (s === 0) {
                r += 4;
                continue;
            }
        }
        r += i ? 1 : 2;
    }
    return -1;
}
else
    return __(t, e); }
function Bv(e, t, n = !1) { for (let o = 0; o < t.length; o++)
    if (C_(e, t[o], n))
        return !0; return !1; }
function M_(e) { let t = e.attrs; if (t != null) {
    let n = t.indexOf(5);
    if ((n & 1) === 0)
        return t[n + 1];
} return null; }
function w_(e) { for (let t = 0; t < e.length; t++) {
    let n = e[t];
    if (hm(n))
        return t;
} return e.length; }
function __(e, t) { let n = e.indexOf(4); if (n > -1)
    for (n++; n < e.length;) {
        let o = e[n];
        if (typeof o == "number")
            return -1;
        if (o === t)
            return n;
        n++;
    } return -1; }
function S_(e, t) { e: for (let n = 0; n < t.length; n++) {
    let o = t[n];
    if (e.length === o.length) {
        for (let r = 0; r < e.length; r++)
            if (e[r] !== o[r])
                continue e;
        return !0;
    }
} return !1; }
function cg(e, t) { return e ? ":not(" + t.trim() + ")" : t; }
function b_(e) { let t = e[0], n = 1, o = 2, r = "", i = !1; for (; n < e.length;) {
    let s = e[n];
    if (typeof s == "string")
        if (o & 2) {
            let a = e[++n];
            r += "[" + s + (a.length > 0 ? '="' + a + '"' : "") + "]";
        }
        else
            o & 8 ? r += "." + s : o & 4 && (r += " " + s);
    else
        r !== "" && !Ze(s) && (t += cg(i, r), r = ""), o = s, i = i || !Ze(o);
    n++;
} return r !== "" && (t += cg(i, r)), t; }
function R_(e) { return e.map(b_).join(","); }
function A_(e) { let t = [], n = [], o = 1, r = 2; for (; o < e.length;) {
    let i = e[o];
    if (typeof i == "string")
        r === 2 ? i !== "" && t.push(i, e[++o]) : r === 8 && n.push(i);
    else {
        if (!Ze(r))
            break;
        r = i;
    }
    o++;
} return n.length && t.push(1, ...n), t; }
var B = {};
function Wd(e, t, n, o, r, i, s, a, c, l, u) { let d = I + o, f = d + r, p = x_(d, f), h = typeof l == "function" ? l() : l; return p[m] = { type: e, blueprint: p, template: n, queries: null, viewQuery: a, declTNode: t, data: p.slice().fill(null, d), bindingStartIndex: d, expandoStartIndex: f, hostBindingOpCodes: null, firstCreatePass: !0, firstUpdatePass: !0, staticViewQueries: !1, staticContentQueries: !1, preOrderHooks: null, preOrderCheckHooks: null, contentHooks: null, contentCheckHooks: null, viewHooks: null, viewCheckHooks: null, destroyHooks: null, cleanup: null, contentQueries: null, components: null, directiveRegistry: typeof i == "function" ? i() : i, pipeRegistry: typeof s == "function" ? s() : s, firstChild: null, schemas: c, consts: h, incompleteFirstPass: !1, ssrId: u }; }
function x_(e, t) { let n = []; for (let o = 0; o < t; o++)
    n.push(o < e ? null : B); return n; }
function $v(e) { let t = e.tView; return t === null || t.incompleteFirstPass ? e.tView = Wd(1, null, e.template, e.decls, e.vars, e.directiveDefs, e.pipeDefs, e.viewQuery, e.schemas, e.consts, e.id) : t; }
function Da(e, t, n, o, r, i, s, a, c, l, u) { let d = t.blueprint.slice(); return d[$] = r, d[N] = o | 4 | 128 | 8 | 64 | 1024, (l !== null || e && e[N] & 2048) && (d[N] |= 2048), cl(d), d[Q] = d[sn] = e, d[H] = n, d[We] = s || e && e[We], d[w] = a || e && e[w], d[k] = c || e && e[k] || null, d[le] = i, d[Hn] = HM(), d[ue] = u, d[nl] = l, d[X] = t.type == 2 ? e[X] : d, d; }
function O_(e, t, n) { let o = oe(t, e), r = $v(n), i = e[We].rendererFactory, s = Qd(e, Da(e, r, null, zd(n), o, t, null, i.createRenderer(o, n), null, null, null)); return e[t.index] = s; }
function zd(e) { let t = 16; return e.signals ? t = 4096 : e.onPush && (t = 64), t; }
function ii(e, t, n, o) { if (n === 0)
    return -1; let r = t.length; for (let i = 0; i < n; i++)
    t.push(o), e.blueprint.push(o), e.data.push(null); return r; }
function Qd(e, t) { return e[Ht] ? e[cr][pe] = t : e[Ht] = t, e[cr] = t, t; }
function Uv(e = 1) { Gv(R(), g(), te() + e, !1); }
function Gv(e, t, n, o) { if (!o)
    if ((t[N] & 3) === 3) {
        let i = e.preOrderCheckHooks;
        i !== null && hs(t, i, n);
    }
    else {
        let i = e.preOrderHooks;
        i !== null && gs(t, i, 0, n);
    } at(n); }
var Ta = (function (e) { return e[e.None = 0] = "None", e[e.SignalBased = 1] = "SignalBased", e[e.HasDecoratorInputTransform = 2] = "HasDecoratorInputTransform", e; })(Ta || {});
function Pr(e, t, n, o) { let r = A(null); try {
    let [i, s, a] = e.inputs[n], c = null;
    (s & Ta.SignalBased) !== 0 && (c = t[i][ae]), c !== null && c.transformFn !== void 0 ? o = c.transformFn(o) : a !== null && (o = a.call(t, o)), e.setInput !== null ? e.setInput(t, c, o, n, i) : sm(t, c, i, o);
}
finally {
    A(r);
} }
var Ps = (function (e) { return e[e.Important = 1] = "Important", e[e.DashCase = 2] = "DashCase", e; })(Ps || {}), Su;
function Zd(e, t) { return Su(e, t); }
function k_(e) { Su === void 0 && (Su = e()); }
function Ls(e) { if (!e)
    return 0; let t = e.toLowerCase().indexOf("ms") > -1 ? 1 : 1e3; return parseFloat(e) * t; }
function io(e, t) { return e.getPropertyValue(t).split(",").map(o => o.trim()); }
function P_(e) { let t = io(e, "transition-property"), n = io(e, "transition-duration"), o = io(e, "transition-delay"), r = { propertyName: "", duration: 0, animationName: void 0 }; for (let i = 0; i < t.length; i++) {
    let s = Ls(o[i]) + Ls(n[i]);
    s > r.duration && (r.propertyName = t[i], r.duration = s);
} return r; }
function L_(e) { let t = io(e, "animation-name"), n = io(e, "animation-delay"), o = io(e, "animation-duration"), r = { animationName: "", propertyName: void 0, duration: 0 }; for (let i = 0; i < t.length; i++) {
    let s = Ls(n[i]) + Ls(o[i]);
    s > r.duration && (r.animationName = t[i], r.duration = s);
} return r; }
function qv(e, t) { return e !== void 0 && e.duration > t.duration; }
function Wv(e) { return (e.animationName != null || e.propertyName != null) && e.duration > 0; }
function F_(e, t) { let n = getComputedStyle(e), o = L_(n), r = P_(n), i = o.duration > r.duration ? o : r; qv(t.get(e), i) || Wv(i) && t.set(e, i); }
function zv(e, t, n) { if (!n)
    return; let o = e.getAnimations(); return o.length === 0 ? F_(e, t) : j_(e, t, o); }
function j_(e, t, n) { let o = { animationName: void 0, propertyName: void 0, duration: 0 }; for (let r of n) {
    let i = r.effect?.getTiming(), s = typeof i?.duration == "number" ? i.duration : 0, a = (i?.delay ?? 0) + s, c, l;
    r.animationName ? l = r.animationName : c = r.transitionProperty, a >= o.duration && (o = { animationName: l, propertyName: c, duration: a });
} qv(t.get(e), o) || Wv(o) && t.set(e, o); }
var In = new Set, Ca = (function (e) { return e[e.CHANGE_DETECTION = 0] = "CHANGE_DETECTION", e[e.AFTER_NEXT_RENDER = 1] = "AFTER_NEXT_RENDER", e; })(Ca || {}), Po = new C(""), lg = new Set;
function ne(e) { lg.has(e) || (lg.add(e), performance?.mark?.("mark_feature_usage", { detail: { feature: e } })); }
var Qv = !1, bu = class extends fd {
    __isAsync;
    destroyRef = void 0;
    pendingTasks = void 0;
    constructor(t = !1) { super(), this.__isAsync = t, $i() && (this.destroyRef = E(je, { optional: !0 }) ?? void 0, this.pendingTasks = E(Et, { optional: !0 }) ?? void 0); }
    emit(t) { let n = A(null); try {
        super.next(t);
    }
    finally {
        A(n);
    } }
    subscribe(t, n, o) { let r = t, i = n || (() => null), s = o; if (t && typeof t == "object") {
        let c = t;
        r = c.next?.bind(c), i = c.error?.bind(c), s = c.complete?.bind(c);
    } this.__isAsync && (i = this.wrapInTimeout(i), r && (r = this.wrapInTimeout(r)), s && (s = this.wrapInTimeout(s))); let a = super.subscribe({ next: r, error: i, complete: s }); return t instanceof pd && t.add(a), a; }
    wrapInTimeout(t) { return n => { let o = this.pendingTasks?.add(); setTimeout(() => { try {
        t(n);
    }
    finally {
        o !== void 0 && this.pendingTasks?.remove(o);
    } }); }; }
}, Dt = bu;
function Zv(e) { let t, n; function o() { e = fn; try {
    n !== void 0 && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(n), t !== void 0 && clearTimeout(t);
}
catch { } } return t = setTimeout(() => { e(), o(); }), typeof requestAnimationFrame == "function" && (n = requestAnimationFrame(() => { e(), o(); })), () => o(); }
function ug(e) { return queueMicrotask(() => e()), () => { e = fn; }; }
var Yd = "isAngularZone", Fs = Yd + "_ID", V_ = 0, q = class e {
    hasPendingMacrotasks = !1;
    hasPendingMicrotasks = !1;
    isStable = !0;
    onUnstable = new Dt(!1);
    onMicrotaskEmpty = new Dt(!1);
    onStable = new Dt(!1);
    onError = new Dt(!1);
    constructor(t) { let { enableLongStackTrace: n = !1, shouldCoalesceEventChangeDetection: o = !1, shouldCoalesceRunChangeDetection: r = !1, scheduleInRootZone: i = Qv } = t; if (typeof Zone > "u")
        throw new T(908, !1); Zone.assertZonePatched(); let s = this; s._nesting = 0, s._outer = s._inner = Zone.current, Zone.TaskTrackingZoneSpec && (s._inner = s._inner.fork(new Zone.TaskTrackingZoneSpec)), n && Zone.longStackTraceZoneSpec && (s._inner = s._inner.fork(Zone.longStackTraceZoneSpec)), s.shouldCoalesceEventChangeDetection = !r && o, s.shouldCoalesceRunChangeDetection = r, s.callbackScheduled = !1, s.scheduleInRootZone = i, $_(s); }
    static isInAngularZone() { return typeof Zone < "u" && Zone.current.get(Yd) === !0; }
    static assertInAngularZone() { if (!e.isInAngularZone())
        throw new T(909, !1); }
    static assertNotInAngularZone() { if (e.isInAngularZone())
        throw new T(909, !1); }
    run(t, n, o) { return this._inner.run(t, n, o); }
    runTask(t, n, o, r) { let i = this._inner, s = i.scheduleEventTask("NgZoneEvent: " + r, t, H_, fn, fn); try {
        return i.runTask(s, n, o);
    }
    finally {
        i.cancelTask(s);
    } }
    runGuarded(t, n, o) { return this._inner.runGuarded(t, n, o); }
    runOutsideAngular(t) { return this._outer.run(t); }
}, H_ = {};
function Kd(e) { if (e._nesting == 0 && !e.hasPendingMicrotasks && !e.isStable)
    try {
        e._nesting++, e.onMicrotaskEmpty.emit(null);
    }
    finally {
        if (e._nesting--, !e.hasPendingMicrotasks)
            try {
                e.runOutsideAngular(() => e.onStable.emit(null));
            }
            finally {
                e.isStable = !0;
            }
    } }
function B_(e) { if (e.isCheckStableRunning || e.callbackScheduled)
    return; e.callbackScheduled = !0; function t() { Zv(() => { e.callbackScheduled = !1, Ru(e), e.isCheckStableRunning = !0, Kd(e), e.isCheckStableRunning = !1; }); } e.scheduleInRootZone ? Zone.root.run(() => { t(); }) : e._outer.run(() => { t(); }), Ru(e); }
function $_(e) { let t = () => { B_(e); }, n = V_++; e._inner = e._inner.fork({ name: "angular", properties: { [Yd]: !0, [Fs]: n, [Fs + n]: !0 }, onInvokeTask: (o, r, i, s, a, c) => { if (U_(c))
        return o.invokeTask(i, s, a, c); try {
        return dg(e), o.invokeTask(i, s, a, c);
    }
    finally {
        (e.shouldCoalesceEventChangeDetection && s.type === "eventTask" || e.shouldCoalesceRunChangeDetection) && t(), fg(e);
    } }, onInvoke: (o, r, i, s, a, c, l) => { try {
        return dg(e), o.invoke(i, s, a, c, l);
    }
    finally {
        e.shouldCoalesceRunChangeDetection && !e.callbackScheduled && !G_(c) && t(), fg(e);
    } }, onHasTask: (o, r, i, s) => { o.hasTask(i, s), r === i && (s.change == "microTask" ? (e._hasPendingMicrotasks = s.microTask, Ru(e), Kd(e)) : s.change == "macroTask" && (e.hasPendingMacrotasks = s.macroTask)); }, onHandleError: (o, r, i, s) => (o.handleError(i, s), e.runOutsideAngular(() => e.onError.emit(s)), !1) }); }
function Ru(e) { e._hasPendingMicrotasks || (e.shouldCoalesceEventChangeDetection || e.shouldCoalesceRunChangeDetection) && e.callbackScheduled === !0 ? e.hasPendingMicrotasks = !0 : e.hasPendingMicrotasks = !1; }
function dg(e) { e._nesting++, e.isStable && (e.isStable = !1, e.onUnstable.emit(null)); }
function fg(e) { e._nesting--, Kd(e); }
var po = class {
    hasPendingMicrotasks = !1;
    hasPendingMacrotasks = !1;
    isStable = !0;
    onUnstable = new Dt;
    onMicrotaskEmpty = new Dt;
    onStable = new Dt;
    onError = new Dt;
    run(t, n, o) { return t.apply(n, o); }
    runGuarded(t, n, o) { return t.apply(n, o); }
    runOutsideAngular(t) { return t(); }
    runTask(t, n, o, r) { return t.apply(n, o); }
};
function U_(e) { return Yv(e, "__ignore_ng_zone__"); }
function G_(e) { return Yv(e, "__scheduler_tick__"); }
function Yv(e, t) { return !Array.isArray(e) || e.length !== 1 ? !1 : e[0]?.data?.[t] === !0; }
function Kv(e = "zone.js", t) { return e === "noop" ? new po : e === "zone.js" ? new q(t) : e; }
var Na = (() => { class e {
    impl = null;
    execute() { this.impl?.execute(); }
    static \u0275prov = j({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), Jd = [0, 1, 2, 3], Xd = (() => { class e {
    ngZone = E(q);
    scheduler = E(Ne);
    errorHandler = E(et, { optional: !0 });
    sequences = new Set;
    deferredRegistrations = new Set;
    executing = !1;
    constructor() { E(Po, { optional: !0 }); }
    execute() { let n = this.sequences.size > 0; n && V(16), this.executing = !0; for (let o of Jd)
        for (let r of this.sequences)
            if (!(r.erroredOrDestroyed || !r.hooks[o]))
                try {
                    r.pipelinedValue = this.ngZone.runOutsideAngular(() => this.maybeTrace(() => { let i = r.hooks[o]; return i(r.pipelinedValue); }, r.snapshot));
                }
                catch (i) {
                    r.erroredOrDestroyed = !0, this.errorHandler?.handleError(i);
                } this.executing = !1; for (let o of this.sequences)
        o.afterRun(), o.once && (this.sequences.delete(o), o.destroy()); for (let o of this.deferredRegistrations)
        this.sequences.add(o); this.deferredRegistrations.size > 0 && this.scheduler.notify(7), this.deferredRegistrations.clear(), n && V(17); }
    register(n) { let { view: o } = n; o !== void 0 ? ((o[cn] ??= []).push(n), $t(o), o[N] |= 8192) : this.executing ? this.deferredRegistrations.add(n) : this.addSequence(n); }
    addSequence(n) { this.sequences.add(n), this.scheduler.notify(7); }
    unregister(n) { this.executing && this.sequences.has(n) ? (n.erroredOrDestroyed = !0, n.pipelinedValue = void 0, n.once = !0) : (this.sequences.delete(n), this.deferredRegistrations.delete(n)); }
    maybeTrace(n, o) { return o ? o.run(Ca.AFTER_NEXT_RENDER, n) : n(); }
    static \u0275prov = j({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), Lr = class {
    impl;
    hooks;
    view;
    once;
    snapshot;
    erroredOrDestroyed = !1;
    pipelinedValue = void 0;
    unregisterOnDestroy;
    constructor(t, n, o, r, i, s = null) { this.impl = t, this.hooks = n, this.view = o, this.once = r, this.snapshot = s, this.unregisterOnDestroy = i?.onDestroy(() => this.destroy()); }
    afterRun() { this.erroredOrDestroyed = !1, this.pipelinedValue = void 0, this.snapshot?.dispose(), this.snapshot = null; }
    destroy() { this.impl.unregister(this), this.unregisterOnDestroy?.(); let t = this.view?.[cn]; t && (this.view[cn] = t.filter(n => n !== this)); }
};
function Jv(e, t) { let n = t?.injector ?? E(ce); return typeof ngServerMode < "u" && ngServerMode ? Ma : (ne("NgAfterRender"), Xv(e, n, t, !1)); }
function ef(e, t) { let n = t?.injector ?? E(ce); return typeof ngServerMode < "u" && ngServerMode ? Ma : (ne("NgAfterNextRender"), Xv(e, n, t, !0)); }
function q_(e) { return e instanceof Function ? [void 0, void 0, e, void 0] : [e.earlyRead, e.write, e.mixedReadWrite, e.read]; }
function Xv(e, t, n, o) { let r = t.get(Na); r.impl ??= t.get(Xd); let i = t.get(Po, null, { optional: !0 }), s = n?.manualCleanup !== !0 ? t.get(je) : null, a = t.get(dn, null, { optional: !0 }), c = new Lr(r.impl, q_(e), a?.view, o, s, i?.snapshot(null)); return r.impl.register(c), c; }
var Ma = { destroy() { } }, wa = new C("", { providedIn: "root", factory: () => ({ queue: new Set, isScheduled: !1, scheduler: null }) });
function ey(e, t, n) { let o = e.get(wa); if (Array.isArray(t))
    for (let r of t)
        o.queue.add(r), n?.detachedLeaveAnimationFns?.push(r);
else
    o.queue.add(t), n?.detachedLeaveAnimationFns?.push(t); o.scheduler && o.scheduler(e); }
function W_(e, t) { let n = e.get(wa); if (t.detachedLeaveAnimationFns) {
    for (let o of t.detachedLeaveAnimationFns)
        n.queue.delete(o);
    t.detachedLeaveAnimationFns = void 0;
} }
function z_(e) { let t = e.get(wa); t.isScheduled || (ef(() => { t.isScheduled = !1; for (let n of t.queue)
    n(); t.queue.clear(); }, { injector: e }), t.isScheduled = !0); }
function _a(e) { let t = e.get(wa); t.scheduler = z_, t.scheduler(e); }
function tf(e, t) { for (let [n, o] of t)
    ey(e, o.animateFns); }
function pg(e, t, n, o) { let r = e?.[vt]?.enter; t !== null && r && r.has(n.index) && tf(o, r); }
function to(e, t, n, o, r, i, s, a) { if (r != null) {
    let c, l = !1;
    K(r) ? c = r : ee(r) && (l = !0, r = r[$]);
    let u = P(r);
    e === 0 && o !== null ? (pg(a, o, i, n), s == null ? Rv(t, o, u) : En(t, o, u, s || null, !0)) : e === 1 && o !== null ? (pg(a, o, i, n), En(t, o, u, s || null, !0)) : e === 2 ? hg(a, i, n, d => { oi(t, u, l, d); }) : e === 3 && hg(a, i, n, () => { t.destroyNode(u); }), c != null && eS(t, e, n, c, i, o, s);
} }
function ty(e, t) { ny(e, t), t[$] = null, t[le] = null; }
function Q_(e, t, n, o, r, i) { o[$] = r, o[le] = t, Sa(e, o, n, 1, r, i); }
function ny(e, t) { t[We].changeDetectionScheduler?.notify(9), Sa(e, t, t[w], 2, null, null); }
function Z_(e) { let t = e[Ht]; if (!t)
    return Gl(e[m], e); for (; t;) {
    let n = null;
    if (ee(t))
        n = t[Ht];
    else {
        let o = t[G];
        o && (n = o);
    }
    if (!n) {
        for (; t && !t[pe] && t !== e;)
            ee(t) && Gl(t[m], t), t = t[Q];
        t === null && (t = e), ee(t) && Gl(t[m], t), n = t && t[pe];
    }
    t = n;
} }
function nf(e, t) { let n = e[ln], o = n.indexOf(t); n.splice(o, 1); }
function si(e, t) { if (ot(t))
    return; let n = t[w]; n.destroyNode && Sa(e, t, n, 3, null, null), Z_(t); }
function Gl(e, t) { if (ot(t))
    return; let n = A(null); try {
    t[N] &= -129, t[N] |= 256, t[xe] && Lt(t[xe]), J_(e, t), K_(e, t), t[m].type === 1 && t[w].destroy();
    let o = t[gt];
    if (o !== null && K(t[Q])) {
        o !== t[Q] && nf(o, t);
        let r = t[tt];
        r !== null && r.detachView(e);
    }
    du(t);
}
finally {
    A(n);
} }
function hg(e, t, n, o) { let r = e?.[vt]; if (r == null || r.leave == null || !r.leave.has(t.index))
    return o(!1); e && In.add(e), ey(n, () => { if (r.leave && r.leave.has(t.index)) {
    let s = r.leave.get(t.index), a = [];
    if (s) {
        for (let c = 0; c < s.animateFns.length; c++) {
            let l = s.animateFns[c], { promise: u } = l();
            a.push(u);
        }
        r.detachedLeaveAnimationFns = void 0;
    }
    r.running = Promise.allSettled(a), Y_(e, o);
}
else
    e && In.delete(e), o(!1); }, r); }
function Y_(e, t) { let n = e[vt]?.running; if (n) {
    n.then(() => { e[vt].running = void 0, In.delete(e), t(!0); });
    return;
} t(!1); }
function K_(e, t) { let n = e.cleanup, o = t[Vt]; if (n !== null)
    for (let s = 0; s < n.length - 1; s += 2)
        if (typeof n[s] == "string") {
            let a = n[s + 3];
            a >= 0 ? o[a]() : o[-a].unsubscribe(), s += 2;
        }
        else {
            let a = o[n[s + 1]];
            n[s].call(a);
        } o !== null && (t[Vt] = null); let r = t[pt]; if (r !== null) {
    t[pt] = null;
    for (let s = 0; s < r.length; s++) {
        let a = r[s];
        a();
    }
} let i = t[mt]; if (i !== null) {
    t[mt] = null;
    for (let s of i)
        s.destroy();
} }
function J_(e, t) { let n; if (e != null && (n = e.destroyHooks) != null)
    for (let o = 0; o < n.length; o += 2) {
        let r = t[n[o]];
        if (!(r instanceof yn)) {
            let i = n[o + 1];
            if (Array.isArray(i))
                for (let s = 0; s < i.length; s += 2) {
                    let a = r[i[s]], c = i[s + 1];
                    V(4, a, c);
                    try {
                        c.call(a);
                    }
                    finally {
                        V(5, a, c);
                    }
                }
            else {
                V(4, r, i);
                try {
                    i.call(r);
                }
                finally {
                    V(5, r, i);
                }
            }
        }
    } }
function of(e, t, n) { return oy(e, t.parent, n); }
function oy(e, t, n) { let o = t; for (; o !== null && o.type & 168;)
    t = o, o = t.parent; if (o === null)
    return n[$]; if (Me(o)) {
    let { encapsulation: r } = e.data[o.directiveStart + o.componentOffset];
    if (r === Nt.None || r === Nt.Emulated)
        return null;
} return oe(o, n); }
function ry(e, t, n) { return sy(e, t, n); }
function iy(e, t, n) { return e.type & 40 ? oe(e, n) : null; }
var sy = iy, Au;
function ay(e, t) { sy = e, Au = t; }
function rf(e, t, n, o) { let r = of(e, o, t), i = t[w], s = o.parent || t[le], a = ry(s, o, t); if (r != null)
    if (Array.isArray(n))
        for (let c = 0; c < n.length; c++)
            ag(i, r, n[c], a, !1);
    else
        ag(i, r, n, a, !1); Au !== void 0 && Au(i, o, t, n, r); }
function mn(e, t) { if (t !== null) {
    let n = t.type;
    if (n & 3)
        return oe(t, e);
    if (n & 4)
        return js(-1, e[t.index]);
    if (n & 8) {
        let o = t.child;
        if (o !== null)
            return mn(e, o);
        {
            let r = e[t.index];
            return K(r) ? js(-1, r) : P(r);
        }
    }
    else {
        if (n & 128)
            return mn(e, t.next);
        if (n & 32)
            return Zd(t, e)() || P(e[t.index]);
        {
            let o = cy(e, t);
            if (o !== null) {
                if (Array.isArray(o))
                    return o[0];
                let r = ht(e[X]);
                return mn(r, o);
            }
            else
                return mn(e, t.next);
        }
    }
} return null; }
function cy(e, t) { if (t !== null) {
    let o = e[X][le], r = t.projection;
    return o.projection[r];
} return null; }
function js(e, t) { let n = G + e + 1; if (n < t.length) {
    let o = t[n], r = o[m].firstChild;
    if (r !== null)
        return mn(o, r);
} return t[ze]; }
function sf(e, t, n, o, r, i, s) { for (; n != null;) {
    let a = o[k];
    if (n.type === 128) {
        n = n.next;
        continue;
    }
    let c = o[n.index], l = n.type;
    if (s && t === 0 && (c && Ve(P(c), o), n.flags |= 2), !xo(n))
        if (l & 8)
            sf(e, t, n.child, o, r, i, !1), to(t, e, a, r, c, n, i, o);
        else if (l & 32) {
            let u = Zd(n, o), d;
            for (; d = u();)
                to(t, e, a, r, d, n, i, o);
            to(t, e, a, r, c, n, i, o);
        }
        else
            l & 16 ? ly(e, t, o, n, r, i) : to(t, e, a, r, c, n, i, o);
    n = s ? n.projectionNext : n.next;
} }
function Sa(e, t, n, o, r, i) { sf(n, o, e.firstChild, t, r, i, !1); }
function X_(e, t, n) { let o = t[w], r = of(e, n, t), i = n.parent || t[le], s = ry(i, n, t); ly(o, 0, t, n, r, s); }
function ly(e, t, n, o, r, i) { let s = n[X], c = s[le].projection[o.projection]; if (Array.isArray(c))
    for (let l = 0; l < c.length; l++) {
        let u = c[l];
        to(t, e, n[k], r, u, o, i, n);
    }
else {
    let l = c, u = s[Q];
    Or(o) && (l.flags |= 128), sf(e, t, l, u, r, i, !0);
} }
function eS(e, t, n, o, r, i, s) { let a = o[ze], c = P(o); a !== c && to(t, e, n, i, a, r, s); for (let l = G; l < o.length; l++) {
    let u = o[l];
    Sa(u[m], u, e, t, i, a);
} }
function tS(e, t, n, o, r) { if (t)
    r ? e.addClass(n, o) : e.removeClass(n, o);
else {
    let i = o.indexOf("-") === -1 ? void 0 : Ps.DashCase;
    r == null ? e.removeStyle(n, o, i) : (typeof r == "string" && r.endsWith("!important") && (r = r.slice(0, -10), i |= Ps.Important), e.setStyle(n, o, r, i));
} }
function uy(e, t, n, o, r) { let i = te(), s = o & 2; try {
    at(-1), s && t.length > I && Gv(e, t, I, !1), V(s ? 2 : 0, r, n), n(o, r);
}
finally {
    at(i), V(s ? 3 : 1, r, n);
} }
function ba(e, t, n) { sS(e, t, n), (n.flags & 64) === 64 && aS(e, t, n); }
function Lo(e, t, n = oe) { let o = t.localNames; if (o !== null) {
    let r = t.index + 1;
    for (let i = 0; i < o.length; i += 2) {
        let s = o[i + 1], a = s === -1 ? n(t, e) : e[s];
        e[r++] = a;
    }
} }
function nS(e, t, n, o) { let i = o.get(Td, Gm) || n === Nt.ShadowDom, s = e.selectRootElement(t, i); return oS(s), s; }
function oS(e) { dy(e); }
var dy = () => null;
function rS(e) { Sm(e) ? Av(e) : Cw(e); }
function fy() { dy = rS; }
function iS(e) { return e === "class" ? "className" : e === "for" ? "htmlFor" : e === "formaction" ? "formAction" : e === "innerHtml" ? "innerHTML" : e === "readonly" ? "readOnly" : e === "tabindex" ? "tabIndex" : e; }
function af(e, t, n, o, r, i) { let s = t[m]; if (Oa(e, s, t, n, o)) {
    Me(e) && py(t, e.index);
    return;
} e.type & 3 && (n = iS(n)), cf(e, t, n, o, r, i); }
function cf(e, t, n, o, r, i) { if (e.type & 3) {
    let s = oe(e, t);
    o = i != null ? i(o, e.value || "", n) : o, r.setProperty(s, n, o);
}
else
    e.type & 12; }
function py(e, t) { let n = me(t, e); n[N] & 16 || (n[N] |= 64); }
function sS(e, t, n) { let o = n.directiveStart, r = n.directiveEnd; Me(n) && O_(t, n, e.data[o + n.componentOffset]), e.firstCreatePass || bs(n, t); let i = n.initialInputs; for (let s = o; s < r; s++) {
    let a = e.data[s], c = xr(t, e, s, n);
    if (Ve(c, t), i !== null && uS(t, s - o, c, a, n, i), we(a)) {
        let l = me(n.index, t);
        l[H] = xr(t, e, s, n);
    }
} }
function aS(e, t, n) { let o = n.directiveStart, r = n.directiveEnd, i = n.index, s = kh(); try {
    at(i);
    for (let a = o; a < r; a++) {
        let c = e.data[a], l = t[a];
        Yi(a), (c.hostBindings !== null || c.hostVars !== 0 || c.hostAttrs !== null) && cS(c, l);
    }
}
finally {
    at(-1), Yi(s);
} }
function cS(e, t) { e.hostBindings !== null && e.hostBindings(1, t); }
function lf(e, t) { let n = e.directiveRegistry, o = null; if (n)
    for (let r = 0; r < n.length; r++) {
        let i = n[r];
        Bv(t, i.selectors, !1) && (o ??= [], we(i) ? o.unshift(i) : o.push(i));
    } return o; }
function lS(e, t, n, o, r, i) { let s = oe(e, t); Ra(t[w], s, i, e.value, n, o, r); }
function Ra(e, t, n, o, r, i, s) { if (i == null)
    e.removeAttribute(t, r, n);
else {
    let a = s == null ? b(i) : s(i, o || "", r);
    e.setAttribute(t, r, a, n);
} }
function uS(e, t, n, o, r, i) { let s = i[t]; if (s !== null)
    for (let a = 0; a < s.length; a += 2) {
        let c = s[a], l = s[a + 1];
        Pr(o, n, c, l);
    } }
function Aa(e, t, n, o, r) { let i = I + n, s = t[m], a = r(s, t, e, o, n); t[i] = a, rt(e, !0); let c = e.type === 2; return c ? (xv(t[w], a, e), (bh() === 0 || Bn(e)) && Ve(a, t), Rh()) : Ve(a, t), gr() && (!c || !xo(e)) && rf(s, t, a, e), e; }
function xa(e) { let t = e; return Il() ? Dl() : (t = t.parent, rt(t, !1)), t; }
function hy(e, t, n) { return (e === null || we(e)) && (n = ur(n[t.index])), n[w]; }
function uf(e, t) { let n = e[k]; if (!n)
    return; let o; try {
    o = n.get(ct, null);
}
catch {
    o = null;
} o?.(t); }
function Oa(e, t, n, o, r) { let i = e.inputs?.[o], s = e.hostDirectiveInputs?.[o], a = !1; if (s)
    for (let c = 0; c < s.length; c += 2) {
        let l = s[c], u = s[c + 1], d = t.data[l];
        Pr(d, n[l], u, r), a = !0;
    } if (i)
    for (let c of i) {
        let l = n[c], u = t.data[c];
        Pr(u, l, o, r), a = !0;
    } return a; }
function dS(e, t, n, o, r, i) { let s = null, a = null, c = null, l = !1, u = e.directiveToIndex.get(o.type); if (typeof u == "number" ? s = u : [s, a, c] = u, a !== null && c !== null && e.hostDirectiveInputs?.hasOwnProperty(r)) {
    let d = e.hostDirectiveInputs[r];
    for (let f = 0; f < d.length; f += 2) {
        let p = d[f];
        if (p >= a && p <= c) {
            let h = t.data[p], v = d[f + 1];
            Pr(h, n[p], v, i), l = !0;
        }
        else if (p > c)
            break;
    }
} return s !== null && o.inputs.hasOwnProperty(r) && (Pr(o, n[s], r, i), l = !0), l; }
function fS(e, t) { let n = me(t, e), o = n[m]; pS(o, n); let r = n[$]; r !== null && n[ue] === null && (n[ue] = ov(r, n[k])), V(18), ka(o, n, n[H]), V(19, n[H]); }
function pS(e, t) { for (let n = t.length; n < e.blueprint.length; n++)
    t.push(e.blueprint[n]); }
function ka(e, t, n) { Xi(t); try {
    let o = e.viewQuery;
    o !== null && mu(1, o, n);
    let r = e.template;
    r !== null && uy(e, t, r, 1, n), e.firstCreatePass && (e.firstCreatePass = !1), t[tt]?.finishViewCreation(e), e.staticContentQueries && hv(e, t), e.staticViewQueries && mu(2, e.viewQuery, n);
    let i = e.components;
    i !== null && hS(t, i);
}
catch (o) {
    throw e.firstCreatePass && (e.incompleteFirstPass = !0, e.firstCreatePass = !1), o;
}
finally {
    t[N] &= -5, es();
} }
function hS(e, t) { for (let n = 0; n < t.length; n++)
    fS(e, t[n]); }
function Fo(e, t, n, o) { let r = A(null); try {
    let i = t.tView, a = e[N] & 4096 ? 4096 : 16, c = Da(e, i, n, a, null, t, null, null, o?.injector ?? null, o?.embeddedViewInjector ?? null, o?.dehydratedView ?? null), l = e[t.index];
    c[gt] = l;
    let u = e[tt];
    return u !== null && (c[tt] = u.createEmbeddedView(i)), ka(i, c, n), c;
}
finally {
    A(r);
} }
function Dn(e, t) { return !t || t.firstChild === null || Or(e); }
function ho(e, t, n, o, r = !1) { for (; n !== null;) {
    if (n.type === 128) {
        n = r ? n.projectionNext : n.next;
        continue;
    }
    let i = t[n.index];
    i !== null && o.push(P(i)), K(i) && Pa(i, o);
    let s = n.type;
    if (s & 8)
        ho(e, t, n.child, o);
    else if (s & 32) {
        let a = Zd(n, t), c;
        for (; c = a();)
            o.push(c);
    }
    else if (s & 16) {
        let a = cy(t, n);
        if (Array.isArray(a))
            o.push(...a);
        else {
            let c = ht(t[X]);
            ho(c[m], c, a, o, !0);
        }
    }
    n = r ? n.projectionNext : n.next;
} return o; }
function Pa(e, t) { for (let n = G; n < e.length; n++) {
    let o = e[n], r = o[m].firstChild;
    r !== null && ho(o[m], o, r, t);
} e[ze] !== e[$] && t.push(e[ze]); }
function gy(e) { if (e[cn] !== null) {
    for (let t of e[cn])
        t.impl.addSequence(t);
    e[cn].length = 0;
} }
var my = [];
function gS(e) { return e[xe] ?? mS(e); }
function mS(e) { let t = my.pop() ?? Object.create(yS); return t.lView = e, t; }
function vS(e) { e.lView[xe] !== e && (e.lView = null, my.push(e)); }
var yS = Ce(W({}, bc), { consumerIsAlwaysLive: !0, kind: "template", consumerMarkedDirty: e => { $t(e.lView); }, consumerOnSignalRead() { this.lView[xe] = this; } });
function ES(e) { let t = e[xe] ?? Object.create(IS); return t.lView = e, t; }
var IS = Ce(W({}, bc), { consumerIsAlwaysLive: !0, kind: "template", consumerMarkedDirty: e => { let t = ht(e.lView); for (; t && !vy(t[m]);)
        t = ht(t); t && Wi(t); }, consumerOnSignalRead() { this.lView[xe] = this; } });
function vy(e) { return e.type !== 2; }
function yy(e) { if (e[mt] === null)
    return; let t = !0; for (; t;) {
    let n = !1;
    for (let o of e[mt])
        o.dirty && (n = !0, o.zone === null || Zone.current === o.zone ? o.run() : o.zone.run(() => o.run()));
    t = n && !!(e[N] & 8192);
} }
var DS = 100;
function Ey(e, t = 0) { let o = e[We].rendererFactory, r = !1; r || o.begin?.(); try {
    TS(e, t);
}
finally {
    r || o.end?.();
} }
function TS(e, t) { let n = Cl(); try {
    Gn(!0), xu(e, t);
    let o = 0;
    for (; $n(e);) {
        if (o === DS)
            throw new T(103, !1);
        o++, xu(e, 1);
    }
}
finally {
    Gn(n);
} }
function Iy(e, t, n, o) { if (ot(t))
    return; let r = t[N], i = !1, s = !1; Xi(t); let a = !0, c = null, l = null; i || (vy(e) ? (l = gS(t), c = Wo(l)) : Ci() === null ? (a = !1, l = ES(t), c = Wo(l)) : t[xe] && (Lt(t[xe]), t[xe] = null)); try {
    cl(t), Nl(e.bindingStartIndex), n !== null && uy(e, t, n, 2, o);
    let u = (r & 3) === 3;
    if (!i)
        if (u) {
            let p = e.preOrderCheckHooks;
            p !== null && hs(t, p, null);
        }
        else {
            let p = e.preOrderHooks;
            p !== null && gs(t, p, 0, null), Fl(t, 0);
        }
    if (s || CS(t), yy(t), Dy(t, 0), e.contentQueries !== null && hv(e, t), !i)
        if (u) {
            let p = e.contentCheckHooks;
            p !== null && hs(t, p);
        }
        else {
            let p = e.contentHooks;
            p !== null && gs(t, p, 1), Fl(t, 1);
        }
    MS(e, t);
    let d = e.components;
    d !== null && Cy(t, d, 0);
    let f = e.viewQuery;
    if (f !== null && mu(2, f, o), !i)
        if (u) {
            let p = e.viewCheckHooks;
            p !== null && hs(t, p);
        }
        else {
            let p = e.viewHooks;
            p !== null && gs(t, p, 2), Fl(t, 2);
        }
    if (e.firstUpdatePass === !0 && (e.firstUpdatePass = !1), t[Ui]) {
        for (let p of t[Ui])
            p();
        t[Ui] = null;
    }
    i || (gy(t), t[N] &= -73);
}
catch (u) {
    throw i || $t(t), u;
}
finally {
    l !== null && (Mi(l, c), a && vS(l)), es();
} }
function Dy(e, t) { for (let n = km(e); n !== null; n = Pm(n))
    for (let o = G; o < n.length; o++) {
        let r = n[o];
        Ty(r, t);
    } }
function CS(e) { for (let t = km(e); t !== null; t = Pm(t)) {
    if (!(t[N] & 2))
        continue;
    let n = t[ln];
    for (let o = 0; o < n.length; o++) {
        let r = n[o];
        Wi(r);
    }
} }
function NS(e, t, n) { V(18); let o = me(t, e); Ty(o, n), V(19, o[H]); }
function Ty(e, t) { qi(e) && xu(e, t); }
function xu(e, t) { let o = e[m], r = e[N], i = e[xe], s = !!(t === 0 && r & 16); if (s ||= !!(r & 64 && t === 0), s ||= !!(r & 1024), s ||= !!(i?.dirty && wi(i)), s ||= !1, i && (i.dirty = !1), e[N] &= -9217, s)
    Iy(o, e, o.template, e[H]);
else if (r & 8192) {
    let a = A(null);
    try {
        yy(e), Dy(e, 1);
        let c = o.components;
        c !== null && Cy(e, c, 1), gy(e);
    }
    finally {
        A(a);
    }
} }
function Cy(e, t, n) { for (let o = 0; o < t.length; o++)
    NS(e, t[o], n); }
function MS(e, t) { let n = e.hostBindingOpCodes; if (n !== null)
    try {
        for (let o = 0; o < n.length; o++) {
            let r = n[o];
            if (r < 0)
                at(~r);
            else {
                let i = r, s = n[++o], a = n[++o];
                Oh(s, i);
                let c = t[i];
                V(24, c), a(2, c), V(25, c);
            }
        }
    }
    finally {
        at(-1);
    } }
function ai(e, t) { let n = Cl() ? 64 : 1088; for (e[We].changeDetectionScheduler?.notify(t); e;) {
    e[N] |= n;
    let o = ht(e);
    if (nt(e) && !o)
        return e;
    e = o;
} return null; }
function Ny(e, t, n, o) { return [e, !0, 0, t, null, o, null, n, null, null]; }
function My(e, t) { let n = G + t; if (n < e.length)
    return e[n]; }
function jo(e, t, n, o = !0) { let r = t[m]; if (wS(r, t, e, n), o) {
    let s = js(n, e), a = t[w], c = a.parentNode(e[ze]);
    c !== null && Q_(r, e[le], a, t, c, s);
} let i = t[ue]; i !== null && i.firstChild !== null && (i.firstChild = null); }
function df(e, t) { let n = Fr(e, t); return n !== void 0 && si(n[m], n), n; }
function Fr(e, t) { if (e.length <= G)
    return; let n = G + t, o = e[n]; if (o) {
    let r = o[gt];
    r !== null && r !== e && nf(r, o), t > 0 && (e[n - 1][pe] = o[pe]);
    let i = rr(e, G + t);
    ty(o[m], o);
    let s = i[tt];
    s !== null && s.detachView(i[m]), o[Q] = null, o[pe] = null, o[N] &= -129;
} return o; }
function wS(e, t, n, o) { let r = G + o, i = n.length; o > 0 && (n[r - 1][pe] = t), o < i - G ? (t[pe] = n[r], Qc(n, G + o, t)) : (n.push(t), t[pe] = null), t[Q] = n; let s = t[gt]; s !== null && n !== s && wy(s, t); let a = t[tt]; a !== null && a.insertView(e), zi(t), t[N] |= 128; }
function wy(e, t) { let n = e[ln], o = t[Q]; if (ee(o))
    e[N] |= 2;
else {
    let r = o[Q][X];
    t[X] !== r && (e[N] |= 2);
} n === null ? e[ln] = [t] : n.push(t); }
var zt = class {
    _lView;
    _cdRefInjectingView;
    _appRef = null;
    _attachedToViewContainer = !1;
    exhaustive;
    get rootNodes() { let t = this._lView, n = t[m]; return ho(n, t, n.firstChild, []); }
    constructor(t, n) { this._lView = t, this._cdRefInjectingView = n; }
    get context() { return this._lView[H]; }
    set context(t) { this._lView[H] = t; }
    get destroyed() { return ot(this._lView); }
    destroy() { if (this._appRef)
        this._appRef.detachView(this);
    else if (this._attachedToViewContainer) {
        let t = this._lView[Q];
        if (K(t)) {
            let n = t[lr], o = n ? n.indexOf(this) : -1;
            o > -1 && (Fr(t, o), rr(n, o));
        }
        this._attachedToViewContainer = !1;
    } si(this._lView[m], this._lView); }
    onDestroy(t) { fr(this._lView, t); }
    markForCheck() { ai(this._cdRefInjectingView || this._lView, 4); }
    detach() { this._lView[N] &= -129; }
    reattach() { zi(this._lView), this._lView[N] |= 128; }
    detectChanges() { this._lView[N] |= 1024, Ey(this._lView); }
    checkNoChanges() { }
    attachToViewContainerRef() { if (this._appRef)
        throw new T(902, !1); this._attachedToViewContainer = !0; }
    detachFromAppRef() { this._appRef = null; let t = nt(this._lView), n = this._lView[gt]; n !== null && !t && nf(n, this._lView), ny(this._lView[m], this._lView); }
    attachToAppRef(t) { if (this._attachedToViewContainer)
        throw new T(902, !1); this._appRef = t; let n = nt(this._lView), o = this._lView[gt]; o !== null && !n && wy(o, this._lView), zi(this._lView); }
};
function _S(e) { return $n(e._lView) || !!(e._lView[N] & 64); }
function SS(e) { Wi(e._lView); }
var jr = (() => { class e {
    _declarationLView;
    _declarationTContainer;
    elementRef;
    static __NG_ELEMENT_ID__ = bS;
    constructor(n, o, r) { this._declarationLView = n, this._declarationTContainer = o, this.elementRef = r; }
    get ssrId() { return this._declarationTContainer.tView?.ssrId || null; }
    createEmbeddedView(n, o) { return this.createEmbeddedViewImpl(n, o); }
    createEmbeddedViewImpl(n, o, r) { let i = Fo(this._declarationLView, this._declarationTContainer, n, { embeddedViewInjector: o, dehydratedView: r }); return new zt(i); }
} return e; })();
function bS() { return La(_(), g()); }
function La(e, t) { return e.type & 4 ? new jr(t, e, wo(e, t)) : null; }
var Ou = "<-- AT THIS LOCATION";
function RS(e) { switch (e) {
    case 4: return "view container";
    case 2: return "element";
    case 8: return "ng-container";
    case 32: return "icu";
    case 64: return "i18n";
    case 16: return "projection";
    case 1: return "text";
    case 128: return "@let";
    default: return "<unknown>";
} }
function AS(e, t) {
    let n = `During serialization, Angular was unable to find an element in the DOM:

`, o = `${PS(e, t, !1)}

`, r = FS();
    throw new T(-502, n + o + r);
}
function _y(e) {
    let t = "During serialization, Angular detected DOM nodes that were created outside of Angular context and provided as projectable nodes (likely via `ViewContainerRef.createComponent` or `createComponent` APIs). Hydration is not supported for such cases, consider refactoring the code to avoid this pattern or using `ngSkipHydration` on the host element of the component.\n\n", n = `${LS(e)}

`, o = t + n + jS();
    return new T(-503, o);
}
function xS(e) { let t = []; if (e.attrs)
    for (let n = 0; n < e.attrs.length;) {
        let o = e.attrs[n++];
        if (typeof o == "number")
            break;
        let r = e.attrs[n++];
        t.push(`${o}="${Vs(r)}"`);
    } return t.join(" "); }
var OS = new Set(["ngh", "ng-version", "ng-server-context"]);
function kS(e) { let t = []; for (let n = 0; n < e.attributes.length; n++) {
    let o = e.attributes[n];
    OS.has(o.name) || t.push(`${o.name}="${Vs(o.value)}"`);
} return t.join(" "); }
function ql(e, t = "\u2026") { switch (e.type) {
    case 1: return `#text${e.value ? `(${e.value})` : ""}`;
    case 2:
        let o = xS(e), r = e.value.toLowerCase();
        return `<${r}${o ? " " + o : ""}>${t}</${r}>`;
    case 8: return "<!-- ng-container -->";
    case 4: return "<!-- container -->";
    default: return `#node(${RS(e.type)})`;
} }
function ys(e, t = "\u2026") { let n = e; switch (n.nodeType) {
    case Node.ELEMENT_NODE:
        let o = n.tagName.toLowerCase(), r = kS(n);
        return `<${o}${r ? " " + r : ""}>${t}</${o}>`;
    case Node.TEXT_NODE:
        let i = n.textContent ? Vs(n.textContent) : "";
        return `#text${i ? `(${i})` : ""}`;
    case Node.COMMENT_NODE: return `<!-- ${Vs(n.textContent ?? "")} -->`;
    default: return `#node(${n.nodeType})`;
} }
function PS(e, t, n) {
    let r = "";
    t.prev ? (r += `  \u2026
`, r += "  " + ql(t.prev) + `
`) : t.type && t.type & 12 && (r += `  \u2026
`), n ? (r += "  " + ql(t) + `
`, r += `  <!-- container -->  ${Ou}
`) : r += "  " + ql(t) + `  ${Ou}
`, r += `  \u2026
`;
    let i = t.type ? of(e[m], t, e) : null;
    return i && (r = ys(i, `
` + r)), r;
}
function LS(e) {
    let n = "", o = e;
    return o.previousSibling && (n += `  \u2026
`, n += "  " + ys(o.previousSibling) + `
`), n += "  " + ys(o) + `  ${Ou}
`, e.nextSibling && (n += `  \u2026
`), e.parentNode && (n = ys(o.parentNode, `
` + n)), n;
}
function FS(e) {
    return `To fix this problem:
  * check ${e ? `the "${e}"` : "corresponding"} component for hydration-related issues
  * check to see if your template has valid HTML structure
  * or skip hydration by adding the \`ngSkipHydration\` attribute to its host node in a template

`;
}
function jS() {
    return `Note: attributes are only displayed to better represent the DOM but have no effect on hydration mismatches.

`;
}
function VS(e) { return e.replace(/\s+/gm, ""); }
function Vs(e, t = 50) { return e ? (e = VS(e), e.length > t ? `${e.substring(0, t - 1)}\u2026` : e) : ""; }
function Sy(e, t, n) { let o = t.insertBeforeIndex, r = Array.isArray(o) ? o[0] : o; return r === null ? iy(e, t, n) : P(n[r]); }
function by(e, t, n, o, r) { let i = t.insertBeforeIndex; if (Array.isArray(i)) {
    let s = o, a = null;
    if (t.type & 3 || (a = s, s = r), s !== null && t.componentOffset === -1)
        for (let c = 1; c < i.length; c++) {
            let l = n[i[c]];
            En(e, s, l, a, !1);
        }
} }
function bn(e, t, n, o, r) { let i = e.data[t]; if (i === null)
    i = ff(e, t, n, o, r), xh() && (i.flags |= 32);
else if (i.type & 64) {
    i.type = n, i.value = o, i.attrs = r;
    let s = Un();
    i.injectorIndex = s === null ? -1 : s.injectorIndex;
} return rt(i, !0), i; }
function ff(e, t, n, o, r) { let i = El(), s = Il(), a = s ? i : i && i.parent, c = e.data[t] = BS(e, a, n, t, o, r); return HS(e, c, i, s), c; }
function HS(e, t, n, o) { e.firstChild === null && (e.firstChild = t), n !== null && (o ? n.child == null && t.parent !== null && (n.child = t) : n.next === null && (n.next = t, t.prev = n)); }
function BS(e, t, n, o, r, i) { let s = t ? t.injectorIndex : -1, a = 0; return pr() && (a |= 128), { type: n, index: o, insertBeforeIndex: null, injectorIndex: s, directiveStart: -1, directiveEnd: -1, directiveStylingLast: -1, componentOffset: -1, propertyBindings: null, flags: a, providerIndexes: 0, value: r, namespace: ts(), attrs: i, mergedAttrs: null, localNames: null, initialInputs: null, inputs: null, hostDirectiveInputs: null, outputs: null, hostDirectiveOutputs: null, directiveToIndex: null, tView: null, next: null, prev: null, projectionNext: null, child: null, parent: t, projection: null, styles: null, stylesWithoutHost: null, residualStyles: void 0, classes: null, classesWithoutHost: null, residualClasses: void 0, classBindings: 0, styleBindings: 0 }; }
function Ry(e, t) { if (e.push(t), e.length > 1)
    for (let n = e.length - 2; n >= 0; n--) {
        let o = e[n];
        Ay(o) || $S(o, t) && US(o) === null && GS(o, t.index);
    } }
function Ay(e) { return !(e.type & 64); }
function $S(e, t) { return Ay(t) || e.index > t.index; }
function US(e) { let t = e.insertBeforeIndex; return Array.isArray(t) ? t[0] : t; }
function GS(e, t) { let n = e.insertBeforeIndex; Array.isArray(n) ? n[0] = t : (ay(Sy, by), e.insertBeforeIndex = t); }
function Dr(e, t) { let n = e.data[t]; return n === null || typeof n == "string" ? null : n.hasOwnProperty("currentCaseLViewIndex") ? n : n.value; }
function qS(e, t, n) { let o = e.data[t]; o === null ? e.data[t] = n : o.value = n; }
function WS(e, t) { let n = e.insertBeforeIndex; n === null ? (ay(Sy, by), n = e.insertBeforeIndex = [null, t]) : (hh(Array.isArray(n), !0, "Expecting array here"), n.push(t)); }
function zS(e, t, n) { let o = ff(e, n, 64, null, null); return Ry(t, o), o; }
function Fa(e, t) { let n = t[e.currentCaseLViewIndex]; return n === null ? n : n < 0 ? ~n : n; }
function QS(e) { return e >>> 17; }
function ZS(e) { return (e & 131070) >>> 1; }
function YS(e, t, n) { return e | t << 17 | n << 1; }
function xy(e) { return e === -1; }
function pf(e, t, n) { e.index = 0; let o = Fa(t, n); o !== null ? e.removes = t.remove[o] : e.removes = L; }
function Hs(e) { if (e.index < e.removes.length) {
    let t = e.removes[e.index++];
    if (t > 0)
        return e.lView[t];
    {
        e.stack.push(e.index, e.removes);
        let n = ~t, o = e.lView[m].data[n];
        return pf(e, o, e.lView), Hs(e);
    }
}
else
    return e.stack.length === 0 ? (e.lView = void 0, null) : (e.removes = e.stack.pop(), e.index = e.stack.pop(), Hs(e)); }
function KS() { let e = { stack: [], index: -1 }; function t(n, o) { for (e.lView = o; e.stack.length;)
    e.stack.pop(); return pf(e, n.value, o), Hs.bind(null, e); } return t; }
function JS(e, t) { let n = { stack: [], index: -1, lView: t }; return pf(n, e, t), Hs.bind(null, n); }
var XS = new RegExp(`^(\\d+)*(${Id}|${Ed})*(.*)`);
function eb(e, t) { let n = [e]; for (let o of t) {
    let r = n.length - 1;
    if (r > 0 && n[r - 1] === o) {
        let i = n[r] || 1;
        n[r] = i + 1;
    }
    else
        n.push(o, "");
} return n.join(""); }
function tb(e) { let t = e.match(XS), [n, o, r, i] = t, s = o ? parseInt(o, 10) : r, a = []; for (let [c, l, u] of i.matchAll(/(f|n)(\d*)/g)) {
    let d = parseInt(u, 10) || 1;
    a.push(l, d);
} return [s, ...a]; }
function nb(e) { return !e.prev && e.parent?.type === 8; }
function Wl(e) { return e.index - I; }
function Vo(e, t) { return !(e.type & 144) && !!t[e.index] && Oy(P(t[e.index])); }
function Oy(e) { return !!e && !e.isConnected; }
function ky(e, t) { let n = e.i18nNodes; if (n)
    return n.get(t); }
function ob(e, t, n) { let r = e.data[Jr]?.[n]; return r ? Py(r, t) : null; }
function ci(e, t, n, o) { let r = Wl(o), i = ky(e, r); if (i === void 0) {
    let s = e.data[Jr];
    if (s?.[r])
        i = Py(s[r], n);
    else if (t.firstChild === o)
        i = e.firstChild;
    else {
        let a = o.prev === null, c = o.prev ?? o.parent;
        if (nb(o)) {
            let l = Wl(o.parent);
            i = gu(e, l);
        }
        else {
            let l = oe(c, n);
            if (a)
                i = l.firstChild;
            else {
                let u = Wl(c), d = gu(e, u);
                if (c.type === 2 && d) {
                    let p = xd(e, u) + 1;
                    i = ja(p, d);
                }
                else
                    i = l.nextSibling;
            }
        }
    }
} return i; }
function ja(e, t) { let n = t; for (let o = 0; o < e; o++)
    n = n.nextSibling; return n; }
function rb(e, t) { let n = e; for (let o = 0; o < t.length; o += 2) {
    let r = t[o], i = t[o + 1];
    for (let s = 0; s < i; s++)
        switch (r) {
            case $m:
                n = n.firstChild;
                break;
            case Um:
                n = n.nextSibling;
                break;
        }
} return n; }
function Py(e, t) { let [n, ...o] = tb(e), r; if (n === Ed)
    r = t[X][$];
else if (n === Id)
    r = Gd(t[X][$]);
else {
    let i = Number(n);
    r = P(t[i + I]);
} return rb(r, o); }
function ku(e, t) { if (e === t)
    return []; if (e.parentElement == null || t.parentElement == null)
    return null; if (e.parentElement === t.parentElement)
    return ib(e, t); {
    let n = t.parentElement, o = ku(e, n), r = ku(n.firstChild, t);
    return !o || !r ? null : [...o, $m, ...r];
} }
function ib(e, t) { let n = [], o = null; for (o = e; o != null && o !== t; o = o.nextSibling)
    n.push(Um); return o == null ? null : n; }
function gg(e, t, n) { let o = ku(e, t); return o === null ? null : eb(n, o); }
function Ly(e, t, n) { let o = e.parent, r, i, s; for (; o !== null && (Vo(o, t) || n?.has(o.index));)
    o = o.parent; o === null || !(o.type & 3) ? (r = s = Ed, i = t[X][$]) : (r = o.index, i = P(t[r]), s = b(r - I)); let a = P(t[e.index]); if (e.type & 44) {
    let l = mn(t, e);
    l && (a = l);
} let c = gg(i, a, s); if (c === null && i !== a) {
    let l = i.ownerDocument.body;
    if (c = gg(l, a, Id), c === null)
        throw AS(t, e);
} return c; }
function Fy(e, t) { let n = e.createNodeIterator(t, NodeFilter.SHOW_COMMENT, { acceptNode: sb }), o, r = new Map; for (; o = n.nextNode();) {
    let i = "ngh=", s = o?.textContent, a = s?.indexOf(i) ?? -1;
    if (a > -1) {
        let c = s.substring(a + i.length).trim();
        r.set(c, o);
    }
} return r; }
function sb(e) { return e.textContent?.trimStart().startsWith("ngh=") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; }
var jy = !1, Vy = () => { };
function hf(e) { jy = e; }
function Va() { return jy; }
function ab(e, t, n, o) { Vy(e, t, n, o); }
function Hy() { Vy = fb; }
function By(e) { return e = e ?? E(ce), e.get(Cd, !1); }
function $y(e, t) { let n = t.i18nChildren.get(e); return n === void 0 && (n = cb(e), t.i18nChildren.set(e, n)), n; }
function cb(e) { let t = new Set; function n(o) { switch (t.add(o.index), o.kind) {
    case 1:
    case 2: {
        for (let r of o.children)
            n(r);
        break;
    }
    case 3: {
        for (let r of o.cases)
            for (let i of r)
                n(i);
        break;
    }
} } for (let o = I; o < e.bindingStartIndex; o++) {
    let r = e.data[o];
    if (!(!r || !r.ast))
        for (let i of r.ast)
            n(i);
} return t.size === 0 ? null : t; }
function Uy(e, t, n) { if (!n.isI18nHydrationEnabled)
    return null; let o = e[m], r = o.data[t]; if (!r || !r.ast)
    return null; let i = o.data[r.parentTNodeIndex]; if (i && bm(i))
    return null; let s = { caseQueue: [], disconnectedNodes: new Set, disjointNodes: new Set }; return Pu(e, s, n, r.ast), s.caseQueue.length === 0 && s.disconnectedNodes.size === 0 && s.disjointNodes.size === 0 ? null : s; }
function Pu(e, t, n, o) { let r = null; for (let i of o) {
    let s = ub(e, t, n, i);
    s && (lb(r, s) && t.disjointNodes.add(i.index - I), r = s);
} return r; }
function lb(e, t) { return e && e.nextSibling !== t; }
function ub(e, t, n, o) { let r = P(e[o.index]); if (!r || Oy(r))
    return t.disconnectedNodes.add(o.index - I), null; let i = r; switch (o.kind) {
    case 0: {
        Od(n, i);
        break;
    }
    case 1:
    case 2: {
        Pu(e, t, n, o.children);
        break;
    }
    case 3: {
        let s = e[o.currentCaseLViewIndex];
        if (s != null) {
            let a = s < 0 ? ~s : s;
            t.caseQueue.push(a), Pu(e, t, n, o.cases[a]);
        }
        break;
    }
} return db(e, o); }
function db(e, t) { let o = e[m].data[t.index]; return na(o) ? mn(e, o) : t.kind === 3 ? JS(o, e)() ?? P(e[t.index]) : P(e[t.index]) ?? null; }
function pn(e, t) { e.currentNode = t; }
function yr(e, t, n) { let o = n.index - I, { disconnectedNodes: r } = e, i = t.currentNode; return t.isConnected ? (e.i18nNodes.set(o, i), r.delete(o)) : r.add(o), i; }
function zl(e, t) { let n = e.currentNode; for (let o = 0; o < t && n; o++)
    n = n?.nextSibling ?? null; return n; }
function Ql(e, t) { return { currentNode: t, isConnected: e.isConnected }; }
function fb(e, t, n, o) { let r = e[ue]; if (!r || !Va() || n && (bm(n) || ma(r, n.index - I)))
    return; let i = e[m], s = i.data[t]; function a() { if (xy(o)) {
    let p = ci(r, i, e, n);
    return n.type & 8 ? p : p.firstChild;
} return r?.firstChild; } let c = a(), l = av(r) ?? new Set, u = r.i18nNodes ??= new Map, d = r.data[la]?.[t - I] ?? [], f = r.dehydratedIcuData ??= new Map; Zn({ hydrationInfo: r, lView: e, i18nNodes: u, disconnectedNodes: l, caseQueue: d, dehydratedIcuData: f }, { currentNode: c, isConnected: !0 }, s.ast), r.disconnectedNodes = l.size === 0 ? null : l; }
function Zn(e, t, n) { if (Array.isArray(n)) {
    let o = t;
    for (let r of n) {
        let i = ob(e.hydrationInfo, e.lView, r.index - I);
        i && (o = Ql(t, i)), Zn(e, o, r);
    }
}
else {
    if (e.disconnectedNodes.has(n.index - I))
        return;
    switch (n.kind) {
        case 0: {
            let o = yr(e, t, n);
            pn(t, o?.nextSibling ?? null);
            break;
        }
        case 1: {
            Zn(e, Ql(t, t.currentNode?.firstChild ?? null), n.children);
            let o = yr(e, t, n);
            pn(t, o?.nextSibling ?? null);
            break;
        }
        case 2: {
            let o = n.index - I, { hydrationInfo: r } = e, i = iv(r, o);
            switch (n.type) {
                case 0: {
                    let s = yr(e, t, n);
                    if (Sw(r, o)) {
                        Zn(e, t, n.children);
                        let a = zl(t, 1);
                        pn(t, a);
                    }
                    else if (Zn(e, Ql(t, t.currentNode?.firstChild ?? null), n.children), pn(t, s?.nextSibling ?? null), i !== null) {
                        let a = zl(t, i + 1);
                        pn(t, a);
                    }
                    break;
                }
                case 1: {
                    yr(e, t, n);
                    let s = zl(t, i + 1);
                    pn(t, s);
                    break;
                }
            }
            break;
        }
        case 3: {
            let o = t.isConnected ? e.caseQueue.shift() : null, r = { currentNode: null, isConnected: !1 };
            for (let s = 0; s < n.cases.length; s++)
                Zn(e, s === o ? t : r, n.cases[s]);
            o !== null && e.dehydratedIcuData.set(n.index, { case: o, node: n });
            let i = yr(e, t, n);
            pn(t, i?.nextSibling ?? null);
            break;
        }
    }
} }
var Gy = () => { };
function pb(e, t, n) { Gy(e, t, n); }
function qy() { Gy = hb; }
function hb(e, t, n) { let o = e[ue]?.dehydratedIcuData; o && o.get(t)?.case === n && o.delete(t); }
function gb(e) { let t = e[ue]; if (t) {
    let { i18nNodes: n, dehydratedIcuData: o } = t;
    if (n && o) {
        let r = e[w];
        for (let i of o.values())
            mb(r, n, i);
    }
    t.i18nNodes = void 0, t.dehydratedIcuData = void 0;
} }
function mb(e, t, n) { for (let o of n.node.cases[n.case]) {
    let r = t.get(o.index - I);
    r && oi(e, r, !1);
} }
function Ha(e) { let t = e[Oe] ?? [], o = e[Q][w], r = []; for (let i of t)
    i.data[ua] !== void 0 ? r.push(i) : Wy(i, o); e[Oe] = r; }
function vb(e) { let { lContainer: t } = e, n = t[Oe]; if (n === null)
    return; let r = t[Q][w]; for (let i of n)
    Wy(i, r); }
function Wy(e, t) { let n = 0, o = e.firstChild; if (o) {
    let r = e.data[Ct];
    for (; n < r;) {
        let i = o.nextSibling;
        oi(t, o, !1), o = i, n++;
    }
} }
function Ba(e) { Ha(e); let t = e[$]; ee(t) && Bs(t); for (let n = G; n < e.length; n++)
    Bs(e[n]); }
function Bs(e) { gb(e); let t = e[m]; for (let n = I; n < t.bindingStartIndex; n++)
    if (K(e[n])) {
        let o = e[n];
        Ba(o);
    }
    else
        ee(e[n]) && Bs(e[n]); }
function gf(e) { let t = e._views; for (let n of t) {
    let o = Ad(n);
    o !== null && o[$] !== null && (ee(o) ? Bs(o) : Ba(o));
} }
function yb(e, t, n, o) { e !== null && (n.cleanup(t), Ba(e.lContainer), gf(o)); }
function Eb(e, t) { let n = []; for (let o of t)
    for (let r = 0; r < (o[Kr] ?? 1); r++) {
        let i = { data: o, firstChild: null };
        o[Ct] > 0 && (i.firstChild = e, e = ja(o[Ct], e)), n.push(i);
    } return [e, n]; }
var zy = () => null, Qy = () => null;
function Zy() { zy = Ib, Qy = Db; }
function Ib(e, t) { return Ky(e, t) ? e[Oe].shift() : (Ha(e), null); }
function Vr(e, t) { return zy(e, t); }
function Db(e, t, n) { if (t.tView.ssrId === null)
    return null; let o = Vr(e, t.tView.ssrId); return n[m].firstUpdatePass && o === null && Tb(n, t), o; }
function Yy(e, t, n) { return Qy(e, t, n); }
function Tb(e, t) { let n = t; for (; n;) {
    if (mg(e, n))
        return;
    if ((n.flags & 256) === 256)
        break;
    n = n.prev;
} for (n = t.next; n && (n.flags & 512) === 512;) {
    if (mg(e, n))
        return;
    n = n.next;
} }
function Ky(e, t) { let n = e[Oe]; return !t || n === null || n.length === 0 ? !1 : n[0].data[ca] === t; }
function mg(e, t) { let n = t.tView?.ssrId; if (n == null)
    return !1; let o = e[t.index]; return K(o) && Ky(o, n) ? (Ha(o), !0) : !1; }
var Jy = class {
}, $a = class {
}, Lu = class {
    resolveComponentFactory(t) { throw new T(917, !1); }
}, li = class {
    static NULL = new Lu;
}, Hr = class {
}, Cb = (() => { class e {
    destroyNode = null;
    static __NG_ELEMENT_ID__ = () => Nb();
} return e; })();
function Nb() { let e = g(), t = _(), n = me(t.index, e); return (ee(n) ? n : e)[w]; }
var Xy = (() => { class e {
    static \u0275prov = j({ token: e, providedIn: "root", factory: () => null });
} return e; })();
function mf(e) { return e.ngModule !== void 0; }
function hn(e) { return !!rn(e); }
function cs(e) { return !!Ge(e); }
function vg(e) { return !!Ae(e); }
function Tr(e) { return !!z(e); }
function Mb(e) { return z(e) ? "component" : Ae(e) ? "directive" : Ge(e) ? "pipe" : "type"; }
function wb(e, t) { if (Xo(e) && (e = O(e), !e))
    throw new Error(`Expected forwardRef function, imported from "${Re(t)}", to return a standalone entity or NgModule but got "${Re(e) || e}".`); if (rn(e) == null) {
    let n = z(e) || Ae(e) || Ge(e);
    if (n != null) {
        if (!n.standalone)
            throw new Error(`The "${Re(e)}" ${Mb(e)}, imported from "${Re(t)}", is not standalone. Did you forget to add the standalone: true flag?`);
    }
    else
        throw mf(e) ? new Error(`A module with providers was imported from "${Re(t)}". Modules with providers are not supported in standalone components imports.`) : new Error(`The "${Re(e)}" type, imported from "${Re(t)}", must be a standalone component / directive / pipe or an NgModule. Did you forget to add the required @Component / @Directive / @Pipe or @NgModule annotation?`);
} }
var Fu = class {
    ownerNgModule = new Map;
    ngModulesWithSomeUnresolvedDecls = new Set;
    ngModulesScopeCache = new Map;
    standaloneComponentsScopeCache = new Map;
    resolveNgModulesDecls() { if (this.ngModulesWithSomeUnresolvedDecls.size !== 0) {
        for (let t of this.ngModulesWithSomeUnresolvedDecls) {
            let n = rn(t);
            if (n?.declarations)
                for (let o of eo(n.declarations))
                    Tr(o) && this.ownerNgModule.set(o, t);
        }
        this.ngModulesWithSomeUnresolvedDecls.clear();
    } }
    getComponentDependencies(t, n) { this.resolveNgModulesDecls(); let o = z(t); if (o === null)
        throw new Error(`Attempting to get component dependencies for a type that is not a component: ${t}`); if (o.standalone) {
        let r = this.getStandaloneComponentScope(t, n);
        return r.compilation.isPoisoned ? { dependencies: [] } : { dependencies: [...r.compilation.directives, ...r.compilation.pipes, ...r.compilation.ngModules] };
    }
    else {
        if (!this.ownerNgModule.has(t))
            return { dependencies: [] };
        let r = this.getNgModuleScope(this.ownerNgModule.get(t));
        return r.compilation.isPoisoned ? { dependencies: [] } : { dependencies: [...r.compilation.directives, ...r.compilation.pipes] };
    } }
    registerNgModule(t, n) { if (!hn(t))
        throw new Error(`Attempting to register a Type which is not NgModule as NgModule: ${t}`); this.ngModulesWithSomeUnresolvedDecls.add(t); }
    clearScopeCacheFor(t) { this.ngModulesScopeCache.delete(t), this.standaloneComponentsScopeCache.delete(t); }
    getNgModuleScope(t) { if (this.ngModulesScopeCache.has(t))
        return this.ngModulesScopeCache.get(t); let n = this.computeNgModuleScope(t); return this.ngModulesScopeCache.set(t, n), n; }
    computeNgModuleScope(t) { let n = Vi(t), o = { exported: { directives: new Set, pipes: new Set }, compilation: { directives: new Set, pipes: new Set } }; for (let r of eo(n.imports))
        if (hn(r)) {
            let i = this.getNgModuleScope(r);
            Gt(i.exported.directives, o.compilation.directives), Gt(i.exported.pipes, o.compilation.pipes);
        }
        else if (ar(r))
            if (vg(r) || Tr(r))
                o.compilation.directives.add(r);
            else if (cs(r))
                o.compilation.pipes.add(r);
            else
                throw new T(980, "The standalone imported type is neither a component nor a directive nor a pipe");
        else {
            o.compilation.isPoisoned = !0;
            break;
        } if (!o.compilation.isPoisoned)
        for (let r of eo(n.declarations)) {
            if (hn(r) || ar(r)) {
                o.compilation.isPoisoned = !0;
                break;
            }
            cs(r) ? o.compilation.pipes.add(r) : o.compilation.directives.add(r);
        } for (let r of eo(n.exports))
        if (hn(r)) {
            let i = this.getNgModuleScope(r);
            Gt(i.exported.directives, o.exported.directives), Gt(i.exported.pipes, o.exported.pipes), Gt(i.exported.directives, o.compilation.directives), Gt(i.exported.pipes, o.compilation.pipes);
        }
        else
            cs(r) ? o.exported.pipes.add(r) : o.exported.directives.add(r); return o; }
    getStandaloneComponentScope(t, n) { if (this.standaloneComponentsScopeCache.has(t))
        return this.standaloneComponentsScopeCache.get(t); let o = this.computeStandaloneComponentScope(t, n); return this.standaloneComponentsScopeCache.set(t, o), o; }
    computeStandaloneComponentScope(t, n) { let o = { compilation: { directives: new Set([t]), pipes: new Set, ngModules: new Set } }; for (let r of Ue(n ?? [])) {
        let i = O(r);
        try {
            wb(i, t);
        }
        catch {
            return o.compilation.isPoisoned = !0, o;
        }
        if (hn(i)) {
            o.compilation.ngModules.add(i);
            let s = this.getNgModuleScope(i);
            if (s.exported.isPoisoned)
                return o.compilation.isPoisoned = !0, o;
            Gt(s.exported.directives, o.compilation.directives), Gt(s.exported.pipes, o.compilation.pipes);
        }
        else if (cs(i))
            o.compilation.pipes.add(i);
        else if (vg(i) || Tr(i))
            o.compilation.directives.add(i);
        else
            return o.compilation.isPoisoned = !0, o;
    } return o; }
    isOrphanComponent(t) { let n = z(t); return !n || n.standalone ? !1 : (this.resolveNgModulesDecls(), !this.ownerNgModule.has(t)); }
};
function Gt(e, t) { for (let n of e)
    t.add(n); }
var go = new Fu, Es = {}, so = class {
    injector;
    parentInjector;
    constructor(t, n) { this.injector = t, this.parentInjector = n; }
    get(t, n, o) { let r = this.injector.get(t, Es, o); return r !== Es || n === Es ? r : this.parentInjector.get(t, n, o); }
};
function $s(e, t, n) { let o = n ? e.styles : null, r = n ? e.classes : null, i = 0; if (t !== null)
    for (let s = 0; s < t.length; s++) {
        let a = t[s];
        if (typeof a == "number")
            i = a;
        else if (i == 1)
            r = Oi(r, a);
        else if (i == 2) {
            let c = a, l = t[++s];
            o = Oi(o, c + ": " + l + ";");
        }
    } n ? e.styles = o : e.stylesWithoutHost = o, n ? e.classes = r : e.classesWithoutHost = r; }
function Ho(e, t = 0) { let n = g(); if (n === null)
    return fe(e, t); let o = _(); return Dm(o, n, O(e), t); }
function eE() { let e = "invalid"; throw new Error(e); }
function tE(e, t, n, o, r) { let i = o === null ? null : { "": -1 }, s = r(e, n); if (s !== null) {
    let a = s, c = null, l = null;
    for (let u of s)
        if (u.resolveHostDirectives !== null) {
            [a, c, l] = u.resolveHostDirectives(s);
            break;
        }
    bb(e, t, n, a, i, c, l);
} i !== null && o !== null && _b(n, o, i); }
function _b(e, t, n) { let o = e.localNames = []; for (let r = 0; r < t.length; r += 2) {
    let i = n[t[r + 1]];
    if (i == null)
        throw new T(-301, !1);
    o.push(t[r], i);
} }
function Sb(e, t, n) { t.componentOffset = n, (e.components ??= []).push(t.index); }
function bb(e, t, n, o, r, i, s) { let a = o.length, c = !1; for (let f = 0; f < a; f++) {
    let p = o[f];
    !c && we(p) && (c = !0, Sb(e, n, f)), lu(bs(n, t), e, p.type);
} Pb(n, e.data.length, a); for (let f = 0; f < a; f++) {
    let p = o[f];
    p.providersResolver && p.providersResolver(p);
} let l = !1, u = !1, d = ii(e, t, a, null); a > 0 && (n.directiveToIndex = new Map); for (let f = 0; f < a; f++) {
    let p = o[f];
    if (n.mergedAttrs = fo(n.mergedAttrs, p.hostAttrs), Ab(e, n, t, d, p), kb(d, p, r), s !== null && s.has(p)) {
        let [v, y] = s.get(p);
        n.directiveToIndex.set(p.type, [d, v + n.directiveStart, y + n.directiveStart]);
    }
    else
        (i === null || !i.has(p)) && n.directiveToIndex.set(p.type, d);
    p.contentQueries !== null && (n.flags |= 4), (p.hostBindings !== null || p.hostAttrs !== null || p.hostVars !== 0) && (n.flags |= 64);
    let h = p.type.prototype;
    !l && (h.ngOnChanges || h.ngOnInit || h.ngDoCheck) && ((e.preOrderHooks ??= []).push(n.index), l = !0), !u && (h.ngOnChanges || h.ngDoCheck) && ((e.preOrderCheckHooks ??= []).push(n.index), u = !0), d++;
} Rb(e, n, i); }
function Rb(e, t, n) { for (let o = t.directiveStart; o < t.directiveEnd; o++) {
    let r = e.data[o];
    if (n === null || !n.has(r))
        yg(0, t, r, o), yg(1, t, r, o), Ig(t, o, !1);
    else {
        let i = n.get(r);
        Eg(0, t, i, o), Eg(1, t, i, o), Ig(t, o, !0);
    }
} }
function yg(e, t, n, o) { let r = e === 0 ? n.inputs : n.outputs; for (let i in r)
    if (r.hasOwnProperty(i)) {
        let s;
        e === 0 ? s = t.inputs ??= {} : s = t.outputs ??= {}, s[i] ??= [], s[i].push(o), nE(t, i);
    } }
function Eg(e, t, n, o) { let r = e === 0 ? n.inputs : n.outputs; for (let i in r)
    if (r.hasOwnProperty(i)) {
        let s = r[i], a;
        e === 0 ? a = t.hostDirectiveInputs ??= {} : a = t.hostDirectiveOutputs ??= {}, a[s] ??= [], a[s].push(o, i), nE(t, s);
    } }
function nE(e, t) { t === "class" ? e.flags |= 8 : t === "style" && (e.flags |= 16); }
function Ig(e, t, n) { let { attrs: o, inputs: r, hostDirectiveInputs: i } = e; if (o === null || !n && r === null || n && i === null || qd(e)) {
    e.initialInputs ??= [], e.initialInputs.push(null);
    return;
} let s = null, a = 0; for (; a < o.length;) {
    let c = o[a];
    if (c === 0) {
        a += 4;
        continue;
    }
    else if (c === 5) {
        a += 2;
        continue;
    }
    else if (typeof c == "number")
        break;
    if (!n && r.hasOwnProperty(c)) {
        let l = r[c];
        for (let u of l)
            if (u === t) {
                s ??= [], s.push(c, o[a + 1]);
                break;
            }
    }
    else if (n && i.hasOwnProperty(c)) {
        let l = i[c];
        for (let u = 0; u < l.length; u += 2)
            if (l[u] === t) {
                s ??= [], s.push(l[u + 1], o[a + 1]);
                break;
            }
    }
    a += 2;
} e.initialInputs ??= [], e.initialInputs.push(s); }
function Ab(e, t, n, o, r) { e.data[o] = r; let i = r.factory || (r.factory = jt(r.type, !0)), s = new yn(i, we(r), Ho, null); e.blueprint[o] = s, n[o] = s, xb(e, t, o, ii(e, n, r.hostVars, B), r); }
function xb(e, t, n, o, r) { let i = r.hostBindings; if (i) {
    let s = e.hostBindingOpCodes;
    s === null && (s = e.hostBindingOpCodes = []);
    let a = ~t.index;
    Ob(s) != a && s.push(a), s.push(n, o, i);
} }
function Ob(e) { let t = e.length; for (; t > 0;) {
    let n = e[--t];
    if (typeof n == "number" && n < 0)
        return n;
} return 0; }
function kb(e, t, n) { if (n) {
    if (t.exportAs)
        for (let o = 0; o < t.exportAs.length; o++)
            n[t.exportAs[o]] = e;
    we(t) && (n[""] = e);
} }
function Pb(e, t, n) { e.flags |= 1, e.directiveStart = t, e.directiveEnd = t + n, e.providerIndexes = t; }
function vf(e, t, n, o, r, i, s, a) { let c = t[m], l = c.consts, u = he(l, s), d = bn(c, e, n, o, u); return i && tE(c, t, d, he(l, a), r), d.mergedAttrs = fo(d.mergedAttrs, d.attrs), d.attrs !== null && $s(d, d.attrs, !1), d.mergedAttrs !== null && $s(d, d.mergedAttrs, !0), c.queries !== null && c.queries.elementStart(c, d), d; }
function yf(e, t) { dm(e, t), rl(t) && e.queries.elementEnd(t); }
function oE(e, t, n, o, r, i) { let s = t.consts, a = he(s, r), c = bn(t, e, n, o, a); if (c.mergedAttrs = fo(c.mergedAttrs, c.attrs), i != null) {
    let l = he(s, i);
    c.localNames = [];
    for (let u = 0; u < l.length; u += 2)
        c.localNames.push(l[u], -1);
} return c.attrs !== null && $s(c, c.attrs, !1), c.mergedAttrs !== null && $s(c, c.mergedAttrs, !0), t.queries !== null && t.queries.elementStart(t, c), c; }
function Br(e) { return Ua(e) ? Array.isArray(e) || !(e instanceof Map) && Symbol.iterator in e : !1; }
function Lb(e, t, n) { let o = e[Symbol.iterator](), r = t[Symbol.iterator](); for (;;) {
    let i = o.next(), s = r.next();
    if (i.done && s.done)
        return !0;
    if (i.done || s.done || !n(i.value, s.value))
        return !1;
} }
function rE(e, t) { if (Array.isArray(e))
    for (let n = 0; n < e.length; n++)
        t(e[n]);
else {
    let n = e[Symbol.iterator](), o;
    for (; !(o = n.next()).done;)
        t(o.value);
} }
function Ua(e) { return e !== null && (typeof e == "function" || typeof e == "object"); }
function iE(e, t) { let n = Br(e), o = Br(t); return n && o ? Lb(e, t, iE) : !n && (e && (typeof e == "object" || typeof e == "function")) && !o && (t && (typeof t == "object" || typeof t == "function")) ? !0 : Object.is(e, t); }
function dt(e, t, n) { return e[t] = n; }
function ui(e, t) { return e[t]; }
function Y(e, t, n) { if (n === B)
    return !1; let o = e[t]; return Object.is(o, n) ? !1 : (e[t] = n, !0); }
function Tn(e, t, n, o) { let r = Y(e, t, n); return Y(e, t + 1, o) || r; }
function Ga(e, t, n, o, r) { let i = Tn(e, t, n, o); return Y(e, t + 2, r) || i; }
function He(e, t, n, o, r, i) { let s = Tn(e, t, n, o); return Tn(e, t + 2, r, i) || s; }
function Cr(e, t, n) { return function o(r) { let i = Me(e) ? me(e.index, t) : t; ai(i, 5); let s = t[H], a = Dg(t, s, n, r), c = o.__ngNextListenerFn__; for (; c;)
    a = Dg(t, s, c, r) && a, c = c.__ngNextListenerFn__; return a; }; }
function Dg(e, t, n, o) { let r = Bh(null); try {
    return V(6, t, n), n(o) !== !1;
}
catch (i) {
    return uf(e, i), !1;
}
finally {
    V(7, t, n), Bh(r);
} }
function sE(e, t, n, o, r, i, s, a) { let c = Bn(e), l = !1, u = null; if (!o && c && (u = jb(t, n, i, e.index)), u !== null) {
    let d = u.__ngLastListenerFn__ || u;
    d.__ngNextListenerFn__ = s, u.__ngLastListenerFn__ = s, l = !0;
}
else {
    let d = oe(e, n), f = o ? o(d) : d;
    Ew(n, f, i, a);
    let p = r.listen(f, i, a);
    if (!Fb(i)) {
        let h = o ? v => o(P(v[e.index])) : e.index;
        aE(h, t, n, i, a, p, !1);
    }
} return l; }
function Fb(e) { return e.startsWith("animation") || e.startsWith("transition"); }
function jb(e, t, n, o) { let r = e.cleanup; if (r != null)
    for (let i = 0; i < r.length - 1; i += 2) {
        let s = r[i];
        if (s === n && r[i + 1] === o) {
            let a = t[Vt], c = r[i + 2];
            return a && a.length > c ? a[c] : null;
        }
        typeof s == "string" && (i += 2);
    } return null; }
function aE(e, t, n, o, r, i, s) { let a = t.firstCreatePass ? dl(t) : null, c = ul(n), l = c.length; c.push(r, i), a && a.push(o, e, l, (l + 1) * (s ? -1 : 1)); }
function Vb(e, t, n, o, r) { let i = Cr(e, t, n), s = Hb(e, t, o, r, i); }
function Hb(e, t, n, o, r) { let i = null, s = null, a = null, c = !1, l = e.directiveToIndex.get(n.type); if (typeof l == "number" ? i = l : [i, s, a] = l, s !== null && a !== null && e.hostDirectiveOutputs?.hasOwnProperty(o)) {
    let u = e.hostDirectiveOutputs[o];
    for (let d = 0; d < u.length; d += 2) {
        let f = u[d];
        if (f >= s && f <= a)
            c = !0, Us(e, t, f, u[d + 1], o, r);
        else if (f > a)
            break;
    }
} return n.outputs.hasOwnProperty(o) && (c = !0, Us(e, t, i, o, o, r)), c; }
function Us(e, t, n, o, r, i) { let s = t[n], a = t[m], l = a.data[n].outputs[o], d = s[l].subscribe(i); aE(e.index, a, t, r, i, d, !0); }
var Wt = Symbol("BINDING"), Bb = { kind: "input", requiredVars: 1 }, $b = { kind: "output", requiredVars: 0 };
function Ub(e, t, n) { let o = g(), r = ye(); if (Y(o, r, n)) {
    let i = o[m], s = ke(), a = me(s.index, o);
    ai(a, 1);
    let c = i.directiveRegistry[e], l = dS(s, i, o, c, t, n);
} }
function cE(e, t) { let n = { [Wt]: Bb, update: () => Ub(n.targetIdx, e, t()) }; return n; }
function lE(e, t) { let n = { [Wt]: $b, create: () => { let o = g(), r = _(), s = o[m].directiveRegistry[n.targetIdx]; Vb(r, o, t, s, e); } }; return n; }
function Gb(e, t) { let n = cE(e, t), o = lE(e + "Change", i => t.set(i)); return { [Wt]: { kind: "twoWay", requiredVars: n[Wt].requiredVars + o[Wt].requiredVars }, set targetIdx(i) { n.targetIdx = i, o.targetIdx = i; }, create: o.create, update: n.update }; }
var Gs = class extends li {
    ngModule;
    constructor(t) { super(), this.ngModule = t; }
    resolveComponentFactory(t) { let n = z(t); return new Qt(n, this.ngModule); }
};
function qb(e) { return Object.keys(e).map(t => { let [n, o, r] = e[t], i = { propName: n, templateName: t, isSignal: (o & Ta.SignalBased) !== 0 }; return r && (i.transform = r), i; }); }
function Wb(e) { return Object.keys(e).map(t => ({ propName: e[t], templateName: t })); }
function zb(e, t, n) { let o = t instanceof Se ? t : t?.injector; return o && e.getStandaloneInjector !== null && (o = e.getStandaloneInjector(o) || o), o ? new so(n, o) : n; }
function Qb(e) { let t = e.get(Hr, null); if (t === null)
    throw new T(407, !1); let n = e.get(Xy, null), o = e.get(Ne, null); return { rendererFactory: t, sanitizer: n, changeDetectionScheduler: o, ngReflect: !1 }; }
function Zb(e, t) { let n = uE(e); return Ea(t, n, n === "svg" ? Pn : n === "math" ? Gi : null); }
function Yb(e) { if (e?.toLowerCase() === "script")
    throw new T(905, !1); }
function uE(e) { return (e.selectors[0][0] || "div").toLowerCase(); }
var Qt = class extends $a {
    componentDef;
    ngModule;
    selector;
    componentType;
    ngContentSelectors;
    isBoundToModule;
    cachedInputs = null;
    cachedOutputs = null;
    get inputs() { return this.cachedInputs ??= qb(this.componentDef.inputs), this.cachedInputs; }
    get outputs() { return this.cachedOutputs ??= Wb(this.componentDef.outputs), this.cachedOutputs; }
    constructor(t, n) { super(), this.componentDef = t, this.ngModule = n, this.componentType = t.type, this.selector = R_(t.selectors), this.ngContentSelectors = t.ngContentSelectors ?? [], this.isBoundToModule = !!n; }
    create(t, n, o, r, i, s) { V(22); let a = A(null); try {
        let c = this.componentDef, l = Kb(o, c, s, i), u = zb(c, r || this.ngModule, t), d = Qb(u), f = d.rendererFactory.createRenderer(null, c), p = o ? nS(f, o, c.encapsulation, u) : Zb(c, f);
        Yb(p?.tagName);
        let h = s?.some(Tg) || i?.some(D => typeof D != "function" && D.bindings.some(Tg)), v = Da(null, l, null, 512 | zd(c), null, null, d, f, u, null, ov(p, u, !0));
        v[I] = p, Xi(v);
        let y = null;
        try {
            let D = vf(I, v, 2, "#host", () => l.directiveRegistry, !0, 0);
            xv(f, p, D), Ve(p, v), ba(l, v, D), kd(l, D, v), yf(l, D), n !== void 0 && Xb(D, this.ngContentSelectors, n), y = me(D.index, v), v[H] = y[H], ka(l, v, null);
        }
        catch (D) {
            throw y !== null && du(y), du(v), D;
        }
        finally {
            V(23), es();
        }
        return new qs(this.componentType, v, !!h);
    }
    finally {
        A(a);
    } }
};
function Kb(e, t, n, o) { let r = e ? ["ng-version", "20.3.34"] : A_(t.selectors[0]), i = null, s = null, a = 0; if (n)
    for (let u of n)
        a += u[Wt].requiredVars, u.create && (u.targetIdx = 0, (i ??= []).push(u)), u.update && (u.targetIdx = 0, (s ??= []).push(u)); if (o)
    for (let u = 0; u < o.length; u++) {
        let d = o[u];
        if (typeof d != "function")
            for (let f of d.bindings) {
                a += f[Wt].requiredVars;
                let p = u + 1;
                f.create && (f.targetIdx = p, (i ??= []).push(f)), f.update && (f.targetIdx = p, (s ??= []).push(f));
            }
    } let c = [t]; if (o)
    for (let u of o) {
        let d = typeof u == "function" ? u : u.type, f = Ae(d);
        c.push(f);
    } return Wd(0, null, Jb(i, s), 1, a, c, null, null, null, [r], null); }
function Jb(e, t) { return !e && !t ? null : n => { if (n & 1 && e)
    for (let o of e)
        o.create(); if (n & 2 && t)
    for (let o of t)
        o.update(); }; }
function Tg(e) { let t = e[Wt].kind; return t === "input" || t === "twoWay"; }
var qs = class extends Jy {
    _rootLView;
    _hasInputBindings;
    instance;
    hostView;
    changeDetectorRef;
    componentType;
    location;
    previousInputValues = null;
    _tNode;
    constructor(t, n, o) { super(), this._rootLView = n, this._hasInputBindings = o, this._tNode = yt(n[m], I), this.location = wo(this._tNode, n), this.instance = me(this._tNode.index, n)[H], this.hostView = this.changeDetectorRef = new zt(n, void 0), this.componentType = t; }
    setInput(t, n) { this._hasInputBindings; let o = this._tNode; if (this.previousInputValues ??= new Map, this.previousInputValues.has(t) && Object.is(this.previousInputValues.get(t), n))
        return; let r = this._rootLView, i = Oa(o, r[m], r, t, n); this.previousInputValues.set(t, n); let s = me(o.index, r); ai(s, 1); }
    get injector() { return new qt(this._tNode, this._rootLView); }
    destroy() { this.hostView.destroy(); }
    onDestroy(t) { this.hostView.onDestroy(t); }
};
function Xb(e, t, n) { let o = e.projection = []; for (let r = 0; r < t.length; r++) {
    let i = n[r];
    o.push(i != null && i.length ? Array.from(i) : null);
} }
var qa = (() => { class e {
    static __NG_ELEMENT_ID__ = eR;
} return e; })();
function eR() { let e = _(); return fE(e, g()); }
var tR = qa, dE = class extends tR {
    _lContainer;
    _hostTNode;
    _hostLView;
    constructor(t, n, o) { super(), this._lContainer = t, this._hostTNode = n, this._hostLView = o; }
    get element() { return wo(this._hostTNode, this._hostLView); }
    get injector() { return new qt(this._hostTNode, this._hostLView); }
    get parentInjector() { let t = gd(this._hostTNode, this._hostLView); if (gm(t)) {
        let n = _s(t, this._hostLView), o = ws(t), r = n[m].data[o + 8];
        return new qt(r, n);
    }
    else
        return new qt(null, this._hostLView); }
    clear() { for (; this.length > 0;)
        this.remove(this.length - 1); }
    get(t) { let n = Cg(this._lContainer); return n !== null && n[t] || null; }
    get length() { return this._lContainer.length - G; }
    createEmbeddedView(t, n, o) { let r, i; typeof o == "number" ? r = o : o != null && (r = o.index, i = o.injector); let s = Vr(this._lContainer, t.ssrId), a = t.createEmbeddedViewImpl(n || {}, i, s); return this.insertImpl(a, r, Dn(this._hostTNode, s)), a; }
    createComponent(t, n, o, r, i, s, a) { let c = t && !Er(t), l; if (c)
        l = n;
    else {
        let y = n || {};
        l = y.index, o = y.injector, r = y.projectableNodes, i = y.environmentInjector || y.ngModuleRef, s = y.directives, a = y.bindings;
    } let u = c ? t : new Qt(z(t)), d = o || this.parentInjector; if (!i && u.ngModule == null) {
        let D = (c ? d : this.parentInjector).get(Se, null);
        D && (i = D);
    } let f = z(u.componentType ?? {}), p = Vr(this._lContainer, f?.id ?? null), h = p?.firstChild ?? null, v = u.create(d, r, h, i, s, a); return this.insertImpl(v.hostView, l, Dn(this._hostTNode, p)), v; }
    insert(t, n) { return this.insertImpl(t, n, !0); }
    insertImpl(t, n, o) { let r = t._lView; if (_h(r)) {
        let a = this.indexOf(t);
        if (a !== -1)
            this.detach(a);
        else {
            let c = r[Q], l = new dE(c, c[le], c[Q]);
            l.detach(l.indexOf(t));
        }
    } let i = this._adjustIndex(n), s = this._lContainer; return jo(s, r, i, o), t.attachToViewContainerRef(), Qc(Zl(s), i, t), t; }
    move(t, n) { return this.insert(t, n); }
    indexOf(t) { let n = Cg(this._lContainer); return n !== null ? n.indexOf(t) : -1; }
    remove(t) { let n = this._adjustIndex(t, -1), o = Fr(this._lContainer, n); o && (rr(Zl(this._lContainer), n), si(o[m], o)); }
    detach(t) { let n = this._adjustIndex(t, -1), o = Fr(this._lContainer, n); return o && rr(Zl(this._lContainer), n) != null ? new zt(o) : null; }
    _adjustIndex(t, n = 0) { return t ?? this.length + n; }
};
function Cg(e) { return e[lr]; }
function Zl(e) { return e[lr] || (e[lr] = []); }
function fE(e, t) { let n, o = t[e.index]; return K(o) ? n = o : (n = Ny(o, t, null, e), t[e.index] = n, Qd(t, n)), pE(n, t, e, o), new dE(n, e, t); }
function nR(e, t) { let n = e[w], o = n.createComment(""), r = oe(t, e), i = n.parentNode(r); return En(n, i, o, n.nextSibling(r), !1), o; }
var pE = gE, Ef = () => !1;
function hE(e, t, n) { return Ef(e, t, n); }
function gE(e, t, n, o) { if (e[ze])
    return; let r; n.type & 8 ? r = P(o) : r = nR(t, n), e[ze] = r; }
function oR(e, t, n) { if (e[ze] && e[Oe])
    return !0; let o = n[ue], r = t.index - I; if (!o || So(t) || ma(o, r))
    return !1; let s = gu(o, r), a = o.data[bo]?.[r], [c, l] = Eb(s, a); return e[ze] = c, e[Oe] = l, !0; }
function rR(e, t, n, o) { Ef(e, n, t) || gE(e, t, n, o); }
function mE() { pE = rR, Ef = oR; }
var ju = class e {
    queryList;
    matches = null;
    constructor(t) { this.queryList = t; }
    clone() { return new e(this.queryList); }
    setDirty() { this.queryList.setDirty(); }
}, Vu = class e {
    queries;
    constructor(t = []) { this.queries = t; }
    createEmbeddedView(t) { let n = t.queries; if (n !== null) {
        let o = t.contentQueries !== null ? t.contentQueries[0] : n.length, r = [];
        for (let i = 0; i < o; i++) {
            let s = n.getByIndex(i), a = this.queries[s.indexInDeclarationView];
            r.push(a.clone());
        }
        return new e(r);
    } return null; }
    insertView(t) { this.dirtyQueriesWithMatches(t); }
    detachView(t) { this.dirtyQueriesWithMatches(t); }
    finishViewCreation(t) { this.dirtyQueriesWithMatches(t); }
    dirtyQueriesWithMatches(t) { for (let n = 0; n < this.queries.length; n++)
        Df(t, n).matches !== null && this.queries[n].setDirty(); }
}, Ws = class {
    flags;
    read;
    predicate;
    constructor(t, n, o = null) { this.flags = n, this.read = o, typeof t == "string" ? this.predicate = lR(t) : this.predicate = t; }
}, Hu = class e {
    queries;
    constructor(t = []) { this.queries = t; }
    elementStart(t, n) { for (let o = 0; o < this.queries.length; o++)
        this.queries[o].elementStart(t, n); }
    elementEnd(t) { for (let n = 0; n < this.queries.length; n++)
        this.queries[n].elementEnd(t); }
    embeddedTView(t) { let n = null; for (let o = 0; o < this.length; o++) {
        let r = n !== null ? n.length : 0, i = this.getByIndex(o).embeddedTView(t, r);
        i && (i.indexInDeclarationView = o, n !== null ? n.push(i) : n = [i]);
    } return n !== null ? new e(n) : null; }
    template(t, n) { for (let o = 0; o < this.queries.length; o++)
        this.queries[o].template(t, n); }
    getByIndex(t) { return this.queries[t]; }
    get length() { return this.queries.length; }
    track(t) { this.queries.push(t); }
}, Bu = class e {
    metadata;
    matches = null;
    indexInDeclarationView = -1;
    crossesNgTemplate = !1;
    _declarationNodeIndex;
    _appliesToNextNode = !0;
    constructor(t, n = -1) { this.metadata = t, this._declarationNodeIndex = n; }
    elementStart(t, n) { this.isApplyingToNode(n) && this.matchTNode(t, n); }
    elementEnd(t) { this._declarationNodeIndex === t.index && (this._appliesToNextNode = !1); }
    template(t, n) { this.elementStart(t, n); }
    embeddedTView(t, n) { return this.isApplyingToNode(t) ? (this.crossesNgTemplate = !0, this.addMatch(-t.index, n), new e(this.metadata)) : null; }
    isApplyingToNode(t) { if (this._appliesToNextNode && (this.metadata.flags & 1) !== 1) {
        let n = this._declarationNodeIndex, o = t.parent;
        for (; o !== null && o.type & 8 && o.index !== n;)
            o = o.parent;
        return n === (o !== null ? o.index : -1);
    } return this._appliesToNextNode; }
    matchTNode(t, n) { let o = this.metadata.predicate; if (Array.isArray(o))
        for (let r = 0; r < o.length; r++) {
            let i = o[r];
            this.matchTNodeWithReadOption(t, n, iR(n, i)), this.matchTNodeWithReadOption(t, n, ms(n, t, i, !1, !1));
        }
    else
        o === jr ? n.type & 4 && this.matchTNodeWithReadOption(t, n, -1) : this.matchTNodeWithReadOption(t, n, ms(n, t, o, !1, !1)); }
    matchTNodeWithReadOption(t, n, o) { if (o !== null) {
        let r = this.metadata.read;
        if (r !== null)
            if (r === Zr || r === qa || r === jr && n.type & 4)
                this.addMatch(n.index, -2);
            else {
                let i = ms(n, t, r, !1, !1);
                i !== null && this.addMatch(n.index, i);
            }
        else
            this.addMatch(n.index, o);
    } }
    addMatch(t, n) { this.matches === null ? this.matches = [t, n] : this.matches.push(t, n); }
};
function iR(e, t) { let n = e.localNames; if (n !== null) {
    for (let o = 0; o < n.length; o += 2)
        if (n[o] === t)
            return n[o + 1];
} return null; }
function sR(e, t) { return e.type & 11 ? wo(e, t) : e.type & 4 ? La(e, t) : null; }
function aR(e, t, n, o) { return n === -1 ? sR(t, e) : n === -2 ? cR(e, t, o) : xr(e, e[m], n, t); }
function cR(e, t, n) { if (n === Zr)
    return wo(t, e); if (n === jr)
    return La(t, e); if (n === qa)
    return fE(t, e); }
function vE(e, t, n, o) { let r = t[tt].queries[o]; if (r.matches === null) {
    let i = e.data, s = n.matches, a = [];
    for (let c = 0; s !== null && c < s.length; c += 2) {
        let l = s[c];
        if (l < 0)
            a.push(null);
        else {
            let u = i[l];
            a.push(aR(t, u, s[c + 1], n.metadata.read));
        }
    }
    r.matches = a;
} return r.matches; }
function $u(e, t, n, o) { let r = e.queries.getByIndex(n), i = r.matches; if (i !== null) {
    let s = vE(e, t, r, n);
    for (let a = 0; a < i.length; a += 2) {
        let c = i[a];
        if (c > 0)
            o.push(s[a / 2]);
        else {
            let l = i[a + 1], u = t[-c];
            for (let d = G; d < u.length; d++) {
                let f = u[d];
                f[gt] === f[Q] && $u(f[m], f, l, o);
            }
            if (u[ln] !== null) {
                let d = u[ln];
                for (let f = 0; f < d.length; f++) {
                    let p = d[f];
                    $u(p[m], p, l, o);
                }
            }
        }
    }
} return o; }
function If(e, t) { return e[tt].queries[t].queryList; }
function yE(e, t, n) { let o = new Rs((n & 4) === 4); return Sh(e, t, o, o.destroy), (t[tt] ??= new Vu).queries.push(new ju(o)) - 1; }
function EE(e, t, n) { let o = R(); return o.firstCreatePass && (DE(o, new Ws(e, t, n), -1), (t & 2) === 2 && (o.staticViewQueries = !0)), yE(o, g(), t); }
function IE(e, t, n, o) { let r = R(); if (r.firstCreatePass) {
    let i = _();
    DE(r, new Ws(t, n, o), i.index), uR(r, e), (n & 2) === 2 && (r.staticContentQueries = !0);
} return yE(r, g(), n); }
function lR(e) { return e.split(",").map(t => t.trim()); }
function DE(e, t, n) { e.queries === null && (e.queries = new Hu), e.queries.track(new Bu(t, n)); }
function uR(e, t) { let n = e.contentQueries || (e.contentQueries = []), o = n.length ? n[n.length - 1] : -1; t !== o && n.push(e.queries.length - 1, t); }
function Df(e, t) { return e.queries.getByIndex(t); }
function TE(e, t) { let n = e[m], o = Df(n, t); return o.crossesNgTemplate ? $u(n, e, t, []) : vE(n, e, o, t); }
function Tf(e, t, n) { let o, r = _i(() => { o._dirtyCounter(); let i = dR(o, e); if (t && i === void 0)
    throw new T(-951, !1); return i; }); return o = r[ae], o._dirtyCounter = Ut(0), o._flatValue = void 0, r; }
function Cf(e) { return Tf(!0, !1, e); }
function Nf(e) { return Tf(!0, !0, e); }
function Mf(e) { return Tf(!1, !1, e); }
function CE(e, t) { let n = e[ae]; n._lView = g(), n._queryIndex = t, n._queryList = If(n._lView, t), n._queryList.onDirty(() => n._dirtyCounter.update(o => o + 1)); }
function dR(e, t) { let n = e._lView, o = e._queryIndex; if (n === void 0 || o === void 0 || n[N] & 4)
    return t ? void 0 : L; let r = If(n, o), i = TE(n, o); return r.reset(i, _m), t ? r.first : r._changesDetected || e._flatValue === void 0 ? e._flatValue = r.toArray() : e._flatValue; }
function NE(e) { let t = [], n = new Map; function o(r) { let i = n.get(r); if (!i) {
    let s = e(r);
    n.set(r, i = s.then(a => gR(r, a)));
} return i; } return mo.forEach((r, i) => { let s = []; r.templateUrl && s.push(o(r.templateUrl).then(l => { r.template = l; })); let a = typeof r.styles == "string" ? [r.styles] : r.styles || []; if (r.styles = a, r.styleUrl && r.styleUrls?.length)
    throw new Error("@Component cannot define both `styleUrl` and `styleUrls`. Use `styleUrl` if the component has one stylesheet, or `styleUrls` if it has multiple"); if (r.styleUrls?.length) {
    let l = r.styles.length, u = r.styleUrls;
    r.styleUrls.forEach((d, f) => { a.push(""), s.push(o(d).then(p => { a[l + f] = p, u.splice(u.indexOf(d), 1), u.length == 0 && (r.styleUrls = void 0); })); });
}
else
    r.styleUrl && s.push(o(r.styleUrl).then(l => { a.push(l), r.styleUrl = void 0; })); let c = Promise.all(s).then(() => mR(i)); t.push(c); }), wE(), Promise.all(t).then(() => { }); }
var mo = new Map, $r = new Set;
function fR(e, t) { ME(t) && (mo.set(e, t), $r.add(e)); }
function pR(e) { return $r.has(e); }
function ME(e) { return !!(e.templateUrl && !e.hasOwnProperty("template") || e.styleUrls && e.styleUrls.length || e.styleUrl); }
function wE() { let e = mo; return mo = new Map, e; }
function hR(e) { $r.clear(), e.forEach((t, n) => $r.add(n)), mo = e; }
function _E() { return mo.size === 0; }
function gR(e, t) { return typeof t == "string" ? t : t.status !== void 0 && t.status !== 200 ? Promise.reject(new T(918, !1)) : t.text(); }
function mR(e) { $r.delete(e); }
var Uu = new Map, SE = !0;
function vR(e, t, n) { if (t && t !== n && SE)
    throw new Error(`Duplicate module registered for ${e} - ${$e(t)} vs ${$e(t.name)}`); }
function wf(e, t) { let n = Uu.get(t) || null; vR(t, n, e), Uu.set(t, e); }
function _f(e) { return Uu.get(e); }
function yR(e) { SE = !e; }
var vo = class {
}, bE = class {
};
function RE(e, t) { return new yo(e, t ?? null, []); }
var ER = RE, yo = class extends vo {
    ngModuleType;
    _parent;
    _bootstrapComponents = [];
    _r3Injector;
    instance;
    destroyCbs = [];
    componentFactoryResolver = new Gs(this);
    constructor(t, n, o, r = !0) { super(), this.ngModuleType = t, this._parent = n; let i = rn(t); this._bootstrapComponents = eo(i.bootstrap), this._r3Injector = Al(t, n, [{ provide: vo, useValue: this }, { provide: li, useValue: this.componentFactoryResolver }, ...o], $e(t), new Set(["environment"])), r && this.resolveInjectorInitializers(); }
    resolveInjectorInitializers() { this._r3Injector.resolveInjectorInitializers(), this.instance = this._r3Injector.get(this.ngModuleType); }
    get injector() { return this._r3Injector; }
    destroy() { let t = this._r3Injector; !t.destroyed && t.destroy(), this.destroyCbs.forEach(n => n()), this.destroyCbs = null; }
    onDestroy(t) { this.destroyCbs.push(t); }
}, Eo = class extends bE {
    moduleType;
    constructor(t) { super(), this.moduleType = t; }
    create(t) { return new yo(this.moduleType, t, []); }
};
function AE(e, t, n) { return new yo(e, t, n, !1); }
var Ur = class extends vo {
    injector;
    componentFactoryResolver = new Gs(this);
    instance = null;
    constructor(t) { super(); let n = new tn([...t.providers, { provide: vo, useValue: this }, { provide: li, useValue: this.componentFactoryResolver }], t.parent || Vn(), t.debugName, new Set(["environment"])); this.injector = n, t.runEnvironmentInitializers && n.resolveInjectorInitializers(); }
    destroy() { this.injector.destroy(); }
    onDestroy(t) { this.injector.onDestroy(t); }
};
function Sf(e, t, n = null) { return new Ur({ providers: e, parent: t, debugName: n, runEnvironmentInitializers: !0 }).injector; }
var IR = (() => { class e {
    _injector;
    cachedInjectors = new Map;
    constructor(n) { this._injector = n; }
    getOrCreateStandaloneInjector(n) { if (!n.standalone)
        return null; if (!this.cachedInjectors.has(n)) {
        let o = Hi(!1, n.type), r = o.length > 0 ? Sf([o], this._injector, `Standalone[${n.type.name}]`) : null;
        this.cachedInjectors.set(n, r);
    } return this.cachedInjectors.get(n); }
    ngOnDestroy() { try {
        for (let n of this.cachedInjectors.values())
            n !== null && n.destroy();
    }
    finally {
        this.cachedInjectors.clear();
    } }
    static \u0275prov = j({ token: e, providedIn: "environment", factory: () => new e(fe(Se)) });
} return e; })();
function xE(e) { return ut(() => { let t = LE(e), n = Ce(W({}, t), { decls: e.decls, vars: e.vars, template: e.template, consts: e.consts || null, ngContentSelectors: e.ngContentSelectors, onPush: e.changeDetection === ia.OnPush, directiveDefs: null, pipeDefs: null, dependencies: t.standalone && e.dependencies || null, getStandaloneInjector: t.standalone ? r => r.get(IR).getOrCreateStandaloneInjector(n) : null, getExternalStyles: null, signals: e.signals ?? !1, data: e.data || {}, encapsulation: e.encapsulation || Nt.Emulated, styles: e.styles || L, _: null, schemas: e.schemas || null, tView: null, id: "" }); t.standalone && ne("NgStandalone"), FE(n); let o = e.dependencies; return n.directiveDefs = zs(o, OE), n.pipeDefs = zs(o, Ge), n.id = NR(n), n; }); }
function OE(e) { return z(e) || Ae(e); }
function bf(e) { return ut(() => ({ type: e.type, bootstrap: e.bootstrap || L, declarations: e.declarations || L, imports: e.imports || L, exports: e.exports || L, transitiveCompileScopes: null, schemas: e.schemas || null, id: e.id || null })); }
function DR(e, t) { if (e == null)
    return Le; let n = {}; for (let o in e)
    if (e.hasOwnProperty(o)) {
        let r = e[o], i, s, a, c;
        Array.isArray(r) ? (a = r[0], i = r[1], s = r[2] ?? i, c = r[3] || null) : (i = r, s = r, a = Ta.None, c = null), n[i] = [o, a, c], t[i] = s;
    } return n; }
function TR(e) { if (e == null)
    return Le; let t = {}; for (let n in e)
    e.hasOwnProperty(n) && (t[e[n]] = n); return t; }
function kE(e) { return ut(() => { let t = LE(e); return FE(t), t; }); }
function PE(e) { return { type: e.type, name: e.name, factory: null, pure: e.pure !== !1, standalone: e.standalone ?? !0, onDestroy: e.type.prototype.ngOnDestroy || null }; }
function LE(e) { let t = {}; return { type: e.type, providersResolver: null, factory: null, hostBindings: e.hostBindings || null, hostVars: e.hostVars || 0, hostAttrs: e.hostAttrs || null, contentQueries: e.contentQueries || null, declaredInputs: t, inputConfig: e.inputs || Le, exportAs: e.exportAs || null, standalone: e.standalone ?? !0, signals: e.signals === !0, selectors: e.selectors || L, viewQuery: e.viewQuery || null, features: e.features || null, setInput: null, resolveHostDirectives: null, hostDirectives: null, inputs: DR(e.inputs, t), outputs: TR(e.outputs), debugInfo: null }; }
function FE(e) { e.features?.forEach(t => t(e)); }
function zs(e, t) { return e ? () => { let n = typeof e == "function" ? e() : e, o = []; for (let r of n) {
    let i = t(r);
    i !== null && o.push(i);
} return o; } : null; }
var CR = new Map;
function NR(e) { let t = 0, n = typeof e.consts == "function" ? "" : e.consts, o = [e.selectors, e.ngContentSelectors, e.hostVars, e.hostAttrs, n, e.vars, e.decls, e.encapsulation, e.standalone, e.signals, e.exportAs, JSON.stringify(e.inputs), JSON.stringify(e.outputs), Object.getOwnPropertyNames(e.type.prototype), !!e.contentQueries, !!e.viewQuery]; for (let i of o.join("|"))
    t = Math.imul(31, t) + i.charCodeAt(0) << 0; return t += 2147483648, "c" + t; }
function jE(e) { return Object.getPrototypeOf(e.prototype).constructor; }
function Rf(e) { let t = jE(e.type), n = !0, o = [e]; for (; t;) {
    let r;
    if (we(e))
        r = t.\u0275cmp || t.\u0275dir;
    else {
        if (t.\u0275cmp)
            throw new T(903, !1);
        r = t.\u0275dir;
    }
    if (r) {
        if (n) {
            o.push(r);
            let s = e;
            s.inputs = Yl(e.inputs), s.declaredInputs = Yl(e.declaredInputs), s.outputs = Yl(e.outputs);
            let a = r.hostBindings;
            a && bR(e, a);
            let c = r.viewQuery, l = r.contentQueries;
            if (c && _R(e, c), l && SR(e, l), MR(e, r), ph(e.outputs, r.outputs), we(r) && r.data.animation) {
                let u = e.data;
                u.animation = (u.animation || []).concat(r.data.animation);
            }
        }
        let i = r.features;
        if (i)
            for (let s = 0; s < i.length; s++) {
                let a = i[s];
                a && a.ngInherit && a(e), a === Rf && (n = !1);
            }
    }
    t = Object.getPrototypeOf(t);
} wR(o); }
function MR(e, t) { for (let n in t.inputs) {
    if (!t.inputs.hasOwnProperty(n) || e.inputs.hasOwnProperty(n))
        continue;
    let o = t.inputs[n];
    o !== void 0 && (e.inputs[n] = o, e.declaredInputs[n] = t.declaredInputs[n]);
} }
function wR(e) { let t = 0, n = null; for (let o = e.length - 1; o >= 0; o--) {
    let r = e[o];
    r.hostVars = t += r.hostVars, r.hostAttrs = fo(r.hostAttrs, n = fo(n, r.hostAttrs));
} }
function Yl(e) { return e === Le ? {} : e === L ? [] : e; }
function _R(e, t) { let n = e.viewQuery; n ? e.viewQuery = (o, r) => { t(o, r), n(o, r); } : e.viewQuery = t; }
function SR(e, t) { let n = e.contentQueries; n ? e.contentQueries = (o, r, i) => { t(o, r, i), n(o, r, i); } : e.contentQueries = t; }
function bR(e, t) { let n = e.hostBindings; n ? e.hostBindings = (o, r) => { t(o, r), n(o, r); } : e.hostBindings = t; }
var RR = ["providersResolver"], AR = ["template", "decls", "consts", "vars", "onPush", "ngContentSelectors", "styles", "encapsulation", "schemas"];
function VE(e) { let t = jE(e.type), n; we(e) ? n = t.\u0275cmp : n = t.\u0275dir; let o = e; for (let r of RR)
    o[r] = n[r]; if (we(n))
    for (let r of AR)
        o[r] = n[r]; }
function HE(e) { let t = n => { let o = Array.isArray(e); n.hostDirectives === null ? (n.resolveHostDirectives = xR, n.hostDirectives = o ? e.map(Gu) : [e]) : o ? n.hostDirectives.unshift(...e.map(Gu)) : n.hostDirectives.unshift(e); }; return t.ngInherit = !0, t; }
function xR(e) { let t = [], n = !1, o = null, r = null; for (let i = 0; i < e.length; i++) {
    let s = e[i];
    if (s.hostDirectives !== null) {
        let a = t.length;
        o ??= new Map, r ??= new Map, BE(s, t, o), r.set(s, [a, t.length - 1]);
    }
    i === 0 && we(s) && (n = !0, t.push(s));
} for (let i = n ? 1 : 0; i < e.length; i++)
    t.push(e[i]); return [t, o, r]; }
function BE(e, t, n) { if (e.hostDirectives !== null)
    for (let o of e.hostDirectives)
        if (typeof o == "function") {
            let r = o();
            for (let i of r)
                Ng(Gu(i), t, n);
        }
        else
            Ng(o, t, n); }
function Ng(e, t, n) { let o = Ae(e.directive); OR(o.declaredInputs, e.inputs), BE(o, t, n), n.set(o, e), t.push(o); }
function Gu(e) { return typeof e == "function" ? { directive: O(e), inputs: Le, outputs: Le } : { directive: O(e.directive), inputs: Mg(e.inputs), outputs: Mg(e.outputs) }; }
function Mg(e) { if (e === void 0 || e.length === 0)
    return Le; let t = {}; for (let n = 0; n < e.length; n += 2)
    t[e[n]] = e[n + 1]; return t; }
function OR(e, t) { for (let n in t)
    if (t.hasOwnProperty(n)) {
        let o = t[n], r = e[n];
        e[o] = r;
    } }
function $E(e, t, n, o, r, i, s, a) { if (n.firstCreatePass) {
    e.mergedAttrs = fo(e.mergedAttrs, e.attrs);
    let u = e.tView = Wd(2, e, r, i, s, n.directiveRegistry, n.pipeRegistry, null, n.schemas, n.consts, null);
    n.queries !== null && (n.queries.template(n, e), u.queries = n.queries.embeddedTView(e));
} a && (e.flags |= a), rt(e, !1); let c = UE(n, t, e, o); gr() && rf(n, t, c, e), Ve(c, t); let l = Ny(c, t, c, e); t[o + I] = l, Qd(t, l), hE(l, e, t); }
function kR(e, t, n, o, r, i, s, a, c, l, u) { let d = n + I, f; return t.firstCreatePass ? (f = bn(t, d, 4, s || null, a || null), Zi() && tE(t, e, f, he(t.consts, l), lf), dm(t, f)) : f = t.data[d], $E(f, e, t, n, o, r, i, c), Bn(f) && ba(t, e, f), l != null && Lo(e, f, u), f; }
function Cn(e, t, n, o, r, i, s, a, c, l, u) { let d = n + I, f; if (t.firstCreatePass) {
    if (f = bn(t, d, 4, s || null, a || null), l != null) {
        let p = he(t.consts, l);
        f.localNames = [];
        for (let h = 0; h < p.length; h += 2)
            f.localNames.push(p[h], -1);
    }
}
else
    f = t.data[d]; return $E(f, e, t, n, o, r, i, c), l != null && Lo(e, f, u), f; }
function Af(e, t, n, o, r, i, s, a) { let c = g(), l = R(), u = he(l.consts, i); return kR(c, l, e, t, n, o, r, u, void 0, s, a), Af; }
function xf(e, t, n, o, r, i, s, a) { let c = g(), l = R(), u = he(l.consts, i); return Cn(c, l, e, t, n, o, r, u, void 0, s, a), xf; }
var UE = GE;
function GE(e, t, n, o) { return Qe(!0), t[w].createComment(""); }
function PR(e, t, n, o) { let r = !va(t, n); Qe(r); let i = t[ue]?.data[aa]?.[o] ?? null; if (i !== null && n.tView !== null && n.tView.ssrId === null && (n.tView.ssrId = i), r)
    return GE(e, t); let s = t[ue], a = ci(s, e, t, n); ga(s, o, a); let c = xd(s, o); return ja(c, a); }
function qE() { UE = PR; }
var re = (function (e) { return e[e.NOT_STARTED = 0] = "NOT_STARTED", e[e.IN_PROGRESS = 1] = "IN_PROGRESS", e[e.COMPLETE = 2] = "COMPLETE", e[e.FAILED = 3] = "FAILED", e; })(re || {}), wg = 0, LR = 1, Z = (function (e) { return e[e.Placeholder = 0] = "Placeholder", e[e.Loading = 1] = "Loading", e[e.Complete = 2] = "Complete", e[e.Error = 3] = "Error", e; })(Z || {}), Gr = (function (e) { return e[e.Initial = -1] = "Initial", e; })(Gr || {}), ao = 0, xt = 1, Ir = 2, ls = 3, FR = 4, jR = 5, Wa = 6, VR = 7, co = 8, HR = 9, Of = (function (e) { return e[e.Manual = 0] = "Manual", e[e.Playthrough = 1] = "Playthrough", e; })(Of || {});
function di(e, t, n) { let o = zE(e); t[o] === null && (t[o] = []), t[o].push(n); }
function Is(e, t) { let n = zE(e), o = t[n]; if (o !== null) {
    for (let r of o)
        r();
    t[n] = null;
} }
function WE(e) { Is(1, e), Is(0, e), Is(2, e); }
function zE(e) { let t = FR; return e === 1 ? t = jR : e === 2 && (t = HR), t; }
function fi(e) { return e + 1; }
function De(e, t) { let n = e[m], o = fi(t.index); return e[o]; }
function BR(e, t, n) { let o = e[m], r = fi(t); e[r] = n; }
function de(e, t) { let n = fi(t.index); return e.data[n]; }
function $R(e, t, n) { let o = fi(t); e.data[o] = n; }
function UR(e, t, n) { let o = t[m], r = de(o, n); switch (e) {
    case Z.Complete: return r.primaryTmplIndex;
    case Z.Loading: return r.loadingTmplIndex;
    case Z.Error: return r.errorTmplIndex;
    case Z.Placeholder: return r.placeholderTmplIndex;
    default: return null;
} }
function qu(e, t) { return t === Z.Placeholder ? e.placeholderBlockConfig?.[wg] ?? null : t === Z.Loading ? e.loadingBlockConfig?.[wg] ?? null : null; }
function QE(e) { return e.loadingBlockConfig?.[LR] ?? null; }
function _g(e, t) { if (!e || e.length === 0)
    return t; let n = new Set(e); for (let o of t)
    n.add(o); return e.length === n.size ? e : Array.from(n); }
function GR(e, t) { let n = t.primaryTmplIndex + I; return yt(e, n); }
function ZE(e) { return e !== null && typeof e == "object" && typeof e.primaryTmplIndex == "number"; }
function YE(e, t) { let n = null, o = fi(t.index); return I < o && o < e.bindingStartIndex && (n = de(e, t)), !!n && ZE(n); }
function kf(e, t, n) { let o = n.get(q); return vw(e, () => o.run(t), () => o.runOutsideAngular(() => mw())); }
function qR(e, t, n) { return n == null ? e : n >= 0 ? ll(n, e) : e[t.index][G] ?? null; }
function WR(e, t) { return un(I + t, e); }
function Bo(e, t, n, o, r, i, s) { let a = e[k], c = a.get(q), l; function u() { if (ot(e)) {
    l.destroy();
    return;
} let d = De(e, t), f = d[xt]; if (f !== Gr.Initial && f !== Z.Placeholder) {
    l.destroy();
    return;
} let p = qR(e, t, o); if (!p || (l.destroy(), ot(p)))
    return; let h = WR(p, n), v = r(h, () => { c.run(() => { e !== p && Qi(p, v), i(); }); }, a); e !== p && fr(p, v), di(s, d, v); } l = Jv({ read: u }, { injector: a }); }
function za(e, t) { let n = t.get(ZR), o = () => n.remove(e); return n.add(e), o; }
var zR = () => typeof requestIdleCallback < "u" ? requestIdleCallback : setTimeout, QR = () => typeof requestIdleCallback < "u" ? cancelIdleCallback : clearTimeout, ZR = (() => { class e {
    executingCallbacks = !1;
    idleId = null;
    current = new Set;
    deferred = new Set;
    ngZone = E(q);
    requestIdleCallbackFn = zR().bind(globalThis);
    cancelIdleCallbackFn = QR().bind(globalThis);
    add(n) { (this.executingCallbacks ? this.deferred : this.current).add(n), this.idleId === null && this.scheduleIdleCallback(); }
    remove(n) { let { current: o, deferred: r } = this; o.delete(n), r.delete(n), o.size === 0 && r.size === 0 && this.cancelIdleCallback(); }
    scheduleIdleCallback() { let n = () => { this.cancelIdleCallback(), this.executingCallbacks = !0; for (let o of this.current)
        o(); if (this.current.clear(), this.executingCallbacks = !1, this.deferred.size > 0) {
        for (let o of this.deferred)
            this.current.add(o);
        this.deferred.clear(), this.scheduleIdleCallback();
    } }; this.idleId = this.requestIdleCallbackFn(() => this.ngZone.run(n)); }
    cancelIdleCallback() { this.idleId !== null && (this.cancelIdleCallbackFn(this.idleId), this.idleId = null); }
    ngOnDestroy() { this.cancelIdleCallback(), this.current.clear(), this.deferred.clear(); }
    static \u0275prov = j({ token: e, providedIn: "root", factory: () => new e });
} return e; })();
function Qa(e) { return (t, n) => KE(e, t, n); }
function KE(e, t, n) { let o = n.get(JE), r = n.get(q), i = () => o.remove(t); return o.add(e, t, r), i; }
var JE = (() => { class e {
    executingCallbacks = !1;
    timeoutId = null;
    invokeTimerAt = null;
    current = [];
    deferred = [];
    add(n, o, r) { let i = this.executingCallbacks ? this.deferred : this.current; this.addToQueue(i, Date.now() + n, o), this.scheduleTimer(r); }
    remove(n) { let { current: o, deferred: r } = this; this.removeFromQueue(o, n) === -1 && this.removeFromQueue(r, n), o.length === 0 && r.length === 0 && this.clearTimeout(); }
    addToQueue(n, o, r) { let i = n.length; for (let s = 0; s < n.length; s += 2)
        if (n[s] > o) {
            i = s;
            break;
        } Yc(n, i, o, r); }
    removeFromQueue(n, o) { let r = -1; for (let i = 0; i < n.length; i += 2)
        if (n[i + 1] === o) {
            r = i;
            break;
        } return r > -1 && Zc(n, r, 2), r; }
    scheduleTimer(n) { let o = () => { this.clearTimeout(), this.executingCallbacks = !0; let i = [...this.current], s = Date.now(); for (let c = 0; c < i.length; c += 2) {
        let l = i[c], u = i[c + 1];
        if (l <= s)
            u();
        else
            break;
    } let a = -1; for (let c = 0; c < this.current.length && this.current[c] <= s; c += 2)
        a = c + 1; if (a >= 0 && Zc(this.current, 0, a + 1), this.executingCallbacks = !1, this.deferred.length > 0) {
        for (let c = 0; c < this.deferred.length; c += 2) {
            let l = this.deferred[c], u = this.deferred[c + 1];
            this.addToQueue(this.current, l, u);
        }
        this.deferred.length = 0;
    } this.scheduleTimer(n); }; if (this.current.length > 0) {
        let i = Date.now(), s = this.current[0];
        if (this.timeoutId === null || this.invokeTimerAt && this.invokeTimerAt - s > 16) {
            this.clearTimeout();
            let a = Math.max(s - i, 16);
            this.invokeTimerAt = s, this.timeoutId = n.runOutsideAngular(() => setTimeout(() => n.run(o), a));
        }
    } }
    clearTimeout() { this.timeoutId !== null && (clearTimeout(this.timeoutId), this.timeoutId = null); }
    ngOnDestroy() { this.clearTimeout(), this.current.length = 0, this.deferred.length = 0; }
    static \u0275prov = j({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), YR = (() => { class e {
    cachedInjectors = new Map;
    getOrCreateInjector(n, o, r, i) { if (!this.cachedInjectors.has(n)) {
        let s = r.length > 0 ? Sf(r, o, i) : null;
        this.cachedInjectors.set(n, s);
    } return this.cachedInjectors.get(n); }
    ngOnDestroy() { try {
        for (let n of this.cachedInjectors.values())
            n !== null && n.destroy();
    }
    finally {
        this.cachedInjectors.clear();
    } }
    static \u0275prov = j({ token: e, providedIn: "environment", factory: () => new e });
} return e; })(), KR = new C("DEFER_BLOCK_DEPENDENCY_INTERCEPTOR"), XE = new C("");
function Kl(e, t, n) { return e.get(YR).getOrCreateInjector(t, e, n, ""); }
function JR(e, t, n) { if (e instanceof so) {
    let r = e.injector, i = e.parentInjector, s = Kl(i, t, n);
    return new so(r, s);
} let o = e.get(Se); if (o !== e) {
    let r = Kl(o, t, n);
    return new so(e, r);
} return Kl(e, t, n); }
function Tt(e, t, n, o = !1) { let r = n[Q], i = r[m]; if (ot(r))
    return; let s = De(r, t), a = s[xt], c = s[VR]; if (!(c !== null && e < c) && bg(a, e) && bg(s[ao] ?? -1, e)) {
    let l = de(i, t), d = !o && (typeof ngServerMode > "u" || !ngServerMode) && (QE(l) !== null || qu(l, Z.Loading) !== null || qu(l, Z.Placeholder)) ? Wu : eI;
    try {
        d(e, s, n, t, r);
    }
    catch (f) {
        uf(r, f);
    }
} }
function XR(e, t) { let n = e[Oe]?.findIndex(r => r.data[Xr] === t[xt]) ?? -1; return { dehydratedView: n > -1 ? e[Oe][n] : null, dehydratedViewIx: n }; }
function eI(e, t, n, o, r) { V(20); let i = UR(e, r, o); if (i !== null) {
    t[xt] = e;
    let s = r[m], a = i + I, c = yt(s, a), l = 0;
    df(n, l);
    let u;
    if (e === Z.Complete) {
        let h = de(s, o), v = h.providers;
        v && v.length > 0 && (u = JR(r[k], h, v));
    }
    let { dehydratedView: d, dehydratedViewIx: f } = XR(n, t), p = Fo(r, c, null, { injector: u, dehydratedView: d });
    if (jo(n, p, l, Dn(c, d)), ai(p, 2), f > -1 && n[Oe]?.splice(f, 1), (e === Z.Complete || e === Z.Error) && Array.isArray(t[co])) {
        for (let h of t[co])
            h();
        t[co] = null;
    }
} V(21); }
function eA(e, t, n, o, r) { let i = Date.now(), s = r[m], a = de(s, o); if (t[Ir] === null || t[Ir] <= i) {
    t[Ir] = null;
    let c = QE(a), l = t[ls] !== null;
    if (e === Z.Loading && c !== null && !l) {
        t[ao] = e;
        let u = Sg(c, t, o, n, r);
        t[ls] = u;
    }
    else {
        e > Z.Loading && l && (t[ls](), t[ls] = null, t[ao] = null), eI(e, t, n, o, r);
        let u = qu(a, e);
        u !== null && (t[Ir] = i + u, Sg(u, t, o, n, r));
    }
}
else
    t[ao] = e; }
function Sg(e, t, n, o, r) { return KE(e, () => { let s = t[ao]; t[Ir] = null, t[ao] = null, s !== null && Tt(s, n, o); }, r[k]); }
function bg(e, t) { return e < t; }
function $o(e, t) { let n = e[t.index]; Tt(Z.Placeholder, t, n); }
function Rg(e, t, n) { e.loadingPromise.then(() => { e.loadingState === re.COMPLETE ? Tt(Z.Complete, t, n) : e.loadingState === re.FAILED && Tt(Z.Error, t, n); }); }
var Wu = null;
function tI(e, t, n, o) { let r = e.consts; n != null && (t.placeholderBlockConfig = he(r, n)), o != null && (t.loadingBlockConfig = he(r, o)), Wu === null && (Wu = eA); }
var Ds = "__ngAsyncComponentMetadataFn__";
function tA(e) { return e[Ds] ?? null; }
function nI(e, t, n) { let o = e; return o[Ds] = () => Promise.all(t()).then(r => (n(...r), o[Ds] = null, r)), o[Ds]; }
function Pf(e, t, n, o) { return ut(() => { let r = e; t !== null && (r.hasOwnProperty("decorators") && r.decorators !== void 0 ? r.decorators.push(...t) : r.decorators = t), n !== null && (r.ctorParameters = n), o !== null && (r.hasOwnProperty("propDecorators") && r.propDecorators !== void 0 ? r.propDecorators = W(W({}, r.propDecorators), o) : r.propDecorators = o); }); }
var nA = (() => { class e {
    log(n) { console.log(n); }
    warn(n) { console.warn(n); }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = j({ token: e, factory: e.\u0275fac, providedIn: "platform" });
} return e; })();
function Ts(e, t) { let n = e[m]; for (let o = I; o < n.bindingStartIndex; o++)
    if (K(e[o])) {
        let r = e[o];
        if (!(o === n.bindingStartIndex - 1)) {
            let s = n.data[o], a = de(n, s);
            if (ZE(a)) {
                t.push({ lContainer: r, lView: e, tNode: s, tDetails: a });
                continue;
            }
        }
        ee(r[$]) && Ts(r[$], t);
        for (let s = G; s < r.length; s++)
            Ts(r[s], t);
    }
    else
        ee(e[o]) && Ts(e[o], t); }
function oA() { return ne("Chrome DevTools profiling"), () => { }; }
function rA(e) { let t = _t(), n = e.get(St), o = Bm(t, n), r = {}; for (let [i, s] of Object.entries(o))
    Iw(i) || (r[i] = s); return r; }
var Ag = "ng";
function iA(e, t) { sA(e, t); }
function sA(e, t) { if (typeof COMPILED > "u" || !COMPILED) {
    let n = be;
    n[Ag] ??= {}, n[Ag][e] = t;
} }
var oI = new C(""), rI = new C(""), aA = (() => { class e {
    _ngZone;
    registry;
    _isZoneStable = !0;
    _callbacks = [];
    _taskTrackingZone = null;
    _destroyRef;
    constructor(n, o, r) { this._ngZone = n, this.registry = o, $i() && (this._destroyRef = E(je, { optional: !0 }) ?? void 0), Lf || (sI(r), r.addToWindow(o)), this._watchAngularEvents(), n.run(() => { this._taskTrackingZone = typeof Zone > "u" ? null : Zone.current.get("TaskTrackingZone"); }); }
    _watchAngularEvents() { let n = this._ngZone.onUnstable.subscribe({ next: () => { this._isZoneStable = !1; } }), o = this._ngZone.runOutsideAngular(() => this._ngZone.onStable.subscribe({ next: () => { q.assertNotInAngularZone(), queueMicrotask(() => { this._isZoneStable = !0, this._runCallbacksIfReady(); }); } })); this._destroyRef?.onDestroy(() => { n.unsubscribe(), o.unsubscribe(); }); }
    isStable() { return this._isZoneStable && !this._ngZone.hasPendingMacrotasks; }
    _runCallbacksIfReady() { if (this.isStable())
        queueMicrotask(() => { for (; this._callbacks.length !== 0;) {
            let n = this._callbacks.pop();
            clearTimeout(n.timeoutId), n.doneCb();
        } });
    else {
        let n = this.getPendingTasks();
        this._callbacks = this._callbacks.filter(o => o.updateCb && o.updateCb(n) ? (clearTimeout(o.timeoutId), !1) : !0);
    } }
    getPendingTasks() { return this._taskTrackingZone ? this._taskTrackingZone.macroTasks.map(n => ({ source: n.source, creationLocation: n.creationLocation, data: n.data })) : []; }
    addCallback(n, o, r) { let i = -1; o && o > 0 && (i = setTimeout(() => { this._callbacks = this._callbacks.filter(s => s.timeoutId !== i), n(); }, o)), this._callbacks.push({ doneCb: n, timeoutId: i, updateCb: r }); }
    whenStable(n, o, r) { if (r && !this._taskTrackingZone)
        throw new Error('Task tracking zone is required when passing an update callback to whenStable(). Is "zone.js/plugins/task-tracking" loaded?'); this.addCallback(n, o, r), this._runCallbacksIfReady(); }
    registerApplication(n) { this.registry.registerApplication(n, this); }
    unregisterApplication(n) { this.registry.unregisterApplication(n); }
    findProviders(n, o, r) { return []; }
    static \u0275fac = function (o) { return new (o || e)(fe(q), fe(iI), fe(rI)); };
    static \u0275prov = j({ token: e, factory: e.\u0275fac });
} return e; })(), iI = (() => { class e {
    _applications = new Map;
    registerApplication(n, o) { this._applications.set(n, o); }
    unregisterApplication(n) { this._applications.delete(n); }
    unregisterAllApplications() { this._applications.clear(); }
    getTestability(n) { return this._applications.get(n) || null; }
    getAllTestabilities() { return Array.from(this._applications.values()); }
    getAllRootElements() { return Array.from(this._applications.keys()); }
    findTestabilityInTree(n, o = !0) { return Lf?.findTestabilityInTree(this, n, o) ?? null; }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = j({ token: e, factory: e.\u0275fac, providedIn: "platform" });
} return e; })();
function sI(e) { Lf = e; }
var Lf;
function Ff(e) { return !!e && typeof e.then == "function"; }
function aI(e) { return !!e && typeof e.subscribe == "function"; }
var jf = new C("");
function cA(e) { return qe([{ provide: jf, multi: !0, useValue: e }]); }
var Vf = (() => { class e {
    resolve;
    reject;
    initialized = !1;
    done = !1;
    donePromise = new Promise((n, o) => { this.resolve = n, this.reject = o; });
    appInits = E(jf, { optional: !0 }) ?? [];
    injector = E(ce);
    constructor() { }
    runInitializers() { if (this.initialized)
        return; let n = []; for (let r of this.appInits) {
        let i = Bi(this.injector, r);
        if (Ff(i))
            n.push(i);
        else if (aI(i)) {
            let s = new Promise((a, c) => { i.subscribe({ complete: a, error: c }); });
            n.push(s);
        }
    } let o = () => { this.done = !0, this.resolve(); }; Promise.all(n).then(() => { o(); }).catch(r => { this.reject(r); }), n.length === 0 && o(), this.initialized = !0; }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = j({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })(), pi = new C("");
function Hf() { oh(() => { let e = ""; throw new T(600, e); }); }
function cI(e) { return e.isBoundToModule; }
var zu = class {
    name;
    token;
    constructor(t, n) { this.name = t, this.token = n; }
}, lA = 10;
function Bf(e, t) { return Array.isArray(t) ? t.reduce(Bf, e) : W(W({}, e), t); }
var Ye = (() => { class e {
    _runningTick = !1;
    _destroyed = !1;
    _destroyListeners = [];
    _views = [];
    internalErrorHandler = E(ct);
    afterRenderManager = E(Na);
    zonelessEnabled = E(Wn);
    rootEffectScheduler = E(vr);
    dirtyFlags = 0;
    tracingSnapshot = null;
    allTestViews = new Set;
    autoDetectTestViews = new Set;
    includeAllTestViews = !1;
    afterTick = new fd;
    get allViews() { return [...(this.includeAllTestViews ? this.allTestViews : this.autoDetectTestViews).keys(), ...this._views]; }
    get destroyed() { return this._destroyed; }
    componentTypes = [];
    components = [];
    internalPendingTask = E(Et);
    get isStable() { return this.internalPendingTask.hasPendingTasksObservable.pipe(iM(n => !n)); }
    constructor() { E(Po, { optional: !0 }); }
    whenStable() { let n; return new Promise(o => { n = this.isStable.subscribe({ next: r => { r && o(); } }); }).finally(() => { n.unsubscribe(); }); }
    _injector = E(Se);
    _rendererFactory = null;
    get injector() { return this._injector; }
    bootstrap(n, o) { return this.bootstrapImpl(n, o); }
    bootstrapImpl(n, o, r = ce.NULL) { return this._injector.get(q).run(() => { V(10); let s = n instanceof $a; if (!this._injector.get(Vf).done) {
        let h = "";
        throw new T(405, h);
    } let c; s ? c = n : c = this._injector.get(li).resolveComponentFactory(n), this.componentTypes.push(c.componentType); let l = cI(c) ? void 0 : this._injector.get(vo), u = o || c.selector, d = c.create(r, [], u, l), f = d.location.nativeElement, p = d.injector.get(oI, null); return p?.registerApplication(f), d.onDestroy(() => { this.detachView(d.hostView), Nr(this.components, d), p?.unregisterApplication(f); }), this._loadComponent(d), V(11, d), d; }); }
    tick() { this.zonelessEnabled || (this.dirtyFlags |= 1), this._tick(); }
    _tick() { V(12), this.tracingSnapshot !== null ? this.tracingSnapshot.run(Ca.CHANGE_DETECTION, this.tickImpl) : this.tickImpl(); }
    tickImpl = () => { if (this._runningTick)
        throw new T(101, !1); let n = A(null); try {
        this._runningTick = !0, this.synchronize();
    }
    finally {
        this._runningTick = !1, this.tracingSnapshot?.dispose(), this.tracingSnapshot = null, A(n), this.afterTick.next(), V(13);
    } };
    synchronize() { this._rendererFactory === null && !this._injector.destroyed && (this._rendererFactory = this._injector.get(Hr, null, { optional: !0 })); let n = 0; for (; this.dirtyFlags !== 0 && n++ < lA;)
        V(14), this.synchronizeOnce(), V(15); }
    synchronizeOnce() { this.dirtyFlags & 16 && (this.dirtyFlags &= -17, this.rootEffectScheduler.flush()); let n = !1; if (this.dirtyFlags & 7) {
        let o = !!(this.dirtyFlags & 1);
        this.dirtyFlags &= -8, this.dirtyFlags |= 8;
        for (let { _lView: r } of this.allViews) {
            if (!o && !$n(r))
                continue;
            let i = o && !this.zonelessEnabled ? 0 : 1;
            Ey(r, i), n = !0;
        }
        if (this.dirtyFlags &= -5, this.syncDirtyFlagsWithViews(), this.dirtyFlags & 23)
            return;
    } n || (this._rendererFactory?.begin?.(), this._rendererFactory?.end?.()), this.dirtyFlags & 8 && (this.dirtyFlags &= -9, this.afterRenderManager.execute()), this.syncDirtyFlagsWithViews(); }
    syncDirtyFlagsWithViews() { if (this.allViews.some(({ _lView: n }) => $n(n))) {
        this.dirtyFlags |= 2;
        return;
    }
    else
        this.dirtyFlags &= -8; }
    attachView(n) { let o = n; this._views.push(o), o.attachToAppRef(this); }
    detachView(n) { let o = n; Nr(this._views, o), o.detachFromAppRef(); }
    _loadComponent(n) { this.attachView(n.hostView); try {
        this.tick();
    }
    catch (r) {
        this.internalErrorHandler(r);
    } this.components.push(n), this._injector.get(pi, []).forEach(r => r(n)); }
    ngOnDestroy() { if (!this._destroyed)
        try {
            this._destroyListeners.forEach(n => n()), this._views.slice().forEach(n => n.destroy());
        }
        finally {
            this._destroyed = !0, this._views = [], this._destroyListeners = [];
        } }
    onDestroy(n) { return this._destroyListeners.push(n), () => Nr(this._destroyListeners, n); }
    destroy() { if (this._destroyed)
        throw new T(406, !1); let n = this._injector; n.destroy && !n.destroyed && n.destroy(); }
    get viewCount() { return this._views.length; }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = j({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })();
function Nr(e, t) { let n = e.indexOf(t); n > -1 && e.splice(n, 1); }
function $f() { let e, t; return { promise: new Promise((o, r) => { e = o, t = r; }), resolve: e, reject: t }; }
function lI(e) { let t = g(), n = _(); if ($o(t, n), !fI(0, t))
    return; let o = t[k], r = De(t, n), i = e(() => Te(0, t, n), o); di(0, r, i); }
function uI(e) { if (typeof ngServerMode < "u" && ngServerMode)
    return; let t = g(), n = t[k], o = _(), r = t[m], i = de(r, o); if (i.loadingState === re.NOT_STARTED) {
    let s = De(t, o), c = e(() => hi(i, t, o), n);
    di(1, s, c);
} }
function dI(e, t, n) { if (typeof ngServerMode < "u" && ngServerMode)
    return; let o = t[k], r = De(t, n), i = r[Wa], s = e(() => Ot(o, i), o); di(2, r, s); }
function hi(e, t, n) { Za(e, t, n); }
function Za(e, t, n) { let o = t[k], r = t[m]; if (e.loadingState !== re.NOT_STARTED)
    return e.loadingPromise ?? Promise.resolve(); let i = De(t, n), s = GR(r, e); e.loadingState = re.IN_PROGRESS, Is(1, i); let a = e.dependencyResolverFn, c = o.get(mr).add(); return a ? (e.loadingPromise = Promise.allSettled(a()).then(l => { let u = !1, d = [], f = []; for (let p of l)
    if (p.status === "fulfilled") {
        let h = p.value, v = z(h) || Ae(h);
        if (v)
            d.push(v);
        else {
            let y = Ge(h);
            y && f.push(y);
        }
    }
    else {
        u = !0;
        break;
    } if (u) {
    if (e.loadingState = re.FAILED, e.errorTmplIndex === null) {
        let h = new T(-750, !1);
        uf(t, h);
    }
}
else {
    e.loadingState = re.COMPLETE;
    let p = s.tView;
    if (d.length > 0) {
        p.directiveRegistry = _g(p.directiveRegistry, d);
        let h = d.map(y => y.type), v = Hi(!1, ...h);
        e.providers = v;
    }
    f.length > 0 && (p.pipeRegistry = _g(p.pipeRegistry, f));
} }), e.loadingPromise.finally(() => { e.loadingPromise = null, c(); })) : (e.loadingPromise = Promise.resolve().then(() => { e.loadingPromise = null, e.loadingState = re.COMPLETE, c(); }), e.loadingPromise); }
function fI(e, t) { return !(e === 0 && typeof ngServerMode < "u" && ngServerMode || t[k].get(XE, null, { optional: !0 })?.behavior === Of.Manual); }
function Te(e, t, n) { let o = t[m], r = t[n.index]; if (!fI(e, t))
    return; let i = De(t, n), s = de(o, n); switch (WE(i), s.loadingState) {
    case re.NOT_STARTED:
        Tt(Z.Loading, n, r), Za(s, t, n), s.loadingState === re.IN_PROGRESS && Rg(s, n, r);
        break;
    case re.IN_PROGRESS:
        Tt(Z.Loading, n, r), Rg(s, n, r);
        break;
    case re.COMPLETE:
        Tt(Z.Complete, n, r);
        break;
    case re.FAILED:
        Tt(Z.Error, n, r);
        break;
    default:
} }
function Ot(e, t, n) { return Pt(this, null, function* () { let o = e.get(bt); if (o.hydrating.has(t))
    return; let { parentBlockPromise: i, hydrationQueue: s } = bw(t, e); if (s.length === 0)
    return; i !== null && s.shift(), fA(o, s), i !== null && (yield i); let a = s[0]; o.has(a) ? yield xg(e, s, n) : o.awaitParentBlock(a, () => Pt(null, null, function* () { return yield xg(e, s, n); })); }); }
function xg(e, t, n) { return Pt(this, null, function* () { let o = e.get(bt), r = o.hydrating, i = e.get(Et), s = i.add(); for (let c = 0; c < t.length; c++) {
    let l = t[c], u = o.get(l);
    if (u != null) {
        if (yield hA(u), yield pA(e), uA(u)) {
            vb(u), Og(t.slice(c), o);
            break;
        }
        r.get(l).resolve();
    }
    else {
        dA(c, t, o), Og(t.slice(c), o);
        break;
    }
} let a = t[t.length - 1]; yield r.get(a)?.promise, i.remove(s), n && n(t), yb(o.get(a), t, o, e.get(Ye)); }); }
function uA(e) { return De(e.lView, e.tNode)[xt] === Z.Error; }
function dA(e, t, n) { let o = e - 1, r = o > -1 ? n.get(t[o]) : null; r && Ba(r.lContainer); }
function Og(e, t) { let n = t.hydrating; for (let o in e)
    n.get(o)?.reject(); t.cleanup(e); }
function fA(e, t) { for (let n of t)
    e.hydrating.set(n, $f()); }
function pA(e) { return new Promise(t => ef(t, { injector: e })); }
function hA(e) { return Pt(this, null, function* () { let { tNode: t, lView: n } = e, o = De(n, t); return new Promise(r => { gA(o, r), Te(2, n, t); }); }); }
function gA(e, t) { Array.isArray(e[co]) || (e[co] = []), e[co].push(t); }
function J(e, t, n) { return e === 0 ? kg(t, n) : e === 2 ? !kg(t, n) : !(typeof ngServerMode < "u" && ngServerMode); }
function mA(e) { return e != null && (e & 1) === 1; }
function kg(e, t) { let n = e[k], o = de(e[m], t), r = ti(n), i = mA(o.flags); if (typeof ngServerMode < "u" && ngServerMode)
    return !r || !i; let a = De(e, t)[Wa] !== null; return !(i && a && r); }
function Zt(e, t) { let n = de(e, t); return n.hydrateTriggers ??= new Map; }
function pI(e, t, n) { let o = [], r = [], i = [], s = []; for (let [a, c] of t) {
    let l = n.get(a);
    if (l !== void 0) {
        let u = c.data[Ct], d = l;
        for (let f = 0; f < u; f++) {
            if (d = d.previousSibling, d.nodeType !== Node.ELEMENT_NODE)
                continue;
            let p = { el: d, blockName: a };
            c.hydrate.idle && o.push(p), c.hydrate.immediate && s.push(p), c.hydrate.timer !== null && (p.delay = c.hydrate.timer, r.push(p)), c.hydrate.viewport && i.push(p);
        }
    }
} vA(e, o), IA(e, s), yA(e, i), EA(e, r); }
function vA(e, t) { for (let n of t) {
    let o = e.get(bt), i = za(() => Ot(e, n.blockName), e);
    o.addCleanupFn(n.blockName, i);
} }
function yA(e, t) { if (t.length > 0) {
    let n = e.get(bt);
    for (let o of t) {
        let r = kf(o.el, () => Ot(e, o.blockName), e);
        n.addCleanupFn(o.blockName, r);
    }
} }
function EA(e, t) { for (let n of t) {
    let o = e.get(bt), r = () => Ot(e, n.blockName), s = Qa(n.delay)(r, e);
    o.addCleanupFn(n.blockName, s);
} }
function IA(e, t) { for (let n of t)
    Ot(e, n.blockName); }
function hI(e, t, n, o, r, i, s, a, c, l) { let u = g(), d = R(), f = e + I, p = Cn(u, d, e, null, 0, 0), h = u[k], v = ti(h); if (d.firstCreatePass) {
    ne("NgDefer");
    let ft = { primaryTmplIndex: t, loadingTmplIndex: o ?? null, placeholderTmplIndex: r ?? null, errorTmplIndex: i ?? null, placeholderBlockConfig: null, loadingBlockConfig: null, dependencyResolverFn: n ?? null, loadingState: re.NOT_STARTED, loadingPromise: null, providers: null, hydrateTriggers: null, debug: null, flags: l ?? 0 };
    c?.(d, ft, a, s), $R(d, f, ft);
} let y = u[f]; hE(y, p, u); let D = null, x = null; if (y[Oe]?.length > 0) {
    let ft = y[Oe][0].data;
    x = ft[ua] ?? null, D = ft[Xr];
} let ge = [null, Gr.Initial, null, null, null, null, x, D, null, null]; BR(u, f, ge); let Be = null; x !== null && v && (Be = h.get(bt), Be.add(x, { lView: u, tNode: p, lContainer: y })); let Pe = () => { WE(ge), x !== null && Be?.cleanup([x]); }; di(0, ge, () => Qi(u, Pe)), fr(u, Pe); }
function gI(e) { let t = g(), n = ke(); if (!J(0, t, n))
    return; let o = ye(); if (Y(t, o, e)) {
    let r = A(null);
    try {
        let i = !!e, a = De(t, n)[xt];
        i === !1 && a === Gr.Initial ? $o(t, n) : i === !0 && (a === Gr.Initial || a === Z.Placeholder) && Te(0, t, n);
    }
    finally {
        A(r);
    }
} }
function mI(e) { let t = g(), n = ke(); if (!J(1, t, n))
    return; let o = ye(); if (Y(t, o, e)) {
    let r = A(null);
    try {
        let i = !!e, s = t[m], a = de(s, n);
        i === !0 && a.loadingState === re.NOT_STARTED && hi(a, t, n);
    }
    finally {
        A(r);
    }
} }
function vI(e) { let t = g(), n = ke(); if (!J(2, t, n))
    return; let o = ye(), r = R(); if (Zt(r, n).set(6, null), Y(t, o, e))
    if (typeof ngServerMode < "u" && ngServerMode)
        Te(2, t, n);
    else {
        let s = t[k], a = A(null);
        try {
            if (!!e === !0) {
                let u = De(t, n)[Wa];
                Ot(s, u);
            }
        }
        finally {
            A(a);
        }
    } }
function yI() { let e = g(), t = _(); if (!J(2, e, t))
    return; Zt(R(), t).set(7, null), typeof ngServerMode < "u" && ngServerMode && Te(2, e, t); }
function EI() { let e = g(), t = _(); J(0, e, t) && lI(za); }
function II() { let e = g(), t = _(); J(1, e, t) && uI(za); }
function DI() { let e = g(), t = _(); if (!J(2, e, t))
    return; Zt(R(), t).set(0, null), typeof ngServerMode < "u" && ngServerMode ? Te(2, e, t) : dI(za, e, t); }
function TI() { let e = g(), t = _(); if (!J(0, e, t))
    return; de(e[m], t).loadingTmplIndex === null && $o(e, t), Te(0, e, t); }
function CI() { let e = g(), t = _(); if (!J(1, e, t))
    return; let n = e[m], o = de(n, t); o.loadingState === re.NOT_STARTED && Za(o, e, t); }
function NI() { let e = g(), t = _(); if (!J(2, e, t))
    return; if (Zt(R(), t).set(1, null), typeof ngServerMode < "u" && ngServerMode)
    Te(2, e, t);
else {
    let o = e[k], i = De(e, t)[Wa];
    Ot(o, i);
} }
function MI(e) { let t = g(), n = _(); J(0, t, n) && lI(Qa(e)); }
function wI(e) { let t = g(), n = _(); J(1, t, n) && uI(Qa(e)); }
function _I(e) { let t = g(), n = _(); if (!J(2, t, n))
    return; Zt(R(), n).set(5, { delay: e }), typeof ngServerMode < "u" && ngServerMode ? Te(2, t, n) : dI(Qa(e), t, n); }
function SI(e, t) { let n = g(), o = _(); J(0, n, o) && ($o(n, o), typeof ngServerMode < "u" && ngServerMode || Bo(n, o, e, t, Wm, () => Te(0, n, o), 0)); }
function bI(e, t) { let n = g(), o = _(); if (!J(1, n, o))
    return; let r = n[m], i = de(r, o); i.loadingState === re.NOT_STARTED && Bo(n, o, e, t, Wm, () => hi(i, n, o), 1); }
function RI() { let e = g(), t = _(); if (!J(2, e, t))
    return; Zt(R(), t).set(4, null), typeof ngServerMode < "u" && ngServerMode && Te(2, e, t); }
function AI(e, t) { let n = g(), o = _(); J(0, n, o) && ($o(n, o), typeof ngServerMode < "u" && ngServerMode || Bo(n, o, e, t, qm, () => Te(0, n, o), 0)); }
function xI(e, t) { let n = g(), o = _(); if (!J(1, n, o))
    return; let r = n[m], i = de(r, o); i.loadingState === re.NOT_STARTED && Bo(n, o, e, t, qm, () => hi(i, n, o), 1); }
function OI() { let e = g(), t = _(); if (!J(2, e, t))
    return; Zt(R(), t).set(3, null), typeof ngServerMode < "u" && ngServerMode && Te(2, e, t); }
function kI(e, t) { let n = g(), o = _(); J(0, n, o) && ($o(n, o), typeof ngServerMode < "u" && ngServerMode || Bo(n, o, e, t, kf, () => Te(0, n, o), 0)); }
function PI(e, t) { let n = g(), o = _(); if (!J(1, n, o))
    return; let r = n[m], i = de(r, o); i.loadingState === re.NOT_STARTED && Bo(n, o, e, t, kf, () => hi(i, n, o), 1); }
function LI() { let e = g(), t = _(); if (!J(2, e, t))
    return; Zt(R(), t).set(2, null), typeof ngServerMode < "u" && ngServerMode && Te(2, e, t); }
function Uf(e, t) { let n = g(), o = ye(); if (Y(n, o, t)) {
    let r = R(), i = ke();
    if (Oa(i, r, n, e, t))
        Me(i) && py(n, i.index);
    else {
        let a = oe(i, n);
        Ra(n[w], a, null, i.value, e, t, null);
    }
} return Uf; }
function Gf(e, t, n, o) { let r = g(), i = ye(); if (Y(r, i, t)) {
    let s = R(), a = ke();
    lS(a, r, e, t, n, o);
} return Gf; }
var FI = new C("", { providedIn: "root", factory: () => !1 }), jI = new C("", { providedIn: "root", factory: () => DA }), DA = 4e3, TA = !1, Rn = (typeof ngServerMode > "u" || !ngServerMode) && typeof document < "u" && typeof document?.documentElement?.getAnimations == "function";
function Ya(e) { return e[k].get(FI, TA); }
function CA(e, t, n) { let o = Io.get(e); if (o) {
    for (let r of t)
        o.classList.push(r);
    for (let r of n)
        o.cleanupFns.push(r);
}
else
    Io.set(e, { classList: t, cleanupFns: n }); }
function qf(e) { let t = Io.get(e); if (t) {
    for (let n of t.cleanupFns)
        n();
    Io.delete(e);
} vn.delete(e); }
var NA = () => { }, Io = new WeakMap, vn = new WeakMap, lo = new WeakMap;
function Qu(e, t) { let n = lo.get(e); if (n && n.length > 0) {
    let o = n.findIndex(r => r === t);
    o > -1 && n.splice(o, 1);
} n?.length === 0 && lo.delete(e); }
function Ka(e, t) { let n = lo.get(e)?.shift(), o = t[gt]; if (o) {
    let i = js(e.index, o)?.previousSibling;
    n && i && n === i && n.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: !0 } }));
} }
function VI(e, t) { lo.has(e) ? lo.get(e)?.push(t) : lo.set(e, [t]); }
function Qs(e) { let t = e[vt] ??= {}; return t.enter ??= new Map; }
function Nn(e) { let t = e[vt] ??= {}; return t.leave ??= new Map; }
function HI(e) { let t = typeof e == "function" ? e() : e, n = Array.isArray(t) ? t : null; return typeof t == "string" && (n = t.trim().split(/\s+/).filter(o => o)), n; }
function MA(e, t) { if (!Rn)
    return; let n = Io.get(e); if (n && n.classList.length > 0 && wA(e, n.classList))
    for (let o of n.classList)
        t.removeClass(e, o); qf(e); }
function wA(e, t) { for (let n of t)
    if (e.classList.contains(n))
        return !0; return !1; }
function BI(e, t) { let n = vn.get(t); return n === void 0 ? !0 : t === e.target && (n.animationName !== void 0 && e.animationName === n.animationName || n.propertyName !== void 0 && e.propertyName === n.propertyName); }
function Ja(e, t, n) { let o = e.get(t.index) ?? { animateFns: [] }; o.animateFns.push(n), e.set(t.index, o); }
function Zu(e, t) { if (e)
    for (let n of e)
        n(); for (let n of t)
    n(); }
function Yu(e, t) { let n = Nn(e).get(t.index); n && (n.resolvers = void 0); }
function us(e, t, n, o, r) { Qu(t, n), Zu(o, r), Yu(e, t); }
function Mr(e) { if (ne("NgAnimateEnter"), typeof ngServerMode < "u" && ngServerMode || !Rn)
    return Mr; let t = g(); if (Ya(t))
    return Mr; let n = _(); return Ka(n, t), Ja(Qs(t), n, () => _A(t, n, e)), _a(t[k]), tf(t[k], Qs(t)), Mr; }
function _A(e, t, n) { let o = oe(t, e), r = e[w], i = e[k].get(q), s = HI(n), a = [], c = u => { if (u.target !== o)
    return; let d = u instanceof AnimationEvent ? "animationend" : "transitionend"; i.runOutsideAngular(() => { r.listen(o, d, l); }); }, l = u => { u.target === o && SA(u, o, r); }; if (s && s.length > 0) {
    i.runOutsideAngular(() => { a.push(r.listen(o, "animationstart", c)), a.push(r.listen(o, "transitionstart", c)); }), CA(o, s, a);
    for (let u of s)
        r.addClass(o, u);
    i.runOutsideAngular(() => { requestAnimationFrame(() => { if (zv(o, vn, Rn), !vn.has(o)) {
        for (let u of s)
            r.removeClass(o, u);
        qf(o);
    } }); });
} }
function SA(e, t, n) { let o = Io.get(t); if (!(e.target !== t || !o) && BI(e, t)) {
    e.stopImmediatePropagation();
    for (let r of o.classList)
        n.removeClass(t, r);
    qf(t);
} }
function wr(e) { if (ne("NgAnimateEnter"), typeof ngServerMode < "u" && ngServerMode || !Rn)
    return wr; let t = g(); if (Ya(t))
    return wr; let n = _(); return Ka(n, t), Ja(Qs(t), n, () => bA(t, n, e)), _a(t[k]), tf(t[k], Qs(t)), wr; }
function bA(e, t, n) { let o = oe(t, e); n.call(e[H], { target: o, animationComplete: NA }); }
function _r(e) { if (ne("NgAnimateLeave"), typeof ngServerMode < "u" && ngServerMode || !Rn)
    return _r; let t = g(); if (Ya(t))
    return _r; let o = _(); return Ka(o, t), Ja(Nn(t), o, () => RA(t, o, e)), _a(t[k]), _r; }
function RA(e, t, n) { let { promise: o, resolve: r } = $f(), i = oe(t, e), s = e[w], a = e[k].get(q); In.add(e), (Nn(e).get(t.index).resolvers ??= []).push(r); let c = HI(n); return c && c.length > 0 ? AA(i, t, e, c, s, a) : r(), { promise: o, resolve: r }; }
function AA(e, t, n, o, r, i) { MA(e, r); let s = [], a = Nn(n).get(t.index)?.resolvers, c = l => { if (l.target === e && (l instanceof CustomEvent || BI(l, e))) {
    if (l.stopImmediatePropagation(), vn.delete(e), Qu(t, e), Array.isArray(t.projection))
        for (let u of o)
            r.removeClass(e, u);
    Zu(a, s), Yu(n, t);
} }; i.runOutsideAngular(() => { s.push(r.listen(e, "animationend", c)), s.push(r.listen(e, "transitionend", c)); }), VI(t, e); for (let l of o)
    r.addClass(e, l); i.runOutsideAngular(() => { requestAnimationFrame(() => { zv(e, vn, Rn), vn.has(e) || (Qu(t, e), Zu(a, s), Yu(n, t)); }); }); }
function Zs(e) { if (ne("NgAnimateLeave"), typeof ngServerMode < "u" && ngServerMode || !Rn)
    return Zs; let t = g(), n = _(); return Ka(n, t), In.add(t), Ja(Nn(t), n, () => xA(t, n, e)), _a(t[k]), Zs; }
function xA(e, t, n) { let { promise: o, resolve: r } = $f(), i = oe(t, e), s = [], a = e[w], c = Ya(e), l = e[k].get(q), u = e[k].get(jI); (Nn(e).get(t.index).resolvers ??= []).push(r); let d = Nn(e).get(t.index)?.resolvers; if (c)
    us(e, t, i, d, s);
else {
    let f = setTimeout(() => us(e, t, i, d, s), u), p = { target: i, animationComplete: () => { us(e, t, i, d, s), clearTimeout(f); } };
    VI(t, i), l.runOutsideAngular(() => { s.push(a.listen(i, "animationend", () => { us(e, t, i, d, s), clearTimeout(f); }, { once: !0 })); }), n.call(e[H], p);
} return { promise: o, resolve: r }; }
function $I() { return g()[X][H]; }
var Ku = class {
    destroy(t) { }
    updateValue(t, n) { }
    swap(t, n) { let o = Math.min(t, n), r = Math.max(t, n), i = this.detach(r); if (r - o > 1) {
        let s = this.detach(o);
        this.attach(o, i), this.attach(r, s);
    }
    else
        this.attach(o, i); }
    move(t, n) { this.attach(n, this.detach(t)); }
};
function Jl(e, t, n, o, r) { return e === n && Object.is(t, o) ? 1 : Object.is(r(e, t), r(n, o)) ? -1 : 0; }
function OA(e, t, n) { let o, r, i = 0, s = e.length - 1, a = void 0; if (Array.isArray(t)) {
    let c = t.length - 1;
    for (; i <= s && i <= c;) {
        let l = e.at(i), u = t[i], d = Jl(i, l, i, u, n);
        if (d !== 0) {
            d < 0 && e.updateValue(i, u), i++;
            continue;
        }
        let f = e.at(s), p = t[c], h = Jl(s, f, c, p, n);
        if (h !== 0) {
            h < 0 && e.updateValue(s, p), s--, c--;
            continue;
        }
        let v = n(i, l), y = n(s, f), D = n(i, u);
        if (Object.is(D, y)) {
            let x = n(c, p);
            Object.is(x, v) ? (e.swap(i, s), e.updateValue(s, p), c--, s--) : e.move(s, i), e.updateValue(i, u), i++;
            continue;
        }
        if (o ??= new Ys, r ??= Lg(e, i, s, n), Ju(e, o, i, D))
            e.updateValue(i, u), i++, s++;
        else if (r.has(D))
            o.set(v, e.detach(i)), s--;
        else {
            let x = e.create(i, t[i]);
            e.attach(i, x), i++, s++;
        }
    }
    for (; i <= c;)
        Pg(e, o, n, i, t[i]), i++;
}
else if (t != null) {
    let c = t[Symbol.iterator](), l = c.next();
    for (; !l.done && i <= s;) {
        let u = e.at(i), d = l.value, f = Jl(i, u, i, d, n);
        if (f !== 0)
            f < 0 && e.updateValue(i, d), i++, l = c.next();
        else {
            o ??= new Ys, r ??= Lg(e, i, s, n);
            let p = n(i, d);
            if (Ju(e, o, i, p))
                e.updateValue(i, d), i++, s++, l = c.next();
            else if (!r.has(p))
                e.attach(i, e.create(i, d)), i++, s++, l = c.next();
            else {
                let h = n(i, u);
                o.set(h, e.detach(i)), s--;
            }
        }
    }
    for (; !l.done;)
        Pg(e, o, n, e.length, l.value), l = c.next();
} for (; i <= s;)
    e.destroy(e.detach(s--)); o?.forEach(c => { e.destroy(c); }); }
function Ju(e, t, n, o) { return t !== void 0 && t.has(o) ? (e.attach(n, t.get(o)), t.delete(o), !0) : !1; }
function Pg(e, t, n, o, r) { if (Ju(e, t, o, n(o, r)))
    e.updateValue(o, r);
else {
    let i = e.create(o, r);
    e.attach(o, i);
} }
function Lg(e, t, n, o) { let r = new Set; for (let i = t; i <= n; i++)
    r.add(o(i, e.at(i))); return r; }
var Ys = class {
    kvMap = new Map;
    _vMap = void 0;
    has(t) { return this.kvMap.has(t); }
    delete(t) { if (!this.has(t))
        return !1; let n = this.kvMap.get(t); return this._vMap !== void 0 && this._vMap.has(n) ? (this.kvMap.set(t, this._vMap.get(n)), this._vMap.delete(n)) : this.kvMap.delete(t), !0; }
    get(t) { return this.kvMap.get(t); }
    set(t, n) { if (this.kvMap.has(t)) {
        let o = this.kvMap.get(t);
        this._vMap === void 0 && (this._vMap = new Map);
        let r = this._vMap;
        for (; r.has(o);)
            o = r.get(o);
        r.set(o, n);
    }
    else
        this.kvMap.set(t, n); }
    forEach(t) { for (let [n, o] of this.kvMap)
        if (t(o, n), this._vMap !== void 0) {
            let r = this._vMap;
            for (; r.has(o);)
                o = r.get(o), t(o, n);
        } }
};
function UI(e, t, n, o, r, i, s, a) { ne("NgControlFlow"); let c = g(), l = R(), u = he(l.consts, i); return Cn(c, l, e, t, n, o, r, u, 256, s, a), Xa; }
function Xa(e, t, n, o, r, i, s, a) { ne("NgControlFlow"); let c = g(), l = R(), u = he(l.consts, i); return Cn(c, l, e, t, n, o, r, u, 512, s, a), Xa; }
function GI(e, t) { ne("NgControlFlow"); let n = g(), o = ye(), r = n[o] !== B ? n[o] : -1, i = r !== -1 ? Ks(n, I + r) : void 0, s = 0; if (Y(n, o, e)) {
    let a = A(null);
    try {
        if (i !== void 0 && df(i, s), e !== -1) {
            let c = I + e, l = Ks(n, c), u = nd(n[m], c), d = Yy(l, u, n), f = Fo(n, u, t, { dehydratedView: d });
            jo(l, f, s, Dn(u, d));
        }
    }
    finally {
        A(a);
    }
}
else if (i !== void 0) {
    let a = My(i, s);
    a !== void 0 && (a[H] = t);
} }
var Xu = class {
    lContainer;
    $implicit;
    $index;
    constructor(t, n, o) { this.lContainer = t, this.$implicit = n, this.$index = o; }
    get $count() { return this.lContainer.length - G; }
};
function qI(e) { return e; }
function WI(e, t) { return t; }
var ed = class {
    hasEmptyBlock;
    trackByFn;
    liveCollection;
    constructor(t, n, o) { this.hasEmptyBlock = t, this.trackByFn = n, this.liveCollection = o; }
};
function zI(e, t, n, o, r, i, s, a, c, l, u, d, f) { ne("NgControlFlow"); let p = g(), h = R(), v = c !== void 0, y = g(), D = a ? s.bind(y[X][H]) : s, x = new ed(v, D); y[I + e] = x, Cn(p, h, e + 1, t, n, o, r, he(h.consts, i), 256), v && Cn(p, h, e + 2, c, l, u, d, he(h.consts, f), 512); }
var td = class extends Ku {
    lContainer;
    hostLView;
    templateTNode;
    operationsCounter = void 0;
    needsIndexUpdate = !1;
    constructor(t, n, o) { super(), this.lContainer = t, this.hostLView = n, this.templateTNode = o; }
    get length() { return this.lContainer.length - G; }
    at(t) { return this.getLView(t)[H].$implicit; }
    attach(t, n) { let o = n[ue]; this.needsIndexUpdate ||= t !== this.length, jo(this.lContainer, n, t, Dn(this.templateTNode, o)), kA(this.lContainer, t); }
    detach(t) { return this.needsIndexUpdate ||= t !== this.length - 1, PA(this.lContainer, t), LA(this.lContainer, t); }
    create(t, n) { let o = Vr(this.lContainer, this.templateTNode.tView.ssrId), r = Fo(this.hostLView, this.templateTNode, new Xu(this.lContainer, n, t), { dehydratedView: o }); return this.operationsCounter?.recordCreate(), r; }
    destroy(t) { si(t[m], t), this.operationsCounter?.recordDestroy(); }
    updateValue(t, n) { this.getLView(t)[H].$implicit = n; }
    reset() { this.needsIndexUpdate = !1, this.operationsCounter?.reset(); }
    updateIndexes() { if (this.needsIndexUpdate)
        for (let t = 0; t < this.length; t++)
            this.getLView(t)[H].$index = t; }
    getLView(t) { return FA(this.lContainer, t); }
};
function QI(e) { let t = A(null), n = te(); try {
    let o = g(), r = o[m], i = o[n], s = n + 1, a = Ks(o, s);
    if (i.liveCollection === void 0) {
        let l = nd(r, s);
        i.liveCollection = new td(a, o, l);
    }
    else
        i.liveCollection.reset();
    let c = i.liveCollection;
    if (OA(c, e, i.trackByFn), c.updateIndexes(), i.hasEmptyBlock) {
        let l = ye(), u = c.length === 0;
        if (Y(o, l, u)) {
            let d = n + 2, f = Ks(o, d);
            if (u) {
                let p = nd(r, d), h = Yy(f, p, o), v = Fo(o, p, void 0, { dehydratedView: h });
                jo(f, v, 0, Dn(p, h));
            }
            else
                r.firstUpdatePass && Ha(f), df(f, 0);
        }
    }
}
finally {
    A(t);
} }
function Ks(e, t) { return e[t]; }
function kA(e, t) { if (e.length <= G)
    return; let n = G + t, o = e[n], r = o ? o[vt] : void 0; if (o && r && r.detachedLeaveAnimationFns && r.detachedLeaveAnimationFns.length > 0) {
    let i = o[k];
    W_(i, r), In.delete(o), r.detachedLeaveAnimationFns = void 0;
} }
function PA(e, t) { if (e.length <= G)
    return; let n = G + t, o = e[n], r = o ? o[vt] : void 0; r && r.leave && r.leave.size > 0 && (r.detachedLeaveAnimationFns = []); }
function LA(e, t) { return Fr(e, t); }
function FA(e, t) { return My(e, t); }
function nd(e, t) { return yt(e, t); }
function Wf(e, t, n) { let o = g(), r = ye(); if (Y(o, r, t)) {
    let i = R(), s = ke();
    af(s, o, e, t, o[w], n);
} return Wf; }
function od(e, t, n, o, r) { Oa(t, e, n, r ? "class" : "style", o); }
function ec(e, t, n, o) { let r = g(), i = r[m], s = e + I, a = i.firstCreatePass ? vf(s, r, 2, t, lf, Zi(), n, o) : i.data[s]; if (Aa(a, r, e, t, Zf), Bn(a)) {
    let c = r[m];
    ba(c, r, a), kd(c, a, r);
} return o != null && Lo(r, a), ec; }
function tc() { let e = R(), t = _(), n = xa(t); return e.firstCreatePass && yf(e, n), pl(n) && ml(), fl(), n.classesWithoutHost != null && mM(n) && od(e, n, g(), n.classesWithoutHost, !0), n.stylesWithoutHost != null && vM(n) && od(e, n, g(), n.stylesWithoutHost, !1), tc; }
function zf(e, t, n, o) { return ec(e, t, n, o), tc(), zf; }
function nc(e, t, n, o) { let r = g(), i = r[m], s = e + I, a = i.firstCreatePass ? oE(s, i, 2, t, n, o) : i.data[s]; return Aa(a, r, e, t, Zf), o != null && Lo(r, a), nc; }
function oc() { let e = _(), t = xa(e); return pl(t) && ml(), fl(), oc; }
function Qf(e, t, n, o) { return nc(e, t, n, o), oc(), Qf; }
var Zf = (e, t, n, o, r) => (Qe(!0), Ea(t[w], o, ts()));
function jA(e, t, n, o, r) { let i = !va(t, n); if (Qe(i), i)
    return Ea(t[w], o, ts()); let s = t[ue], a = ci(s, e, t, n); return sv(s, r) && ga(s, r, a.nextSibling), s && (vd(n) || Sm(a)) && Me(n) && (Ah(n), Av(a)), a; }
function ZI() { Zf = jA; }
function rc(e, t, n) { let o = g(), r = o[m], i = e + I, s = r.firstCreatePass ? vf(i, o, 8, "ng-container", lf, Zi(), t, n) : r.data[i]; if (Aa(s, o, e, "ng-container", Xf), Bn(s)) {
    let a = o[m];
    ba(a, o, s), kd(a, s, o);
} return n != null && Lo(o, s), rc; }
function gi() { let e = R(), t = _(), n = xa(t); return e.firstCreatePass && yf(e, n), gi; }
function Yf(e, t, n) { return rc(e, t, n), gi(), Yf; }
function ic(e, t, n) { let o = g(), r = o[m], i = e + I, s = r.firstCreatePass ? oE(i, r, 8, "ng-container", t, n) : r.data[i]; return Aa(s, o, e, "ng-container", Xf), n != null && Lo(o, s), ic; }
function Kf() { let e = _(), t = xa(e); return gi; }
function Jf(e, t, n) { return ic(e, t, n), Kf(), Jf; }
var Xf = (e, t, n, o, r) => (Qe(!0), Fd(t[w], ""));
function VA(e, t, n, o, r) { let i, s = !va(t, n); if (Qe(s), s)
    return Fd(t[w], ""); let a = t[ue], c = ci(a, e, t, n), l = iv(a, r); return ga(a, r, c), i = ja(l, c), i; }
function YI() { Xf = VA; }
function KI() { return g(); }
function ep(e, t, n) { let o = g(), r = ye(); if (Y(o, r, t)) {
    let i = R(), s = ke();
    cf(s, o, e, t, o[w], n);
} return ep; }
function tp(e, t, n) { let o = g(), r = ye(); if (Y(o, r, t)) {
    let i = R(), s = ke(), a = Ki(i.data), c = hy(a, s, o);
    cf(s, o, e, t, c, n);
} return tp; }
var ds = void 0;
function HA(e) { let t = Math.floor(Math.abs(e)), n = e.toString().replace(/^[^.]*\.?/, "").length; return t === 1 && n === 0 ? 1 : 5; }
var BA = ["en", [["a", "p"], ["AM", "PM"]], [["AM", "PM"]], [["S", "M", "T", "W", "T", "F", "S"], ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]], ds, [["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]], ds, [["B", "A"], ["BC", "AD"], ["Before Christ", "Anno Domini"]], 0, [6, 0], ["M/d/yy", "MMM d, y", "MMMM d, y", "EEEE, MMMM d, y"], ["h:mm a", "h:mm:ss a", "h:mm:ss a z", "h:mm:ss a zzzz"], ["{1}, {0}", ds, "{1} 'at' {0}", ds], [".", ",", ";", "%", "+", "-", "E", "\xD7", "\u2030", "\u221E", "NaN", ":"], ["#,##0.###", "#,##0%", "\xA4#,##0.00", "#E0"], "USD", "$", "US Dollar", {}, "ltr", HA], uo = {};
function $A(e, t, n) { typeof t != "string" && (n = t, t = e[Do.LocaleId]), t = t.toLowerCase().replace(/_/g, "-"), uo[t] = e, n && (uo[t][Do.ExtraData] = n); }
function np(e) { let t = qA(e), n = Fg(t); if (n)
    return n; let o = t.split("-")[0]; if (n = Fg(o), n)
    return n; if (o === "en")
    return BA; throw new T(701, !1); }
function UA(e) { return np(e)[Do.CurrencyCode] || null; }
function JI(e) { return np(e)[Do.PluralCase]; }
function Fg(e) { if (!(e in uo)) {
    let t = be.ng && be.ng.common && be.ng.common.locales && be.ng.common.locales[e];
    return t !== void 0 && (uo[e] = t), t;
} return uo[e]; }
function GA() { uo = {}; }
var Do = (function (e) { return e[e.LocaleId = 0] = "LocaleId", e[e.DayPeriodsFormat = 1] = "DayPeriodsFormat", e[e.DayPeriodsStandalone = 2] = "DayPeriodsStandalone", e[e.DaysFormat = 3] = "DaysFormat", e[e.DaysStandalone = 4] = "DaysStandalone", e[e.MonthsFormat = 5] = "MonthsFormat", e[e.MonthsStandalone = 6] = "MonthsStandalone", e[e.Eras = 7] = "Eras", e[e.FirstDayOfWeek = 8] = "FirstDayOfWeek", e[e.WeekendRange = 9] = "WeekendRange", e[e.DateFormat = 10] = "DateFormat", e[e.TimeFormat = 11] = "TimeFormat", e[e.DateTimeFormat = 12] = "DateTimeFormat", e[e.NumberSymbols = 13] = "NumberSymbols", e[e.NumberFormats = 14] = "NumberFormats", e[e.CurrencyCode = 15] = "CurrencyCode", e[e.CurrencySymbol = 16] = "CurrencySymbol", e[e.CurrencyName = 17] = "CurrencyName", e[e.Currencies = 18] = "Currencies", e[e.Directionality = 19] = "Directionality", e[e.PluralCase = 20] = "PluralCase", e[e.ExtraData = 21] = "ExtraData", e; })(Do || {});
function qA(e) { return e.toLowerCase().replace(/_/g, "-"); }
var WA = ["zero", "one", "two", "few", "many"];
function zA(e, t) { let n = JI(t)(parseInt(e, 10)), o = WA[n]; return o !== void 0 ? o : "other"; }
var mi = "en-US", QA = "USD", XI = { marker: "element" }, eD = { marker: "ICU" }, It = (function (e) { return e[e.SHIFT = 2] = "SHIFT", e[e.APPEND_EAGERLY = 1] = "APPEND_EAGERLY", e[e.COMMENT = 2] = "COMMENT", e; })(It || {}), tD = mi;
function nD(e) { typeof e == "string" && (tD = e.toLowerCase().replace(/_/g, "-")); }
function ZA() { return tD; }
var qr = 0, Sr = 0;
function YA(e) { e && (qr = qr | 1 << Math.min(Sr, 31)), Sr++; }
function KA(e, t, n) { try {
    if (Sr > 0) {
        let o = e.data[n], r = Array.isArray(o) ? o : o.update, i = it() - Sr - 1;
        sD(e, t, r, i, qr);
    }
}
finally {
    qr = 0, Sr = 0;
} }
function oD(e, t, n) { let o = e[w]; switch (n) {
    case Node.COMMENT_NODE: return Fd(o, t);
    case Node.TEXT_NODE: return Ld(o, t);
    case Node.ELEMENT_NODE: return Ea(o, t, null);
} }
var br = (e, t, n, o) => (Qe(!0), oD(e, n, o));
function JA(e, t, n, o) { let r = e[ue], i = t - I, s = !Va() || !r || pr() || ma(r, i); return Qe(s), s ? oD(e, n, o) : ky(r, i); }
function rD() { br = JA; }
function XA(e, t, n, o) { let r = e[w]; for (let i = 0; i < t.length; i++) {
    let s = t[i++], a = t[i], c = (s & It.COMMENT) === It.COMMENT, l = (s & It.APPEND_EAGERLY) === It.APPEND_EAGERLY, u = s >>> It.SHIFT, d = e[u], f = !1;
    d === null && (d = e[u] = br(e, u, a, c ? Node.COMMENT_NODE : Node.TEXT_NODE), f = gr()), l && n !== null && f && En(r, n, d, o, !1);
} }
function iD(e, t, n, o) { let r = n[w], i = null, s; for (let a = 0; a < t.length; a++) {
    let c = t[a];
    if (typeof c == "string") {
        let l = t[++a];
        n[l] === null && (n[l] = br(n, l, c, Node.TEXT_NODE));
    }
    else if (typeof c == "number")
        switch (c & 1) {
            case 0:
                let l = QS(c);
                i === null && (i = l, s = r.parentNode(o));
                let u, d;
                if (l === i ? (u = o, d = s) : (u = null, d = P(n[l])), d !== null) {
                    let v = ZS(c), y = n[v];
                    En(r, d, y, u, !1);
                    let D = Dr(e, v);
                    if (D !== null && typeof D == "object") {
                        let x = Fa(D, n);
                        x !== null && iD(e, D.create[x], n, n[D.anchorIdx]);
                    }
                }
                break;
            case 1:
                let f = c >>> 1, p = t[++a], h = t[++a];
                Ra(r, un(f, n), null, null, p, h, null);
                break;
            default:
        }
    else
        switch (c) {
            case eD:
                let l = t[++a], u = t[++a];
                if (n[u] === null) {
                    let p = n[u] = br(n, u, l, Node.COMMENT_NODE);
                    Ve(p, n);
                }
                break;
            case XI:
                let d = t[++a], f = t[++a];
                if (n[f] === null) {
                    let p = n[f] = br(n, f, d, Node.ELEMENT_NODE);
                    Ve(p, n);
                }
                break;
            default:
        }
} }
function sD(e, t, n, o, r) { for (let i = 0; i < n.length; i++) {
    let s = n[i], a = n[++i];
    if (s & r) {
        let c = "";
        for (let l = i + 1; l <= i + a; l++) {
            let u = n[l];
            if (typeof u == "string")
                c += u;
            else if (typeof u == "number")
                if (u < 0)
                    c += b(t[o - u]);
                else {
                    let d = u >>> 2;
                    switch (u & 3) {
                        case 1:
                            let f = n[++l], p = n[++l], h = e.data[d];
                            if (typeof h == "string")
                                Ra(t[w], t[d], null, h, f, c, p);
                            else {
                                let y = te();
                                at(d);
                                try {
                                    af(h, t, f, c, t[w], p);
                                }
                                finally {
                                    at(y);
                                }
                            }
                            break;
                        case 0:
                            let v = t[d];
                            v !== null && bv(t[w], v, c);
                            break;
                        case 2:
                            ex(e, Dr(e, d), t, c);
                            break;
                        case 3:
                            jg(e, Dr(e, d), o, t);
                            break;
                    }
                }
        }
    }
    else {
        let c = n[i + 1];
        if (c > 0 && (c & 3) === 3) {
            let l = c >>> 2, u = Dr(e, l);
            t[u.currentCaseLViewIndex] < 0 && jg(e, u, o, t);
        }
    }
    i += a;
} }
function jg(e, t, n, o) { let r = o[t.currentCaseLViewIndex]; if (r !== null) {
    let i = qr;
    r < 0 && (r = o[t.currentCaseLViewIndex] = ~r, i = -1), sD(e, o, t.update[r], n, i);
} }
function ex(e, t, n, o) { let r = tx(t, o); if (Fa(t, n) !== r && (aD(e, t, n), n[t.currentCaseLViewIndex] = r === null ? null : ~r, r !== null)) {
    let s = n[t.anchorIdx];
    s && iD(e, t.create[r], n, s), pb(n, t.anchorIdx, r);
} }
function aD(e, t, n) { let o = Fa(t, n); if (o !== null) {
    let r = t.remove[o];
    for (let i = 0; i < r.length; i++) {
        let s = r[i];
        if (s > 0) {
            let a = un(s, n);
            a !== null && oi(n[w], a);
        }
        else
            aD(e, Dr(e, ~s), n);
    }
} }
function tx(e, t) { let n = e.cases.indexOf(t); if (n === -1)
    switch (e.type) {
        case 1: {
            let o = zA(t, ZA());
            n = e.cases.indexOf(o), n === -1 && o !== "other" && (n = e.cases.indexOf("other"));
            break;
        }
        case 0: {
            n = e.cases.indexOf("other");
            break;
        }
    } return n === -1 ? null : n; }
var Js = /�(\d+):?\d*�/gi, nx = /({\s*�\d+:?\d*�\s*,\s*\S{6}\s*,[\s\S]*})/gi, ox = /�(\d+)�/, cD = /^\s*(�\d+:?\d*�)\s*,\s*(select|plural)\s*,/, Rr = "\uFFFD", rx = /�\/?\*(\d+:\d+)�/gi, ix = /�(\/?[#*]\d+):?\d*�/gi, sx = /\uE500/g;
function ax(e) { return e.replace(sx, " "); }
function cx(e, t, n, o, r, i) { let s = Un(), a = [], c = [], l = [[]], u = [[]]; r = fx(r, i); let d = ax(r).split(ix); for (let f = 0; f < d.length; f++) {
    let p = d[f];
    if ((f & 1) === 0) {
        let h = rd(p);
        for (let v = 0; v < h.length; v++) {
            let y = h[v];
            if ((v & 1) === 0) {
                let D = y;
                D !== "" && lx(u[0], e, s, l[0], a, c, n, D);
            }
            else {
                let D = y;
                if (typeof D != "object")
                    throw new Error(`Unable to parse ICU expression in "${r}" message.`);
                let ge = lD(e, s, l[0], n, a, "", !0).index;
                dD(u[0], e, n, c, t, D, ge);
            }
        }
    }
    else {
        let h = p.charCodeAt(0) === 47, v = p.charCodeAt(h ? 1 : 0), y = I + Number.parseInt(p.substring(h ? 2 : 1));
        if (h)
            l.shift(), u.shift(), rt(Un(), !1);
        else {
            let D = zS(e, l[0], y);
            l.unshift([]), rt(D, !0);
            let x = { kind: 2, index: y, children: [], type: v === 35 ? 0 : 1 };
            u[0].push(x), u.unshift(x.children);
        }
    }
} e.data[o] = { create: a, update: c, ast: u[0], parentTNodeIndex: t }; }
function lD(e, t, n, o, r, i, s) { let a = ii(e, o, 1, null), c = a << It.SHIFT, l = Un(); t === l && (l = null), l === null && (c |= It.APPEND_EAGERLY), s && (c |= It.COMMENT, k_(KS)), r.push(c, i === null ? "" : i); let u = ff(e, a, s ? 32 : 1, i === null ? "" : i, null); Ry(n, u); let d = u.index; return rt(u, !1), l !== null && t !== l && WS(l, d), u; }
function lx(e, t, n, o, r, i, s, a) { let c = a.match(Js), u = lD(t, n, o, s, r, c ? null : a, !1).index; c && Xs(i, a, u, null, 0, null), e.push({ kind: 0, index: u }); }
function ux(e, t, n) { let o = _(), r = o.index, i = []; if (e.firstCreatePass && e.data[t] === null) {
    for (let s = 0; s < n.length; s += 2) {
        let a = n[s], c = n[s + 1];
        if (c !== "") {
            if (nx.test(c))
                throw new Error(`ICU expressions are not supported in attributes. Message: "${c}".`);
            let l = o.namespace ? `:${o.namespace}:${o.value}` : o.value;
            Xs(i, c, r, a, dx(i), id(a, l));
        }
    }
    e.data[t] = i;
} }
function Xs(e, t, n, o, r, i) { let s = e.length, a = s + 1; e.push(null, null); let c = s + 2, l = t.split(Js), u = 0; for (let d = 0; d < l.length; d++) {
    let f = l[d];
    if (d & 1) {
        let p = r + parseInt(f, 10);
        e.push(-1 - p), u = u | uD(p);
    }
    else
        f !== "" && e.push(f);
} return e.push(n << 2 | (o ? 1 : 0)), o && e.push(o, i), e[s] = u, e[a] = e.length - c, u; }
function dx(e) { let t = 0; for (let n = 0; n < e.length; n++) {
    let o = e[n];
    typeof o == "number" && o < 0 && t++;
} return t; }
function uD(e) { return 1 << Math.min(e, 31); }
function Vg(e) { let t, n = "", o = 0, r = !1, i; for (; (t = rx.exec(e)) !== null;)
    r ? t[0] === `${Rr}/*${i}${Rr}` && (o = t.index, r = !1) : (n += e.substring(o, t.index + t[0].length), i = t[1], r = !0); return n += e.slice(o), n; }
function fx(e, t) { if (xy(t))
    return Vg(e); {
    let n = e.indexOf(`:${t}${Rr}`) + 2 + t.toString().length, o = e.search(new RegExp(`${Rr}\\/\\*\\d+:${t}${Rr}`));
    return Vg(e.substring(n, o));
} }
function dD(e, t, n, o, r, i, s) { let a = 0, c = { type: i.type, currentCaseLViewIndex: ii(t, n, 1, null), anchorIdx: s, cases: [], create: [], remove: [], update: [] }; mx(o, i, s), qS(t, s, c); let l = i.values, u = []; for (let d = 0; d < l.length; d++) {
    let f = l[d], p = [];
    for (let v = 0; v < f.length; v++) {
        let y = f[v];
        if (typeof y != "string") {
            let D = p.push(y) - 1;
            f[v] = `<!--\uFFFD${D}\uFFFD-->`;
        }
    }
    let h = [];
    u.push(h), a = hx(h, t, c, n, o, r, i.cases[d], f.join(""), p) | a;
} a && vx(o, a, s), e.push({ kind: 3, index: s, cases: u, currentCaseLViewIndex: c.currentCaseLViewIndex }); }
function px(e) { let t = [], n = [], o = 1, r = 0; e = e.replace(cD, function (s, a, c) { return c === "select" ? o = 0 : o = 1, r = parseInt(a.slice(1), 10), ""; }); let i = rd(e); for (let s = 0; s < i.length;) {
    let a = i[s++].trim();
    o === 1 && (a = a.replace(/\s*(?:=)?(\w+)\s*/, "$1")), a.length && t.push(a);
    let c = rd(i[s++]);
    t.length > n.length && n.push(c);
} return { type: o, mainBinding: r, cases: t, values: n }; }
function rd(e) { if (!e)
    return []; let t = 0, n = [], o = [], r = /[{}]/g; r.lastIndex = 0; let i; for (; i = r.exec(e);) {
    let a = i.index;
    if (i[0] == "}") {
        if (n.pop(), n.length == 0) {
            let c = e.substring(t, a);
            cD.test(c) ? o.push(px(c)) : o.push(c), t = a + 1;
        }
    }
    else {
        if (n.length == 0) {
            let c = e.substring(t, a);
            o.push(c), t = a + 1;
        }
        n.push("{");
    }
} let s = e.substring(t); return o.push(s), o; }
function hx(e, t, n, o, r, i, s, a, c) { let l = [], u = [], d = []; n.cases.push(s), n.create.push(l), n.remove.push(u), n.update.push(d); let p = Tv(_t()).getInertBodyElement(a), h = _u(p) || p; return h ? fD(e, t, n, o, r, l, u, d, h, i, c, 0) : 0; }
function fD(e, t, n, o, r, i, s, a, c, l, u, d) { let f = 0, p = c.firstChild; for (; p;) {
    let h = ii(t, o, 1, null);
    switch (p.nodeType) {
        case Node.ELEMENT_NODE:
            let v = p, y = v.tagName.toLowerCase();
            if (Nu.hasOwnProperty(y)) {
                Xl(i, XI, y, l, h), t.data[h] = y;
                let Be = v.attributes;
                for (let ft = 0; ft < Be.length; ft++) {
                    let Kt = Be.item(ft), Ti = Kt.name.toLowerCase(), EN = !!Kt.value.match(Js), eh = v.namespaceURI, th = eh && Ev[eh], nh = th ? `:${th}:${y}` : y;
                    if (EN)
                        Mu.hasOwnProperty(Ti) && Xs(a, Kt.value, h, Kt.name, 0, id(Ti, nh));
                    else if (Mu[Ti]) {
                        let IN = Kt.value;
                        id(Ti, nh) ? Bg(i, h, Kt.name, "unsafe:blocked") : Bg(i, h, Kt.name, IN);
                    }
                }
                let Pe = { kind: 1, index: h, children: [] };
                e.push(Pe), f = fD(Pe.children, t, n, o, r, i, s, a, p, h, u, d + 1) | f, Hg(s, h, d);
            }
            break;
        case Node.TEXT_NODE:
            let D = p.textContent || "", x = D.match(Js);
            Xl(i, null, x ? "" : D, l, h), Hg(s, h, d), x && (f = Xs(a, D, h, null, 0, null) | f), e.push({ kind: 0, index: h });
            break;
        case Node.COMMENT_NODE:
            let ge = ox.exec(p.textContent || "");
            if (ge) {
                let Be = parseInt(ge[1], 10), Pe = u[Be];
                Xl(i, eD, "", l, h), dD(e, t, o, r, l, Pe, h), gx(s, h, d);
            }
            break;
    }
    p = p.nextSibling;
} return f; }
function Hg(e, t, n) { n === 0 && e.push(t); }
function gx(e, t, n) { n === 0 && (e.push(~t), e.push(t)); }
function mx(e, t, n) { e.push(uD(t.mainBinding), 2, -1 - t.mainBinding, n << 2 | 2); }
function vx(e, t, n) { e.push(t, 1, n << 2 | 3); }
function Xl(e, t, n, o, r) { t !== null && e.push(t), e.push(n, r, YS(0, o, r)); }
function Bg(e, t, n, o) { e.push(t << 1 | 1, n, o); }
function yx(e) { let t = e.toLowerCase(), [n, o] = jd(t, !1); return n === vv || n === yv ? `:${n}:${o}` : o; }
function id(e, t) { let n = e.toLowerCase(), o = t ? yx(t) : "*", [r] = jd(o, !1), i = sl(); switch (i[`${o}|${n}`] || (r ? i[`:${r}:*|${n}`] : void 0) || i[`*|${n}`] || U.NONE) {
    case U.HTML: return Vd;
    case U.STYLE: return Hd;
    case U.SCRIPT: return $d;
    case U.URL: return ya;
    case U.RESOURCE_URL: return Ia;
    case U.ATTRIBUTE_NO_BINDING: return Ud;
    default: return null;
} }
var $g = 0, Ex = /\[(�.+?�?)\]/, Ix = /\[(�.+?�?)\]|(�\/?\*\d+:\d+�)/g, Dx = /({\s*)(VAR_(PLURAL|SELECT)(_\d+)?)(\s*,)/g, Tx = /{([A-Z0-9_]+)}/g, Cx = /�I18N_EXP_(ICU(_\d+)?)�/g, Nx = /\/\*/, Mx = /\d+\:(\d+)/;
function wx(e, t = {}) { let n = e; if (Ex.test(e)) {
    let o = {}, r = [$g];
    n = n.replace(Ix, (i, s, a) => { let c = s || a, l = o[c] || []; if (l.length || (c.split("|").forEach(v => { let y = v.match(Mx), D = y ? parseInt(y[1], 10) : $g, x = Nx.test(v); l.push([D, x, v]); }), o[c] = l), !l.length)
        throw new Error(`i18n postprocess: unmatched placeholder - ${c}`); let u = r[r.length - 1], d = 0; for (let v = 0; v < l.length; v++)
        if (l[v][0] === u) {
            d = v;
            break;
        } let [f, p, h] = l[d]; return p ? r.pop() : u !== f && r.push(f), l.splice(d, 1), h; });
} return Object.keys(t).length && (n = n.replace(Dx, (o, r, i, s, a, c) => t.hasOwnProperty(i) ? `${r}${t[i]}${c}` : o), n = n.replace(Tx, (o, r) => t.hasOwnProperty(r) ? t[r] : o), n = n.replace(Cx, (o, r) => { if (t.hasOwnProperty(r)) {
    let i = t[r];
    if (!i.length)
        throw new Error(`i18n postprocess: unmatched ICU - ${o} with key: ${r}`);
    return i.shift();
} return o; })), n; }
function op(e, t, n = -1) { let o = R(), r = g(), i = I + e, s = he(o.consts, t), a = Un(); if (o.firstCreatePass && cx(o, a === null ? 0 : a.index, r, i, s, n), o.type === 2) {
    let f = r[X];
    f[N] |= 32;
}
else
    r[N] |= 32; let c = o.data[i], l = a === r[le] ? null : a, u = oy(o, l, r), d = a && a.type & 8 ? r[a.index] : null; ab(r, i, a, n), XA(r, c.create, u, d), Ml(!0); }
function rp() { Ml(!1); }
function pD(e, t, n) { op(e, t, n), rp(); }
function hD(e, t) { let n = R(), o = he(n.consts, t); ux(n, e + I, o); }
function ip(e) { let t = g(); return YA(Y(t, ye(), e)), ip; }
function gD(e) { KA(R(), g(), e + I); }
function mD(e, t = {}) { return wx(e, t); }
function sp(e, t, n) { let o = g(), r = R(), i = _(); return lp(r, o, o[w], i, e, t, n), sp; }
function ap(e, t) { let n = _(), o = g(), r = R(), i = Ki(r.data), s = hy(i, n, o); return lp(r, o, s, n, e, t), ap; }
function cp(e, t, n) { let o = g(), r = R(), i = _(); return (i.type & 3 || n) && sE(i, r, o, n, o[w], e, t, Cr(i, o, t)), cp; }
function lp(e, t, n, o, r, i, s) { let a = !0, c = null; if ((o.type & 3 || s) && (c ??= Cr(o, t, i), sE(o, e, t, s, n, r, i, c) && (a = !1)), a) {
    let l = o.outputs?.[r], u = o.hostDirectiveOutputs?.[r];
    if (u && u.length)
        for (let d = 0; d < u.length; d += 2) {
            let f = u[d], p = u[d + 1];
            c ??= Cr(o, t, i), Us(o, t, f, p, r, c);
        }
    if (l && l.length)
        for (let d of l)
            c ??= Cr(o, t, i), Us(o, t, d, r, r, c);
} }
function vD(e = 1) { return jh(e); }
function _x(e, t) { let n = null, o = M_(e); for (let r = 0; r < t.length; r++) {
    let i = t[r];
    if (i === "*") {
        n = r;
        continue;
    }
    if (o === null ? Bv(e, i, !0) : S_(o, i))
        return r;
} return n; }
function yD(e) { let t = g()[X][le]; if (!t.projection) {
    let n = e ? e.length : 1, o = t.projection = ir(n, null), r = o.slice(), i = t.child;
    for (; i !== null;) {
        if (i.type !== 128) {
            let s = e ? _x(i, e) : 0;
            s !== null && (r[s] ? r[s].projectionNext = i : o[s] = i, r[s] = i);
        }
        i = i.next;
    }
} }
function ED(e, t = 0, n, o, r, i) { let s = g(), a = R(), c = o ? e + 1 : null; c !== null && Cn(s, a, c, o, r, i, null, n); let l = bn(a, I + e, 16, null, n || null); l.projection === null && (l.projection = t), Dl(); let d = !s[ue] || pr(); s[X][le].projection[l.projection] === null && c !== null ? Sx(s, a, c) : d && !xo(l) && X_(a, s, l); }
function Sx(e, t, n) { let o = I + n, r = t.data[o], i = e[o], s = Vr(i, r.tView.ssrId), a = Fo(e, r, void 0, { dehydratedView: s }); jo(i, a, 0, Dn(r, s)); }
function ID(e, t, n, o) { IE(e, t, n, o); }
function DD(e, t, n) { EE(e, t, n); }
function TD(e) { let t = g(), n = R(), o = Ji(); hr(o + 1); let r = Df(n, o); if (e.dirty && wh(t) === ((r.metadata.flags & 2) === 2)) {
    if (r.matches === null)
        e.reset([]);
    else {
        let i = TE(t, o);
        e.reset(i, _m), e.notifyOnChanges();
    }
    return !0;
} return !1; }
function CD() { return If(g(), Ji()); }
function ND(e, t, n, o, r) { CE(t, IE(e, n, o, r)); }
function MD(e, t, n, o) { CE(e, EE(t, n, o)); }
function wD(e = 1) { hr(Ji() + e); }
function _D(e) { let t = Tl(); return Bt(t, I + e); }
function fs(e, t) { return e << 17 | t << 2; }
function Mn(e) { return e >> 17 & 32767; }
function bx(e) { return (e & 2) == 2; }
function Rx(e, t) { return e & 131071 | t << 17; }
function sd(e) { return e | 2; }
function To(e) { return (e & 131068) >> 2; }
function eu(e, t) { return e & -131069 | t << 2; }
function Ax(e) { return (e & 1) === 1; }
function ad(e) { return e | 1; }
function xx(e, t, n, o, r, i) { let s = i ? t.classBindings : t.styleBindings, a = Mn(s), c = To(s); e[o] = n; let l = !1, u; if (Array.isArray(n)) {
    let d = n;
    u = d[1], (u === null || jn(d, u) > 0) && (l = !0);
}
else
    u = n; if (r)
    if (c !== 0) {
        let f = Mn(e[a + 1]);
        e[o + 1] = fs(f, a), f !== 0 && (e[f + 1] = eu(e[f + 1], o)), e[a + 1] = Rx(e[a + 1], o);
    }
    else
        e[o + 1] = fs(a, 0), a !== 0 && (e[a + 1] = eu(e[a + 1], o)), a = o;
else
    e[o + 1] = fs(c, 0), a === 0 ? a = o : e[c + 1] = eu(e[c + 1], o), c = o; l && (e[o + 1] = sd(e[o + 1])), Ug(e, u, o, !0), Ug(e, u, o, !1), Ox(t, u, e, o, i), s = fs(a, c), i ? t.classBindings = s : t.styleBindings = s; }
function Ox(e, t, n, o, r) { let i = r ? e.residualClasses : e.residualStyles; i != null && typeof t == "string" && jn(i, t) >= 0 && (n[o + 1] = ad(n[o + 1])); }
function Ug(e, t, n, o) { let r = e[n + 1], i = t === null, s = o ? Mn(r) : To(r), a = !1; for (; s !== 0 && (a === !1 || i);) {
    let c = e[s], l = e[s + 1];
    kx(c, t) && (a = !0, e[s + 1] = o ? ad(l) : sd(l)), s = o ? Mn(l) : To(l);
} a && (e[n + 1] = o ? sd(r) : ad(r)); }
function kx(e, t) { return e === null || t == null || (Array.isArray(e) ? e[1] : e) === t ? !0 : Array.isArray(e) && typeof t == "string" ? jn(e, t) >= 0 : !1; }
var se = { textEnd: 0, key: 0, keyEnd: 0, value: 0, valueEnd: 0 };
function SD(e) { return e.substring(se.key, se.keyEnd); }
function Px(e) { return e.substring(se.value, se.valueEnd); }
function Lx(e) { return AD(e), bD(e, Co(e, 0, se.textEnd)); }
function bD(e, t) { let n = se.textEnd; return n === t ? -1 : (t = se.keyEnd = jx(e, se.key = t, n), Co(e, t, n)); }
function Fx(e) { return AD(e), RD(e, Co(e, 0, se.textEnd)); }
function RD(e, t) { let n = se.textEnd, o = se.key = Co(e, t, n); return n === o ? -1 : (o = se.keyEnd = Vx(e, o, n), o = Gg(e, o, n, 58), o = se.value = Co(e, o, n), o = se.valueEnd = Hx(e, o, n), Gg(e, o, n, 59)); }
function AD(e) { se.key = 0, se.keyEnd = 0, se.value = 0, se.valueEnd = 0, se.textEnd = e.length; }
function Co(e, t, n) { for (; t < n && e.charCodeAt(t) <= 32;)
    t++; return t; }
function jx(e, t, n) { for (; t < n && e.charCodeAt(t) > 32;)
    t++; return t; }
function Vx(e, t, n) { let o; for (; t < n && ((o = e.charCodeAt(t)) === 45 || o === 95 || (o & -33) >= 65 && (o & -33) <= 90 || o >= 48 && o <= 57);)
    t++; return t; }
function Gg(e, t, n, o) { return t = Co(e, t, n), t < n && t++, t; }
function Hx(e, t, n) { let o = -1, r = -1, i = -1, s = t, a = s; for (; s < n;) {
    let c = e.charCodeAt(s++);
    if (c === 59)
        return a;
    c === 34 || c === 39 ? a = s = qg(e, c, s, n) : t === s - 4 && i === 85 && r === 82 && o === 76 && c === 40 ? a = s = qg(e, 41, s, n) : c > 32 && (a = s), i = r, r = o, o = c & -33;
} return a; }
function qg(e, t, n, o) { let r = -1, i = n; for (; i < o;) {
    let s = e.charCodeAt(i++);
    if (s == t && r !== 92)
        return i;
    s == 92 && r === 92 ? r = 0 : r = s;
} throw new Error; }
function up(e, t, n) { return kD(e, t, n, !1), up; }
function dp(e, t) { return kD(e, t, null, !0), dp; }
function xD(e) { PD(jD, Bx, e, !1); }
function Bx(e, t) { for (let n = Fx(t); n >= 0; n = RD(t, n))
    jD(e, SD(t), Px(t)); }
function OD(e) { PD(Qx, $x, e, !0); }
function $x(e, t) { for (let n = Lx(t); n >= 0; n = bD(t, n))
    sr(e, SD(t), !0); }
function kD(e, t, n, o) { let r = g(), i = R(), s = st(2); if (i.firstUpdatePass && FD(i, e, s, o), t !== B && Y(r, s, t)) {
    let a = i.data[te()];
    VD(i, a, r, r[w], e, r[s + 1] = Yx(t, n), o, s);
} }
function PD(e, t, n, o) { let r = R(), i = st(2); r.firstUpdatePass && FD(r, null, i, o); let s = g(); if (n !== B && Y(s, i, n)) {
    let a = r.data[te()];
    if (HD(a, o) && !LD(r, i)) {
        let c = o ? a.classesWithoutHost : a.stylesWithoutHost;
        c !== null && (n = Oi(c, n || "")), od(r, a, s, n, o);
    }
    else
        Zx(r, a, s, s[w], s[i + 1], s[i + 1] = zx(e, t, n), o, i);
} }
function LD(e, t) { return t >= e.expandoStartIndex; }
function FD(e, t, n, o) { let r = e.data; if (r[n + 1] === null) {
    let i = r[te()], s = LD(e, n);
    HD(i, o) && t === null && !s && (t = !1), t = Ux(r, i, t, o), xx(r, i, t, n, s, o);
} }
function Ux(e, t, n, o) { let r = Ki(e), i = o ? t.residualClasses : t.residualStyles; if (r === null)
    (o ? t.classBindings : t.styleBindings) === 0 && (n = tu(null, e, t, n, o), n = Wr(n, t.attrs, o), i = null);
else {
    let s = t.directiveStylingLast;
    if (s === -1 || e[s] !== r)
        if (n = tu(r, e, t, n, o), i === null) {
            let c = Gx(e, t, o);
            c !== void 0 && Array.isArray(c) && (c = tu(null, e, t, c[1], o), c = Wr(c, t.attrs, o), qx(e, t, o, c));
        }
        else
            i = Wx(e, t, o);
} return i !== void 0 && (o ? t.residualClasses = i : t.residualStyles = i), n; }
function Gx(e, t, n) { let o = n ? t.classBindings : t.styleBindings; if (To(o) !== 0)
    return e[Mn(o)]; }
function qx(e, t, n, o) { let r = n ? t.classBindings : t.styleBindings; e[Mn(r)] = o; }
function Wx(e, t, n) { let o, r = t.directiveEnd; for (let i = 1 + t.directiveStylingLast; i < r; i++) {
    let s = e[i].hostAttrs;
    o = Wr(o, s, n);
} return Wr(o, t.attrs, n); }
function tu(e, t, n, o, r) { let i = null, s = n.directiveEnd, a = n.directiveStylingLast; for (a === -1 ? a = n.directiveStart : a++; a < s && (i = t[a], o = Wr(o, i.hostAttrs, r), i !== e);)
    a++; return e !== null && (n.directiveStylingLast = a), o; }
function Wr(e, t, n) { let o = n ? 1 : 2, r = -1; if (t !== null)
    for (let i = 0; i < t.length; i++) {
        let s = t[i];
        typeof s == "number" ? r = s : r === o && (Array.isArray(e) || (e = e === void 0 ? [] : ["", e]), sr(e, s, n ? !0 : t[++i]));
    } return e === void 0 ? null : e; }
function zx(e, t, n) { if (n == null || n === "")
    return L; let o = [], r = Rt(n); if (Array.isArray(r))
    for (let i = 0; i < r.length; i++)
        e(o, r[i], !0);
else if (typeof r == "object")
    for (let i in r)
        r.hasOwnProperty(i) && e(o, i, r[i]);
else
    typeof r == "string" && t(o, r); return o; }
function jD(e, t, n) { sr(e, t, Rt(n)); }
function Qx(e, t, n) { let o = String(t); o !== "" && !o.includes(" ") && sr(e, o, n); }
function Zx(e, t, n, o, r, i, s, a) { r === B && (r = L); let c = 0, l = 0, u = 0 < r.length ? r[0] : null, d = 0 < i.length ? i[0] : null; for (; u !== null || d !== null;) {
    let f = c < r.length ? r[c + 1] : void 0, p = l < i.length ? i[l + 1] : void 0, h = null, v;
    u === d ? (c += 2, l += 2, f !== p && (h = d, v = p)) : d === null || u !== null && u < d ? (c += 2, h = u) : (l += 2, h = d, v = p), h !== null && VD(e, t, n, o, h, v, s, a), u = c < r.length ? r[c] : null, d = l < i.length ? i[l] : null;
} }
function VD(e, t, n, o, r, i, s, a) { if (!(t.type & 3))
    return; let c = e.data, l = c[a + 1], u = Ax(l) ? Wg(c, t, n, r, To(l), s) : void 0; if (!ea(u)) {
    ea(i) || bx(l) && (i = Wg(c, null, n, r, a, s));
    let d = un(te(), n);
    tS(o, s, d, r, i);
} }
function Wg(e, t, n, o, r, i) { let s = t === null, a; for (; r > 0;) {
    let c = e[r], l = Array.isArray(c), u = l ? c[1] : c, d = u === null, f = n[r + 1];
    f === B && (f = d ? L : void 0);
    let p = d ? ji(f, o) : u === o ? f : void 0;
    if (l && !ea(p) && (p = ji(c, o)), ea(p) && (a = p, s))
        return a;
    let h = e[r + 1];
    r = s ? Mn(h) : To(h);
} if (t !== null) {
    let c = i ? t.residualClasses : t.residualStyles;
    c != null && (a = ji(c, o));
} return a; }
function ea(e) { return e !== void 0; }
function Yx(e, t) { return e == null || e === "" || (typeof t == "string" ? e = e + t : typeof e == "object" && (e = $e(Rt(e)))), e; }
function HD(e, t) { return (e.flags & (t ? 8 : 16)) !== 0; }
function BD(e, t = "") { let n = g(), o = R(), r = e + I, i = o.firstCreatePass ? bn(o, r, 1, t, null) : o.data[r], s = $D(o, n, i, t, e); n[r] = s, gr() && rf(o, n, s, i), rt(i, !1); }
var $D = (e, t, n, o, r) => (Qe(!0), Ld(t[w], o));
function Kx(e, t, n, o, r) { let i = !va(t, n); if (Qe(i), i)
    return Ld(t[w], o); let s = t[ue]; return ci(s, e, t, n); }
function UD() { $D = Kx; }
function GD(e, t) { let n = !1, o = it(); for (let i = 1; i < t.length; i += 2)
    n = Y(e, o++, t[i]) || n; if (Nl(o), !n)
    return B; let r = t[0]; for (let i = 1; i < t.length; i += 2)
    r += b(t[i]) + (i + 1 !== t.length ? t[i + 1] : ""); return r; }
function qD(e, t, n, o = "") { return Y(e, ye(), n) ? t + b(n) + o : B; }
function WD(e, t, n, o, r, i = "") { let s = it(), a = Tn(e, s, n, r); return st(2), a ? t + b(n) + o + b(r) + i : B; }
function zD(e, t, n, o, r, i, s, a = "") { let c = it(), l = Ga(e, c, n, r, s); return st(3), l ? t + b(n) + o + b(r) + i + b(s) + a : B; }
function QD(e, t, n, o, r, i, s, a, c, l = "") { let u = it(), d = He(e, u, n, r, s, c); return st(4), d ? t + b(n) + o + b(r) + i + b(s) + a + b(c) + l : B; }
function ZD(e, t, n, o, r, i, s, a, c, l, u, d = "") { let f = it(), p = He(e, f, n, r, s, c); return p = Y(e, f + 4, u) || p, st(5), p ? t + b(n) + o + b(r) + i + b(s) + a + b(c) + l + b(u) + d : B; }
function YD(e, t, n, o, r, i, s, a, c, l, u, d, f, p = "") { let h = it(), v = He(e, h, n, r, s, c); return v = Tn(e, h + 4, u, f) || v, st(6), v ? t + b(n) + o + b(r) + i + b(s) + a + b(c) + l + b(u) + d + b(f) + p : B; }
function KD(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, v = "") { let y = it(), D = He(e, y, n, r, s, c); return D = Ga(e, y + 4, u, f, h) || D, st(7), D ? t + b(n) + o + b(r) + i + b(s) + a + b(c) + l + b(u) + d + b(f) + p + b(h) + v : B; }
function JD(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, v, y, D = "") { let x = it(), ge = He(e, x, n, r, s, c); return ge = He(e, x + 4, u, f, h, y) || ge, st(8), ge ? t + b(n) + o + b(r) + i + b(s) + a + b(c) + l + b(u) + d + b(f) + p + b(h) + v + b(y) + D : B; }
function fp(e) { return sc("", e), fp; }
function sc(e, t, n) { let o = g(), r = qD(o, e, t, n); return r !== B && kt(o, te(), r), sc; }
function pp(e, t, n, o, r) { let i = g(), s = WD(i, e, t, n, o, r); return s !== B && kt(i, te(), s), pp; }
function hp(e, t, n, o, r, i, s) { let a = g(), c = zD(a, e, t, n, o, r, i, s); return c !== B && kt(a, te(), c), hp; }
function gp(e, t, n, o, r, i, s, a, c) { let l = g(), u = QD(l, e, t, n, o, r, i, s, a, c); return u !== B && kt(l, te(), u), gp; }
function mp(e, t, n, o, r, i, s, a, c, l, u) { let d = g(), f = ZD(d, e, t, n, o, r, i, s, a, c, l, u); return f !== B && kt(d, te(), f), mp; }
function vp(e, t, n, o, r, i, s, a, c, l, u, d, f) { let p = g(), h = YD(p, e, t, n, o, r, i, s, a, c, l, u, d, f); return h !== B && kt(p, te(), h), vp; }
function yp(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h) { let v = g(), y = KD(v, e, t, n, o, r, i, s, a, c, l, u, d, f, p, h); return y !== B && kt(v, te(), y), yp; }
function Ep(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, v, y) { let D = g(), x = JD(D, e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, v, y); return x !== B && kt(D, te(), x), Ep; }
function Ip(e) { let t = g(), n = GD(t, e); return n !== B && kt(t, te(), n), Ip; }
function kt(e, t, n) { let o = un(t, e); bv(e[w], o, n); }
function Dp(e, t, n) { kl(t) && (t = t()); let o = g(), r = ye(); if (Y(o, r, t)) {
    let i = R(), s = ke();
    af(s, o, e, t, o[w], n);
} return Dp; }
function XD(e, t) { let n = kl(e); return n && e.set(t), n; }
function Tp(e, t) { let n = g(), o = R(), r = _(); return lp(o, n, n[w], r, e, t), Tp; }
var eT = {};
function Cp(e) { let t = R(), n = g(), o = e + I, r = bn(t, o, 128, null, null); return rt(r, !1), dr(t, n, o, eT), Cp; }
function tT(e) { ne("NgLet"); let t = R(), n = g(), o = te(); return dr(t, n, o, e), e; }
function nT(e) { let t = Tl(), n = Bt(t, I + e); if (n === eT)
    throw new T(314, !1); return n; }
function oT(e, t) { let n = R(), o = g(), r = o[w], i = "data-ng-source-location"; for (let [s, a, c, l] of t) {
    let u = yt(n, s + I), d = un(s + I, o);
    if (!d.hasAttribute(i)) {
        let f = `${e}@o:${a},l:${c},c:${l}`;
        r.setAttribute(d, i, f);
    }
} }
function rT(e) { return Y(g(), ye(), e) ? b(e) : B; }
function iT(e, t, n = "") { return qD(g(), e, t, n); }
function sT(e, t, n, o, r = "") { return WD(g(), e, t, n, o, r); }
function aT(e, t, n, o, r, i, s = "") { return zD(g(), e, t, n, o, r, i, s); }
function cT(e, t, n, o, r, i, s, a, c = "") { return QD(g(), e, t, n, o, r, i, s, a, c); }
function lT(e, t, n, o, r, i, s, a, c, l, u = "") { return ZD(g(), e, t, n, o, r, i, s, a, c, l, u); }
function uT(e, t, n, o, r, i, s, a, c, l, u, d, f = "") { return YD(g(), e, t, n, o, r, i, s, a, c, l, u, d, f); }
function dT(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h = "") { return KD(g(), e, t, n, o, r, i, s, a, c, l, u, d, f, p, h); }
function fT(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, v, y = "") { return JD(g(), e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, v, y); }
function pT(e) { return GD(g(), e); }
function Jx(e, t, n) { let o = R(); if (o.firstCreatePass) {
    let r = we(e);
    cd(n, o.data, o.blueprint, r, !0), cd(t, o.data, o.blueprint, r, !1);
} }
function cd(e, t, n, o, r) { if (e = O(e), Array.isArray(e))
    for (let i = 0; i < e.length; i++)
        cd(e[i], t, n, o, r);
else {
    let i = R(), s = g(), a = _(), c = en(e) ? e : O(e.provide), l = tl(e), u = a.providerIndexes & 1048575, d = a.directiveStart, f = a.providerIndexes >> 20;
    if (en(e) || !e.multi) {
        let p = new yn(l, r, Ho, null), h = ou(c, t, r ? u : u + f, d);
        h === -1 ? (lu(bs(a, s), i, c), nu(i, e, t.length), t.push(c), a.directiveStart++, a.directiveEnd++, r && (a.providerIndexes += 1048576), n.push(p), s.push(p)) : (n[h] = p, s[h] = p);
    }
    else {
        let p = ou(c, t, u + f, d), h = ou(c, t, u, u + f), v = p >= 0 && n[p], y = h >= 0 && n[h];
        if (r && !y || !r && !v) {
            lu(bs(a, s), i, c);
            let D = tO(r ? eO : Xx, n.length, r, o, l, e);
            !r && y && (n[h].providerFactory = D), nu(i, e, t.length, 0), t.push(c), a.directiveStart++, a.directiveEnd++, r && (a.providerIndexes += 1048576), n.push(D), s.push(D);
        }
        else {
            let D = hT(n[r ? h : p], l, !r && o);
            nu(i, e, p > -1 ? p : h, D);
        }
        !r && o && y && n[h].componentProviders++;
    }
} }
function nu(e, t, n, o) { let r = en(t), i = Ch(t); if (r || i) {
    let c = (i ? O(t.useClass) : t).prototype.ngOnDestroy;
    if (c) {
        let l = e.destroyHooks || (e.destroyHooks = []);
        if (!r && t.multi) {
            let u = l.indexOf(n);
            u === -1 ? l.push(n, [o, c]) : l[u + 1].push(o, c);
        }
        else
            l.push(n, c);
    }
} }
function hT(e, t, n) { return n && e.componentProviders++, e.multi.push(t) - 1; }
function ou(e, t, n, o) { for (let r = n; r < o; r++)
    if (t[r] === e)
        return r; return -1; }
function Xx(e, t, n, o, r) { return ld(this.multi, []); }
function eO(e, t, n, o, r) { let i = this.multi, s; if (this.providerFactory) {
    let a = this.providerFactory.componentProviders, c = xr(o, o[m], this.providerFactory.index, r);
    s = c.slice(0, a), ld(i, s);
    for (let l = a; l < c.length; l++)
        s.push(c[l]);
}
else
    s = [], ld(i, s); return s; }
function ld(e, t) { for (let n = 0; n < e.length; n++) {
    let o = e[n];
    t.push(o());
} return t; }
function tO(e, t, n, o, r, i) { let s = new yn(e, n, Ho, null); return s.multi = [], s.index = t, s.componentProviders = 0, hT(s, r, o && !n), s; }
function gT(e, t = []) { return n => { n.providersResolver = (o, r) => Jx(o, r ? r(e) : e, t); }; }
function mT(e) { return t => { e.length < 1 || (t.getExternalStyles = n => e.map(r => r + "?ngcomp" + (n ? "=" + encodeURIComponent(n) : "") + "&e=" + t.encapsulation)); }; }
function vT(e, t, n) { let o = e.\u0275cmp; o.directiveDefs = zs(t, OE), o.pipeDefs = zs(n, Ge); }
function yT(e, t) { return ut(() => { let n = Vi(e); n.declarations = ps(t.declarations || L), n.imports = ps(t.imports || L), n.exports = ps(t.exports || L), t.bootstrap && (n.bootstrap = ps(t.bootstrap)), go.registerNgModule(e, t); }); }
function ps(e) { if (typeof e == "function")
    return e; let t = Ue(e); return t.some(Xo) ? () => t.map(O).map(zg) : t.map(zg); }
function zg(e) { return mf(e) ? e.ngModule : e; }
function ET(e, t, n) { let o = ve() + e, r = g(); return r[o] === B ? dt(r, o, n ? t.call(n) : t()) : ui(r, o); }
function IT(e, t, n, o) { return bT(g(), ve(), e, t, n, o); }
function DT(e, t, n, o, r) { return RT(g(), ve(), e, t, n, o, r); }
function TT(e, t, n, o, r, i) { return AT(g(), ve(), e, t, n, o, r, i); }
function CT(e, t, n, o, r, i, s) { return xT(g(), ve(), e, t, n, o, r, i, s); }
function NT(e, t, n, o, r, i, s, a) { let c = ve() + e, l = g(), u = He(l, c, n, o, r, i); return Y(l, c + 4, s) || u ? dt(l, c + 5, a ? t.call(a, n, o, r, i, s) : t(n, o, r, i, s)) : ui(l, c + 5); }
function MT(e, t, n, o, r, i, s, a, c) { let l = ve() + e, u = g(), d = He(u, l, n, o, r, i); return Tn(u, l + 4, s, a) || d ? dt(u, l + 6, c ? t.call(c, n, o, r, i, s, a) : t(n, o, r, i, s, a)) : ui(u, l + 6); }
function wT(e, t, n, o, r, i, s, a, c, l) { let u = ve() + e, d = g(), f = He(d, u, n, o, r, i); return Ga(d, u + 4, s, a, c) || f ? dt(d, u + 7, l ? t.call(l, n, o, r, i, s, a, c) : t(n, o, r, i, s, a, c)) : ui(d, u + 7); }
function _T(e, t, n, o, r, i, s, a, c, l, u) { let d = ve() + e, f = g(), p = He(f, d, n, o, r, i); return He(f, d + 4, s, a, c, l) || p ? dt(f, d + 8, u ? t.call(u, n, o, r, i, s, a, c, l) : t(n, o, r, i, s, a, c, l)) : ui(f, d + 8); }
function ST(e, t, n, o) { return OT(g(), ve(), e, t, n, o); }
function vi(e, t) { let n = e[t]; return n === B ? void 0 : n; }
function bT(e, t, n, o, r, i) { let s = t + n; return Y(e, s, r) ? dt(e, s + 1, i ? o.call(i, r) : o(r)) : vi(e, s + 1); }
function RT(e, t, n, o, r, i, s) { let a = t + n; return Tn(e, a, r, i) ? dt(e, a + 2, s ? o.call(s, r, i) : o(r, i)) : vi(e, a + 2); }
function AT(e, t, n, o, r, i, s, a) { let c = t + n; return Ga(e, c, r, i, s) ? dt(e, c + 3, a ? o.call(a, r, i, s) : o(r, i, s)) : vi(e, c + 3); }
function xT(e, t, n, o, r, i, s, a, c) { let l = t + n; return He(e, l, r, i, s, a) ? dt(e, l + 4, c ? o.call(c, r, i, s, a) : o(r, i, s, a)) : vi(e, l + 4); }
function OT(e, t, n, o, r, i) { let s = t + n, a = !1; for (let c = 0; c < r.length; c++)
    Y(e, s++, r[c]) && (a = !0); return a ? dt(e, s, o.apply(i, r)) : vi(e, s); }
function kT(e, t) { let n = R(), o, r = e + I; n.firstCreatePass ? (o = nO(t, n.pipeRegistry), n.data[r] = o, o.onDestroy && (n.destroyHooks ??= []).push(r, o.onDestroy)) : o = n.data[r]; let i = o.factory || (o.factory = jt(o.type, !0)), s, a = Ie(Ho); try {
    let c = Ss(!1), l = i();
    return Ss(c), dr(n, g(), r, l), l;
}
finally {
    Ie(a);
} }
function nO(e, t) { if (t)
    for (let n = t.length - 1; n >= 0; n--) {
        let o = t[n];
        if (e === o.name)
            return o;
    } }
function PT(e, t, n) { let o = e + I, r = g(), i = Bt(r, o); return yi(r, o) ? bT(r, ve(), t, i.transform, n, i) : i.transform(n); }
function LT(e, t, n, o) { let r = e + I, i = g(), s = Bt(i, r); return yi(i, r) ? RT(i, ve(), t, s.transform, n, o, s) : s.transform(n, o); }
function FT(e, t, n, o, r) { let i = e + I, s = g(), a = Bt(s, i); return yi(s, i) ? AT(s, ve(), t, a.transform, n, o, r, a) : a.transform(n, o, r); }
function jT(e, t, n, o, r, i) { let s = e + I, a = g(), c = Bt(a, s); return yi(a, s) ? xT(a, ve(), t, c.transform, n, o, r, i, c) : c.transform(n, o, r, i); }
function VT(e, t, n) { let o = e + I, r = g(), i = Bt(r, o); return yi(r, o) ? OT(r, ve(), t, i.transform, n, i) : i.transform.apply(i, n); }
function yi(e, t) { return e[m].data[t].pure; }
function HT(e, t) { return La(e, t); }
function BT(e, t) { return () => { try {
    return go.getComponentDependencies(e, t).dependencies;
}
catch (n) {
    throw console.error(`Computing dependencies in local compilation mode for the component "${e.name}" failed with the exception:`, n), n;
} }; }
function $T(e, t) { let n = z(e); n !== null && (n.debugInfo = t); }
function UT(e, t, n) { let o = `./@ng/component?c=${e}&t=${encodeURIComponent(t)}`; return new URL(o, n).href; }
function GT(e, t, n, o, r = null, i = null) { let s = z(e); t.apply(null, [e, n, ...o]); let { newDef: a, oldDef: c } = oO(s, z(e)); if (e[nn] = a, c.tView) {
    let l = $M().values();
    for (let u of l)
        nt(u) && u[Q] === null && Cs(r, i, a, c, u);
} }
function oO(e, t) { let n = W({}, e); return { newDef: Object.assign(e, t, { directiveDefs: n.directiveDefs, pipeDefs: n.pipeDefs, setInput: n.setInput, type: n.type }), oldDef: n }; }
function Cs(e, t, n, o, r) { let i = r[m]; if (i === o.tView) {
    iO(e, t, n, o, r);
    return;
} for (let s = I; s < i.bindingStartIndex; s++) {
    let a = r[s];
    if (K(a)) {
        ee(a[$]) && Cs(e, t, n, o, a[$]);
        for (let c = G; c < a.length; c++)
            Cs(e, t, n, o, a[c]);
    }
    else
        ee(a) && Cs(e, t, n, o, a);
} }
function rO(e, t) { e.componentReplaced?.(t.id); }
function iO(e, t, n, o, r) { let i = r[H], s = r[$], a = r[Q], c = r[le], l = r[k].get(q, null), u = () => { if (o.encapsulation === Nt.ShadowDom) {
    let h = s.cloneNode(!1);
    s.replaceWith(h), s = h;
} let d = $v(n), f = Da(a, d, i, zd(n), s, c, null, null, null, null, null); sO(a, r, f, c.index), si(r[m], r); let p = r[We].rendererFactory; rO(p, o), f[w] = p.createRenderer(s, n), ty(r[m], r), aO(c), ka(d, f, i), Iy(d, f, d.template, i); }; l === null ? Qg(e, t, u) : l.run(() => Qg(e, t, u)); }
function Qg(e, t, n) {
    try {
        n();
    }
    catch (o) {
        let r = o;
        if (t !== null && r.message) {
            let i = r.message + (r.stack ? `
` + r.stack : "");
            e?.hot?.send?.("angular:invalidate", { id: t, message: i, error: !0 });
        }
        throw o;
    }
}
function sO(e, t, n, o) { for (let r = I; r < e[m].bindingStartIndex; r++) {
    let i = e[r];
    if ((ee(i) || K(i)) && i[pe] === t) {
        i[pe] = n;
        break;
    }
} e[Ht] === t && (e[Ht] = n), e[cr] === t && (e[cr] = n), n[pe] = t[pe], t[pe] = null, e[o] = n; }
function aO(e) { if (e.projection !== null) {
    for (let t of e.projection)
        na(t) && (t.projectionNext = null, t.flags &= -3);
    e.projection = null;
} }
var Ee = { \u0275\u0275animateEnter: Mr, \u0275\u0275animateEnterListener: wr, \u0275\u0275animateLeave: _r, \u0275\u0275animateLeaveListener: Zs, \u0275\u0275attribute: Gf, \u0275\u0275defineComponent: xE, \u0275\u0275defineDirective: kE, \u0275\u0275defineInjectable: j, \u0275\u0275defineInjector: er, \u0275\u0275defineNgModule: bf, \u0275\u0275definePipe: PE, \u0275\u0275directiveInject: Ho, \u0275\u0275getInheritedFactory: Cm, \u0275\u0275inject: fe, \u0275\u0275injectAttribute: oa, \u0275\u0275invalidFactory: eE, \u0275\u0275invalidFactoryDep: Li, \u0275\u0275templateRefExtractor: HT, \u0275\u0275resetView: yl, \u0275\u0275HostDirectivesFeature: HE, \u0275\u0275NgOnChangesFeature: am, \u0275\u0275ProvidersFeature: gT, \u0275\u0275CopyDefinitionFeature: VE, \u0275\u0275InheritDefinitionFeature: Rf, \u0275\u0275ExternalStylesFeature: mT, \u0275\u0275nextContext: vD, \u0275\u0275namespaceHTML: Rl, \u0275\u0275namespaceMathML: bl, \u0275\u0275namespaceSVG: Sl, \u0275\u0275enableBindings: hl, \u0275\u0275disableBindings: gl, \u0275\u0275elementStart: ec, \u0275\u0275elementEnd: tc, \u0275\u0275element: zf, \u0275\u0275elementContainerStart: rc, \u0275\u0275elementContainerEnd: gi, \u0275\u0275domElement: Qf, \u0275\u0275domElementStart: nc, \u0275\u0275domElementEnd: oc, \u0275\u0275domElementContainer: Jf, \u0275\u0275domElementContainerStart: ic, \u0275\u0275domElementContainerEnd: Kf, \u0275\u0275domTemplate: xf, \u0275\u0275domListener: cp, \u0275\u0275elementContainer: Yf, \u0275\u0275pureFunction0: ET, \u0275\u0275pureFunction1: IT, \u0275\u0275pureFunction2: DT, \u0275\u0275pureFunction3: TT, \u0275\u0275pureFunction4: CT, \u0275\u0275pureFunction5: NT, \u0275\u0275pureFunction6: MT, \u0275\u0275pureFunction7: wT, \u0275\u0275pureFunction8: _T, \u0275\u0275pureFunctionV: ST, \u0275\u0275getCurrentView: KI, \u0275\u0275restoreView: vl, \u0275\u0275listener: sp, \u0275\u0275projection: ED, \u0275\u0275syntheticHostProperty: tp, \u0275\u0275syntheticHostListener: ap, \u0275\u0275pipeBind1: PT, \u0275\u0275pipeBind2: LT, \u0275\u0275pipeBind3: FT, \u0275\u0275pipeBind4: jT, \u0275\u0275pipeBindV: VT, \u0275\u0275projectionDef: yD, \u0275\u0275domProperty: ep, \u0275\u0275ariaProperty: Uf, \u0275\u0275property: Wf, \u0275\u0275pipe: kT, \u0275\u0275queryRefresh: TD, \u0275\u0275queryAdvance: wD, \u0275\u0275viewQuery: DD, \u0275\u0275viewQuerySignal: MD, \u0275\u0275loadQuery: CD, \u0275\u0275contentQuery: ID, \u0275\u0275contentQuerySignal: ND, \u0275\u0275reference: _D, \u0275\u0275classMap: OD, \u0275\u0275styleMap: xD, \u0275\u0275styleProp: up, \u0275\u0275classProp: dp, \u0275\u0275advance: Uv, \u0275\u0275template: Af, \u0275\u0275conditional: GI, \u0275\u0275conditionalCreate: UI, \u0275\u0275conditionalBranchCreate: Xa, \u0275\u0275defer: hI, \u0275\u0275deferWhen: gI, \u0275\u0275deferOnIdle: EI, \u0275\u0275deferOnImmediate: TI, \u0275\u0275deferOnTimer: MI, \u0275\u0275deferOnHover: SI, \u0275\u0275deferOnInteraction: AI, \u0275\u0275deferOnViewport: kI, \u0275\u0275deferPrefetchWhen: mI, \u0275\u0275deferPrefetchOnIdle: II, \u0275\u0275deferPrefetchOnImmediate: CI, \u0275\u0275deferPrefetchOnTimer: wI, \u0275\u0275deferPrefetchOnHover: bI, \u0275\u0275deferPrefetchOnInteraction: xI, \u0275\u0275deferPrefetchOnViewport: PI, \u0275\u0275deferHydrateWhen: vI, \u0275\u0275deferHydrateNever: yI, \u0275\u0275deferHydrateOnIdle: DI, \u0275\u0275deferHydrateOnImmediate: NI, \u0275\u0275deferHydrateOnTimer: _I, \u0275\u0275deferHydrateOnHover: RI, \u0275\u0275deferHydrateOnInteraction: OI, \u0275\u0275deferHydrateOnViewport: LI, \u0275\u0275deferEnableTimerScheduling: tI, \u0275\u0275repeater: QI, \u0275\u0275repeaterCreate: zI, \u0275\u0275repeaterTrackByIndex: qI, \u0275\u0275repeaterTrackByIdentity: WI, \u0275\u0275componentInstance: $I, \u0275\u0275text: BD, \u0275\u0275textInterpolate: fp, \u0275\u0275textInterpolate1: sc, \u0275\u0275textInterpolate2: pp, \u0275\u0275textInterpolate3: hp, \u0275\u0275textInterpolate4: gp, \u0275\u0275textInterpolate5: mp, \u0275\u0275textInterpolate6: vp, \u0275\u0275textInterpolate7: yp, \u0275\u0275textInterpolate8: Ep, \u0275\u0275textInterpolateV: Ip, \u0275\u0275i18n: pD, \u0275\u0275i18nAttributes: hD, \u0275\u0275i18nExp: ip, \u0275\u0275i18nStart: op, \u0275\u0275i18nEnd: rp, \u0275\u0275i18nApply: gD, \u0275\u0275i18nPostprocess: mD, \u0275\u0275resolveWindow: jv, \u0275\u0275resolveDocument: Vv, \u0275\u0275resolveBody: Gd, \u0275\u0275setComponentScope: vT, \u0275\u0275setNgModuleScope: yT, \u0275\u0275registerNgModuleType: wf, \u0275\u0275getComponentDepsFactory: BT, \u0275setClassDebugInfo: $T, \u0275\u0275declareLet: Cp, \u0275\u0275storeLet: tT, \u0275\u0275readContextLet: nT, \u0275\u0275attachSourceLocations: oT, \u0275\u0275interpolate: rT, \u0275\u0275interpolate1: iT, \u0275\u0275interpolate2: sT, \u0275\u0275interpolate3: aT, \u0275\u0275interpolate4: cT, \u0275\u0275interpolate5: lT, \u0275\u0275interpolate6: uT, \u0275\u0275interpolate7: dT, \u0275\u0275interpolate8: fT, \u0275\u0275interpolateV: pT, \u0275\u0275sanitizeHtml: Vd, \u0275\u0275sanitizeStyle: Hd, \u0275\u0275sanitizeResourceUrl: Ia, \u0275\u0275sanitizeScript: $d, \u0275\u0275validateAttribute: Ud, \u0275\u0275sanitizeUrl: Bd, \u0275\u0275sanitizeUrlOrResourceUrl: Pv, \u0275\u0275trustConstantHtml: Ov, \u0275\u0275trustConstantResourceUrl: kv, forwardRef: Jo, resolveForwardRef: O, \u0275\u0275twoWayProperty: Dp, \u0275\u0275twoWayBindingSet: XD, \u0275\u0275twoWayListener: Tp, \u0275\u0275replaceMetadata: GT, \u0275\u0275getReplaceMetadataURL: UT }, no = null;
function qT(e) { no !== null && (e.defaultEncapsulation !== no.defaultEncapsulation || e.preserveWhitespaces !== no.preserveWhitespaces) || (no = e); }
function cO() { return no; }
function lO() { no = null; }
var Ar = [];
function uO(e, t) { Ar.push({ moduleType: e, ngModule: t }); }
var ru = !1;
function WT() { if (!ru) {
    ru = !0;
    try {
        for (let e = Ar.length - 1; e >= 0; e--) {
            let { moduleType: t, ngModule: n } = Ar[e];
            n.declarations && n.declarations.every(zT) && (Ar.splice(e, 1), gO(t, n));
        }
    }
    finally {
        ru = !1;
    }
} }
function zT(e) { return Array.isArray(e) ? e.every(zT) : !!O(e); }
function QT(e, t = {}) { ZT(e, t), t.id !== void 0 && wf(e, t.id), uO(e, t); }
function ZT(e, t, n = !1) { let o = Ue(t.declarations || L), r = null; Object.defineProperty(e, ki, { configurable: !0, get: () => (r === null && (r = ie({ usage: 0, kind: "NgModule", type: e }).compileNgModule(Ee, `ng:///${e.name}/\u0275mod.js`, { type: e, bootstrap: Ue(t.bootstrap || L).map(O), declarations: o.map(O), imports: Ue(t.imports || L).map(O).map(Zg), exports: Ue(t.exports || L).map(O).map(Zg), schemas: t.schemas ? Ue(t.schemas) : null, id: t.id || null }), r.schemas || (r.schemas = [])), r) }); let i = null; Object.defineProperty(e, Xe, { get: () => { if (i === null) {
        let a = ie({ usage: 0, kind: "NgModule", type: e });
        i = a.compileFactory(Ee, `ng:///${e.name}/\u0275fac.js`, { name: e.name, type: e, deps: ra(e), target: a.FactoryTarget.NgModule, typeArgumentCount: 0 });
    } return i; }, configurable: !1 }); let s = null; Object.defineProperty(e, Qo, { get: () => { if (s === null) {
        let a = { name: e.name, type: e, providers: t.providers || L, imports: [(t.imports || L).map(O), (t.exports || L).map(O)] };
        s = ie({ usage: 0, kind: "NgModule", type: e }).compileInjector(Ee, `ng:///${e.name}/\u0275inj.js`, a);
    } return s; }, configurable: !1 }); }
function dO(e, t) { let n = `Unexpected "${Re(e)}" found in the "declarations" array of the`, o = `"${Re(e)}" is marked as standalone and can't be declared in any NgModule - did you intend to import it instead (by adding it to the "imports" array)?`; return `${n} ${t}, ${o}`; }
var fO = new WeakMap, pO = new WeakMap;
function hO() { fO = new WeakMap, pO = new WeakMap, Ar.length = 0, CR.clear(); }
function gO(e, t) { let n = Ue(t.declarations || L), o = Mp(e); n.forEach(r => { if (r = O(r), r.hasOwnProperty(nn)) {
    let s = z(r);
    Np(s, o);
}
else
    !r.hasOwnProperty(nr) && !r.hasOwnProperty(or) && (r.ngSelectorScope = e); }); }
function Np(e, t) { e.directiveDefs = () => Array.from(t.compilation.directives).map(n => n.hasOwnProperty(nn) ? z(n) : Ae(n)).filter(n => !!n), e.pipeDefs = () => Array.from(t.compilation.pipes).map(n => Ge(n)), e.schemas = t.schemas, e.tView = null; }
function Mp(e) { if (hn(e)) {
    let t = go.getNgModuleScope(e), n = Vi(e);
    return W({ schemas: n.schemas || null }, t);
}
else if (ar(e)) {
    if ((z(e) || Ae(e)) !== null)
        return { schemas: null, compilation: { directives: new Set, pipes: new Set }, exported: { directives: new Set([e]), pipes: new Set } };
    if (Ge(e) !== null)
        return { schemas: null, compilation: { directives: new Set, pipes: new Set }, exported: { directives: new Set, pipes: new Set([e]) } };
} throw new Error(`${e.name} does not have a module def (\u0275mod property)`); }
function Zg(e) { return mf(e) ? e.ngModule : e; }
var iu = 0;
function YT(e, t) {
    let n = null;
    fR(e, t), JT(e, t), Object.defineProperty(e, nn, { get: () => {
            if (n === null) {
                let o = ie({ usage: 0, kind: "component", type: e });
                if (ME(t)) {
                    let u = [`Component '${e.name}' is not resolved:`];
                    throw t.templateUrl && u.push(` - templateUrl: ${t.templateUrl}`), t.styleUrls && t.styleUrls.length && u.push(` - styleUrls: ${JSON.stringify(t.styleUrls)}`), t.styleUrl && u.push(` - styleUrl: ${t.styleUrl}`), u.push("Did you run and wait for 'resolveComponentResources()'?"), new Error(u.join(`
`));
                }
                let r = cO(), i = t.preserveWhitespaces;
                i === void 0 && (r !== null && r.preserveWhitespaces !== void 0 ? i = r.preserveWhitespaces : i = !1);
                let s = t.encapsulation;
                s === void 0 && (r !== null && r.defaultEncapsulation !== void 0 ? s = r.defaultEncapsulation : s = Nt.Emulated);
                let a = t.templateUrl || `ng:///${e.name}/template.html`, c = XT(e, t), l = Ce(W({}, c), { typeSourceSpan: o.createParseSourceSpan("Component", e.name, a), template: t.template || "", preserveWhitespaces: i, styles: typeof t.styles == "string" ? [t.styles] : t.styles || L, animations: t.animations, declarations: [], changeDetection: t.changeDetection, encapsulation: s, interpolation: t.interpolation, viewProviders: t.viewProviders || null, hasDirectiveDependencies: !c.isStandalone || t.imports != null && t.imports.length > 0 });
                iu++;
                try {
                    if (l.usesInheritance && eC(e), n = o.compileComponent(Ee, a, l), l.isStandalone) {
                        let u = Ue(t.imports || L), { directiveDefs: d, pipeDefs: f } = mO(e, u);
                        n.directiveDefs = d, n.pipeDefs = f, n.dependencies = () => u.map(O);
                    }
                }
                finally {
                    iu--;
                }
                if (iu === 0 && WT(), vO(e)) {
                    let u = Mp(e.ngSelectorScope);
                    Np(n, u);
                }
                if (t.schemas)
                    if (l.isStandalone)
                        n.schemas = t.schemas;
                    else
                        throw new Error(`The 'schemas' was specified for the ${Re(e)} but is only valid on a component that is standalone.`);
                else
                    l.isStandalone && (n.schemas = []);
            }
            return n;
        }, set: o => { n = o; }, configurable: !1 });
}
function mO(e, t) { return { directiveDefs: () => Tr(e) ? [...go.getStandaloneComponentScope(e, t).compilation.directives].map(i => z(i) || Ae(i)).filter(i => i !== null) : [], pipeDefs: () => Tr(e) ? [...go.getStandaloneComponentScope(e, t).compilation.pipes].map(i => Ge(i)).filter(i => i !== null) : [] }; }
function vO(e) { return e.ngSelectorScope !== void 0; }
function wp(e, t) { let n = null; JT(e, t || {}), Object.defineProperty(e, nr, { get: () => { if (n === null) {
        let o = KT(e, t || {});
        n = ie({ usage: 0, kind: "directive", type: e }).compileDirective(Ee, o.sourceMapUrl, o.metadata);
    } return n; }, configurable: !1 }); }
function KT(e, t) { let n = e && e.name, o = `ng:///${n}/\u0275dir.js`, r = ie({ usage: 0, kind: "directive", type: e }), i = XT(e, t); return i.typeSourceSpan = r.createParseSourceSpan("Directive", n, o), i.usesInheritance && eC(e), { metadata: i, sourceMapUrl: o }; }
function JT(e, t) { let n = null; Object.defineProperty(e, Xe, { get: () => { if (n === null) {
        let o = KT(e, t), r = ie({ usage: 0, kind: "directive", type: e });
        n = r.compileFactory(Ee, `ng:///${e.name}/\u0275fac.js`, { name: o.metadata.name, type: o.metadata.type, typeArgumentCount: 0, deps: ra(e), target: r.FactoryTarget.Directive });
    } return n; }, configurable: !1 }); }
function yO(e) { return Object.getPrototypeOf(e.prototype) === Object.prototype; }
function XT(e, t) { let n = md(), o = n.ownPropMetadata(e); return { name: e.name, type: e, selector: t.selector !== void 0 ? t.selector : null, host: t.host || Le, propMetadata: o, inputs: t.inputs || L, outputs: t.outputs || L, queries: Yg(e, o, tC), lifecycle: { usesOnChanges: n.hasLifecycleHook(e, "ngOnChanges") }, typeSourceSpan: null, usesInheritance: !yO(e), exportAs: DO(t.exportAs), providers: t.providers || null, viewQueries: Yg(e, o, nC), isStandalone: t.standalone === void 0 ? !0 : !!t.standalone, isSignal: !!t.signals, hostDirectives: t.hostDirectives?.map(r => typeof r == "function" ? { directive: r } : r) || null }; }
function eC(e) { let t = Object.prototype, n = Object.getPrototypeOf(e.prototype).constructor; for (; n && n !== t;)
    !Ae(n) && !z(n) && CO(n) && wp(n, null), n = Object.getPrototypeOf(n); }
function EO(e) { return typeof e == "string" ? rC(e) : O(e); }
function IO(e, t) { return { propertyName: e, predicate: EO(t.selector), descendants: t.descendants, first: t.first, read: t.read ? t.read : null, static: !!t.static, emitDistinctChangesOnly: !!t.emitDistinctChangesOnly, isSignal: !!t.isSignal }; }
function Yg(e, t, n) { let o = []; for (let r in t)
    if (t.hasOwnProperty(r)) {
        let i = t[r];
        i.forEach(s => { if (n(s)) {
            if (!s.selector)
                throw new Error(`Can't construct a query for the property "${r}" of "${Re(e)}" since the query selector wasn't defined.`);
            if (i.some(oC))
                throw new Error("Cannot combine @Input decorators with query decorators");
            o.push(IO(r, s));
        } });
    } return o; }
function DO(e) { return e === void 0 ? null : rC(e); }
function tC(e) { let t = e.ngMetadataName; return t === "ContentChild" || t === "ContentChildren"; }
function nC(e) { let t = e.ngMetadataName; return t === "ViewChild" || t === "ViewChildren"; }
function oC(e) { return e.ngMetadataName === "Input"; }
function rC(e) { return e.split(",").map(t => t.trim()); }
var TO = ["ngOnChanges", "ngOnInit", "ngOnDestroy", "ngDoCheck", "ngAfterViewInit", "ngAfterViewChecked", "ngAfterContentInit", "ngAfterContentChecked"];
function CO(e) { let t = md(); if (TO.some(o => t.hasLifecycleHook(e, o)))
    return !0; let n = t.propMetadata(e); for (let o in n) {
    let r = n[o];
    for (let i = 0; i < r.length; i++) {
        let s = r[i], a = s.ngMetadataName;
        if (oC(s) || tC(s) || nC(s) || a === "Output" || a === "HostBinding" || a === "HostListener")
            return !0;
    }
} return !1; }
function iC(e, t) { let n = null, o = null; Object.defineProperty(e, Xe, { get: () => { if (o === null) {
        let r = Kg(e, t), i = ie({ usage: 0, kind: "pipe", type: r.type });
        o = i.compileFactory(Ee, `ng:///${r.name}/\u0275fac.js`, { name: r.name, type: r.type, typeArgumentCount: 0, deps: ra(e), target: i.FactoryTarget.Pipe });
    } return o; }, configurable: !1 }), Object.defineProperty(e, or, { get: () => { if (n === null) {
        let r = Kg(e, t);
        n = ie({ usage: 0, kind: "pipe", type: r.type }).compilePipe(Ee, `ng:///${r.name}/\u0275pipe.js`, r);
    } return n; }, configurable: !1 }); }
function Kg(e, t) { return { type: e, name: e.name, pipeName: t.name, pure: t.pure !== void 0 ? t.pure : !0, isStandalone: t.standalone === void 0 ? !0 : !!t.standalone }; }
var sC = Qr("Directive", (e = {}) => e, void 0, void 0, (e, t) => wp(e, t)), NO = Qr("Component", (e = {}) => W({ changeDetection: ia.Default }, e), sC, void 0, (e, t) => YT(e, t)), MO = Qr("Pipe", e => W({ pure: !0 }, e), void 0, void 0, (e, t) => iC(e, t)), wO = wt("Input", e => e ? typeof e == "string" ? { alias: e } : e : {}), _O = wt("Output", e => ({ alias: e })), SO = wt("HostBinding", e => ({ hostPropertyName: e })), bO = wt("HostListener", (e, t) => ({ eventName: e, args: t })), RO = Qr("NgModule", e => e, void 0, void 0, (e, t) => QT(e, t)), ta = class {
    ngModuleFactory;
    componentFactories;
    constructor(t, n) { this.ngModuleFactory = t, this.componentFactories = n; }
}, AO = (() => { class e {
    compileModuleSync(n) { return new Eo(n); }
    compileModuleAsync(n) { return Promise.resolve(this.compileModuleSync(n)); }
    compileModuleAndAllComponentsSync(n) { let o = this.compileModuleSync(n), r = rn(n), i = eo(r.declarations).reduce((s, a) => { let c = z(a); return c && s.push(new Qt(c)), s; }, []); return new ta(o, i); }
    compileModuleAndAllComponentsAsync(n) { return Promise.resolve(this.compileModuleAndAllComponentsSync(n)); }
    clearCache() { }
    clearCacheFor(n) { }
    getModuleId(n) { }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = j({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })(), aC = new C(""), ud = class {
}, xO = (() => { class e {
    zone = E(q);
    changeDetectionScheduler = E(Ne);
    applicationRef = E(Ye);
    applicationErrorHandler = E(ct);
    _onMicrotaskEmptySubscription;
    initialize() { this._onMicrotaskEmptySubscription || (this._onMicrotaskEmptySubscription = this.zone.onMicrotaskEmpty.subscribe({ next: () => { this.changeDetectionScheduler.runningTick || this.zone.run(() => { try {
            this.applicationRef.dirtyFlags |= 1, this.applicationRef._tick();
        }
        catch (n) {
            this.applicationErrorHandler(n);
        } }); } })); }
    ngOnDestroy() { this._onMicrotaskEmptySubscription?.unsubscribe(); }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = j({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })(), cC = new C("", { factory: () => !1 });
function ac({ ngZoneFactory: e, ignoreChangesOutsideZone: t, scheduleInRootZone: n }) { return e ??= () => new q(Ce(W({}, cc()), { scheduleInRootZone: n })), [{ provide: q, useFactory: e }, { provide: Fe, multi: !0, useFactory: () => { let o = E(xO, { optional: !0 }); return () => o.initialize(); } }, { provide: Fe, multi: !0, useFactory: () => { let o = E(kO); return () => { o.initialize(); }; } }, t === !0 ? { provide: Pl, useValue: !0 } : [], { provide: ns, useValue: n ?? Qv }, { provide: ct, useFactory: () => { let o = E(q), r = E(Se), i; return s => { o.runOutsideAngular(() => { r.destroyed && !i ? setTimeout(() => { throw s; }) : (i ??= r.get(et), i.handleError(s)); }); }; } }]; }
function OO(e) { let t = e?.ignoreChangesOutsideZone, n = e?.scheduleInRootZone, o = ac({ ngZoneFactory: () => { let r = cc(e); return r.scheduleInRootZone = n, r.shouldCoalesceEventChangeDetection && ne("NgZone_CoalesceEvent"), new q(r); }, ignoreChangesOutsideZone: t, scheduleInRootZone: n }); return qe([{ provide: cC, useValue: !0 }, { provide: Wn, useValue: !1 }, o]); }
function cc(e) { return { enableLongStackTrace: !1, shouldCoalesceEventChangeDetection: e?.eventCoalescing ?? !1, shouldCoalesceRunChangeDetection: e?.runCoalescing ?? !1 }; }
var kO = (() => { class e {
    subscription = new pd;
    initialized = !1;
    zone = E(q);
    pendingTasks = E(Et);
    initialize() { if (this.initialized)
        return; this.initialized = !0; let n = null; !this.zone.isStable && !this.zone.hasPendingMacrotasks && !this.zone.hasPendingMicrotasks && (n = this.pendingTasks.add()), this.zone.runOutsideAngular(() => { this.subscription.add(this.zone.onStable.subscribe(() => { q.assertNotInAngularZone(), queueMicrotask(() => { n !== null && !this.zone.hasPendingMacrotasks && !this.zone.hasPendingMicrotasks && (this.pendingTasks.remove(n), n = null); }); })); }), this.subscription.add(this.zone.onUnstable.subscribe(() => { q.assertInAngularZone(), n ??= this.pendingTasks.add(); })); }
    ngOnDestroy() { this.subscription.unsubscribe(); }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = j({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })();
var lc = (() => { class e {
    applicationErrorHandler = E(ct);
    appRef = E(Ye);
    taskService = E(Et);
    ngZone = E(q);
    zonelessEnabled = E(Wn);
    tracing = E(Po, { optional: !0 });
    disableScheduling = E(Pl, { optional: !0 }) ?? !1;
    zoneIsDefined = typeof Zone < "u" && !!Zone.root.run;
    schedulerTickApplyArgs = [{ data: { __scheduler_tick__: !0 } }];
    subscriptions = new pd;
    angularZoneId = this.zoneIsDefined ? this.ngZone._inner?.get(Fs) : null;
    scheduleInRootZone = !this.zonelessEnabled && this.zoneIsDefined && (E(ns, { optional: !0 }) ?? !1);
    cancelScheduledCallback = null;
    useMicrotaskScheduler = !1;
    runningTick = !1;
    pendingRenderTaskId = null;
    constructor() { this.subscriptions.add(this.appRef.afterTick.subscribe(() => { this.runningTick || this.cleanup(); })), this.subscriptions.add(this.ngZone.onUnstable.subscribe(() => { this.runningTick || this.cleanup(); })), this.disableScheduling ||= !this.zonelessEnabled && (this.ngZone instanceof po || !this.zoneIsDefined); }
    notify(n) { if (!this.zonelessEnabled && n === 5)
        return; let o = !1; switch (n) {
        case 0: {
            this.appRef.dirtyFlags |= 2;
            break;
        }
        case 3:
        case 2:
        case 4:
        case 5:
        case 1: {
            this.appRef.dirtyFlags |= 4;
            break;
        }
        case 6: {
            this.appRef.dirtyFlags |= 2, o = !0;
            break;
        }
        case 12: {
            this.appRef.dirtyFlags |= 16, o = !0;
            break;
        }
        case 13: {
            this.appRef.dirtyFlags |= 2, o = !0;
            break;
        }
        case 11: {
            o = !0;
            break;
        }
        case 9:
        case 8:
        case 7:
        case 10:
        default: this.appRef.dirtyFlags |= 8;
    } if (this.appRef.tracingSnapshot = this.tracing?.snapshot(this.appRef.tracingSnapshot) ?? null, !this.shouldScheduleTick(o))
        return; let r = this.useMicrotaskScheduler ? ug : Zv; this.pendingRenderTaskId = this.taskService.add(), this.scheduleInRootZone ? this.cancelScheduledCallback = Zone.root.run(() => r(() => this.tick())) : this.cancelScheduledCallback = this.ngZone.runOutsideAngular(() => r(() => this.tick())); }
    shouldScheduleTick(n) { return !(this.disableScheduling && !n || this.appRef.destroyed || this.pendingRenderTaskId !== null || this.runningTick || this.appRef._runningTick || !this.zonelessEnabled && this.zoneIsDefined && Zone.current.get(Fs + this.angularZoneId)); }
    tick() { if (this.runningTick || this.appRef.destroyed)
        return; if (this.appRef.dirtyFlags === 0) {
        this.cleanup();
        return;
    } !this.zonelessEnabled && this.appRef.dirtyFlags & 7 && (this.appRef.dirtyFlags |= 1); let n = this.taskService.add(); try {
        this.ngZone.run(() => { this.runningTick = !0, this.appRef._tick(); }, void 0, this.schedulerTickApplyArgs);
    }
    catch (o) {
        this.taskService.remove(n), this.applicationErrorHandler(o);
    }
    finally {
        this.cleanup();
    } this.useMicrotaskScheduler = !0, ug(() => { this.useMicrotaskScheduler = !1, this.taskService.remove(n); }); }
    ngOnDestroy() { this.subscriptions.unsubscribe(), this.cleanup(); }
    cleanup() { if (this.runningTick = !1, this.cancelScheduledCallback?.(), this.cancelScheduledCallback = null, this.pendingRenderTaskId !== null) {
        let n = this.pendingRenderTaskId;
        this.pendingRenderTaskId = null, this.taskService.remove(n);
    } }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = j({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })();
function PO() { return ne("NgZoneless"), qe([{ provide: Ne, useExisting: lc }, { provide: q, useClass: po }, { provide: Wn, useValue: !0 }, { provide: ns, useValue: !1 }, []]); }
function LO() { return typeof $localize < "u" && $localize.locale || mi; }
var _p = new C("", { providedIn: "root", factory: () => E(_p, { optional: !0, skipSelf: !0 }) || LO() }), FO = new C("", { providedIn: "root", factory: () => QA }), jO = new C(""), VO = new C(""), lC = (function (e) { return e[e.Error = 0] = "Error", e[e.Warning = 1] = "Warning", e[e.Ignore = 2] = "Ignore", e; })(lC || {}), dd = class {
    name;
    callback;
    constructor(t, n) { this.name = t, this.callback = n; }
};
function HO(e) { return e.map(t => t.nativeElement); }
var zr = class {
    nativeNode;
    constructor(t) { this.nativeNode = t; }
    get parent() { let t = this.nativeNode.parentNode; return t ? new wn(t) : null; }
    get injector() { return KM(this.nativeNode); }
    get componentInstance() { let t = this.nativeNode; return t && (Xh(t) || YM(t)); }
    get context() { return Xh(this.nativeNode) || ZM(this.nativeNode); }
    get listeners() { return nw(this.nativeNode).filter(t => t.type === "dom"); }
    get references() { return ew(this.nativeNode); }
    get providerTokens() { return JM(this.nativeNode); }
}, wn = class extends zr {
    constructor(t) { super(t); }
    get nativeElement() { return this.nativeNode.nodeType == Node.ELEMENT_NODE ? this.nativeNode : null; }
    get name() { let t = _e(this.nativeNode), n = t ? t.lView : null; return n !== null ? n[m].data[t.nodeIndex].value : this.nativeNode.nodeName; }
    get properties() { let t = _e(this.nativeNode), n = t ? t.lView : null; if (n === null)
        return {}; let o = n[m].data, r = o[t.nodeIndex], i = {}; return BO(this.nativeElement, i), UO(i, r, n, o), i; }
    get attributes() { let t = {}, n = this.nativeElement; if (!n)
        return t; let o = _e(n), r = o ? o.lView : null; if (r === null)
        return {}; let i = r[m].data[o.nodeIndex].attrs, s = []; if (i) {
        let a = 0;
        for (; a < i.length;) {
            let c = i[a];
            if (typeof c != "string")
                break;
            let l = i[a + 1];
            t[c] = l, s.push(c.toLowerCase()), a += 2;
        }
    } for (let a of n.attributes)
        s.includes(a.name) || (t[a.name] = a.value); return t; }
    get styles() { return this.nativeElement?.style ?? {}; }
    get classes() { let t = {}, o = this.nativeElement.className; return (typeof o != "string" ? o.baseVal.split(" ") : o.split(" ")).forEach(i => t[i] = !0), t; }
    get childNodes() { let t = this.nativeNode.childNodes, n = []; for (let o = 0; o < t.length; o++) {
        let r = t[o];
        n.push(No(r));
    } return n; }
    get children() { let t = this.nativeElement; if (!t)
        return []; let n = t.children, o = []; for (let r = 0; r < n.length; r++) {
        let i = n[r];
        o.push(No(i));
    } return o; }
    query(t) { return this.queryAll(t)[0] || null; }
    queryAll(t) { let n = []; return Jg(this, t, n, !0), n; }
    queryAllNodes(t) { let n = []; return Jg(this, t, n, !1), n; }
    triggerEventHandler(t, n) { let o = this.nativeNode, r = []; this.listeners.forEach(i => { if (i.name === t) {
        let s = i.callback;
        s.call(o, n), r.push(s);
    } }), typeof o.eventListeners == "function" && o.eventListeners(t).forEach(i => { if (i.toString().indexOf("__ngUnwrap__") !== -1) {
        let s = i("__ngUnwrap__");
        return r.indexOf(s) === -1 && s.call(o, n);
    } }); }
};
function BO(e, t) { if (e) {
    let n = Object.getPrototypeOf(e), o = Node.prototype;
    for (; n !== null && n !== o;) {
        let r = Object.getOwnPropertyDescriptors(n);
        for (let i in r)
            if (!i.startsWith("__") && !i.startsWith("on")) {
                let s = e[i];
                $O(s) && (t[i] = s);
            }
        n = Object.getPrototypeOf(n);
    }
} }
function $O(e) { return typeof e == "string" || typeof e == "boolean" || typeof e == "number" || e === null; }
function Jg(e, t, n, o) { let r = _e(e.nativeNode), i = r ? r.lView : null; if (i !== null) {
    let s = i[m].data[r.nodeIndex];
    gn(s, i, t, n, o, e.nativeNode);
}
else
    Sp(e.nativeNode, t, n, o); }
function gn(e, t, n, o, r, i) { let s = Mh(e, t); if (e.type & 11) {
    if (su(s, n, o, r, i), Me(e)) {
        let c = me(e.index, t);
        c && c[m].firstChild && gn(c[m].firstChild, c, n, o, r, i);
    }
    else
        e.child && gn(e.child, t, n, o, r, i), s && Sp(s, n, o, r);
    let a = t[e.index];
    K(a) && Xg(a, n, o, r, i);
}
else if (e.type & 4) {
    let a = t[e.index];
    su(a[ze], n, o, r, i), Xg(a, n, o, r, i);
}
else if (e.type & 16) {
    let a = t[X], l = a[le].projection[e.projection];
    if (Array.isArray(l))
        for (let u of l)
            su(u, n, o, r, i);
    else if (l) {
        let u = a[Q], d = u[m].data[l.index];
        gn(d, u, n, o, r, i);
    }
}
else
    e.child && gn(e.child, t, n, o, r, i); if (i !== s) {
    let a = e.flags & 2 ? e.projectionNext : e.next;
    a && gn(a, t, n, o, r, i);
} }
function Xg(e, t, n, o, r) { for (let i = G; i < e.length; i++) {
    let s = e[i], a = s[m].firstChild;
    a && gn(a, s, t, n, o, r);
} }
function su(e, t, n, o, r) { if (r !== e) {
    let i = No(e);
    if (!i)
        return;
    (o && i instanceof wn && t(i) && n.indexOf(i) === -1 || !o && t(i) && n.indexOf(i) === -1) && n.push(i);
} }
function Sp(e, t, n, o) { let r = e.childNodes, i = r.length; for (let s = 0; s < i; s++) {
    let a = r[s], c = No(a);
    c && ((o && c instanceof wn && t(c) && n.indexOf(c) === -1 || !o && t(c) && n.indexOf(c) === -1) && n.push(c), Sp(a, t, n, o));
} }
function UO(e, t, n, o) { let r = t.propertyBindings; if (r !== null)
    for (let i = 0; i < r.length; i++) {
        let s = r[i], c = o[s].split(E_), l = c[0];
        if (c.length > 1) {
            let u = c[1];
            for (let d = 1; d < c.length - 1; d++)
                u += b(n[s + d - 1]) + c[d + 1];
            e[l] = u;
        }
        else
            e[l] = n[s];
    } }
var au = "__ng_debug__";
function No(e) { return e instanceof Node ? (e.hasOwnProperty(au) || (e[au] = e.nodeType == Node.ELEMENT_NODE ? new wn(e) : new zr(e)), e[au]) : null; }
var Ei = class {
    destroyed = !1;
    listeners = null;
    errorHandler = E(et, { optional: !0 });
    destroyRef = E(je);
    constructor() { this.destroyRef.onDestroy(() => { this.destroyed = !0, this.listeners = null; }); }
    subscribe(t) { if (this.destroyed)
        throw new T(953, !1); return (this.listeners ??= []).push(t), { unsubscribe: () => { let n = this.listeners?.indexOf(t); n !== void 0 && n !== -1 && this.listeners?.splice(n, 1); } }; }
    emit(t) { if (this.destroyed) {
        console.warn(Ko(953, !1));
        return;
    } if (this.listeners === null)
        return; let n = A(null); try {
        for (let o of this.listeners)
            try {
                o(t);
            }
            catch (r) {
                this.errorHandler?.handleError(r);
            }
    }
    finally {
        A(n);
    } }
};
function GO(e) { return e.destroyRef; }
function Ke(e) { return ah(e); }
function An(e, t) { return _i(e, t?.equal); }
var bp = class {
    [ae];
    constructor(t) { this[ae] = t; }
    destroy() { this[ae].destroy(); }
};
function fC(e, t) { let n = t?.injector ?? E(ce), o = t?.manualCleanup !== !0 ? n.get(je) : null, r, i = n.get(dn, null, { optional: !0 }), s = n.get(Ne); return i !== null ? (r = zO(i.view, s, e), o instanceof Yo && o._lView === i.view && (o = null)) : r = QO(e, n.get(vr), s), r.injector = n, o !== null && (r.onDestroyFn = o.onDestroy(() => r.destroy())), new bp(r); }
var pC = Ce(W({}, ch), { cleanupFns: void 0, zone: null, onDestroyFn: fn, run() { let e = Gn(!1); try {
        lh(this);
    }
    finally {
        Gn(e);
    } }, cleanup() { if (!this.cleanupFns?.length)
        return; let e = A(null); try {
        for (; this.cleanupFns.length;)
            this.cleanupFns.pop()();
    }
    finally {
        this.cleanupFns = [], A(e);
    } } }), qO = Ce(W({}, pC), { consumerMarkedDirty() { this.scheduler.schedule(this), this.notifier.notify(12); }, destroy() { Lt(this), this.onDestroyFn(), this.cleanup(), this.scheduler.remove(this); } }), WO = Ce(W({}, pC), { consumerMarkedDirty() { this.view[N] |= 8192, $t(this.view), this.notifier.notify(13); }, destroy() { Lt(this), this.onDestroyFn(), this.cleanup(), this.view[mt]?.delete(this); } });
function zO(e, t, n) { let o = Object.create(WO); return o.view = e, o.zone = typeof Zone < "u" ? Zone.current : null, o.notifier = t, o.fn = hC(o, n), e[mt] ??= new Set, e[mt].add(o), o.consumerMarkedDirty(o), o; }
function QO(e, t, n) { let o = Object.create(qO); return o.fn = hC(o, e), o.scheduler = t, o.notifier = n, o.zone = typeof Zone < "u" ? Zone.current : null, o.scheduler.add(o), o.notifier.notify(12), o; }
function hC(e, t) { return () => { t(n => (e.cleanupFns ??= []).push(n)); }; }
var ZO = e => e;
function Rp(e, t) { if (typeof e == "function") {
    let n = xc(e, ZO, t?.equal);
    return uC(n, t?.debugName);
}
else {
    let n = xc(e.source, e.computation, e.equal);
    return uC(n, e.debugName);
} }
function uC(e, t) { let n = e[ae], o = e; return o.set = r => ih(n, r), o.update = r => sh(n, r), o.asReadonly = qn.bind(e), o; }
function YO(e) { let t = e.request, n = e.params ?? t ?? (() => null); return new uc(n, JO(e), e.defaultValue, e.equal ? KO(e.equal) : void 0, e.injector ?? E(ce)); }
var Ap = class {
    value;
    constructor(t) { this.value = t, this.value.set = this.set.bind(this), this.value.update = this.update.bind(this), this.value.asReadonly = qn; }
    isError = An(() => this.status() === "error");
    update(t) { this.set(t(Ke(this.value))); }
    isLoading = An(() => this.status() === "loading" || this.status() === "reloading");
    isValueDefined = An(() => this.isError() ? !1 : this.value() !== void 0);
    hasValue() { return this.isValueDefined(); }
    asReadonly() { return this; }
}, uc = class extends Ap {
    loaderFn;
    equal;
    pendingTasks;
    state;
    extRequest;
    effectRef;
    pendingController;
    resolvePendingTask = void 0;
    destroyed = !1;
    unregisterOnDestroy;
    constructor(t, n, o, r, i) { super(An(() => { let s = this.state().stream?.(); if (!s || this.state().status === "loading" && this.error())
        return o; if (!xp(s))
        throw new Op(this.error()); return s.value; }, { equal: r })), this.loaderFn = n, this.equal = r, this.extRequest = Rp({ source: t, computation: s => ({ request: s, reload: 0 }) }), this.state = Rp({ source: this.extRequest, computation: (s, a) => { let c = s.request === void 0 ? "idle" : "loading"; return a ? { extRequest: s, status: c, previousStatus: dC(a.value), stream: a.value.extRequest.request === s.request ? a.value.stream : void 0 } : { extRequest: s, status: c, previousStatus: "idle", stream: void 0 }; } }), this.effectRef = fC(this.loadEffect.bind(this), { injector: i, manualCleanup: !0 }), this.pendingTasks = i.get(mr), this.unregisterOnDestroy = i.get(je).onDestroy(() => this.destroy()); }
    status = An(() => dC(this.state()));
    error = An(() => { let t = this.state().stream?.(); return t && !xp(t) ? t.error : void 0; });
    set(t) { if (this.destroyed)
        return; let n = Ke(this.error), o = Ke(this.state); if (!n) {
        let r = Ke(this.value);
        if (o.status === "local" && (this.equal ? this.equal(r, t) : r === t))
            return;
    } this.state.set({ extRequest: o.extRequest, status: "local", previousStatus: "local", stream: Ut({ value: t }) }), this.abortInProgressLoad(); }
    reload() { let { status: t } = Ke(this.state); return t === "idle" || t === "loading" ? !1 : (this.extRequest.update(({ request: n, reload: o }) => ({ request: n, reload: o + 1 })), !0); }
    destroy() { this.destroyed = !0, this.unregisterOnDestroy(), this.effectRef.destroy(), this.abortInProgressLoad(), this.state.set({ extRequest: { request: void 0, reload: 0 }, status: "idle", previousStatus: "idle", stream: void 0 }); }
    loadEffect() { return Pt(this, null, function* () { let t = this.extRequest(), { status: n, previousStatus: o } = Ke(this.state); if (t.request === void 0)
        return; if (n !== "loading")
        return; this.abortInProgressLoad(); let r = this.resolvePendingTask = this.pendingTasks.add(), { signal: i } = this.pendingController = new AbortController; try {
        let s = yield Ke(() => this.loaderFn({ params: t.request, request: t.request, abortSignal: i, previous: { status: o } }));
        if (i.aborted || Ke(this.extRequest) !== t)
            return;
        this.state.set({ extRequest: t, status: "resolved", previousStatus: "resolved", stream: s });
    }
    catch (s) {
        if (i.aborted || Ke(this.extRequest) !== t)
            return;
        this.state.set({ extRequest: t, status: "resolved", previousStatus: "error", stream: Ut({ error: Pp(s) }) });
    }
    finally {
        r?.(), r = void 0;
    } }); }
    abortInProgressLoad() { Ke(() => this.pendingController?.abort()), this.pendingController = void 0, this.resolvePendingTask?.(), this.resolvePendingTask = void 0; }
};
function KO(e) { return (t, n) => t === void 0 || n === void 0 ? t === n : e(t, n); }
function JO(e) { return XO(e) ? e.stream : t => Pt(null, null, function* () { try {
    return Ut({ value: yield e.loader(t) });
}
catch (n) {
    return Ut({ error: Pp(n) });
} }); }
function XO(e) { return !!e.stream; }
function dC(e) { switch (e.status) {
    case "loading": return e.extRequest.reload === 0 ? "loading" : "reloading";
    case "resolved": return xp(e.stream()) ? "resolved" : "error";
    default: return e.status;
} }
function xp(e) { return e.error === void 0; }
function Pp(e) { return e instanceof Error ? e : new kp(e); }
var Op = class extends Error {
    constructor(t) { super(t.message, { cause: t }); }
}, kp = class extends Error {
    constructor(t) { super(String(t), { cause: t }); }
};
var Hp = { JSACTION: "__jsaction", OWNER: "__owner" }, yC = {};
function ek(e) { return e[Hp.JSACTION]; }
function gC(e, t) { e[Hp.JSACTION] = t; }
function tk(e) { return yC[e]; }
function nk(e, t) { yC[e] = t; }
var M = { AUXCLICK: "auxclick", CHANGE: "change", CLICK: "click", CLICKMOD: "clickmod", CLICKONLY: "clickonly", DBLCLICK: "dblclick", FOCUS: "focus", FOCUSIN: "focusin", BLUR: "blur", FOCUSOUT: "focusout", SUBMIT: "submit", KEYDOWN: "keydown", KEYPRESS: "keypress", KEYUP: "keyup", MOUSEUP: "mouseup", MOUSEDOWN: "mousedown", MOUSEOVER: "mouseover", MOUSEOUT: "mouseout", MOUSEENTER: "mouseenter", MOUSELEAVE: "mouseleave", MOUSEMOVE: "mousemove", POINTERUP: "pointerup", POINTERDOWN: "pointerdown", POINTEROVER: "pointerover", POINTEROUT: "pointerout", POINTERENTER: "pointerenter", POINTERLEAVE: "pointerleave", POINTERMOVE: "pointermove", POINTERCANCEL: "pointercancel", GOTPOINTERCAPTURE: "gotpointercapture", LOSTPOINTERCAPTURE: "lostpointercapture", ERROR: "error", LOAD: "load", UNLOAD: "unload", TOUCHSTART: "touchstart", TOUCHEND: "touchend", TOUCHMOVE: "touchmove", INPUT: "input", SCROLL: "scroll", TOGGLE: "toggle", CUSTOM: "_custom" }, ok = [M.MOUSEENTER, M.MOUSELEAVE, "pointerenter", "pointerleave"], rk = [M.CLICK, M.DBLCLICK, M.FOCUSIN, M.FOCUSOUT, M.KEYDOWN, M.KEYUP, M.KEYPRESS, M.MOUSEOVER, M.MOUSEOUT, M.SUBMIT, M.TOUCHSTART, M.TOUCHEND, M.TOUCHMOVE, "touchcancel", "auxclick", "change", "compositionstart", "compositionupdate", "compositionend", "beforeinput", "input", "select", "copy", "cut", "paste", "mousedown", "mouseup", "wheel", "contextmenu", "dragover", "dragenter", "dragleave", "drop", "dragstart", "dragend", "pointerdown", "pointermove", "pointerup", "pointercancel", "pointerover", "pointerout", "gotpointercapture", "lostpointercapture", "ended", "loadedmetadata", "pagehide", "pageshow", "visibilitychange", "beforematch"], EC = [M.FOCUS, M.BLUR, M.ERROR, M.LOAD, M.TOGGLE], mc = e => EC.indexOf(e) >= 0, ik = rk.concat(EC), IC = e => ik.indexOf(e) >= 0;
function sk(e) { return e === M.MOUSEENTER ? M.MOUSEOVER : e === M.MOUSELEAVE ? M.MOUSEOUT : e === M.POINTERENTER ? M.POINTEROVER : e === M.POINTERLEAVE ? M.POINTEROUT : e; }
function ak(e, t, n, o) { let r = !1; mc(t) && (r = !0); let i = typeof o == "boolean" ? { capture: r, passive: o } : r; return e.addEventListener(t, n, i), { eventType: t, handler: n, capture: r, passive: o }; }
function ck(e, t) { if (e.removeEventListener) {
    let n = typeof t.passive == "boolean" ? { capture: t.capture } : t.capture;
    e.removeEventListener(t.eventType, t.handler, n);
}
else
    e.detachEvent && e.detachEvent(`on${t.eventType}`, t.handler); }
function lk(e) { e.preventDefault ? e.preventDefault() : e.returnValue = !1; }
var mC = typeof navigator < "u" && /Macintosh/.test(navigator.userAgent);
function uk(e) { return e.which === 2 || e.which == null && e.button === 4; }
function dk(e) { return mC && e.metaKey || !mC && e.ctrlKey || uk(e) || e.shiftKey; }
function fk(e, t, n) { let o = e.relatedTarget; return (e.type === M.MOUSEOVER && t === M.MOUSEENTER || e.type === M.MOUSEOUT && t === M.MOUSELEAVE || e.type === M.POINTEROVER && t === M.POINTERENTER || e.type === M.POINTEROUT && t === M.POINTERLEAVE) && (!o || o !== n && !n.contains(o)); }
function pk(e, t) { let n = {}; for (let o in e) {
    if (o === "srcElement" || o === "target")
        continue;
    let r = o, i = e[r];
    typeof i != "function" && (n[r] = i);
} return e.type === M.MOUSEOVER ? n.type = M.MOUSEENTER : e.type === M.MOUSEOUT ? n.type = M.MOUSELEAVE : e.type === M.POINTEROVER ? n.type = M.POINTERENTER : n.type = M.POINTERLEAVE, n.target = n.srcElement = t, n.bubbles = !1, n._originalEvent = e, n; }
var hk = typeof navigator < "u" && /iPhone|iPad|iPod/.test(navigator.userAgent), hc = class {
    element;
    handlerInfos = [];
    constructor(t) { this.element = t; }
    addEventListener(t, n, o) { hk && (this.element.style.cursor = "pointer"), this.handlerInfos.push(ak(this.element, t, n(this.element), o)); }
    cleanUp() { for (let t = 0; t < this.handlerInfos.length; t++)
        ck(this.element, this.handlerInfos[t]); this.handlerInfos = []; }
}, gk = { NAMESPACE_ACTION_SEPARATOR: ".", EVENT_ACTION_SEPARATOR: ":" };
function Yt(e) { return e.eventType; }
function Bp(e, t) { e.eventType = t; }
function fc(e) { return e.event; }
function DC(e, t) { e.event = t; }
function TC(e) { return e.targetElement; }
function CC(e, t) { e.targetElement = t; }
function NC(e) { return e.eic; }
function mk(e, t) { e.eic = t; }
function vk(e) { return e.timeStamp; }
function yk(e, t) { e.timeStamp = t; }
function pc(e) { return e.eia; }
function MC(e, t, n) { e.eia = [t, n]; }
function Lp(e) { e.eia = void 0; }
function dc(e) { return e[1]; }
function Ek(e) { return e.eirp; }
function wC(e, t) { e.eirp = t; }
function _C(e) { return e.eir; }
function SC(e, t) { e.eir = t; }
function bC(e) { return { eventType: e.eventType, event: e.event, targetElement: e.targetElement, eic: e.eic, eia: e.eia, timeStamp: e.timeStamp, eirp: e.eirp, eiack: e.eiack, eir: e.eir }; }
function Ik(e, t, n, o, r, i, s, a) { return { eventType: e, event: t, targetElement: n, eic: o, timeStamp: r, eia: i, eirp: s, eiack: a }; }
var Fp = class e {
    eventInfo;
    constructor(t) { this.eventInfo = t; }
    getEventType() { return Yt(this.eventInfo); }
    setEventType(t) { Bp(this.eventInfo, t); }
    getEvent() { return fc(this.eventInfo); }
    setEvent(t) { DC(this.eventInfo, t); }
    getTargetElement() { return TC(this.eventInfo); }
    setTargetElement(t) { CC(this.eventInfo, t); }
    getContainer() { return NC(this.eventInfo); }
    setContainer(t) { mk(this.eventInfo, t); }
    getTimestamp() { return vk(this.eventInfo); }
    setTimestamp(t) { yk(this.eventInfo, t); }
    getAction() { let t = pc(this.eventInfo); if (t)
        return { name: t[0], element: t[1] }; }
    setAction(t) { if (!t) {
        Lp(this.eventInfo);
        return;
    } MC(this.eventInfo, t.name, t.element); }
    getIsReplay() { return Ek(this.eventInfo); }
    setIsReplay(t) { wC(this.eventInfo, t); }
    getResolved() { return _C(this.eventInfo); }
    setResolved(t) { SC(this.eventInfo, t); }
    clone() { return new e(bC(this.eventInfo)); }
}, Dk = {}, Tk = /\s*;\s*/, Ck = M.CLICK, jp = class {
    a11yClickSupport = !1;
    clickModSupport = !0;
    syntheticMouseEventSupport;
    updateEventInfoForA11yClick = void 0;
    preventDefaultForA11yClick = void 0;
    populateClickOnlyAction = void 0;
    constructor({ syntheticMouseEventSupport: t = !1, clickModSupport: n = !0 } = {}) { this.syntheticMouseEventSupport = t, this.clickModSupport = n; }
    resolveEventType(t) { this.clickModSupport && Yt(t) === M.CLICK && dk(fc(t)) ? Bp(t, M.CLICKMOD) : this.a11yClickSupport && this.updateEventInfoForA11yClick(t); }
    resolveAction(t) { _C(t) || (this.populateAction(t, TC(t)), SC(t, !0)); }
    resolveParentAction(t) { let n = pc(t), o = n && dc(n); Lp(t); let r = o && this.getParentNode(o); r && this.populateAction(t, r); }
    populateAction(t, n) { let o = n; for (; o && o !== NC(t) && (o.nodeType === Node.ELEMENT_NODE && this.populateActionOnElement(o, t), !pc(t));)
        o = this.getParentNode(o); let r = pc(t); if (r && (this.a11yClickSupport && this.preventDefaultForA11yClick(t), this.syntheticMouseEventSupport && (Yt(t) === M.MOUSEENTER || Yt(t) === M.MOUSELEAVE || Yt(t) === M.POINTERENTER || Yt(t) === M.POINTERLEAVE)))
        if (fk(fc(t), Yt(t), dc(r))) {
            let i = pk(fc(t), dc(r));
            DC(t, i), CC(t, dc(r));
        }
        else
            Lp(t); }
    getParentNode(t) { let n = t[Hp.OWNER]; if (n)
        return n; let o = t.parentNode; return o?.nodeName === "#document-fragment" ? o?.host ?? null : o; }
    populateActionOnElement(t, n) { let o = this.parseActions(t), r = o[Yt(n)]; r !== void 0 && MC(n, r, t), this.a11yClickSupport && this.populateClickOnlyAction(t, n, o); }
    parseActions(t) { let n = ek(t); if (!n) {
        let o = t.getAttribute(zn.JSACTION);
        if (!o)
            n = Dk, gC(t, n);
        else {
            if (n = tk(o), !n) {
                n = {};
                let r = o.split(Tk);
                for (let i = 0; i < r.length; i++) {
                    let s = r[i];
                    if (!s)
                        continue;
                    let a = s.indexOf(gk.EVENT_ACTION_SEPARATOR), c = a !== -1, l = c ? s.substr(0, a).trim() : Ck, u = c ? s.substr(a + 1).trim() : s;
                    n[l] = u;
                }
                nk(o, n);
            }
            gC(t, n);
        }
    } return n; }
    addA11yClickSupport(t, n, o) { this.a11yClickSupport = !0, this.updateEventInfoForA11yClick = t, this.preventDefaultForA11yClick = n, this.populateClickOnlyAction = o; }
}, RC = (function (e) { return e[e.I_AM_THE_JSACTION_FRAMEWORK = 0] = "I_AM_THE_JSACTION_FRAMEWORK", e; })(RC || {}), Vp = class {
    dispatchDelegate;
    actionResolver;
    eventReplayer;
    eventReplayScheduled = !1;
    replayEventInfoWrappers = [];
    constructor(t, { actionResolver: n, eventReplayer: o } = {}) { this.dispatchDelegate = t, this.actionResolver = n, this.eventReplayer = o; }
    dispatch(t) { let n = new Fp(t); this.actionResolver?.resolveEventType(t), this.actionResolver?.resolveAction(t); let o = n.getAction(); if (o && Nk(o.element, n) && lk(n.getEvent()), this.eventReplayer && n.getIsReplay()) {
        this.scheduleEventInfoWrapperReplay(n);
        return;
    } this.dispatchDelegate(n); }
    scheduleEventInfoWrapperReplay(t) { this.replayEventInfoWrappers.push(t), !this.eventReplayScheduled && (this.eventReplayScheduled = !0, Promise.resolve().then(() => { this.eventReplayScheduled = !1, this.eventReplayer(this.replayEventInfoWrappers); })); }
};
function Nk(e, t) { return e.tagName === "A" && (t.getEventType() === M.CLICK || t.getEventType() === M.CLICKMOD); }
var AC = Symbol.for("propagationStopped"), $p = { REPLAY: 101 };
var Mk = "`preventDefault` called during event replay.";
var wk = "`composedPath` called during event replay.", gc = class {
    dispatchDelegate;
    clickModSupport;
    actionResolver;
    dispatcher;
    constructor(t, n = !0) { this.dispatchDelegate = t, this.clickModSupport = n, this.actionResolver = new jp({ clickModSupport: n }), this.dispatcher = new Vp(o => { this.dispatchToDelegate(o); }, { actionResolver: this.actionResolver }); }
    dispatch(t) { this.dispatcher.dispatch(t); }
    dispatchToDelegate(t) { for (t.getIsReplay() && bk(t), _k(t); t.getAction();) {
        if (Rk(t), mc(t.getEventType()) && t.getAction().element !== t.getTargetElement() || (this.dispatchDelegate(t.getEvent(), t.getAction().name), Sk(t)))
            return;
        this.actionResolver.resolveParentAction(t.eventInfo);
    } }
};
function _k(e) { let t = e.getEvent(), n = e.getEvent().stopPropagation.bind(t), o = () => { t[AC] = !0, n(); }; xn(t, "stopPropagation", o), xn(t, "stopImmediatePropagation", o); }
function Sk(e) { return !!e.getEvent()[AC]; }
function bk(e) { let t = e.getEvent(), n = e.getTargetElement(), o = t.preventDefault.bind(t); xn(t, "target", n), xn(t, "eventPhase", $p.REPLAY), xn(t, "preventDefault", () => { throw o(), new Error(Mk + ""); }), xn(t, "composedPath", () => { throw new Error(wk + ""); }); }
function Rk(e) { let t = e.getEvent(), n = e.getAction()?.element; n && xn(t, "currentTarget", n, { configurable: !0 }); }
function xn(e, t, n, { configurable: o = !1 } = {}) { Object.defineProperty(e, t, { value: n, configurable: o }); }
function xC(e, t) { e.ecrd(n => { t.dispatch(n); }, RC.I_AM_THE_JSACTION_FRAMEWORK); }
function Ak(e) { return e?.q ?? []; }
function xk(e) { e && (vC(e.c, e.et, e.h), vC(e.c, e.etc, e.h, !0)); }
function vC(e, t, n, o) { for (let r = 0; r < t.length; r++)
    e.removeEventListener(t[r], n, o); }
var Ok = !1, OC = (() => { class e {
    static MOUSE_SPECIAL_SUPPORT = Ok;
    containerManager;
    eventHandlers = {};
    browserEventTypeToExtraEventTypes = {};
    dispatcher = null;
    queuedEventInfos = [];
    constructor(n) { this.containerManager = n; }
    handleEvent(n, o, r) { let i = Ik(n, o, o.target, r, Date.now()); this.handleEventInfo(i); }
    handleEventInfo(n) { if (!this.dispatcher) {
        wC(n, !0), this.queuedEventInfos?.push(n);
        return;
    } this.dispatcher(n); }
    addEvent(n, o, r) { if (n in this.eventHandlers || !this.containerManager || !e.MOUSE_SPECIAL_SUPPORT && ok.indexOf(n) >= 0)
        return; let i = (a, c, l) => { this.handleEvent(a, c, l); }; this.eventHandlers[n] = i; let s = sk(o || n); if (s !== n) {
        let a = this.browserEventTypeToExtraEventTypes[s] || [];
        a.push(n), this.browserEventTypeToExtraEventTypes[s] = a;
    } this.containerManager.addEventListener(s, a => c => { i(n, c, a); }, r); }
    replayEarlyEvents(n = window._ejsa) { n && (this.replayEarlyEventInfos(n.q), xk(n), delete window._ejsa); }
    replayEarlyEventInfos(n) { for (let o = 0; o < n.length; o++) {
        let r = n[o], i = this.getEventTypesForBrowserEventType(r.eventType);
        for (let s = 0; s < i.length; s++) {
            let a = bC(r);
            Bp(a, i[s]), this.handleEventInfo(a);
        }
    } }
    getEventTypesForBrowserEventType(n) { let o = []; return this.eventHandlers[n] && o.push(n), this.browserEventTypeToExtraEventTypes[n] && o.push(...this.browserEventTypeToExtraEventTypes[n]), o; }
    handler(n) { return this.eventHandlers[n]; }
    cleanUp() { this.containerManager?.cleanUp(), this.containerManager = null, this.eventHandlers = {}, this.browserEventTypeToExtraEventTypes = {}, this.dispatcher = null, this.queuedEventInfos = []; }
    registerDispatcher(n, o) { this.ecrd(n, o); }
    ecrd(n, o) { if (this.dispatcher = n, this.queuedEventInfos?.length) {
        for (let r = 0; r < this.queuedEventInfos.length; r++)
            this.handleEventInfo(this.queuedEventInfos[r]);
        this.queuedEventInfos = null;
    } }
} return e; })();
function kC(e, t = window) { return Ak(t._ejsas?.[e]); }
function Up(e, t = window) { t._ejsas && (t._ejsas[e] = void 0); }
import "rxjs";
import "@angular/core/primitives/signals";
import "@angular/core/primitives/di";
import "rxjs/operators";
typeof globalThis.ngServerMode > "u" && (globalThis.ngServerMode = typeof window > "u");
var Nc = Symbol("InputSignalNode#UNSET"), eN = Ce(W({}, Ac), { transformFn: void 0, applyValueToInputSignal(e, t) { Rc(e, t); } }), DF = Symbol();
function tN(e, t) { let n = Object.create(eN); n.value = e, n.transformFn = t?.transform; function o() { if (Ni(n), n.value === Nc) {
    let r = null;
    throw new T(-950, r);
} return n.value; } return o[ae] = n, o; }
var Uo = (function (e) { return e[e.Directive = 0] = "Directive", e[e.Component = 1] = "Component", e[e.Injectable = 2] = "Injectable", e[e.Pipe = 3] = "Pipe", e[e.NgModule = 4] = "NgModule", e; })(Uo || {});
var PC = class {
    attributeName;
    constructor(t) { this.attributeName = t; }
    __NG_ELEMENT_ID__ = () => oa(this.attributeName);
    toString() { return `HostAttributeToken ${this.attributeName}`; }
}, kk = new C("");
kk.__NG_ELEMENT_ID__ = e => { let t = _(); if (t === null)
    throw new T(204, !1); if (t.type & 2)
    return t.value; if (e & 8)
    return null; throw new T(204, !1); };
function TF(e) { return new Ei; }
function LC(e, t) { return tN(e, t); }
function Pk(e) { return tN(Nc, e); }
var CF = (LC.required = Pk, LC);
function FC(e, t) { return Cf(t); }
function Lk(e, t) { return Nf(t); }
var NF = (FC.required = Lk, FC);
function MF(e, t) { return Mf(t); }
function jC(e, t) { return Cf(t); }
function Fk(e, t) { return Nf(t); }
var wF = (jC.required = Fk, jC);
function _F(e, t) { return Mf(t); }
function nN(e, t) { let n = Object.create(eN), o = new Ei; n.value = e; function r() { return Ni(n), VC(n.value), n.value; } return r[ae] = n, r.asReadonly = qn.bind(r), r.set = i => { n.equal(n.value, i) || (Rc(n, i), o.emit(i)); }, r.update = i => { VC(n.value), r.set(i(n.value)); }, r.subscribe = o.subscribe.bind(o), r.destroyRef = o.destroyRef, r; }
function VC(e) { if (e === Nc)
    throw new T(952, !1); }
function HC(e, t) { return nN(e, t); }
function jk(e) { return nN(Nc, e); }
var SF = (HC.required = jk, HC), oN = !0, qo = class {
}, bF = wt("ContentChildren", (e, t = {}) => W({ selector: e, first: !1, isViewQuery: !1, descendants: !1, emitDistinctChangesOnly: oN }, t), qo), RF = wt("ContentChild", (e, t = {}) => W({ selector: e, first: !0, isViewQuery: !1, descendants: !0 }, t), qo), AF = wt("ViewChildren", (e, t = {}) => W({ selector: e, first: !1, isViewQuery: !0, descendants: !0, emitDistinctChangesOnly: oN }, t), qo), xF = wt("ViewChild", (e, t) => W({ selector: e, first: !0, isViewQuery: !0, descendants: !0 }, t), qo);
function Vk(e, t, n) { let o = new Eo(n); return Promise.resolve(o); }
function BC(e) { for (let t = e.length - 1; t >= 0; t--)
    if (e[t] !== void 0)
        return e[t]; }
var Ec = new C(""), Hk = new C("");
function Ii(e) { return !e.moduleRef; }
function rN(e) { let t = Ii(e) ? e.r3Injector : e.moduleRef.injector, n = t.get(q); return n.run(() => { Ii(e) ? e.r3Injector.resolveInjectorInitializers() : e.moduleRef.resolveInjectorInitializers(); let o = t.get(ct), r; if (n.runOutsideAngular(() => { r = n.onError.subscribe({ next: o }); }), Ii(e)) {
    let i = () => t.destroy(), s = e.platformInjector.get(Ec);
    s.add(i), t.onDestroy(() => { r.unsubscribe(), s.delete(i); });
}
else {
    let i = () => e.moduleRef.destroy(), s = e.platformInjector.get(Ec);
    s.add(i), e.moduleRef.onDestroy(() => { Nr(e.allPlatformModules, e.moduleRef), r.unsubscribe(), s.delete(i); });
} return $k(o, n, () => { let i = t.get(Et), s = i.add(), a = t.get(Vf); return a.runInitializers(), a.donePromise.then(() => { let c = t.get(_p, mi); if (nD(c || mi), !t.get(Hk, !0))
    return Ii(e) ? t.get(Ye) : (e.allPlatformModules.push(e.moduleRef), e.moduleRef); if (Ii(e)) {
    let u = t.get(Ye);
    return e.rootComponent !== void 0 && u.bootstrap(e.rootComponent), u;
}
else
    return iN?.(e.moduleRef, e.allPlatformModules), e.moduleRef; }).finally(() => void i.remove(s)); }); }); }
var iN;
function $C() { iN = Bk; }
function Bk(e, t) { let n = e.injector.get(Ye); if (e._bootstrapComponents.length > 0)
    e._bootstrapComponents.forEach(o => n.bootstrap(o));
else if (e.instance.ngDoBootstrap)
    e.instance.ngDoBootstrap(n);
else
    throw new T(-403, !1); t.push(e); }
function $k(e, t, n) { try {
    let o = n();
    return Ff(o) ? o.catch(r => { throw t.runOutsideAngular(() => e(r)), r; }) : o;
}
catch (o) {
    throw t.runOutsideAngular(() => e(o)), o;
} }
var sN = (() => { class e {
    _injector;
    _modules = [];
    _destroyListeners = [];
    _destroyed = !1;
    constructor(n) { this._injector = n; }
    bootstrapModuleFactory(n, o) { let r = o?.scheduleInRootZone, i = () => Kv(o?.ngZone, Ce(W({}, cc({ eventCoalescing: o?.ngZoneEventCoalescing, runCoalescing: o?.ngZoneRunCoalescing })), { scheduleInRootZone: r })), s = o?.ignoreChangesOutsideZone, a = [ac({ ngZoneFactory: i, ignoreChangesOutsideZone: s }), { provide: Ne, useExisting: lc }, xl], c = AE(n.moduleType, this.injector, a); return $C(), rN({ moduleRef: c, allPlatformModules: this._modules, platformInjector: this.injector }); }
    bootstrapModule(n, o = []) { let r = Bf({}, o); return $C(), Vk(this.injector, r, n).then(i => this.bootstrapModuleFactory(i, r)); }
    onDestroy(n) { this._destroyListeners.push(n); }
    get injector() { return this._injector; }
    destroy() { if (this._destroyed)
        throw new T(404, !1); this._modules.slice().forEach(o => o.destroy()), this._destroyListeners.forEach(o => o()); let n = this._injector.get(Ec, null); n && (n.forEach(o => o()), n.clear()), this._destroyed = !0; }
    get destroyed() { return this._destroyed; }
    static \u0275fac = function (o) { return new (o || e)(fe(ce)); };
    static \u0275prov = j({ token: e, factory: e.\u0275fac, providedIn: "platform" });
} return e; })(), Go = null;
function Uk(e) { if (Mc())
    throw new T(400, !1); Hf(), Go = typeof ngServerMode > "u" || !ngServerMode ? e : null; let t = e.get(sN); return cN(e), t; }
function Gk(e, t, n = []) { let o = `Platform: ${t}`, r = new C(o); return (i = []) => { let s = Mc(); if (!s) {
    let a = [...n, ...i, { provide: r, useValue: !0 }];
    s = e?.(a) ?? Uk(aN(a, o));
} return typeof ngServerMode < "u" && ngServerMode ? s : qk(r); }; }
function aN(e = [], t) { return ce.create({ name: t, providers: [{ provide: el, useValue: "platform" }, { provide: Ec, useValue: new Set([() => Go = null]) }, ...e] }); }
function qk(e) { let t = Mc(); if (!t)
    throw new T(-401, !1); return t; }
function Mc() { return typeof ngServerMode < "u" && ngServerMode ? null : Go?.get(sN) ?? null; }
function OF() { Mc()?.destroy(); }
function Wk(e = []) { if (Go)
    return Go; let t = aN(e); return (typeof ngServerMode > "u" || !ngServerMode) && (Go = t), Hf(), cN(t), t; }
function kF(e) { return qe([{ provide: yd, useValue: e, multi: !0 }]); }
function cN(e) { let t = e.get(yd, null); Bi(e, () => { t?.forEach(n => n()); }); }
function PF(e) { return qe([]); }
function LF() { return !1; }
function FF() { }
function jF(e) { let t = _f(e); if (!t)
    throw lN(e); return new Eo(t); }
function VF(e) { let t = _f(e); if (!t)
    throw lN(e); return t; }
function lN(e) { return new Error(`No module with ID ${e} loaded`); }
var zk = (() => { class e {
    static __NG_ELEMENT_ID__ = Qk;
} return e; })();
function Qk(e) { return Zk(_(), g(), (e & 16) === 16); }
function Zk(e, t, n) { if (Me(e) && !n) {
    let o = me(e.index, t);
    return new zt(o, o);
}
else if (e.type & 175) {
    let o = t[X];
    return new zt(o, t);
} return null; }
var Wp = class extends zk {
}, UC = class extends Wp {
}, Ic = class {
    constructor() { }
    supports(t) { return Br(t); }
    create(t) { return new zp(t); }
}, Yk = (e, t) => t, zp = class {
    length = 0;
    collection;
    _linkedRecords = null;
    _unlinkedRecords = null;
    _previousItHead = null;
    _itHead = null;
    _itTail = null;
    _additionsHead = null;
    _additionsTail = null;
    _movesHead = null;
    _movesTail = null;
    _removalsHead = null;
    _removalsTail = null;
    _identityChangesHead = null;
    _identityChangesTail = null;
    _trackByFn;
    constructor(t) { this._trackByFn = t || Yk; }
    forEachItem(t) { let n; for (n = this._itHead; n !== null; n = n._next)
        t(n); }
    forEachOperation(t) { let n = this._itHead, o = this._removalsHead, r = 0, i = null; for (; n || o;) {
        let s = !o || n && n.currentIndex < GC(o, r, i) ? n : o, a = GC(s, r, i), c = s.currentIndex;
        if (s === o)
            r--, o = o._nextRemoved;
        else if (n = n._next, s.previousIndex == null)
            r++;
        else {
            i || (i = []);
            let l = a - r, u = c - r;
            if (l != u) {
                for (let f = 0; f < l; f++) {
                    let p = f < i.length ? i[f] : i[f] = 0, h = p + f;
                    u <= h && h < l && (i[f] = p + 1);
                }
                let d = s.previousIndex;
                i[d] = u - l;
            }
        }
        a !== c && t(s, a, c);
    } }
    forEachPreviousItem(t) { let n; for (n = this._previousItHead; n !== null; n = n._nextPrevious)
        t(n); }
    forEachAddedItem(t) { let n; for (n = this._additionsHead; n !== null; n = n._nextAdded)
        t(n); }
    forEachMovedItem(t) { let n; for (n = this._movesHead; n !== null; n = n._nextMoved)
        t(n); }
    forEachRemovedItem(t) { let n; for (n = this._removalsHead; n !== null; n = n._nextRemoved)
        t(n); }
    forEachIdentityChange(t) { let n; for (n = this._identityChangesHead; n !== null; n = n._nextIdentityChange)
        t(n); }
    diff(t) { if (t == null && (t = []), !Br(t))
        throw new T(900, !1); return this.check(t) ? this : null; }
    onDestroy() { }
    check(t) { this._reset(); let n = this._itHead, o = !1, r, i, s; if (Array.isArray(t)) {
        this.length = t.length;
        for (let a = 0; a < this.length; a++)
            i = t[a], s = this._trackByFn(a, i), n === null || !Object.is(n.trackById, s) ? (n = this._mismatch(n, i, s, a), o = !0) : (o && (n = this._verifyReinsertion(n, i, s, a)), Object.is(n.item, i) || this._addIdentityChange(n, i)), n = n._next;
    }
    else
        r = 0, rE(t, a => { s = this._trackByFn(r, a), n === null || !Object.is(n.trackById, s) ? (n = this._mismatch(n, a, s, r), o = !0) : (o && (n = this._verifyReinsertion(n, a, s, r)), Object.is(n.item, a) || this._addIdentityChange(n, a)), n = n._next, r++; }), this.length = r; return this._truncate(n), this.collection = t, this.isDirty; }
    get isDirty() { return this._additionsHead !== null || this._movesHead !== null || this._removalsHead !== null || this._identityChangesHead !== null; }
    _reset() { if (this.isDirty) {
        let t;
        for (t = this._previousItHead = this._itHead; t !== null; t = t._next)
            t._nextPrevious = t._next;
        for (t = this._additionsHead; t !== null; t = t._nextAdded)
            t.previousIndex = t.currentIndex;
        for (this._additionsHead = this._additionsTail = null, t = this._movesHead; t !== null; t = t._nextMoved)
            t.previousIndex = t.currentIndex;
        this._movesHead = this._movesTail = null, this._removalsHead = this._removalsTail = null, this._identityChangesHead = this._identityChangesTail = null;
    } }
    _mismatch(t, n, o, r) { let i; return t === null ? i = this._itTail : (i = t._prev, this._remove(t)), t = this._unlinkedRecords === null ? null : this._unlinkedRecords.get(o, null), t !== null ? (Object.is(t.item, n) || this._addIdentityChange(t, n), this._reinsertAfter(t, i, r)) : (t = this._linkedRecords === null ? null : this._linkedRecords.get(o, r), t !== null ? (Object.is(t.item, n) || this._addIdentityChange(t, n), this._moveAfter(t, i, r)) : t = this._addAfter(new Qp(n, o), i, r)), t; }
    _verifyReinsertion(t, n, o, r) { let i = this._unlinkedRecords === null ? null : this._unlinkedRecords.get(o, null); return i !== null ? t = this._reinsertAfter(i, t._prev, r) : t.currentIndex != r && (t.currentIndex = r, this._addToMoves(t, r)), t; }
    _truncate(t) { for (; t !== null;) {
        let n = t._next;
        this._addToRemovals(this._unlink(t)), t = n;
    } this._unlinkedRecords !== null && this._unlinkedRecords.clear(), this._additionsTail !== null && (this._additionsTail._nextAdded = null), this._movesTail !== null && (this._movesTail._nextMoved = null), this._itTail !== null && (this._itTail._next = null), this._removalsTail !== null && (this._removalsTail._nextRemoved = null), this._identityChangesTail !== null && (this._identityChangesTail._nextIdentityChange = null); }
    _reinsertAfter(t, n, o) { this._unlinkedRecords !== null && this._unlinkedRecords.remove(t); let r = t._prevRemoved, i = t._nextRemoved; return r === null ? this._removalsHead = i : r._nextRemoved = i, i === null ? this._removalsTail = r : i._prevRemoved = r, this._insertAfter(t, n, o), this._addToMoves(t, o), t; }
    _moveAfter(t, n, o) { return this._unlink(t), this._insertAfter(t, n, o), this._addToMoves(t, o), t; }
    _addAfter(t, n, o) { return this._insertAfter(t, n, o), this._additionsTail === null ? this._additionsTail = this._additionsHead = t : this._additionsTail = this._additionsTail._nextAdded = t, t; }
    _insertAfter(t, n, o) { let r = n === null ? this._itHead : n._next; return t._next = r, t._prev = n, r === null ? this._itTail = t : r._prev = t, n === null ? this._itHead = t : n._next = t, this._linkedRecords === null && (this._linkedRecords = new Dc), this._linkedRecords.put(t), t.currentIndex = o, t; }
    _remove(t) { return this._addToRemovals(this._unlink(t)); }
    _unlink(t) { this._linkedRecords !== null && this._linkedRecords.remove(t); let n = t._prev, o = t._next; return n === null ? this._itHead = o : n._next = o, o === null ? this._itTail = n : o._prev = n, t; }
    _addToMoves(t, n) { return t.previousIndex === n || (this._movesTail === null ? this._movesTail = this._movesHead = t : this._movesTail = this._movesTail._nextMoved = t), t; }
    _addToRemovals(t) { return this._unlinkedRecords === null && (this._unlinkedRecords = new Dc), this._unlinkedRecords.put(t), t.currentIndex = null, t._nextRemoved = null, this._removalsTail === null ? (this._removalsTail = this._removalsHead = t, t._prevRemoved = null) : (t._prevRemoved = this._removalsTail, this._removalsTail = this._removalsTail._nextRemoved = t), t; }
    _addIdentityChange(t, n) { return t.item = n, this._identityChangesTail === null ? this._identityChangesTail = this._identityChangesHead = t : this._identityChangesTail = this._identityChangesTail._nextIdentityChange = t, t; }
}, Qp = class {
    item;
    trackById;
    currentIndex = null;
    previousIndex = null;
    _nextPrevious = null;
    _prev = null;
    _next = null;
    _prevDup = null;
    _nextDup = null;
    _prevRemoved = null;
    _nextRemoved = null;
    _nextAdded = null;
    _nextMoved = null;
    _nextIdentityChange = null;
    constructor(t, n) { this.item = t, this.trackById = n; }
}, Zp = class {
    _head = null;
    _tail = null;
    add(t) { this._head === null ? (this._head = this._tail = t, t._nextDup = null, t._prevDup = null) : (this._tail._nextDup = t, t._prevDup = this._tail, t._nextDup = null, this._tail = t); }
    get(t, n) { let o; for (o = this._head; o !== null; o = o._nextDup)
        if ((n === null || n <= o.currentIndex) && Object.is(o.trackById, t))
            return o; return null; }
    remove(t) { let n = t._prevDup, o = t._nextDup; return n === null ? this._head = o : n._nextDup = o, o === null ? this._tail = n : o._prevDup = n, this._head === null; }
}, Dc = class {
    map = new Map;
    put(t) { let n = t.trackById, o = this.map.get(n); o || (o = new Zp, this.map.set(n, o)), o.add(t); }
    get(t, n) { let o = t, r = this.map.get(o); return r ? r.get(t, n) : null; }
    remove(t) { let n = t.trackById; return this.map.get(n).remove(t) && this.map.delete(n), t; }
    get isEmpty() { return this.map.size === 0; }
    clear() { this.map.clear(); }
};
function GC(e, t, n) { let o = e.previousIndex; if (o === null)
    return o; let r = 0; return n && o < n.length && (r = n[o]), o + t + r; }
var Tc = class {
    constructor() { }
    supports(t) { return t instanceof Map || Ua(t); }
    create() { return new Yp; }
}, Yp = class {
    _records = new Map;
    _mapHead = null;
    _appendAfter = null;
    _previousMapHead = null;
    _changesHead = null;
    _changesTail = null;
    _additionsHead = null;
    _additionsTail = null;
    _removalsHead = null;
    _removalsTail = null;
    get isDirty() { return this._additionsHead !== null || this._changesHead !== null || this._removalsHead !== null; }
    forEachItem(t) { let n; for (n = this._mapHead; n !== null; n = n._next)
        t(n); }
    forEachPreviousItem(t) { let n; for (n = this._previousMapHead; n !== null; n = n._nextPrevious)
        t(n); }
    forEachChangedItem(t) { let n; for (n = this._changesHead; n !== null; n = n._nextChanged)
        t(n); }
    forEachAddedItem(t) { let n; for (n = this._additionsHead; n !== null; n = n._nextAdded)
        t(n); }
    forEachRemovedItem(t) { let n; for (n = this._removalsHead; n !== null; n = n._nextRemoved)
        t(n); }
    diff(t) { if (!t)
        t = new Map;
    else if (!(t instanceof Map || Ua(t)))
        throw new T(900, !1); return this.check(t) ? this : null; }
    onDestroy() { }
    check(t) { this._reset(); let n = this._mapHead; if (this._appendAfter = null, this._forEach(t, (o, r) => { if (n && n.key === r)
        this._maybeAddToChanges(n, o), this._appendAfter = n, n = n._next;
    else {
        let i = this._getOrCreateRecordForKey(r, o);
        n = this._insertBeforeOrAppend(n, i);
    } }), n) {
        n._prev && (n._prev._next = null), this._removalsHead = n;
        for (let o = n; o !== null; o = o._nextRemoved)
            o === this._mapHead && (this._mapHead = null), this._records.delete(o.key), o._nextRemoved = o._next, o.previousValue = o.currentValue, o.currentValue = null, o._prev = null, o._next = null;
    } return this._changesTail && (this._changesTail._nextChanged = null), this._additionsTail && (this._additionsTail._nextAdded = null), this.isDirty; }
    _insertBeforeOrAppend(t, n) { if (t) {
        let o = t._prev;
        return n._next = t, n._prev = o, t._prev = n, o && (o._next = n), t === this._mapHead && (this._mapHead = n), this._appendAfter = t, t;
    } return this._appendAfter ? (this._appendAfter._next = n, n._prev = this._appendAfter) : this._mapHead = n, this._appendAfter = n, null; }
    _getOrCreateRecordForKey(t, n) { if (this._records.has(t)) {
        let r = this._records.get(t);
        this._maybeAddToChanges(r, n);
        let i = r._prev, s = r._next;
        return i && (i._next = s), s && (s._prev = i), r._next = null, r._prev = null, r;
    } let o = new Kp(t); return this._records.set(t, o), o.currentValue = n, this._addToAdditions(o), o; }
    _reset() { if (this.isDirty) {
        let t;
        for (this._previousMapHead = this._mapHead, t = this._previousMapHead; t !== null; t = t._next)
            t._nextPrevious = t._next;
        for (t = this._changesHead; t !== null; t = t._nextChanged)
            t.previousValue = t.currentValue;
        for (t = this._additionsHead; t != null; t = t._nextAdded)
            t.previousValue = t.currentValue;
        this._changesHead = this._changesTail = null, this._additionsHead = this._additionsTail = null, this._removalsHead = null;
    } }
    _maybeAddToChanges(t, n) { Object.is(n, t.currentValue) || (t.previousValue = t.currentValue, t.currentValue = n, this._addToChanges(t)); }
    _addToAdditions(t) { this._additionsHead === null ? this._additionsHead = this._additionsTail = t : (this._additionsTail._nextAdded = t, this._additionsTail = t); }
    _addToChanges(t) { this._changesHead === null ? this._changesHead = this._changesTail = t : (this._changesTail._nextChanged = t, this._changesTail = t); }
    _forEach(t, n) { t instanceof Map ? t.forEach(n) : Object.keys(t).forEach(o => n(t[o], o)); }
}, Kp = class {
    key;
    previousValue = null;
    currentValue = null;
    _nextPrevious = null;
    _next = null;
    _prev = null;
    _nextAdded = null;
    _nextRemoved = null;
    _nextChanged = null;
    constructor(t) { this.key = t; }
};
function qC() { return new uN([new Ic]); }
var uN = (() => { class e {
    factories;
    static \u0275prov = j({ token: e, providedIn: "root", factory: qC });
    constructor(n) { this.factories = n; }
    static create(n, o) { if (o != null) {
        let r = o.factories.slice();
        n = n.concat(r);
    } return new e(n); }
    static extend(n) { return { provide: e, useFactory: () => { let o = E(e, { optional: !0, skipSelf: !0 }); return e.create(n, o || qC()); } }; }
    find(n) { let o = this.factories.find(r => r.supports(n)); if (o != null)
        return o; throw new T(901, !1); }
} return e; })();
function WC() { return new dN([new Tc]); }
var dN = (() => { class e {
    static \u0275prov = j({ token: e, providedIn: "root", factory: WC });
    factories;
    constructor(n) { this.factories = n; }
    static create(n, o) { if (o) {
        let r = o.factories.slice();
        n = n.concat(r);
    } return new e(n); }
    static extend(n) { return { provide: e, useFactory: () => { let o = E(e, { optional: !0, skipSelf: !0 }); return e.create(n, o || WC()); } }; }
    find(n) { let o = this.factories.find(r => r.supports(n)); if (o)
        return o; throw new T(901, !1); }
} return e; })(), Kk = [new Tc], Jk = [new Ic], HF = new uN(Jk), BF = new dN(Kk), $F = Gk(null, "core", []), UF = (() => { class e {
    constructor(n) { }
    static \u0275fac = function (o) { return new (o || e)(fe(Ye)); };
    static \u0275mod = bf({ type: e });
    static \u0275inj = er({});
} return e; })();
function GF(e) { let { rootComponent: t, appProviders: n, platformProviders: o, platformRef: r } = e; if (V(8), typeof ngServerMode < "u" && ngServerMode && !r)
    throw new T(-401, !1); try {
    let i = r?.injector ?? Wk(o), s = [ac({}), { provide: Ne, useExisting: lc }, xl, ...n || []], a = new Ur({ providers: s, parent: i, debugName: "", runEnvironmentInitializers: !1 });
    return rN({ r3Injector: a.injector, platformInjector: i, rootComponent: t });
}
catch (i) {
    return Promise.reject(i);
}
finally {
    V(9);
} }
var vc = new WeakSet, zC = "", yc = [];
function QC(e) { return e.get(fa, Nd); }
function Xk() { let e = [{ provide: fa, useFactory: () => { let t = !0; if (typeof ngServerMode > "u" || !ngServerMode) {
            let n = E(St);
            t = !!window._ejsas?.[n];
        } return t && ne("NgEventReplay"), t; } }]; return (typeof ngServerMode > "u" || !ngServerMode) && e.push({ provide: Fe, useValue: () => { let t = E(Ye), { injector: n } = t; if (!vc.has(t)) {
        let o = E(ei);
        if (QC(n)) {
            Ym();
            let r = n.get(St), i = Qm(r, (s, a, c) => { s.nodeType === Node.ELEMENT_NODE && (zm(s, a, c), _d(s, o)); });
            t.onDestroy(i);
        }
    } }, multi: !0 }, { provide: pi, useFactory: () => { let t = E(Ye), { injector: n } = t; return () => { if (!QC(n) || vc.has(t))
        return; vc.add(t); let o = n.get(St); t.onDestroy(() => { vc.delete(t), typeof ngServerMode < "u" && !ngServerMode && Up(o); }), t.whenStable().then(() => { if (t.destroyed)
        return; let r = n.get(bd); eP(r, n); let i = n.get(ei); i.get(zC)?.forEach(Sd), i.delete(zC); let s = r.instance; ti(n) ? t.onDestroy(() => s.cleanUp()) : s.cleanUp(); }); }; }, multi: !0 }), e; }
var eP = (e, t) => { let n = t.get(St), o = window._ejsas[n], r = e.instance = new OC(new hc(o.c)); for (let a of o.et)
    r.addEvent(a); for (let a of o.etc)
    r.addEvent(a); let i = kC(n); r.replayEarlyEventInfos(i), Up(n); let s = new gc(a => { nP(t, a, a.currentTarget); }); xC(r, s); };
function tP(e, t, n) { let o = new Map, r = t[Vt], i = e.cleanup; if (!i || !r)
    return o; for (let s = 0; s < i.length;) {
    let a = i[s++], c = i[s++];
    if (typeof a != "string")
        continue;
    let l = a;
    if (!IC(l))
        continue;
    mc(l) ? n.capture.add(l) : n.regular.add(l);
    let u = P(t[c]);
    s++;
    let d = i[s++];
    (typeof d == "boolean" || d >= 0) && (o.has(u) ? o.get(u).push(l) : o.set(u, [l]));
} return o; }
function nP(e, t, n) { let o = (n && n.getAttribute(Ao)) ?? ""; /d\d+/.test(o) ? oP(o, e, t, n) : t.eventPhase === $p.REPLAY && Rd(t, n); }
function oP(e, t, n, o) { yc.push({ event: n, currentTarget: o }), Ot(t, e, rP); }
function rP(e) { let t = [...yc], n = new Set(e); yc = []; for (let { event: o, currentTarget: r } of t) {
    let i = r.getAttribute(Ao);
    n.has(i) ? Rd(o, r) : yc.push({ event: o, currentTarget: r });
} }
var Jp = class {
    views = [];
    indexByContent = new Map;
    add(t) { let n = JSON.stringify(t); if (!this.indexByContent.has(n)) {
        let o = this.views.length;
        return this.views.push(t), this.indexByContent.set(n, o), o;
    } return this.indexByContent.get(n); }
    getAll() { return this.views; }
}, iP = 0;
function fN(e) { return e.ssrId || (e.ssrId = `t${iP++}`), e.ssrId; }
function pN(e, t, n) { let o = []; return ho(e, t, n, o), o.length; }
function sP(e) { let t = []; return Pa(e, t), t.length; }
function hN(e, t, n) { let o = e[$]; return o && !o.hasAttribute(_o) ? Cc(o, e, null, t) : null; }
function gN(e, t, n) { let o = ur(e[$]), r = hN(o, t); if (r === null)
    return; let i = P(o[$]), s = e[Q], a = Cc(i, s, null, t), c = o[w], l = `${r}|${a}`; c.setAttribute(i, ro, l); }
function qF(e, t) { let n = e.injector, o = By(n), r = ti(n), i = new Jp, s = new Map, a = e._views, c = n.get(fa, Nd), l = { regular: new Set, capture: new Set }, u = new Map, d = e.injector.get(St); for (let h of a) {
    let v = Ad(h);
    if (v !== null) {
        let y = { serializedViewCollection: i, corruptedTextNodes: s, isI18nHydrationEnabled: o, isIncrementalHydrationEnabled: r, i18nChildren: new Map, eventTypesToReplay: l, shouldReplayEvents: c, appId: d, deferBlocks: u };
        K(v) ? gN(v, y) : hN(v, y), dP(s, t);
    }
} let f = i.getAll(), p = n.get(_n); if (p.set(pa, f), u.size > 0) {
    let h = {};
    for (let [v, y] of u.entries())
        h[v] = y;
    p.set(ha, h);
} return l; }
function aP(e, t, n, o, r) { let i = [], s = ""; for (let a = G; a < e.length; a++) {
    let c = e[a], l, u, d;
    if (nt(c) && (c = c[I], K(c))) {
        u = sP(c) + 1, gN(c, r);
        let p = ur(c[$]);
        d = { [ca]: p[m].ssrId, [Ct]: u };
    }
    if (!d) {
        let p = c[m];
        p.type === 1 ? (l = p.ssrId, u = 1) : (l = fN(p), u = pN(p, c, p.firstChild)), d = { [ca]: l, [Ct]: u };
        let h = !1;
        if (YE(n[m], t)) {
            let v = De(n, t), y = de(n[m], t);
            if (r.isIncrementalHydrationEnabled && y.hydrateTriggers !== null) {
                let D = `d${r.deferBlocks.size}`;
                y.hydrateTriggers.has(7) && (h = !0);
                let x = [];
                Pa(e, x);
                let ge = { [Ct]: x.length, [Xr]: v[xt] }, Be = cP(y.hydrateTriggers);
                Be.length > 0 && (ge[da] = Be), o !== null && (ge[Dd] = o), r.deferBlocks.set(D, ge);
                let Pe = P(e);
                Pe !== void 0 ? Pe.nodeType === Node.COMMENT_NODE && ZC(Pe, D) : ZC(Pe, D), h || pP(y, x, D, r), o = D, d[ua] = D;
            }
            d[Xr] = v[xt];
        }
        h || Object.assign(d, mN(e[a], o, r));
    }
    let f = JSON.stringify(d);
    if (i.length > 0 && f === s) {
        let p = i[i.length - 1];
        p[Kr] ??= 1, p[Kr]++;
    }
    else
        s = f, i.push(d);
} return i; }
function cP(e) { let t = new Set([0, 1, 2, 5]), n = []; for (let [o, r] of e)
    t.has(o) && (r === null ? n.push(o) : n.push({ trigger: o, delay: r.delay })); return n; }
function Di(e, t, n, o) { let r = t.index - I; e[Jr] ??= {}, e[Jr][r] ??= Ly(t, n, o); }
function Gp(e, t) { let n = typeof t == "number" ? t : t.index - I; e[Ro] ??= [], e[Ro].includes(n) || e[Ro].push(n); }
function mN(e, t = null, n) { let o = {}, r = e[m], i = $y(r, n), s = n.shouldReplayEvents ? tP(r, e, n.eventTypesToReplay) : null; for (let a = I; a < r.bindingStartIndex; a++) {
    let c = r.data[a], l = a - I, u = Uy(e, a, n);
    if (u) {
        o[la] ??= {}, o[la][l] = u.caseQueue;
        for (let d of u.disconnectedNodes)
            Gp(o, d);
        for (let d of u.disjointNodes) {
            let f = r.data[d + I];
            Di(o, f, e, i);
        }
        continue;
    }
    if (na(c) && !xo(c)) {
        if (K(e[a]) && c.tView && (o[aa] ??= {}, o[aa][l] = fN(c.tView)), Vo(c, e) && fP(c)) {
            Gp(o, c);
            continue;
        }
        if (Array.isArray(c.projection)) {
            for (let d of c.projection)
                if (d)
                    if (!Array.isArray(d))
                        !il(d) && !So(d) && (Vo(d, e) ? Gp(o, d) : Di(o, d, e, i));
                    else
                        throw _y(P(e[a]));
        }
        if (lP(o, c, e, i), K(e[a])) {
            let d = e[a][$];
            if (Array.isArray(d)) {
                let f = P(d);
                f.hasAttribute(_o) || Cc(f, d, t, n);
            }
            o[bo] ??= {}, o[bo][l] = aP(e[a], c, e, t, n);
        }
        else if (Array.isArray(e[a]) && !pm(c)) {
            let d = P(e[a][$]);
            d.hasAttribute(_o) || Cc(d, e[a], t, n);
        }
        else if (c.type & 8)
            o[Yr] ??= {}, o[Yr][l] = pN(r, e, c.child);
        else if (c.type & 144) {
            let d = c.next;
            for (; d !== null && d.type & 144;)
                d = d.next;
            d && !So(d) && Di(o, d, e, i);
        }
        else if (c.type & 1) {
            let d = P(e[a]);
            Od(n, d);
        }
        if (s && c.type & 2) {
            let d = P(e[a]);
            s.has(d) && wd(d, s.get(d), t);
        }
    }
} return o; }
function lP(e, t, n, o) { il(t) || (t.projectionNext && t.projectionNext !== t.next && !So(t.projectionNext) && Di(e, t.projectionNext, n, o), t.prev === null && t.parent !== null && Vo(t.parent, n) && !Vo(t, n) && Di(e, t, n, o)); }
function uP(e) { let t = e[H]; return t?.constructor ? z(t.constructor)?.encapsulation === Nt.ShadowDom : !1; }
function Cc(e, t, n, o) { let r = t[w]; if (Nh(t) && !Va() || uP(t))
    return r.setAttribute(e, _o, ""), null; {
    let i = mN(t, n, o), s = o.serializedViewCollection.add(i);
    return r.setAttribute(e, ro, s.toString()), s;
} }
function ZC(e, t) { e.textContent = `ngh=${t}`; }
function dP(e, t) { for (let [n, o] of e)
    n.after(t.createComment(o)); }
function fP(e) { let t = e; for (; t != null;) {
    if (Me(t))
        return !0;
    t = t.parent;
} return !1; }
function pP(e, t, n, o) { let r = cv(e.hydrateTriggers); for (let i of r)
    o.eventTypesToReplay.regular.add(i); if (r.length > 0) {
    let i = t.filter(s => s.nodeType === Node.ELEMENT_NODE);
    for (let s of i)
        wd(s, r, n);
} }
var YC = !1, KC = !1, JC = !1;
function hP() { YC || (YC = !0, nv(), ZI(), UD(), YI(), qE(), mE(), Zy(), fy()); }
function gP() { KC || (KC = !0, rD(), Hy(), qy()); }
function mP() { JC || (JC = !0, dv()); }
function vP(e) { return e.whenStable(); }
var WF = "ngcm";
function zF() { let e = [{ provide: Sn, useFactory: () => { let t = !0; return (typeof ngServerMode > "u" || !ngServerMode) && (t = !!E(_n, { optional: !0 })?.get(pa, null)), t && ne("NgHydration"), t; } }, { provide: Fe, useValue: () => { hf(!1), !(typeof ngServerMode < "u" && ngServerMode) && E(Sn) && (pv(_t()), hP()); }, multi: !0 }]; return (typeof ngServerMode > "u" || !ngServerMode) && e.push({ provide: Td, useFactory: () => E(Sn) }, { provide: pi, useFactory: () => { if (E(Sn)) {
        let t = E(Ye);
        return () => { vP(t).then(() => { t.destroyed || gf(t); }); };
    } return () => { }; }, multi: !0 }), qe(e); }
function QF() { return [{ provide: Cd, useFactory: () => E(Sn) }, { provide: Fe, useValue: () => { E(Sn) && (gP(), hf(!0), ne("NgI18nHydration")); }, multi: !0 }]; }
function ZF() { let e = [Xk(), { provide: Md, useValue: !0 }, { provide: bt, useClass: Km }, { provide: Fe, useValue: () => { mP(), ne("NgIncrementalHydration"); }, multi: !0 }]; return (typeof ngServerMode > "u" || !ngServerMode) && e.push({ provide: pi, useFactory: () => { let t = E(ce), n = _t(); return () => { let o = fv(t), r = Fy(n, n.body); pI(t, o, r), lv(n, t); }; }, multi: !0 }), e; }
function YF(e) { return typeof e == "boolean" ? e : e != null && e !== "false"; }
function KF(e, t = NaN) { return !isNaN(parseFloat(e)) && !isNaN(Number(e)) ? Number(e) : t; }
var yP = "\u{1F170}\uFE0F", wc = !1;
function JF(e) { if (!wc)
    return; let { startLabel: t } = vN(e); performance.mark(t); }
function XF(e) { if (!wc)
    return; let { startLabel: t, labelName: n, endLabel: o } = vN(e); performance.mark(o), performance.measure(n, t, o), performance.clearMarks(t), performance.clearMarks(o); }
function vN(e) { let t = `${yP}:${e}`; return { labelName: t, startLabel: `start:${t}`, endLabel: `end:${t}` }; }
var XC = !1;
function e1() { if (!XC && (typeof performance > "u" || !performance.mark || !performance.measure)) {
    XC = !0, console.warn("Performance API is not supported on this platform");
    return;
} wc = !0; }
function t1() { wc = !1; }
function n1(e) { let t = e; for (; t;) {
    let n = Am(t);
    if (n !== null)
        for (let o = I; o < n.length; o++) {
            let r = n[o];
            if (!ee(r) && !K(r) || r[$] !== t)
                continue;
            let i = n[m], s = yt(i, o);
            if (Me(s)) {
                let a = i.data[s.directiveStart + s.componentOffset], c = a.debugInfo?.className || a.type.name;
                if (c)
                    return c;
                break;
            }
        }
    t = t.parentNode;
} return null; }
function o1(e) { }
function r1(e) { return ie({ usage: 1, kind: "directive", type: e.type }).compileDirectiveDeclaration(Ee, `ng:///${e.type.name}/\u0275fac.js`, e); }
function i1(e) { Pf(e.type, e.decorators, e.ctorParameters ?? null, e.propDecorators ?? null); }
function s1(e) { nI(e.type, e.resolveDeferredDeps, (...t) => { let n = e.resolveMetadata(...t); Pf(e.type, n.decorators, n.ctorParameters, n.propDecorators); }); }
function a1(e) { return ie({ usage: 1, kind: "component", type: e.type }).compileComponentDeclaration(Ee, `ng:///${e.type.name}/\u0275cmp.js`, e); }
function c1(e) { return ie({ usage: 1, kind: EP(e.target), type: e.type }).compileFactoryDeclaration(Ee, `ng:///${e.type.name}/\u0275fac.js`, e); }
function EP(e) { switch (e) {
    case Uo.Directive: return "directive";
    case Uo.Component: return "component";
    case Uo.Injectable: return "injectable";
    case Uo.Pipe: return "pipe";
    case Uo.NgModule: return "NgModule";
} }
function l1(e) { return ie({ usage: 1, kind: "injectable", type: e.type }).compileInjectableDeclaration(Ee, `ng:///${e.type.name}/\u0275prov.js`, e); }
function u1(e) { return ie({ usage: 1, kind: "NgModule", type: e.type }).compileInjectorDeclaration(Ee, `ng:///${e.type.name}/\u0275inj.js`, e); }
function d1(e) { return ie({ usage: 1, kind: "NgModule", type: e.type }).compileNgModuleDeclaration(Ee, `ng:///${e.type.name}/\u0275mod.js`, e); }
function f1(e) { return ie({ usage: 1, kind: "pipe", type: e.type }).compilePipeDeclaration(Ee, `ng:///${e.type.name}/\u0275pipe.js`, e); }
var qp = Symbol("NOT_SET"), yN = new Set, IP = Ce(W({}, Ac), { consumerIsAlwaysLive: !0, consumerAllowSignalWrites: !0, value: qp, cleanup: null, consumerMarkedDirty() { if (this.sequence.impl.executing) {
        if (this.sequence.lastPhase === null || this.sequence.lastPhase < this.phase)
            return;
        this.sequence.erroredOrDestroyed = !0;
    } this.sequence.scheduler.notify(7); }, phaseFn(e) { if (this.sequence.lastPhase = this.phase, !this.dirty)
        return this.signal; if (this.dirty = !1, this.value !== qp && !wi(this))
        return this.signal; try {
        for (let r of this.cleanup ?? yN)
            r();
    }
    finally {
        this.cleanup?.clear();
    } let t = []; e !== void 0 && t.push(e), t.push(this.registerCleanupFn); let n = Wo(this), o; try {
        o = this.userFn.apply(null, t);
    }
    finally {
        Mi(this, n);
    } return (this.value === qp || !this.equal(this.value, o)) && (this.value = o, this.version++), this.signal; } }), Xp = class extends Lr {
    scheduler;
    lastPhase = null;
    nodes = [void 0, void 0, void 0, void 0];
    constructor(t, n, o, r, i, s = null) { super(t, [void 0, void 0, void 0, void 0], o, !1, i.get(je), s), this.scheduler = r; for (let a of Jd) {
        let c = n[a];
        if (c === void 0)
            continue;
        let l = Object.create(IP);
        l.sequence = this, l.phase = a, l.userFn = c, l.dirty = !0, l.signal = () => (Ni(l), l.value), l.signal[ae] = l, l.registerCleanupFn = u => (l.cleanup ??= new Set).add(u), this.nodes[a] = l, this.hooks[a] = u => l.phaseFn(u);
    } }
    afterRun() { super.afterRun(), this.lastPhase = null; }
    destroy() { super.destroy(); for (let t of this.nodes)
        if (t)
            try {
                for (let n of t.cleanup ?? yN)
                    n();
            }
            finally {
                Lt(t);
            } }
};
function p1(e, t) { if (typeof ngServerMode < "u" && ngServerMode)
    return Ma; let n = t?.injector ?? E(ce), o = n.get(Ne), r = n.get(Na), i = n.get(Po, null, { optional: !0 }); r.impl ??= n.get(Xd); let s = e; typeof s == "function" && (s = { mixedReadWrite: e }); let a = n.get(dn, null, { optional: !0 }), c = new Xp(r.impl, [s.earlyRead, s.write, s.mixedReadWrite, s.read], a?.view, o, n, i?.snapshot(null)); return r.impl.register(c), c; }
function h1(e, t) { let n = z(e), o = t.elementInjector || Vn(); return new Qt(n).create(o, t.projectableNodes, t.hostElement, t.environmentInjector, t.directives, t.bindings); }
function g1(e) { let t = z(e); if (!t)
    return null; let n = new Qt(t); return { get selector() { return n.selector; }, get type() { return n.componentType; }, get inputs() { return n.inputs; }, get outputs() { return n.outputs; }, get ngContentSelectors() { return n.ngContentSelectors; }, get isStandalone() { return t.standalone; }, get isSignal() { return t.signals; } }; }
function m1(...e) { return e.reduce((t, n) => Object.assign(t, n, { providers: [...t.providers, ...n.providers] }), { providers: [] }); }
var v1 = new C("", { providedIn: "platform", factory: () => null }), y1 = new C("", { providedIn: "platform", factory: () => null }), E1 = new C("", { providedIn: "platform", factory: () => null });
export { uw as ANIMATION_MODULE_TYPE, pi as APP_BOOTSTRAP_LISTENER, St as APP_ID, jf as APP_INITIALIZER, Vf as ApplicationInitStatus, UF as ApplicationModule, Ye as ApplicationRef, Mm as Attribute, aC as COMPILER_OPTIONS, dw as CSP_NONCE, Lw as CUSTOM_ELEMENTS_SCHEMA, ia as ChangeDetectionStrategy, zk as ChangeDetectorRef, AO as Compiler, ud as CompilerFactory, NO as Component, $a as ComponentFactory, li as ComponentFactoryResolver, Jy as ComponentRef, RF as ContentChild, bF as ContentChildren, FO as DEFAULT_CURRENCY_CODE, Hh as DOCUMENT, wn as DebugElement, dd as DebugEventListener, zr as DebugNode, zp as DefaultIterableDiffer, je as DestroyRef, sC as Directive, Fe as ENVIRONMENT_INITIALIZER, Zr as ElementRef, UC as EmbeddedViewRef, Se as EnvironmentInjector, et as ErrorHandler, Dt as EventEmitter, kk as HOST_TAG_NAME, rm as Host, PC as HostAttributeToken, SO as HostBinding, bO as HostListener, Kc as INJECTOR, em as Inject, PM as Injectable, C as InjectionToken, ce as Injector, wO as Input, uN as IterableDiffers, dN as KeyValueDiffers, _p as LOCALE_ID, jI as MAX_ANIMATION_TIMEOUT, lC as MissingTranslationStrategy, ta as ModuleWithComponentFactories, Fw as NO_ERRORS_SCHEMA, RO as NgModule, bE as NgModuleFactory, vo as NgModuleRef, zu as NgProbeToken, q as NgZone, tm as Optional, _O as Output, Ei as OutputEmitterRef, lw as PACKAGE_ROOT_URL, cw as PLATFORM_ID, yd as PLATFORM_INITIALIZER, mr as PendingTasks, MO as Pipe, sN as PlatformRef, qo as Query, Rs as QueryList, v1 as REQUEST, E1 as REQUEST_CONTEXT, y1 as RESPONSE_INIT, Cb as Renderer2, Hr as RendererFactory2, Ps as RendererStyleFlags2, Xy as Sanitizer, U as SecurityContext, nm as Self, Ms as SimpleChange, om as SkipSelf, jO as TRANSLATIONS, VO as TRANSLATIONS_FORMAT, jr as TemplateRef, aA as Testability, iI as TestabilityRegistry, _n as TransferState, im as Type, MN as VERSION, Ri as Version, xF as ViewChild, AF as ViewChildren, qa as ViewContainerRef, Nt as ViewEncapsulation, Wp as ViewRef, Jv as afterEveryRender, ef as afterNextRender, p1 as afterRenderEffect, HO as asNativeElements, YN as assertInInjectionContext, oM as assertNotInReactiveContext, qk as assertPlatform, YF as booleanAttribute, An as computed, wF as contentChild, _F as contentChildren, h1 as createComponent, Sf as createEnvironmentInjector, RE as createNgModule, ER as createNgModuleRef, Uk as createPlatform, Gk as createPlatformFactory, bN as defineInjectable, OF as destroyPlatform, fC as effect, FF as enableProdMode, oA as enableProfiling, Jo as forwardRef, No as getDebugNode, jF as getModuleFactory, VF as getNgModuleById, Mc as getPlatform, Ih as importProvidersFrom, E as inject, CF as input, cE as inputBinding, LF as isDevMode, Ol as isSignal, ar as isStandalone, Rp as linkedSignal, qe as makeEnvironmentProviders, pw as makeStateKey, m1 as mergeApplicationConfig, SF as model, KF as numberAttribute, TF as output, lE as outputBinding, $F as platformCore, cA as provideAppInitializer, tM as provideBrowserGlobalErrorListeners, PF as provideCheckNoChangesConfig, Eh as provideEnvironmentInitializer, y_ as provideNgReflectAttributes, kF as providePlatformInitializer, OO as provideZoneChangeDetection, PO as provideZonelessChangeDetection, g1 as reflectComponentType, O as resolveForwardRef, YO as resource, Bi as runInInjectionContext, sI as setTestabilityGetter, Ut as signal, Gb as twoWayBinding, Ke as untracked, NF as viewChild, MF as viewChildren, FI as \u0275ANIMATIONS_DISABLED, jm as \u0275AcxChangeDetectionStrategy, Vm as \u0275AcxViewEncapsulation, Na as \u0275AfterRenderManager, WF as \u0275CLIENT_RENDER_MODE_FLAG, G as \u0275CONTAINER_HEADER_OFFSET, Ne as \u0275ChangeDetectionScheduler, lc as \u0275ChangeDetectionSchedulerImpl, $a as \u0275ComponentFactory, nA as \u0275Console, mi as \u0275DEFAULT_LOCALE_ID, XE as \u0275DEFER_BLOCK_CONFIG, KR as \u0275DEFER_BLOCK_DEPENDENCY_INTERCEPTOR, bt as \u0275DEHYDRATED_BLOCK_REGISTRY, Of as \u0275DeferBlockBehavior, Z as \u0275DeferBlockState, Hk as \u0275ENABLE_ROOT_COMPONENT_BOOTSTRAP, vr as \u0275EffectScheduler, Fm as \u0275Framework, rv as \u0275HydrationStatus, fw as \u0275IMAGE_CONFIG, Hm as \u0275IMAGE_CONFIG_DEFAULTS, el as \u0275INJECTOR_SCOPE, DF as \u0275INPUT_SIGNAL_BRAND_WRITE_TYPE, ct as \u0275INTERNAL_APPLICATION_ERROR_HANDLER, gw as \u0275IS_ENABLED_BLOCKING_INITIAL_NAVIGATION, Sn as \u0275IS_HYDRATION_DOM_REUSE_ENABLED, Md as \u0275IS_INCREMENTAL_HYDRATION_ENABLED, ei as \u0275JSACTION_BLOCK_ELEMENT_MAP, bd as \u0275JSACTION_EVENT_CONTRACT, As as \u0275LContext, Do as \u0275LocaleDataIndex, nn as \u0275NG_COMP_DEF, nr as \u0275NG_DIR_DEF, on as \u0275NG_ELEMENT_ID, Qo as \u0275NG_INJ_DEF, ki as \u0275NG_MOD_DEF, or as \u0275NG_PIPE_DEF, Ln as \u0275NG_PROV_DEF, Es as \u0275NOT_FOUND_CHECK_ONLY_ELEMENT_INJECTOR, B as \u0275NO_CHANGE, Eo as \u0275NgModuleFactory, po as \u0275NoopNgZone, yP as \u0275PERFORMANCE_MARK_PREFIX, cC as \u0275PROVIDED_NG_ZONE, Et as \u0275PendingTasksInternal, tn as \u0275R3Injector, Ns as \u0275ReflectionCapabilities, Qt as \u0275Render3ComponentFactory, qs as \u0275Render3ComponentRef, yo as \u0275Render3NgModuleRef, uc as \u0275ResourceImpl, T as \u0275RuntimeError, ae as \u0275SIGNAL, ev as \u0275SSR_CONTENT_INTEGRITY_MARKER, oI as \u0275TESTABILITY, rI as \u0275TESTABILITY_GETTER, JE as \u0275TimerScheduler, Ca as \u0275TracingAction, Po as \u0275TracingService, zt as \u0275ViewRef, xi as \u0275XSS_SECURITY_URL, Wn as \u0275ZONELESS_ENABLED, Sv as \u0275_sanitizeHtml, ya as \u0275_sanitizeUrl, In as \u0275allLeavingAnimations, ko as \u0275allowSanitizationBypassAndThrow, qF as \u0275annotateForHydration, o1 as \u0275assertType, Uw as \u0275bypassSanitizationTrustHtml, zw as \u0275bypassSanitizationTrustResourceUrl, qw as \u0275bypassSanitizationTrustScript, Gw as \u0275bypassSanitizationTrustStyle, Ww as \u0275bypassSanitizationTrustUrl, wE as \u0275clearResolutionOfComponentResourcesQueue, YT as \u0275compileComponent, wp as \u0275compileDirective, QT as \u0275compileNgModule, ZT as \u0275compileNgModuleDefs, Vk as \u0275compileNgModuleFactory, iC as \u0275compilePipe, Xt as \u0275convertToBitFlags, $c as \u0275createInjector, Wk as \u0275createOrReusePlatformInjector, HF as \u0275defaultIterableDiffers, BF as \u0275defaultKeyValueDiffers, go as \u0275depsTracker, iE as \u0275devModeEqual, t1 as \u0275disableProfiling, e1 as \u0275enableProfiling, Pp as \u0275encapsulateResourceError, np as \u0275findLocaleData, WT as \u0275flushModuleScopingQueueAsMuchAsPossible, Ko as \u0275formatRuntimeError, dO as \u0275generateStandaloneInDeclarationsError, tA as \u0275getAsyncClassMetadataFn, n1 as \u0275getClosestComponentName, z as \u0275getComponentDef, No as \u0275getDebugNode, Ts as \u0275getDeferBlocks, XM as \u0275getDirectives, _t as \u0275getDocument, tw as \u0275getHostElement, tr as \u0275getInjectableDef, _e as \u0275getLContext, UA as \u0275getLocaleCurrencyCode, JI as \u0275getLocalePluralCase, GO as \u0275getOutputDestroyRef, Dv as \u0275getSanitizationBypassType, rA as \u0275getTransferState, Vw as \u0275getUnknownElementStrictMode, Bw as \u0275getUnknownPropertyStrictMode, be as \u0275global, uE as \u0275inferTagNameFromDefinition, Qk as \u0275injectChangeDetectorRef, GF as \u0275internalCreateApplication, ac as \u0275internalProvideZoneChangeDetection, cI as \u0275isBoundToModule, pR as \u0275isComponentDefPendingResolution, qc as \u0275isEnvironmentProviders, RN as \u0275isInjectable, hn as \u0275isNgModule, Ff as \u0275isPromise, aI as \u0275isSubscribable, _S as \u0275isViewDirty, SS as \u0275markForRefresh, ut as \u0275noSideEffects, Np as \u0275patchComponentDefWithScope, ne as \u0275performanceMarkFeature, iA as \u0275publishExternalGlobalUtil, Mw as \u0275readHydrationInfo, $A as \u0275registerLocaleData, Tt as \u0275renderDeferBlockState, hO as \u0275resetCompiledComponents, _w as \u0275resetIncrementalHydrationEnabledWarnedForTests, lO as \u0275resetJitOptions, NE as \u0275resolveComponentResources, hR as \u0275restoreComponentResolutionQueue, yR as \u0275setAllowDuplicateNgModuleIdsForTest, DN as \u0275setAlternateWeakRefImpl, $T as \u0275setClassDebugInfo, Pf as \u0275setClassMetadata, nI as \u0275setClassMetadataAsync, Je as \u0275setCurrentInjector, sw as \u0275setDocument, ON as \u0275setInjectorProfilerContext, nD as \u0275setLocaleId, jw as \u0275setUnknownElementStrictMode, Hw as \u0275setUnknownPropertyStrictMode, JF as \u0275startMeasuring, XF as \u0275stopMeasuring, dr as \u0275store, $e as \u0275stringify, Mp as \u0275transitiveScopesFor, Za as \u0275triggerResourceLoading, _N as \u0275truncateMiddle, GA as \u0275unregisterLocaleData, Rt as \u0275unwrapSafeValue, nM as \u0275unwrapWritableSignal, zF as \u0275withDomHydration, Xk as \u0275withEventReplay, QF as \u0275withI18nSupport, ZF as \u0275withIncrementalHydration, VE as \u0275\u0275CopyDefinitionFeature, mT as \u0275\u0275ExternalStylesFeature, Uo as \u0275\u0275FactoryTarget, HE as \u0275\u0275HostDirectivesFeature, Rf as \u0275\u0275InheritDefinitionFeature, am as \u0275\u0275NgOnChangesFeature, gT as \u0275\u0275ProvidersFeature, Uv as \u0275\u0275advance, Mr as \u0275\u0275animateEnter, wr as \u0275\u0275animateEnterListener, _r as \u0275\u0275animateLeave, Zs as \u0275\u0275animateLeaveListener, Uf as \u0275\u0275ariaProperty, oT as \u0275\u0275attachSourceLocations, Gf as \u0275\u0275attribute, OD as \u0275\u0275classMap, dp as \u0275\u0275classProp, $I as \u0275\u0275componentInstance, GI as \u0275\u0275conditional, Xa as \u0275\u0275conditionalBranchCreate, UI as \u0275\u0275conditionalCreate, ID as \u0275\u0275contentQuery, ND as \u0275\u0275contentQuerySignal, Cp as \u0275\u0275declareLet, hI as \u0275\u0275defer, tI as \u0275\u0275deferEnableTimerScheduling, yI as \u0275\u0275deferHydrateNever, RI as \u0275\u0275deferHydrateOnHover, DI as \u0275\u0275deferHydrateOnIdle, NI as \u0275\u0275deferHydrateOnImmediate, OI as \u0275\u0275deferHydrateOnInteraction, _I as \u0275\u0275deferHydrateOnTimer, LI as \u0275\u0275deferHydrateOnViewport, vI as \u0275\u0275deferHydrateWhen, SI as \u0275\u0275deferOnHover, EI as \u0275\u0275deferOnIdle, TI as \u0275\u0275deferOnImmediate, AI as \u0275\u0275deferOnInteraction, MI as \u0275\u0275deferOnTimer, kI as \u0275\u0275deferOnViewport, bI as \u0275\u0275deferPrefetchOnHover, II as \u0275\u0275deferPrefetchOnIdle, CI as \u0275\u0275deferPrefetchOnImmediate, xI as \u0275\u0275deferPrefetchOnInteraction, wI as \u0275\u0275deferPrefetchOnTimer, PI as \u0275\u0275deferPrefetchOnViewport, mI as \u0275\u0275deferPrefetchWhen, gI as \u0275\u0275deferWhen, xE as \u0275\u0275defineComponent, kE as \u0275\u0275defineDirective, j as \u0275\u0275defineInjectable, er as \u0275\u0275defineInjector, bf as \u0275\u0275defineNgModule, PE as \u0275\u0275definePipe, Ho as \u0275\u0275directiveInject, gl as \u0275\u0275disableBindings, Qf as \u0275\u0275domElement, Jf as \u0275\u0275domElementContainer, Kf as \u0275\u0275domElementContainerEnd, ic as \u0275\u0275domElementContainerStart, oc as \u0275\u0275domElementEnd, nc as \u0275\u0275domElementStart, cp as \u0275\u0275domListener, ep as \u0275\u0275domProperty, xf as \u0275\u0275domTemplate, zf as \u0275\u0275element, Yf as \u0275\u0275elementContainer, gi as \u0275\u0275elementContainerEnd, rc as \u0275\u0275elementContainerStart, tc as \u0275\u0275elementEnd, ec as \u0275\u0275elementStart, hl as \u0275\u0275enableBindings, BT as \u0275\u0275getComponentDepsFactory, KI as \u0275\u0275getCurrentView, Cm as \u0275\u0275getInheritedFactory, UT as \u0275\u0275getReplaceMetadataURL, pD as \u0275\u0275i18n, gD as \u0275\u0275i18nApply, hD as \u0275\u0275i18nAttributes, rp as \u0275\u0275i18nEnd, ip as \u0275\u0275i18nExp, mD as \u0275\u0275i18nPostprocess, op as \u0275\u0275i18nStart, fe as \u0275\u0275inject, oa as \u0275\u0275injectAttribute, rT as \u0275\u0275interpolate, iT as \u0275\u0275interpolate1, sT as \u0275\u0275interpolate2, aT as \u0275\u0275interpolate3, cT as \u0275\u0275interpolate4, lT as \u0275\u0275interpolate5, uT as \u0275\u0275interpolate6, dT as \u0275\u0275interpolate7, fT as \u0275\u0275interpolate8, pT as \u0275\u0275interpolateV, eE as \u0275\u0275invalidFactory, Li as \u0275\u0275invalidFactoryDep, sp as \u0275\u0275listener, CD as \u0275\u0275loadQuery, Rl as \u0275\u0275namespaceHTML, bl as \u0275\u0275namespaceMathML, Sl as \u0275\u0275namespaceSVG, vD as \u0275\u0275nextContext, i1 as \u0275\u0275ngDeclareClassMetadata, s1 as \u0275\u0275ngDeclareClassMetadataAsync, a1 as \u0275\u0275ngDeclareComponent, r1 as \u0275\u0275ngDeclareDirective, c1 as \u0275\u0275ngDeclareFactory, l1 as \u0275\u0275ngDeclareInjectable, u1 as \u0275\u0275ngDeclareInjector, d1 as \u0275\u0275ngDeclareNgModule, f1 as \u0275\u0275ngDeclarePipe, kT as \u0275\u0275pipe, PT as \u0275\u0275pipeBind1, LT as \u0275\u0275pipeBind2, FT as \u0275\u0275pipeBind3, jT as \u0275\u0275pipeBind4, VT as \u0275\u0275pipeBindV, ED as \u0275\u0275projection, yD as \u0275\u0275projectionDef, Wf as \u0275\u0275property, ET as \u0275\u0275pureFunction0, IT as \u0275\u0275pureFunction1, DT as \u0275\u0275pureFunction2, TT as \u0275\u0275pureFunction3, CT as \u0275\u0275pureFunction4, NT as \u0275\u0275pureFunction5, MT as \u0275\u0275pureFunction6, wT as \u0275\u0275pureFunction7, _T as \u0275\u0275pureFunction8, ST as \u0275\u0275pureFunctionV, wD as \u0275\u0275queryAdvance, TD as \u0275\u0275queryRefresh, nT as \u0275\u0275readContextLet, _D as \u0275\u0275reference, wf as \u0275\u0275registerNgModuleType, QI as \u0275\u0275repeater, zI as \u0275\u0275repeaterCreate, WI as \u0275\u0275repeaterTrackByIdentity, qI as \u0275\u0275repeaterTrackByIndex, GT as \u0275\u0275replaceMetadata, yl as \u0275\u0275resetView, Gd as \u0275\u0275resolveBody, Vv as \u0275\u0275resolveDocument, jv as \u0275\u0275resolveWindow, vl as \u0275\u0275restoreView, Vd as \u0275\u0275sanitizeHtml, Ia as \u0275\u0275sanitizeResourceUrl, $d as \u0275\u0275sanitizeScript, Hd as \u0275\u0275sanitizeStyle, Bd as \u0275\u0275sanitizeUrl, Pv as \u0275\u0275sanitizeUrlOrResourceUrl, vT as \u0275\u0275setComponentScope, yT as \u0275\u0275setNgModuleScope, tT as \u0275\u0275storeLet, xD as \u0275\u0275styleMap, up as \u0275\u0275styleProp, ap as \u0275\u0275syntheticHostListener, tp as \u0275\u0275syntheticHostProperty, Af as \u0275\u0275template, HT as \u0275\u0275templateRefExtractor, BD as \u0275\u0275text, fp as \u0275\u0275textInterpolate, sc as \u0275\u0275textInterpolate1, pp as \u0275\u0275textInterpolate2, hp as \u0275\u0275textInterpolate3, gp as \u0275\u0275textInterpolate4, mp as \u0275\u0275textInterpolate5, vp as \u0275\u0275textInterpolate6, yp as \u0275\u0275textInterpolate7, Ep as \u0275\u0275textInterpolate8, Ip as \u0275\u0275textInterpolateV, Ov as \u0275\u0275trustConstantHtml, kv as \u0275\u0275trustConstantResourceUrl, XD as \u0275\u0275twoWayBindingSet, Tp as \u0275\u0275twoWayListener, Dp as \u0275\u0275twoWayProperty, Ud as \u0275\u0275validateAttribute, DD as \u0275\u0275viewQuery, MD as \u0275\u0275viewQuerySignal };
/*! Bundled license information:

@angular/core/fesm2022/root_effect_scheduler.mjs:
@angular/core/fesm2022/attribute.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/resource.mjs:
@angular/core/fesm2022/primitives/event-dispatch.mjs:
@angular/core/fesm2022/core.mjs:
  (**
   * @license Angular v20.3.34
   * (c) 2010-2025 Google LLC. https://angular.dev/
   * License: MIT
   *)

@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/core.mjs:
@angular/core/fesm2022/core.mjs:
  (*!
   * @license
   * Copyright Google LLC All Rights Reserved.
   *
   * Use of this source code is governed by an MIT-style license that can be
   * found in the LICENSE file at https://angular.dev/license
   *)
*/
