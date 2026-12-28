import { a as te, b as E, f as re } from "@nf-internal/chunk-45GFNIZS";
import { F as ie, G as ke, H as Ae, I as Ve, J as $e, K as He, a as m, b as O, c as Le, s as oe, w as Pe, y as Se } from "@nf-internal/chunk-SKIRVMJA";
import { a as H, b as q, f as ne } from "@nf-internal/chunk-EL2NI3EA";
import { BehaviorSubject as Sn, Observable as kn } from "rxjs";
import { setActiveConsumer as x } from "@angular/core/primitives/signals";
import { isNotFound as An } from "@angular/core/primitives/di";
var ue = class {
    full;
    major;
    minor;
    patch;
    constructor(n) { this.full = n; let t = n.split("."); this.major = t[0], this.minor = t[1], this.patch = t.slice(2).join("."); }
}, cr = new ue("20.3.34");
var dr = "https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss", f = class extends Error {
    code;
    constructor(n, t) { super(Ee(n, t)), this.code = n; }
};
function Vn(e) { return `NG0${Math.abs(e)}`; }
function Ee(e, n) { return `${Vn(e)}${n ? ": " + n : ""}`; }
var lr = globalThis;
function a(e) { for (let n in e)
    if (e[n] === a)
        return n; throw Error(""); }
function fr(e, n) { for (let t in n)
    n.hasOwnProperty(t) && !e.hasOwnProperty(t) && (e[t] = n[t]); }
function P(e) {
    if (typeof e == "string")
        return e;
    if (Array.isArray(e))
        return `[${e.map(P).join(", ")}]`;
    if (e == null)
        return "" + e;
    let n = e.overriddenName || e.name;
    if (n)
        return `${n}`;
    let t = e.toString();
    if (t == null)
        return "" + t;
    let r = t.indexOf(`
`);
    return r >= 0 ? t.slice(0, r) : t;
}
function hr(e, n) { return e ? n ? `${e} ${n}` : e : n || ""; }
function pr(e, n = 100) { if (!e || n < 1 || e.length <= n)
    return e; if (n == 1)
    return e.substring(0, 1) + "..."; let t = Math.round(n / 2); return e.substring(0, t) + "..." + e.substring(e.length - t); }
var $n = a({ __forward_ref__: a });
function Ze(e) { return e.__forward_ref__ = Ze, e.toString = function () { return P(this()); }, e; }
function y(e) { return Hn(e) ? e() : e; }
function Hn(e) { return typeof e == "function" && e.hasOwnProperty($n) && e.__forward_ref__ === Ze; }
function gr(e, n, t) { e != n && Qe(t, e, n, "=="); }
function Qe(e, n, t, r) { throw new Error(`ASSERTION ERROR: ${e}` + (r == null ? "" : ` [Expected=> ${t} ${r} ${n} <=Actual]`)); }
function b(e) { return { token: e.token, providedIn: e.providedIn || null, factory: e.factory, value: void 0 }; }
var mr = b;
function vr(e) { return { providers: e.providers || [], imports: e.imports || [] }; }
function Z(e) { return qn(e, Ke); }
function yr(e) { return Z(e) !== null; }
function qn(e, n) { return e.hasOwnProperty(n) && e[n] || null; }
function Un(e) { let n = e?.[Ke] ?? null; return n || null; }
function qe(e) { return e && e.hasOwnProperty(Ue) ? e[Ue] : null; }
var Ke = a({ \u0275prov: a }), Ue = a({ \u0275inj: a }), g = class {
    _desc;
    ngMetadataName = "InjectionToken";
    \u0275prov;
    constructor(n, t) { this._desc = n, this.\u0275prov = void 0, typeof t == "number" ? this.__NG_ELEMENT_ID__ = t : t !== void 0 && (this.\u0275prov = b({ token: this, providedIn: t.providedIn || "root", factory: t.factory })); }
    get multi() { return this; }
    toString() { return `InjectionToken ${this._desc}`; }
}, Ge;
function Ir(e) { Qe("setInjectorProfilerContext should never be called in production mode"); let n = Ge; return Ge = e, n; }
function Xe(e) { return e && !!e.\u0275providers; }
var Gn = a({ \u0275cmp: a }), Bn = a({ \u0275dir: a }), zn = a({ \u0275pipe: a }), Wn = a({ \u0275mod: a }), Be = a({ \u0275fac: a }), Er = a({ __NG_ELEMENT_ID__: a }), ze = a({ __NG_ENV_ID__: a });
function Yn(e) { return typeof e == "string" ? e : e == null ? "" : String(e); }
function Dr(e) { return typeof e == "function" ? e.name || e.toString() : typeof e == "object" && e != null && typeof e.type == "function" ? e.type.name || e.type.toString() : Yn(e); }
var en = a({ ngErrorCode: a }), Jn = a({ ngErrorMessage: a }), Zn = a({ ngTokenPath: a });
function Qn(e, n) { return nn("", -200, n); }
function Kn(e, n) { throw new f(-201, !1); }
function nn(e, n, t) { let r = new f(n, e); return r[en] = n, r[Jn] = e, t && (r[Zn] = t), r; }
function Xn(e) { return e[en]; }
var ae;
function tn() { return ae; }
function w(e) { let n = ae; return ae = e, n; }
function et(e, n, t) { let r = Z(e); if (r && r.providedIn == "root")
    return r.value === void 0 ? r.value = r.factory() : r.value; if (t & 8)
    return null; if (n !== void 0)
    return n; Kn(e, "Injector"); }
var nt = {}, N = nt, ce = "__NG_DI_FLAG__", de = class {
    injector;
    constructor(n) { this.injector = n; }
    retrieve(n, t) { let r = B(t) || 0; try {
        return this.injector.get(n, r & 8 ? null : N, r);
    }
    catch (o) {
        if (re(o))
            return o;
        throw o;
    } }
};
function tt(e, n = 0) { let t = te(); if (t === void 0)
    throw new f(-203, !1); if (t === null)
    return et(e, void 0, n); {
    let r = rt(n), o = t.retrieve(e, r);
    if (re(o)) {
        if (r.optional)
            return null;
        throw o;
    }
    return o;
} }
function _(e, n = 0) { return (tn() || tt)(y(e), n); }
function wr(e) { throw new f(202, !1); }
function h(e, n) { return _(e, B(n)); }
function B(e) { return typeof e > "u" || typeof e == "number" ? e : 0 | (e.optional && 8) | (e.host && 1) | (e.self && 2) | (e.skipSelf && 4); }
function rt(e) { return { optional: !!(e & 8), host: !!(e & 1), self: !!(e & 2), skipSelf: !!(e & 4) }; }
function le(e) { let n = []; for (let t = 0; t < e.length; t++) {
    let r = y(e[t]);
    if (Array.isArray(r)) {
        if (r.length === 0)
            throw new f(900, !1);
        let o, i = 0;
        for (let s = 0; s < r.length; s++) {
            let l = r[s], c = ot(l);
            typeof c == "number" ? c === -1 ? o = l.token : i |= c : o = l;
        }
        n.push(_(o, i));
    }
    else
        n.push(_(r));
} return n; }
function Tr(e, n) { return e[ce] = n, e.prototype[ce] = n, e; }
function ot(e) { return e[ce]; }
function z(e, n) { let t = e.hasOwnProperty(Be); return t ? e[Be] : null; }
function Nr(e, n, t) { if (e.length !== n.length)
    return !1; for (let r = 0; r < e.length; r++) {
    let o = e[r], i = n[r];
    if (t && (o = t(o), i = t(i)), i !== o)
        return !1;
} return !0; }
function xr(e) { return e.flat(Number.POSITIVE_INFINITY); }
function De(e, n) { e.forEach(t => Array.isArray(t) ? De(t, n) : n(t)); }
function Mr(e, n, t) { n >= e.length ? e.push(t) : e.splice(n, 0, t); }
function Cr(e, n) { return n >= e.length - 1 ? e.pop() : e.splice(n, 1)[0]; }
function _r(e, n) { let t = []; for (let r = 0; r < e; r++)
    t.push(n); return t; }
function Rr(e, n, t) { let r = e.length - t; for (; n < r;)
    e[n] = e[n + t], n++; for (; t--;)
    e.pop(); }
function it(e, n, t, r) { let o = e.length; if (o == n)
    e.push(t, r);
else if (o === 1)
    e.push(r, e[0]), e[0] = t;
else {
    for (o--, e.push(e[o - 1], e[o]); o > n;) {
        let i = o - 2;
        e[o] = e[i], o--;
    }
    e[n] = t, e[n + 1] = r;
} }
function br(e, n, t) { let r = rn(e, n); return r >= 0 ? e[r | 1] = t : (r = ~r, it(e, r, n, t)), r; }
function Fr(e, n) { let t = rn(e, n); if (t >= 0)
    return e[t | 1]; }
function rn(e, n) { return st(e, n, 1); }
function st(e, n, t) { let r = 0, o = e.length >> t; for (; o !== r;) {
    let i = r + (o - r >> 1), s = e[i << t];
    if (n === s)
        return i << t;
    s > n ? o = i : r = i + 1;
} return ~(o << t); }
var jr = {}, W = [], Q = new g(""), on = new g("", -1), sn = new g(""), Y = class {
    get(n, t = N) { if (t === N) {
        let o = nn("", -201);
        throw o.name = "\u0275NotFound", o;
    } return t; }
};
function ut(e) { return e[Wn] || null; }
function Or(e) { let n = ut(e); if (!n)
    throw new f(915, !1); return n; }
function un(e) { return e[Gn] || null; }
function at(e) { return e[Bn] || null; }
function ct(e) { return e[zn] || null; }
function Lr(e) { let n = un(e) || at(e) || ct(e); return n !== null && n.standalone; }
function an(e) { return { \u0275providers: e }; }
function dt(e) { return an([{ provide: Q, multi: !0, useValue: e }]); }
function lt(...e) { return { \u0275providers: ft(!0, e), \u0275fromNgModule: !0 }; }
function ft(e, ...n) { let t = [], r = new Set, o, i = s => { t.push(s); }; return De(n, s => { let l = s; fe(l, i, [], r) && (o ||= [], o.push(l)); }), o !== void 0 && cn(o, i), t; }
function cn(e, n) { for (let t = 0; t < e.length; t++) {
    let { ngModule: r, providers: o } = e[t];
    we(o, i => { n(i, r); });
} }
function fe(e, n, t, r) { if (e = y(e), !e)
    return !1; let o = null, i = qe(e), s = !i && un(e); if (!i && !s) {
    let c = e.ngModule;
    if (i = qe(c), i)
        o = c;
    else
        return !1;
}
else {
    if (s && !s.standalone)
        return !1;
    o = e;
} let l = r.has(o); if (s) {
    if (l)
        return !1;
    if (r.add(o), s.dependencies) {
        let c = typeof s.dependencies == "function" ? s.dependencies() : s.dependencies;
        for (let d of c)
            fe(d, n, t, r);
    }
}
else if (i) {
    if (i.imports != null && !l) {
        r.add(o);
        let d;
        try {
            De(i.imports, T => { fe(T, n, t, r) && (d ||= [], d.push(T)); });
        }
        finally { }
        d !== void 0 && cn(d, n);
    }
    if (!l) {
        let d = z(o) || (() => new o);
        n({ provide: o, useFactory: d, deps: W }, o), n({ provide: sn, useValue: o, multi: !0 }, o), n({ provide: Q, useValue: () => _(o), multi: !0 }, o);
    }
    let c = i.providers;
    if (c != null && !l) {
        let d = e;
        we(c, T => { n(T, d); });
    }
}
else
    return !1; return o !== e && e.providers !== void 0; }
function we(e, n) { for (let t of e)
    Xe(t) && (t = t.\u0275providers), Array.isArray(t) ? we(t, n) : n(t); }
var ht = a({ provide: String, useValue: a });
function dn(e) { return e !== null && typeof e == "object" && ht in e; }
function pt(e) { return !!(e && e.useExisting); }
function gt(e) { return !!(e && e.useFactory); }
function he(e) { return typeof e == "function"; }
function Pr(e) { return !!e.useClass; }
var mt = new g(""), U = {}, We = {}, se;
function ln() { return se === void 0 && (se = new Y), se; }
var S = class {
}, J = class extends S {
    parent;
    source;
    scopes;
    records = new Map;
    _ngOnDestroyHooks = new Set;
    _onDestroyHooks = [];
    get destroyed() { return this._destroyed; }
    _destroyed = !1;
    injectorDefTypes;
    constructor(n, t, r, o) { super(), this.parent = t, this.source = r, this.scopes = o, ge(n, s => this.processProvider(s)), this.records.set(on, M(void 0, this)), o.has("environment") && this.records.set(S, M(void 0, this)); let i = this.records.get(mt); i != null && typeof i.value == "string" && this.scopes.add(i.value), this.injectorDefTypes = new Set(this.get(sn, W, { self: !0 })); }
    retrieve(n, t) { let r = B(t) || 0; try {
        return this.get(n, N, r);
    }
    catch (o) {
        if (An(o))
            return o;
        throw o;
    } }
    destroy() { L(this), this._destroyed = !0; let n = x(null); try {
        for (let r of this._ngOnDestroyHooks)
            r.ngOnDestroy();
        let t = this._onDestroyHooks;
        this._onDestroyHooks = [];
        for (let r of t)
            r();
    }
    finally {
        this.records.clear(), this._ngOnDestroyHooks.clear(), this.injectorDefTypes.clear(), x(n);
    } }
    onDestroy(n) { return L(this), this._onDestroyHooks.push(n), () => this.removeOnDestroy(n); }
    runInContext(n) { L(this); let t = E(this), r = w(void 0), o; try {
        return n();
    }
    finally {
        E(t), w(r);
    } }
    get(n, t = N, r) { if (L(this), n.hasOwnProperty(ze))
        return n[ze](this); let o = B(r), i, s = E(this), l = w(void 0); try {
        if (!(o & 4)) {
            let d = this.records.get(n);
            if (d === void 0) {
                let T = wt(n) && Z(n);
                T && this.injectableDefInScope(T) ? d = M(pe(n), U) : d = null, this.records.set(n, d);
            }
            if (d != null)
                return this.hydrate(n, d, o);
        }
        let c = o & 2 ? ln() : this.parent;
        return t = o & 8 && t === N ? null : t, c.get(n, t);
    }
    catch (c) {
        let d = Xn(c);
        throw d === -200 || d === -201 ? new f(d, null) : c;
    }
    finally {
        w(l), E(s);
    } }
    resolveInjectorInitializers() { let n = x(null), t = E(this), r = w(void 0), o; try {
        let i = this.get(Q, W, { self: !0 });
        for (let s of i)
            s();
    }
    finally {
        E(t), w(r), x(n);
    } }
    toString() { let n = [], t = this.records; for (let r of t.keys())
        n.push(P(r)); return `R3Injector[${n.join(", ")}]`; }
    processProvider(n) { n = y(n); let t = he(n) ? n : y(n && n.provide), r = yt(n); if (!he(n) && n.multi === !0) {
        let o = this.records.get(t);
        o || (o = M(void 0, U, !0), o.factory = () => le(o.multi), this.records.set(t, o)), t = n, o.multi.push(n);
    } this.records.set(t, r); }
    hydrate(n, t, r) { let o = x(null); try {
        if (t.value === We)
            throw Qn(P(n));
        return t.value === U && (t.value = We, t.value = t.factory(void 0, r)), typeof t.value == "object" && t.value && Dt(t.value) && this._ngOnDestroyHooks.add(t.value), t.value;
    }
    finally {
        x(o);
    } }
    injectableDefInScope(n) { if (!n.providedIn)
        return !1; let t = y(n.providedIn); return typeof t == "string" ? t === "any" || this.scopes.has(t) : this.injectorDefTypes.has(t); }
    removeOnDestroy(n) { let t = this._onDestroyHooks.indexOf(n); t !== -1 && this._onDestroyHooks.splice(t, 1); }
};
function pe(e) { let n = Z(e), t = n !== null ? n.factory : z(e); if (t !== null)
    return t; if (e instanceof g)
    throw new f(204, !1); if (e instanceof Function)
    return vt(e); throw new f(204, !1); }
function vt(e) { if (e.length > 0)
    throw new f(204, !1); let t = Un(e); return t !== null ? () => t.factory(e) : () => new e; }
function yt(e) { if (dn(e))
    return M(void 0, e.useValue); {
    let n = It(e);
    return M(n, U);
} }
function It(e, n, t) { let r; if (he(e)) {
    let o = y(e);
    return z(o) || pe(o);
}
else if (dn(e))
    r = () => y(e.useValue);
else if (gt(e))
    r = () => e.useFactory(...le(e.deps || []));
else if (pt(e))
    r = (o, i) => _(y(e.useExisting), i !== void 0 && i & 8 ? 8 : void 0);
else {
    let o = y(e && (e.useClass || e.provide));
    if (Et(e))
        r = () => new o(...le(e.deps));
    else
        return z(o) || pe(o);
} return r; }
function L(e) { if (e.destroyed)
    throw new f(205, !1); }
function M(e, n, t = !1) { return { factory: e, value: n, multi: t ? [] : void 0 }; }
function Et(e) { return !!e.deps; }
function Dt(e) { return e !== null && typeof e == "object" && typeof e.ngOnDestroy == "function"; }
function wt(e) { return typeof e == "function" || typeof e == "object" && e.ngMetadataName === "InjectionToken"; }
function ge(e, n) { for (let t of e)
    Array.isArray(t) ? ge(t, n) : t && Xe(t) ? ge(t.\u0275providers, n) : n(t); }
function Sr(e, n) { let t; e instanceof J ? (L(e), t = e) : t = new de(e); let r, o = E(t), i = w(void 0); try {
    return n();
}
finally {
    E(o), w(i);
} }
function Tt() { return tn() !== void 0 || te() != null; }
function kr(e) { if (!Tt())
    throw new f(-203, !1); }
var Te = 0, fn = 1, p = 2, me = 3, Ar = 4, Nt = 5, Vr = 6, xt = 7, hn = 8, $r = 9, pn = 10, Hr = 11, qr = 12, Ur = 13, gn = 14, Gr = 15, Br = 16, Mt = 17, zr = 18, Wr = 19, Yr = 20, C = 21, Jr = 22, K = 23, Ct = 24, Zr = 25, Qr = 26, Kr = 27, Ne = 1, Xr = 6, eo = 7, no = 8, to = 9, ro = 10;
function _t(e) { return Array.isArray(e) && typeof e[Ne] == "object"; }
function mn(e) { return Array.isArray(e) && e[Ne] === !0; }
function oo(e) { return (e.flags & 4) !== 0; }
function io(e) { return e.componentOffset > -1; }
function so(e) { return (e.flags & 1) === 1; }
function uo(e) { return !!e.template; }
function ao(e) { return (e[p] & 512) !== 0; }
function co(e) { return (e.type & 16) === 16; }
function lo(e) { return (e[p] & 32) === 32; }
function vn(e) { return (e[p] & 256) === 256; }
var v = (function (e) { return e[e.NONE = 0] = "NONE", e[e.HTML = 1] = "HTML", e[e.STYLE = 2] = "STYLE", e[e.SCRIPT = 3] = "SCRIPT", e[e.URL = 4] = "URL", e[e.RESOURCE_URL = 5] = "RESOURCE_URL", e[e.ATTRIBUTE_NO_BINDING = 6] = "ATTRIBUTE_NO_BINDING", e; })(v || {}), G, ve = "svg", yn = "math";
function Rt() { return G || (G = {}, D(v.HTML, void 0, [["iframe", ["srcdoc"]], ["*", ["innerHTML", "outerHTML"]]]), D(v.STYLE, void 0, [["*", ["style"]]]), D(v.URL, void 0, [["*", ["formAction"]], ["area", ["href"]], ["a", ["href", "xlink:href"]], ["form", ["action"]], ["img", ["src"]], ["video", ["src"]]]), D(v.URL, yn, [["*", ["href", "xlink:href"]], ["annotation", ["href", "xlink:href"]], ["annotation-xml", ["href", "xlink:href"]], ["maction", ["href", "xlink:href"]], ["malignmark", ["href", "xlink:href"]], ["math", ["href", "xlink:href"]], ["mroot", ["href", "xlink:href"]], ["msqrt", ["href", "xlink:href"]], ["merror", ["href", "xlink:href"]], ["mfrac", ["href", "xlink:href"]], ["mglyph", ["href", "xlink:href"]], ["msub", ["href", "xlink:href"]], ["msup", ["href", "xlink:href"]], ["msubsup", ["href", "xlink:href"]], ["mmultiscripts", ["href", "xlink:href"]], ["mprescripts", ["href", "xlink:href"]], ["mi", ["href", "xlink:href"]], ["mn", ["href", "xlink:href"]], ["mo", ["href", "xlink:href"]], ["mpadded", ["href", "xlink:href"]], ["mphantom", ["href", "xlink:href"]], ["mrow", ["href", "xlink:href"]], ["ms", ["href", "xlink:href"]], ["mspace", ["href", "xlink:href"]], ["mstyle", ["href", "xlink:href"]], ["mtable", ["href", "xlink:href"]], ["mtd", ["href", "xlink:href"]], ["mtr", ["href", "xlink:href"]], ["mtext", ["href", "xlink:href"]], ["mover", ["href", "xlink:href"]], ["munder", ["href", "xlink:href"]], ["munderover", ["href", "xlink:href"]], ["semantics", ["href", "xlink:href"]], ["none", ["href", "xlink:href"]]]), D(v.RESOURCE_URL, void 0, [["base", ["href"]], ["embed", ["src"]], ["frame", ["src"]], ["iframe", ["src"]], ["link", ["href"]], ["object", ["codebase", "data"]]]), D(v.URL, ve, [["a", ["href", "xlink:href"]]]), D(v.ATTRIBUTE_NO_BINDING, ve, [["animate", ["attributeName", "values", "to", "from"]], ["set", ["to", "attributeName"]], ["animateMotion", ["attributeName"]], ["animateTransform", ["attributeName"]]]), D(v.ATTRIBUTE_NO_BINDING, void 0, [["unknown", ["attributeName", "values", "to", "from", "sandbox", "allow", "allowFullscreen", "referrerPolicy", "csp", "fetchPriority"]], ["iframe", ["sandbox", "allow", "allowFullscreen", "referrerPolicy", "csp", "fetchPriority"]]])), G; }
function D(e, n, t) { for (let [r, o] of t) {
    let i = n && r !== "unknown" ? `:${n}:${r}` : r;
    i = i.toLowerCase();
    for (let s of o)
        G[`${i}|${s.toLowerCase()}`] = e;
} }
function fo(e, n, t) { let r = Rt(), o = e.toLowerCase(), i = n.toLowerCase(), s = t && o !== "*" && o !== "unknown" ? r[`:${t}:${o}|${i}`] : void 0, l = t ? r[`:${t}:*|${i}`] : void 0; return s ?? l ?? r[`${o}|${i}`] ?? r[`*|${i}`] ?? v.NONE; }
function xe(e) { for (; Array.isArray(e);)
    e = e[Te]; return e; }
function ho(e) { for (; Array.isArray(e);) {
    if (typeof e[Ne] == "object")
        return e;
    e = e[Te];
} return null; }
function po(e, n) { return xe(n[e]); }
function go(e, n) { return xe(n[e.index]); }
function mo(e, n) { let t = e === null ? -1 : e.index; return t !== -1 ? xe(n[t]) : null; }
function bt(e, n) { return e.data[n]; }
function vo(e, n) { return e[n]; }
function yo(e, n, t, r) { t >= e.data.length && (e.data[t] = null, e.blueprint[t] = null), n[t] = r; }
function Io(e, n) { let t = n[e]; return _t(t) ? t : t[Te]; }
function Eo(e) { return (e[p] & 4) === 4; }
function In(e) { return (e[p] & 128) === 128; }
function Do(e) { return mn(e[me]); }
function wo(e, n) { return n == null ? null : e[n]; }
function To(e) { e[Mt] = 0; }
function No(e) { e[p] & 1024 || (e[p] |= 1024, In(e) && X(e)); }
function Ft(e, n) { for (; e > 0;)
    n = n[gn], e--; return n; }
function jt(e) { return !!(e[p] & 9216 || e[Ct]?.dirty); }
function xo(e) { e[pn].changeDetectionScheduler?.notify(8), e[p] & 64 && (e[p] |= 1024), jt(e) && X(e); }
function X(e) { e[pn].changeDetectionScheduler?.notify(0); let n = Ye(e); for (; n !== null && !(n[p] & 8192 || (n[p] |= 8192, !In(n)));)
    n = Ye(n); }
function Ot(e, n) { if (vn(e))
    throw new f(911, !1); e[C] === null && (e[C] = []), e[C].push(n); }
function Lt(e, n) { if (e[C] === null)
    return; let t = e[C].indexOf(n); t !== -1 && e[C].splice(t, 1); }
function Ye(e) { let n = e[me]; return mn(n) ? n[me] : n; }
function Pt(e) { return e[xt] ??= []; }
function St(e) { return e.cleanup ??= []; }
function Mo(e, n, t, r) { let o = Pt(n); o.push(t), e.firstCreatePass && St(e).push(r, o.length - 1); }
var u = { lFrame: wn(null), bindingsEnabled: !0, skipHydrationRootTNode: null };
var ye = !1;
function Co() { return u.lFrame.elementDepthCount; }
function _o() { u.lFrame.elementDepthCount++; }
function Ro() { u.lFrame.elementDepthCount--; }
function bo() { return u.bindingsEnabled; }
function Fo() { return u.skipHydrationRootTNode !== null; }
function jo(e) { return u.skipHydrationRootTNode === e; }
function Oo() { u.bindingsEnabled = !0; }
function Lo(e) { u.skipHydrationRootTNode = e; }
function Po() { u.bindingsEnabled = !1; }
function So() { u.skipHydrationRootTNode = null; }
function En() { return u.lFrame.lView; }
function ko() { return u.lFrame.tView; }
function Ao(e) { return u.lFrame.contextLView = e, e[hn]; }
function Vo(e) { return u.lFrame.contextLView = null, e; }
function kt() { let e = At(); for (; e !== null && e.type === 64;)
    e = e.parent; return e; }
function At() { return u.lFrame.currentTNode; }
function $o() { let e = u.lFrame, n = e.currentTNode; return e.isParent ? n : n.parent; }
function Ho(e, n) { let t = u.lFrame; t.currentTNode = e, t.isParent = n; }
function qo() { return u.lFrame.isParent; }
function Uo() { u.lFrame.isParent = !1; }
function Go() { return u.lFrame.contextLView; }
function Bo() { return ye; }
function Me(e) { let n = ye; return ye = e, n; }
function zo() { let e = u.lFrame, n = e.bindingRootIndex; return n === -1 && (n = e.bindingRootIndex = e.tView.bindingStartIndex), n; }
function Wo() { return u.lFrame.bindingIndex; }
function Yo(e) { return u.lFrame.bindingIndex = e; }
function Jo() { return u.lFrame.bindingIndex++; }
function Zo(e) { let n = u.lFrame, t = n.bindingIndex; return n.bindingIndex = n.bindingIndex + e, t; }
function Qo() { return u.lFrame.inI18n; }
function Ko(e) { u.lFrame.inI18n = e; }
function Xo(e, n) { let t = u.lFrame; t.bindingIndex = t.bindingRootIndex = e, Vt(n); }
function ei() { return u.lFrame.currentDirectiveIndex; }
function Vt(e) { u.lFrame.currentDirectiveIndex = e; }
function ni(e) { let n = u.lFrame.currentDirectiveIndex; return n === -1 ? null : e[n]; }
function ti() { return u.lFrame.currentQueryIndex; }
function ri(e) { u.lFrame.currentQueryIndex = e; }
function $t(e) { let n = e[fn]; return n.type === 2 ? n.declTNode : n.type === 1 ? e[Nt] : null; }
function oi(e, n, t) { if (t & 4) {
    let o = n, i = e;
    for (; o = o.parent, o === null && !(t & 1);)
        if (o = $t(i), o === null || (i = i[gn], o.type & 10))
            break;
    if (o === null)
        return !1;
    n = o, e = i;
} let r = u.lFrame = Dn(); return r.currentTNode = n, r.lView = e, !0; }
function ii(e) { let n = Dn(), t = e[fn]; u.lFrame = n, n.currentTNode = t.firstChild, n.lView = e, n.tView = t, n.contextLView = e, n.bindingIndex = t.bindingStartIndex, n.inI18n = !1; }
function Dn() { let e = u.lFrame, n = e === null ? null : e.child; return n === null ? wn(e) : n; }
function wn(e) { let n = { currentTNode: null, isParent: !0, lView: null, tView: null, selectedIndex: -1, contextLView: null, elementDepthCount: 0, currentNamespace: null, currentDirectiveIndex: -1, bindingRootIndex: -1, bindingIndex: -1, currentQueryIndex: 0, parent: e, child: null, inI18n: !1 }; return e !== null && (e.child = n), n; }
function Tn() { let e = u.lFrame; return u.lFrame = e.parent, e.currentTNode = null, e.lView = null, e; }
var si = Tn;
function ui() { let e = Tn(); e.isParent = !0, e.tView = null, e.selectedIndex = -1, e.contextLView = null, e.elementDepthCount = 0, e.currentDirectiveIndex = -1, e.currentNamespace = null, e.bindingRootIndex = -1, e.bindingIndex = -1, e.currentQueryIndex = 0; }
function ai(e) { return (u.lFrame.contextLView = Ft(e, u.lFrame.contextLView))[hn]; }
function ci() { return u.lFrame.selectedIndex; }
function di(e) { u.lFrame.selectedIndex = e; }
function li() { let e = u.lFrame; return bt(e.tView, e.selectedIndex); }
function fi() { u.lFrame.currentNamespace = ve; }
function hi() { u.lFrame.currentNamespace = yn; }
function pi() { Ht(); }
function Ht() { u.lFrame.currentNamespace = null; }
function gi() { return u.lFrame.currentNamespace; }
var Nn = !0;
function mi() { return Nn; }
function vi(e) { Nn = e; }
function Je(e, n = null, t = null, r) { let o = qt(e, n, t, r); return o.resolveInjectorInitializers(), o; }
function qt(e, n = null, t = null, r, o = new Set) { let i = [t || W, lt(e)]; return r = r || (typeof e == "object" ? void 0 : P(e)), new J(i, n || ln(), r || null, o); }
var k = class e {
    static THROW_IF_NOT_FOUND = N;
    static NULL = new Y;
    static create(n, t) { if (Array.isArray(n))
        return Je({ name: "" }, t, n, ""); {
        let r = n.name ?? "";
        return Je({ name: r }, n.parent, n.providers, r);
    } }
    static \u0275prov = b({ token: e, providedIn: "any", factory: () => _(on) });
    static __NG_ELEMENT_ID__ = -1;
}, Ut = new g(""), F = (() => { class e {
    static __NG_ELEMENT_ID__ = Gt;
    static __NG_ENV_ID__ = t => t;
} return e; })(), A = class extends F {
    _lView;
    constructor(n) { super(), this._lView = n; }
    get destroyed() { return vn(this._lView); }
    onDestroy(n) { let t = this._lView; return Ot(t, n), () => Lt(t, n); }
};
function Gt() { return new A(En()); }
var R = class {
    _console = console;
    handleError(n) { this._console.error("ERROR", n); }
}, xn = new g("", { providedIn: "root", factory: () => { let e = h(S), n; return t => { e.destroyed && !n ? setTimeout(() => { throw t; }) : (n ??= e.get(R), n.handleError(t)); }; } }), yi = { provide: Q, useValue: () => void h(R), multi: !0 }, Bt = new g("", { providedIn: "root", factory: () => { if (typeof ngServerMode < "u" && ngServerMode)
        return; let e = h(Ut).defaultView; if (!e)
        return; let n = h(xn), t = i => { n(i.reason), i.preventDefault(); }, r = i => { i.error ? n(i.error) : n(new Error(i.message, { cause: i })), i.preventDefault(); }, o = () => { e.addEventListener("unhandledrejection", t), e.addEventListener("error", r); }; typeof Zone < "u" ? Zone.root.run(o) : o(), h(F).onDestroy(() => { e.removeEventListener("error", r), e.removeEventListener("unhandledrejection", t); }); } });
function Ii() { return an([dt(() => void h(Bt))]); }
function zt(e) { return typeof e == "function" && e[m] !== void 0; }
function Ei(e) { return null; }
function $(e, n) { let [t, r, o] = Se(e, n?.equal), i = t, s = i[m]; return i.set = r, i.update = o, i.asReadonly = ee.bind(i), i; }
function ee() { let e = this[m]; if (e.readonlyFn === void 0) {
    let n = () => this();
    n[m] = e, e.readonlyFn = n;
} return e.readonlyFn; }
function Di(e) { return zt(e) && typeof e.set == "function"; }
function wi(e, n) { if (Le() !== null)
    throw new f(-602, !1); }
var Ce = (() => { class e {
    view;
    node;
    constructor(t, r) { this.view = t, this.node = r; }
    static __NG_ELEMENT_ID__ = Wt;
} return e; })();
function Wt() { return new Ce(En(), kt()); }
var V = class {
}, Ti = new g("", { providedIn: "root", factory: () => !1 });
var Ni = new g(""), xi = new g(""), Yt = (() => { class e {
    taskId = 0;
    pendingTasks = new Set;
    destroyed = !1;
    pendingTask = new Sn(!1);
    get hasPendingTasks() { return this.destroyed ? !1 : this.pendingTask.value; }
    get hasPendingTasksObservable() { return this.destroyed ? new kn(t => { t.next(!1), t.complete(); }) : this.pendingTask; }
    add() { !this.hasPendingTasks && !this.destroyed && this.pendingTask.next(!0); let t = this.taskId++; return this.pendingTasks.add(t), t; }
    has(t) { return this.pendingTasks.has(t); }
    remove(t) { this.pendingTasks.delete(t), this.pendingTasks.size === 0 && this.hasPendingTasks && this.pendingTask.next(!1); }
    ngOnDestroy() { this.pendingTasks.clear(), this.hasPendingTasks && this.pendingTask.next(!1), this.destroyed = !0, this.pendingTask.unsubscribe(); }
    static \u0275prov = b({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), Mn = (() => { class e {
    internalPendingTasks = h(Yt);
    scheduler = h(V);
    errorHandler = h(xn);
    add() { let t = this.internalPendingTasks.add(); return () => { this.internalPendingTasks.has(t) && (this.scheduler.notify(11), this.internalPendingTasks.remove(t)); }; }
    run(t) { let r = this.add(); t().catch(this.errorHandler).finally(r); }
    static \u0275prov = b({ token: e, providedIn: "root", factory: () => new e });
} return e; })();
function Cn(...e) { }
var _n = (() => { class e {
    static \u0275prov = b({ token: e, providedIn: "root", factory: () => new Ie });
} return e; })(), Ie = class {
    dirtyEffectCount = 0;
    queues = new Map;
    add(n) { this.enqueue(n), this.schedule(n); }
    schedule(n) { n.dirty && this.dirtyEffectCount++; }
    remove(n) { let t = n.zone, r = this.queues.get(t); r.has(n) && (r.delete(n), n.dirty && this.dirtyEffectCount--); }
    enqueue(n) { let t = n.zone; this.queues.has(t) || this.queues.set(t, new Set); let r = this.queues.get(t); r.has(n) || r.add(n); }
    flush() { for (; this.dirtyEffectCount > 0;) {
        let n = !1;
        for (let [t, r] of this.queues)
            t === null ? n ||= this.flushQueue(r) : n ||= t.run(() => this.flushQueue(r));
        n || (this.dirtyEffectCount = 0);
    } }
    flushQueue(n) { let t = !1; for (let r of n)
        r.dirty && (this.dirtyEffectCount--, t = !0, r.run()); return t; }
};
var Rn = class {
    destroyed = !1;
    listeners = null;
    errorHandler = h(R, { optional: !0 });
    destroyRef = h(F);
    constructor() { this.destroyRef.onDestroy(() => { this.destroyed = !0, this.listeners = null; }); }
    subscribe(n) { if (this.destroyed)
        throw new f(953, !1); return (this.listeners ??= []).push(n), { unsubscribe: () => { let t = this.listeners?.indexOf(n); t !== void 0 && t !== -1 && this.listeners?.splice(t, 1); } }; }
    emit(n) { if (this.destroyed) {
        console.warn(Ee(953, !1));
        return;
    } if (this.listeners === null)
        return; let t = O(null); try {
        for (let r of this.listeners)
            try {
                r(n);
            }
            catch (o) {
                this.errorHandler?.handleError(o);
            }
    }
    finally {
        O(t);
    } }
};
function Pi(e) { return e.destroyRef; }
function I(e) { return Ve(e); }
function j(e, n) { return Pe(e, n?.equal); }
var _e = class {
    [m];
    constructor(n) { this[m] = n; }
    destroy() { this[m].destroy(); }
};
function Jt(e, n) { let t = n?.injector ?? h(k), r = n?.manualCleanup !== !0 ? t.get(F) : null, o, i = t.get(Ce, null, { optional: !0 }), s = t.get(V); return i !== null ? (o = Kt(i.view, s, e), r instanceof A && r._lView === i.view && (r = null)) : o = Xt(e, t.get(_n), s), o.injector = t, r !== null && (o.onDestroyFn = r.onDestroy(() => o.destroy())), new _e(o); }
var On = q(H({}, $e), { cleanupFns: void 0, zone: null, onDestroyFn: Cn, run() { let e = Me(!1); try {
        He(this);
    }
    finally {
        Me(e);
    } }, cleanup() { if (!this.cleanupFns?.length)
        return; let e = O(null); try {
        for (; this.cleanupFns.length;)
            this.cleanupFns.pop()();
    }
    finally {
        this.cleanupFns = [], O(e);
    } } }), Zt = q(H({}, On), { consumerMarkedDirty() { this.scheduler.schedule(this), this.notifier.notify(12); }, destroy() { oe(this), this.onDestroyFn(), this.cleanup(), this.scheduler.remove(this); } }), Qt = q(H({}, On), { consumerMarkedDirty() { this.view[p] |= 8192, X(this.view), this.notifier.notify(13); }, destroy() { oe(this), this.onDestroyFn(), this.cleanup(), this.view[K]?.delete(this); } });
function Kt(e, n, t) { let r = Object.create(Qt); return r.view = e, r.zone = typeof Zone < "u" ? Zone.current : null, r.notifier = n, r.fn = Ln(r, t), e[K] ??= new Set, e[K].add(r), r.consumerMarkedDirty(r), r; }
function Xt(e, n, t) { let r = Object.create(Zt); return r.fn = Ln(r, e), r.scheduler = n, r.notifier = t, r.zone = typeof Zone < "u" ? Zone.current : null, r.scheduler.add(r), r.notifier.notify(12), r; }
function Ln(e, n) { return () => { n(t => (e.cleanupFns ??= []).push(t)); }; }
var er = e => e;
function bn(e, n) { if (typeof e == "function") {
    let t = ie(e, er, n?.equal);
    return Fn(t, n?.debugName);
}
else {
    let t = ie(e.source, e.computation, e.equal);
    return Fn(t, e.debugName);
} }
function Fn(e, n) { let t = e[m], r = e; return r.set = o => ke(t, o), r.update = o => Ae(t, o), r.asReadonly = ee.bind(e), r; }
function Si(e) { let n = e.request, t = e.params ?? n ?? (() => null); return new be(t, tr(e), e.defaultValue, e.equal ? nr(e.equal) : void 0, e.injector ?? h(k)); }
var Re = class {
    value;
    constructor(n) { this.value = n, this.value.set = this.set.bind(this), this.value.update = this.update.bind(this), this.value.asReadonly = ee; }
    isError = j(() => this.status() === "error");
    update(n) { this.set(n(I(this.value))); }
    isLoading = j(() => this.status() === "loading" || this.status() === "reloading");
    isValueDefined = j(() => this.isError() ? !1 : this.value() !== void 0);
    hasValue() { return this.isValueDefined(); }
    asReadonly() { return this; }
}, be = class extends Re {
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
    constructor(n, t, r, o, i) { super(j(() => { let s = this.state().stream?.(); if (!s || this.state().status === "loading" && this.error())
        return r; if (!Fe(s))
        throw new je(this.error()); return s.value; }, { equal: o })), this.loaderFn = t, this.equal = o, this.extRequest = bn({ source: n, computation: s => ({ request: s, reload: 0 }) }), this.state = bn({ source: this.extRequest, computation: (s, l) => { let c = s.request === void 0 ? "idle" : "loading"; return l ? { extRequest: s, status: c, previousStatus: jn(l.value), stream: l.value.extRequest.request === s.request ? l.value.stream : void 0 } : { extRequest: s, status: c, previousStatus: "idle", stream: void 0 }; } }), this.effectRef = Jt(this.loadEffect.bind(this), { injector: i, manualCleanup: !0 }), this.pendingTasks = i.get(Mn), this.unregisterOnDestroy = i.get(F).onDestroy(() => this.destroy()); }
    status = j(() => jn(this.state()));
    error = j(() => { let n = this.state().stream?.(); return n && !Fe(n) ? n.error : void 0; });
    set(n) { if (this.destroyed)
        return; let t = I(this.error), r = I(this.state); if (!t) {
        let o = I(this.value);
        if (r.status === "local" && (this.equal ? this.equal(o, n) : o === n))
            return;
    } this.state.set({ extRequest: r.extRequest, status: "local", previousStatus: "local", stream: $({ value: n }) }), this.abortInProgressLoad(); }
    reload() { let { status: n } = I(this.state); return n === "idle" || n === "loading" ? !1 : (this.extRequest.update(({ request: t, reload: r }) => ({ request: t, reload: r + 1 })), !0); }
    destroy() { this.destroyed = !0, this.unregisterOnDestroy(), this.effectRef.destroy(), this.abortInProgressLoad(), this.state.set({ extRequest: { request: void 0, reload: 0 }, status: "idle", previousStatus: "idle", stream: void 0 }); }
    loadEffect() { return ne(this, null, function* () { let n = this.extRequest(), { status: t, previousStatus: r } = I(this.state); if (n.request === void 0)
        return; if (t !== "loading")
        return; this.abortInProgressLoad(); let o = this.resolvePendingTask = this.pendingTasks.add(), { signal: i } = this.pendingController = new AbortController; try {
        let s = yield I(() => this.loaderFn({ params: n.request, request: n.request, abortSignal: i, previous: { status: r } }));
        if (i.aborted || I(this.extRequest) !== n)
            return;
        this.state.set({ extRequest: n, status: "resolved", previousStatus: "resolved", stream: s });
    }
    catch (s) {
        if (i.aborted || I(this.extRequest) !== n)
            return;
        this.state.set({ extRequest: n, status: "resolved", previousStatus: "error", stream: $({ error: Pn(s) }) });
    }
    finally {
        o?.(), o = void 0;
    } }); }
    abortInProgressLoad() { I(() => this.pendingController?.abort()), this.pendingController = void 0, this.resolvePendingTask?.(), this.resolvePendingTask = void 0; }
};
function nr(e) { return (n, t) => n === void 0 || t === void 0 ? n === t : e(n, t); }
function tr(e) { return rr(e) ? e.stream : n => ne(null, null, function* () { try {
    return $({ value: yield e.loader(n) });
}
catch (t) {
    return $({ error: Pn(t) });
} }); }
function rr(e) { return !!e.stream; }
function jn(e) { switch (e.status) {
    case "loading": return e.extRequest.reload === 0 ? "loading" : "reloading";
    case "resolved": return Fe(e.stream()) ? "resolved" : "error";
    default: return e.status;
} }
function Fe(e) { return e.error === void 0; }
function Pn(e) { return e instanceof Error ? e : new Oe(e); }
var je = class extends Error {
    constructor(n) { super(n.message, { cause: n }); }
}, Oe = class extends Error {
    constructor(n) { super(String(n), { cause: n }); }
};
export { ue as a, cr as b, dr as c, f as d, Ee as e, lr as f, a as g, fr as h, P as i, hr as j, pr as k, Ze as l, y as m, Hn as n, gr as o, b as p, mr as q, vr as r, Z as s, yr as t, Ke as u, Ue as v, g as w, Ir as x, Xe as y, Gn as z, Bn as A, zn as B, Wn as C, Be as D, Er as E, Yn as F, Dr as G, Qn as H, Kn as I, w as J, et as K, _ as L, wr as M, h as N, B as O, Tr as P, z as Q, Nr as R, xr as S, Mr as T, Cr as U, _r as V, Rr as W, it as X, br as Y, Fr as Z, rn as _, jr as $, W as aa, Q as ba, on as ca, ut as da, Or as ea, un as fa, at as ga, ct as ha, Lr as ia, an as ja, dt as ka, lt as la, ft as ma, he as na, Pr as oa, mt as pa, ln as qa, S as ra, J as sa, It as ta, Sr as ua, Tt as va, kr as wa, Te as xa, fn as ya, p as za, me as Aa, Ar as Ba, Nt as Ca, Vr as Da, xt as Ea, hn as Fa, $r as Ga, pn as Ha, Hr as Ia, qr as Ja, Ur as Ka, gn as La, Gr as Ma, Br as Na, Mt as Oa, zr as Pa, Wr as Qa, Yr as Ra, C as Sa, Jr as Ta, K as Ua, Ct as Va, Zr as Wa, Qr as Xa, Kr as Ya, Xr as Za, eo as _a, no as $a, to as ab, ro as bb, _t as cb, mn as db, oo as eb, io as fb, so as gb, uo as hb, ao as ib, co as jb, lo as kb, vn as lb, v as mb, ve as nb, yn as ob, Rt as pb, fo as qb, xe as rb, ho as sb, po as tb, go as ub, mo as vb, bt as wb, vo as xb, yo as yb, Io as zb, Eo as Ab, In as Bb, Do as Cb, wo as Db, To as Eb, No as Fb, Ft as Gb, jt as Hb, xo as Ib, X as Jb, Ot as Kb, Lt as Lb, Ye as Mb, Pt as Nb, St as Ob, Mo as Pb, Co as Qb, _o as Rb, Ro as Sb, bo as Tb, Fo as Ub, jo as Vb, Oo as Wb, Lo as Xb, Po as Yb, So as Zb, En as _b, ko as $b, Ao as ac, Vo as bc, kt as cc, At as dc, $o as ec, Ho as fc, qo as gc, Uo as hc, Go as ic, Bo as jc, Me as kc, zo as lc, Wo as mc, Yo as nc, Jo as oc, Zo as pc, Qo as qc, Ko as rc, Xo as sc, ei as tc, Vt as uc, ni as vc, ti as wc, ri as xc, oi as yc, ii as zc, si as Ac, ui as Bc, ai as Cc, ci as Dc, di as Ec, li as Fc, fi as Gc, hi as Hc, pi as Ic, gi as Jc, mi as Kc, vi as Lc, Je as Mc, qt as Nc, k as Oc, Ut as Pc, F as Qc, R as Rc, xn as Sc, yi as Tc, Ii as Uc, zt as Vc, Ei as Wc, $ as Xc, ee as Yc, Di as Zc, wi as _c, Ce as $c, V as ad, Ti as bd, Ni as cd, xi as dd, Yt as ed, Mn as fd, Cn as gd, _n as hd, Rn as id, Pi as jd, I as kd, j as ld, Jt as md, bn as nd, Si as od, be as pd, Pn as qd };
/*! Bundled license information:

@angular/core/fesm2022/root_effect_scheduler.mjs:
@angular/core/fesm2022/resource.mjs:
  (**
   * @license Angular v20.3.34
   * (c) 2010-2025 Google LLC. https://angular.dev/
   * License: MIT
   *)
*/
