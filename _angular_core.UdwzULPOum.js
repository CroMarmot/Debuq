import { a as AT } from "@nf-internal/chunk-74YW5FXY";
import { $ as _e, $a as wo, $b as w, $c as hi, A as Wr, Aa as z, Ab as dp, Ac as Tc, B as zr, Ba as ae, Bb as fp, Bc as di, C as qa, Ca as ce, Cb as pp, Cc as Np, D as yt, Da as re, Db as le, Dc as Y, E as xt, Ea as Lt, Eb as ic, Ec as qe, F as N, Fa as F, Fb as oi, Fc as Te, G as De, Ga as R, Gb as hp, Gc as Mc, H as ep, Ha as Ke, Hb as Ao, Hc as Nc, I as Wa, Ia as T, Ib as ri, Ic as _c, J as Pt, Ja as It, Jb as ii, Jc as fi, K as tp, Ka as Mo, Kb as si, Kc as ko, L as Oe, La as No, Lb as sc, Lc as Pe, M as Qr, Ma as Z, Mb as Vt, Mc as yT, N as D, Na as Je, Nb as gp, Nc as _p, O as za, Oa as dn, Ob as mp, Oc as Me, P as ln, Pa as Ve, Pb as yp, Pc as vT, Q as Zr, Qa as fn, Qb as vp, Qc as gn, R as np, Ra as Xa, Rb as Ep, Rc as pi, S as ke, Sa as ec, Sb as ac, Sc as Mt, T as Qa, Ta as ni, Tb as ai, Tc as wc, U as Io, Ua as _o, Ub as Ro, Uc as ET, V as Do, Va as Se, Vb as cc, Vc as wp, W as Za, Wa as Ft, Wb as lc, Wc as IT, X as op, Xa as Xe, Xb as Ip, Xc as Sc, Y as Co, Ya as E, Yb as uc, Yc as Sp, Z as Yr, Za as Ce, Zb as dc, Zc as bc, _ as Kr, _a as xe, _b as g, _c as DT, a as iT, aa as L, ab as Ht, ac as fc, ad as et, b as sT, ba as vt, bb as H, bc as pc, bd as mn, c as Ur, ca as pT, cb as J, cc as M, cd as Ac, d as _, da as un, db as X, dc as Dp, dd as gi, e as Kf, ea as Jr, eb as tc, ec as hn, ed as Nt, f as Ie, fa as q, fb as ye, fc as Ue, fd as Rc, g as Ua, ga as we, gb as pn, gc as hc, gd as xo, h as Jf, ha as je, hb as ve, hc as gc, hd as Oc, i as an, ia as To, ib as Be, ic as mc, id as kc, j as $r, ja as Ye, jb as nc, jc as yc, jd as CT, k as aT, ka as hT, kb as ap, kc as vc, kd as TT, l as $a, la as gT, lb as Dt, lc as fe, ld as MT, m as G, ma as Ya, mb as ie, mc as $e, md as NT, n as Gr, na as Xr, nb as oc, nc as Ec, nd as _T, o as Xf, oa as rp, ob as cp, oc as pe, od as wT, p as B, pa as ip, pb as lp, pc as Ge, pd as ST, q as cT, qa as ei, qb as rc, qc as Cp, qd as bT, r as Eo, ra as Et, rb as k, rc as Ic, s as lT, sa as Ka, sb as So, sc as Tp, t as uT, ta as sp, tb as jt, tc as Mp, u as qr, ua as ti, ub as ee, uc as Dc, v as Ga, va as Ja, vb as up, vc as ci, w as S, wa as mT, wb as Ct, wc as li, x as dT, xa as V, xb as Tt, xc as Oo, y as fT, ya as y, yb as bo, yc as Cc, z as cn, za as b, zb as de, zc as ui } from "@nf-internal/chunk-ILIAEKXM";
import { B as Va, E as Ba, a as mt, b as O, c as Qf, f as ja, g as jr, n as yo, p as Vr, r as Br, s as vo, w as Zf, x as Yf } from "@nf-internal/chunk-WKIVLPBB";
import { b as rT } from "@nf-internal/chunk-45GFNIZS";
import { a as W, b as He, e as mo } from "@nf-internal/chunk-JKOY2XUY";
import { Subject as uu, Subscription as du } from "rxjs";
import { setActiveConsumer as bp } from "@angular/core/primitives/signals";
import { map as RT } from "rxjs/operators";
var yn = { JSACTION: "jsaction" };
function ze(e) { return { toString: e }.toString(); }
var In = "__annotations__", Dn = "__parameters__", Cn = "__prop__metadata__";
function dr(e, t, n, o, r) { return ze(() => { let i = fu(t); function s(...a) { if (this instanceof s)
    return i.call(this, ...a), this; let c = new s(...a); return function (u) { return r && r(u, ...a), (u.hasOwnProperty(In) ? u[In] : Object.defineProperty(u, In, { value: [] })[In]).push(c), u; }; } return n && (s.prototype = Object.create(n.prototype)), s.prototype.ngMetadataName = e, s.annotationCls = s, s; }); }
function fu(e) { return function (...n) { if (e) {
    let o = e(...n);
    for (let r in o)
        this[r] = o[r];
} }; }
function Qn(e, t, n) { return ze(() => { let o = fu(t); function r(...i) { if (this instanceof r)
    return o.apply(this, i), this; let s = new r(...i); return a.annotation = s, a; function a(c, l, u) { let d = c.hasOwnProperty(Dn) ? c[Dn] : Object.defineProperty(c, Dn, { value: [] })[Dn]; for (; d.length <= u;)
    d.push(null); return (d[u] = d[u] || []).push(s), c; } } return r.prototype.ngMetadataName = e, r.annotationCls = r, r; }); }
function at(e, t, n, o) { return ze(() => { let r = fu(t); function i(...s) { if (this instanceof i)
    return r.apply(this, s), this; let a = new i(...s); function c(l, u) { if (l === void 0)
    throw new Error("Standard Angular field decorators are not supported in JIT mode."); let d = l.constructor, f = d.hasOwnProperty(Cn) ? d[Cn] : Object.defineProperty(d, Cn, { value: {} })[Cn]; f[u] = f.hasOwnProperty(u) && f[u] || [], f[u].unshift(a); } return c; } return n && (i.prototype = Object.create(n.prototype)), i.prototype.ngMetadataName = e, i.annotationCls = i, i; }); }
var Uh = ln(Qn("Inject", e => ({ token: e })), -1), $h = ln(Qn("Optional"), 8), Gh = ln(Qn("Self"), 2), qh = ln(Qn("SkipSelf"), 4), Wh = ln(Qn("Host"), 1);
function ne(e) { let t = Ie.ng; if (t && t.\u0275compilerFacade)
    return t.\u0275compilerFacade; throw new Error("JIT compiler unavailable"); }
var Ap = { \u0275\u0275defineInjectable: B, \u0275\u0275defineInjector: Eo, \u0275\u0275inject: Oe, \u0275\u0275invalidFactoryDep: Qr, resolveForwardRef: G }, zh = Function;
function Lo(e) { return typeof e == "function"; }
var OT = /^function\s+\S+\(\)\s*{[\s\S]+\.apply\(this,\s*(arguments|(?:[^()]+\(\[\],)?[^()]+\(arguments\).*)\)/, kT = /^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{/, xT = /^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{[\s\S]*constructor\s*\(/, PT = /^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{[\s\S]*constructor\s*\(\)\s*{[^}]*super\(\.\.\.arguments\)/;
function LT(e) { return OT.test(e) || PT.test(e) || kT.test(e) && !xT.test(e); }
var Fi = class {
    _reflect;
    constructor(t) { this._reflect = t || Ie.Reflect; }
    factory(t) { return (...n) => new t(...n); }
    _zipTypesAndAnnotations(t, n) { let o; typeof t > "u" ? o = Do(n.length) : o = Do(t.length); for (let r = 0; r < o.length; r++)
        typeof t > "u" ? o[r] = [] : t[r] && t[r] != Object ? o[r] = [t[r]] : o[r] = [], n && n[r] != null && (o[r] = o[r].concat(n[r])); return o; }
    _ownParameters(t, n) { let o = t.toString(); if (LT(o))
        return null; if (t.parameters && t.parameters !== n.parameters)
        return t.parameters; let r = t.ctorParameters; if (r && r !== n.ctorParameters) {
        let a = typeof r == "function" ? r() : r, c = a.map(u => u && u.type), l = a.map(u => u && xc(u.decorators));
        return this._zipTypesAndAnnotations(c, l);
    } let i = t.hasOwnProperty(Dn) && t[Dn], s = this._reflect && this._reflect.getOwnMetadata && this._reflect.getOwnMetadata("design:paramtypes", t); return s || i ? this._zipTypesAndAnnotations(s, i) : Do(t.length); }
    parameters(t) { if (!Lo(t))
        return []; let n = mi(t), o = this._ownParameters(t, n); return !o && n !== Object && (o = this.parameters(n)), o || []; }
    _ownAnnotations(t, n) { if (t.annotations && t.annotations !== n.annotations) {
        let o = t.annotations;
        return typeof o == "function" && o.annotations && (o = o.annotations), o;
    } return t.decorators && t.decorators !== n.decorators ? xc(t.decorators) : t.hasOwnProperty(In) ? t[In] : null; }
    annotations(t) { if (!Lo(t))
        return []; let n = mi(t), o = this._ownAnnotations(t, n) || []; return (n !== Object ? this.annotations(n) : []).concat(o); }
    _ownPropMetadata(t, n) { if (t.propMetadata && t.propMetadata !== n.propMetadata) {
        let o = t.propMetadata;
        return typeof o == "function" && o.propMetadata && (o = o.propMetadata), o;
    } if (t.propDecorators && t.propDecorators !== n.propDecorators) {
        let o = t.propDecorators, r = {};
        return Object.keys(o).forEach(i => { r[i] = xc(o[i]); }), r;
    } return t.hasOwnProperty(Cn) ? t[Cn] : null; }
    propMetadata(t) { if (!Lo(t))
        return {}; let n = mi(t), o = {}; if (n !== Object) {
        let i = this.propMetadata(n);
        Object.keys(i).forEach(s => { o[s] = i[s]; });
    } let r = this._ownPropMetadata(t, n); return r && Object.keys(r).forEach(i => { let s = []; o.hasOwnProperty(i) && s.push(...o[i]), s.push(...r[i]), o[i] = s; }), o; }
    ownPropMetadata(t) { return Lo(t) ? this._ownPropMetadata(t, mi(t)) || {} : {}; }
    hasLifecycleHook(t, n) { return t instanceof zh && n in t.prototype; }
};
function xc(e) { return e ? e.map(t => { let o = t.type.annotationCls, r = t.args ? t.args : []; return new o(...r); }) : []; }
function mi(e) { let t = e.prototype ? Object.getPrototypeOf(e.prototype) : null; return (t ? t.constructor : null) || Object; }
var Hi = class {
    previousValue;
    currentValue;
    firstChange;
    constructor(t, n, o) { this.previousValue = t, this.currentValue = n, this.firstChange = o; }
    isFirstChange() { return this.firstChange; }
};
function Qh(e, t, n, o) { t !== null ? t.applyValueToInputSignal(t, o) : e[n] = o; }
var Zh = (() => { let e = () => Yh; return e.ngInherit = !0, e; })();
function Yh(e) { return e.type.prototype.ngOnChanges && (e.setInput = HT), FT; }
function FT() { let e = Jh(this), t = e?.current; if (t) {
    let n = e.previous;
    if (n === _e)
        e.previous = t;
    else
        for (let o in t)
            n[o] = t[o];
    e.current = null, this.ngOnChanges(t);
} }
function HT(e, t, n, o, r) { let i = this.declaredInputs[o], s = Jh(e) || jT(e, { previous: _e, current: null }), a = s.current || (s.current = {}), c = s.previous, l = c[i]; a[i] = new Hi(l && l.currentValue, n, c === _e), Qh(e, t, r, n); }
var Kh = "__ngSimpleChanges__";
function Jh(e) { return e[Kh] || null; }
function jT(e, t) { return e[Kh] = t; }
var Rp = [];
var x = function (e, t = null, n) { for (let o = 0; o < Rp.length; o++) {
    let r = Rp[o];
    r(e, t, n);
} };
function VT(e, t, n) { let { ngOnChanges: o, ngOnInit: r, ngDoCheck: i } = t.type.prototype; if (o) {
    let s = Yh(t);
    (n.preOrderHooks ??= []).push(e, s), (n.preOrderCheckHooks ??= []).push(e, s);
} r && (n.preOrderHooks ??= []).push(0 - e, r), i && ((n.preOrderHooks ??= []).push(e, i), (n.preOrderCheckHooks ??= []).push(e, i)); }
function Xh(e, t) { for (let n = t.directiveStart, o = t.directiveEnd; n < o; n++) {
    let i = e.data[n].type.prototype, { ngAfterContentInit: s, ngAfterContentChecked: a, ngAfterViewInit: c, ngAfterViewChecked: l, ngOnDestroy: u } = i;
    s && (e.contentHooks ??= []).push(-n, s), a && ((e.contentHooks ??= []).push(n, a), (e.contentCheckHooks ??= []).push(n, a)), c && (e.viewHooks ??= []).push(-n, c), l && ((e.viewHooks ??= []).push(n, l), (e.viewCheckHooks ??= []).push(n, l)), u != null && (e.destroyHooks ??= []).push(n, u);
} }
function wi(e, t, n) { eg(e, t, 3, n); }
function Si(e, t, n, o) { (e[b] & 3) === n && eg(e, t, n, o); }
function Pc(e, t) { let n = e[b]; (n & 3) === t && (n &= 16383, n += 1, e[b] = n); }
function eg(e, t, n, o) { let r = o !== void 0 ? e[dn] & 65535 : 0, i = o ?? -1, s = t.length - 1, a = 0; for (let c = r; c < s; c++)
    if (typeof t[c + 1] == "number") {
        if (a = t[c], o != null && a >= o)
            break;
    }
    else
        t[c] < 0 && (e[dn] += 65536), (a < i || i == -1) && (BT(e, n, t, c), e[dn] = (e[dn] & 4294901760) + c + 2), c++; }
function Op(e, t) { x(4, e, t); let n = O(null); try {
    t.call(e);
}
finally {
    O(n), x(5, e, t);
} }
function BT(e, t, n, o) { let r = n[o] < 0, i = n[o + 1], s = r ? -n[o] : n[o], a = e[s]; r ? e[b] >> 14 < e[dn] >> 16 && (e[b] & 3) === t && (e[b] += 16384, Op(a, i)) : Op(a, i); }
var wn = -1, Wt = class {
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
function gs(e) { return e != null && typeof e == "object" && (e.insertBeforeIndex === null || typeof e.insertBeforeIndex == "number" || Array.isArray(e.insertBeforeIndex)); }
function tg(e) { return !!(e.type & 128); }
function UT(e) { return (e.flags & 8) !== 0; }
function $T(e) { return (e.flags & 16) !== 0; }
function GT(e, t, n) { let o = 0; for (; o < n.length;) {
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
        qT(i) ? e.setProperty(t, i, s) : e.setAttribute(t, i, s), o++;
    }
} return o; }
function ng(e) { return e === 3 || e === 4 || e === 6; }
function qT(e) { return e.charCodeAt(0) === 64; }
function Pn(e, t) { if (!(t === null || t.length === 0))
    if (e === null || e.length === 0)
        e = t.slice();
    else {
        let n = -1;
        for (let o = 0; o < t.length; o++) {
            let r = t[o];
            typeof r == "number" ? n = r : n === 0 || (n === -1 || n === 2 ? kp(e, n, r, null, t[++o]) : kp(e, n, r, null, null));
        }
    } return e; }
function kp(e, t, n, o, r) { let i = 0, s = e.length; if (t === -1)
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
function og(e) { return e !== wn; }
function ji(e) { return e & 32767; }
function WT(e) { return e >> 16; }
function Vi(e, t) { let n = WT(e), o = t; for (; n > 0;)
    o = o[No], n--; return o; }
var sl = !0;
function Bi(e) { let t = sl; return sl = e, t; }
var zT = 256, rg = zT - 1, ig = 5, QT = 0, We = {};
function ZT(e, t, n) { let o; typeof n == "string" ? o = n.charCodeAt(0) || 0 : n.hasOwnProperty(xt) && (o = n[xt]), o == null && (o = n[xt] = QT++); let r = o & rg, i = 1 << r; t.data[e + (r >> ig)] |= i; }
function Ui(e, t) { let n = sg(e, t); if (n !== -1)
    return n; let o = t[y]; o.firstCreatePass && (e.injectorIndex = t.length, Lc(o.data, e), Lc(t, null), Lc(o.blueprint, null)); let r = pu(e, t), i = e.injectorIndex; if (og(r)) {
    let s = ji(r), a = Vi(r, t), c = a[y].data;
    for (let l = 0; l < 8; l++)
        t[i + l] = a[s + l] | c[s + l];
} return t[i + 8] = r, i; }
function Lc(e, t) { e.push(0, 0, 0, 0, 0, 0, 0, 0, t); }
function sg(e, t) { return e.injectorIndex === -1 || e.parent && e.parent.injectorIndex === e.injectorIndex || t[e.injectorIndex + 8] === null ? -1 : e.injectorIndex; }
function pu(e, t) { if (e.parent && e.parent.injectorIndex !== -1)
    return e.parent.injectorIndex; let n = 0, o = null, r = t; for (; r !== null;) {
    if (o = fg(r), o === null)
        return wn;
    if (n++, r = r[No], o.injectorIndex !== -1)
        return o.injectorIndex | n << 16;
} return wn; }
function al(e, t, n) { ZT(e, t, n); }
function YT(e, t) { if (t === "class")
    return e.classes; if (t === "style")
    return e.styles; let n = e.attrs; if (n) {
    let o = n.length, r = 0;
    for (; r < o;) {
        let i = n[r];
        if (ng(i))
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
function ag(e, t, n) { if (n & 8 || e !== void 0)
    return e; Wa(t, "NodeInjector"); }
function cg(e, t, n, o) { if (n & 8 && o === void 0 && (o = null), (n & 3) === 0) {
    let r = e[R], i = Pt(void 0);
    try {
        return r ? r.get(t, o, n & 8) : tp(t, o, n & 8);
    }
    finally {
        Pt(i);
    }
} return ag(o, t, n); }
function lg(e, t, n, o = 0, r) { if (e !== null) {
    if (t[b] & 2048 && !(o & 2)) {
        let s = eM(e, t, n, o, We);
        if (s !== We)
            return s;
    }
    let i = ug(e, t, n, o, We);
    if (i !== We)
        return i;
} return cg(t, n, o, r); }
function ug(e, t, n, o, r) { let i = JT(n); if (typeof i == "function") {
    if (!Cc(t, e, o))
        return o & 1 ? ag(r, n, o) : cg(t, n, o, r);
    try {
        let s;
        if (s = i(o), s == null && !(o & 8))
            Wa(n);
        else
            return s;
    }
    finally {
        Tc();
    }
}
else if (typeof i == "number") {
    let s = null, a = sg(e, t), c = wn, l = o & 1 ? t[Z][ce] : null;
    for ((a === -1 || o & 4) && (c = a === -1 ? pu(e, t) : t[a + 8], c === wn || !Pp(o, !1) ? a = -1 : (s = t[y], a = ji(c), t = Vi(c, t))); a !== -1;) {
        let u = t[y];
        if (xp(i, a, u.data)) {
            let d = KT(a, t, n, s, o, l);
            if (d !== We)
                return d;
        }
        c = t[a + 8], c !== wn && Pp(o, t[y].data[a + 8] === l) && xp(i, a, t) ? (s = u, a = ji(c), t = Vi(c, t)) : a = -1;
    }
} return r; }
function KT(e, t, n, o, r, i) { let s = t[y], a = s.data[e + 8], c = o == null ? ye(a) && sl : o != s && (a.type & 3) !== 0, l = r & 1 && i === a, u = bi(a, s, n, c, l); return u !== null ? Zo(t, s, u, a, r) : We; }
function bi(e, t, n, o, r) { let i = e.providerIndexes, s = t.data, a = i & 1048575, c = e.directiveStart, l = e.directiveEnd, u = i >> 20, d = o ? a : a + u, f = r ? a + u : l; for (let p = d; p < f; p++) {
    let h = s[p];
    if (p < c && n === h || p >= c && h.type === n)
        return p;
} if (r) {
    let p = s[c];
    if (p && ve(p) && p.type === n)
        return c;
} return null; }
function Zo(e, t, n, o, r) { let i = e[n], s = t.data; if (i instanceof Wt) {
    let a = i;
    if (a.resolving) {
        let p = De(s[n]);
        throw ep(p);
    }
    let c = Bi(a.canSeeViewProviders);
    a.resolving = !0;
    let l = s[n].type || s[n], u, d = a.injectImpl ? Pt(a.injectImpl) : null, f = Cc(e, o, 0);
    try {
        i = e[n] = a.factory(void 0, r, s, e, o), t.firstCreatePass && n >= o.directiveStart && VT(n, s[n], t);
    }
    finally {
        d !== null && Pt(d), Bi(c), a.resolving = !1, Tc();
    }
} return i; }
function JT(e) { if (typeof e == "string")
    return e.charCodeAt(0) || 0; let t = e.hasOwnProperty(xt) ? e[xt] : void 0; return typeof t == "number" ? t >= 0 ? t & rg : XT : t; }
function xp(e, t, n) { let o = 1 << e; return !!(n[t + (e >> ig)] & o); }
function Pp(e, t) { return !(e & 2) && !(e & 1 && t); }
var wt = class {
    _tNode;
    _lView;
    constructor(t, n) { this._tNode = t, this._lView = n; }
    get(t, n, o) { return lg(this._tNode, this._lView, t, za(o), n); }
};
function XT() { return new wt(M(), g()); }
function dg(e) { return ze(() => { let t = e.prototype.constructor, n = t[yt] || cl(t), o = Object.prototype, r = Object.getPrototypeOf(e.prototype).constructor; for (; r && r !== o;) {
    let i = r[yt] || cl(r);
    if (i && i !== n)
        return i;
    r = Object.getPrototypeOf(r);
} return i => new i; }); }
function cl(e) { return Gr(e) ? () => { let t = cl(G(e)); return t && t(); } : Zr(e); }
function eM(e, t, n, o, r) { let i = e, s = t; for (; i !== null && s !== null && s[b] & 2048 && !Be(s);) {
    let a = ug(i, s, n, o | 2, We);
    if (a !== We)
        return a;
    let c = i.parent;
    if (!c) {
        let l = s[Xa];
        if (l) {
            let u = l.get(n, We, o);
            if (u !== We)
                return u;
        }
        c = fg(s), s = s[No];
    }
    i = c;
} return r; }
function fg(e) { let t = e[y], n = t.type; return n === 2 ? t.declTNode : n === 1 ? e[ce] : null; }
function ms(e) { return YT(M(), e); }
var pg = Qn("Attribute", e => ({ attributeName: e, __NG_ELEMENT_ID__: () => ms(e) })), Lp = null;
function hu() { return Lp = Lp || new Fi; }
function ys(e) { return hg(hu().parameters(e)); }
function hg(e) { return e.map(t => tM(t)); }
function tM(e) { let t = { token: null, attribute: null, host: !1, optional: !1, self: !1, skipSelf: !1 }; if (Array.isArray(e) && e.length > 0)
    for (let n = 0; n < e.length; n++) {
        let o = e[n];
        if (o === void 0)
            continue;
        let r = Object.getPrototypeOf(o);
        if (o instanceof $h || r.ngMetadataName === "Optional")
            t.optional = !0;
        else if (o instanceof qh || r.ngMetadataName === "SkipSelf")
            t.skipSelf = !0;
        else if (o instanceof Gh || r.ngMetadataName === "Self")
            t.self = !0;
        else if (o instanceof Wh || r.ngMetadataName === "Host")
            t.host = !0;
        else if (o instanceof Uh)
            t.token = o.token;
        else if (o instanceof pg) {
            if (o.attributeName === void 0)
                throw new _(204, !1);
            t.attribute = o.attributeName;
        }
        else
            t.token = o;
    }
else
    e === void 0 || Array.isArray(e) && e.length === 0 ? t.token = null : t.token = e; return t; }
function nM(e, t) { let n = null, o = null; e.hasOwnProperty(qr) || Object.defineProperty(e, qr, { get: () => (n === null && (n = ne({ usage: 0, kind: "injectable", type: e }).compileInjectable(Ap, `ng:///${e.name}/\u0275prov.js`, sM(e, t))), n) }), e.hasOwnProperty(yt) || Object.defineProperty(e, yt, { get: () => { if (o === null) {
        let r = ne({ usage: 0, kind: "injectable", type: e });
        o = r.compileFactory(Ap, `ng:///${e.name}/\u0275fac.js`, { name: e.name, type: e, typeArgumentCount: 0, deps: ys(e), target: r.FactoryTarget.Injectable });
    } return o; }, configurable: !0 }); }
var oM = Ua({ provide: String, useValue: Ua });
function Fp(e) { return e.useClass !== void 0; }
function rM(e) { return oM in e; }
function Hp(e) { return e.useFactory !== void 0; }
function iM(e) { return e.useExisting !== void 0; }
function sM(e, t) { let n = t || { providedIn: null }, o = { name: e.name, type: e, typeArgumentCount: 0, providedIn: n.providedIn }; return (Fp(n) || Hp(n)) && n.deps !== void 0 && (o.deps = hg(n.deps)), Fp(n) ? o.useClass = n.useClass : rM(n) ? o.useValue = n.useValue : Hp(n) ? o.useFactory = n.useFactory : iM(n) && (o.useExisting = n.useExisting), o; }
var aM = dr("Injectable", void 0, void 0, void 0, (e, t) => nM(e, t));
function cM() { return Zn(M(), g()); }
function Zn(e, t) { return new fr(ee(e, t)); }
var fr = (() => { class e {
    nativeElement;
    constructor(n) { this.nativeElement = n; }
    static __NG_ELEMENT_ID__ = cM;
} return e; })();
function gg(e) { return e instanceof fr ? e.nativeElement : e; }
function lM() { return this._results[Symbol.iterator](); }
var $i = class {
    _emitDistinctChangesOnly;
    dirty = !0;
    _onDirty = void 0;
    _results = [];
    _changesDetected = !1;
    _changes = void 0;
    length = 0;
    first = void 0;
    last = void 0;
    get changes() { return this._changes ??= new uu; }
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
    reset(t, n) { this.dirty = !1; let o = ke(t); (this._changesDetected = !np(this._results, o, n)) && (this._results = o, this.length = o.length, this.last = o[this.length - 1], this.first = o[0]); }
    notifyOnChanges() { this._changes !== void 0 && (this._changesDetected || !this._emitDistinctChangesOnly) && this._changes.next(this); }
    onDirty(t) { this._onDirty = t; }
    setDirty() { this.dirty = !0, this._onDirty?.(); }
    destroy() { this._changes !== void 0 && (this._changes.complete(), this._changes.unsubscribe()); }
    [Symbol.iterator] = lM;
}, Yn = "ngSkipHydration", uM = "ngskiphydration";
function gu(e) { let t = e.mergedAttrs; if (t === null)
    return !1; for (let n = 0; n < t.length; n += 2) {
    let o = t[n];
    if (typeof o == "number")
        return !1;
    if (typeof o == "string" && o.toLowerCase() === uM)
        return !0;
} return !1; }
function mg(e) { return e.hasAttribute(Yn); }
function Yo(e) { return (e.flags & 128) === 128; }
function Kn(e) { if (Yo(e))
    return !0; let t = e.parent; for (; t;) {
    if (Yo(e) || gu(t))
        return !0;
    t = t.parent;
} return !1; }
function yg(e) { return Yo(e) || gu(e) || Kn(e); }
var vs = (function (e) { return e[e.OnPush = 0] = "OnPush", e[e.Default = 1] = "Default", e; })(vs || {}), Es = new Map, dM = 0;
function fM() { return dM++; }
function pM(e) { Es.set(e[fn], e); }
function vg(e) { return Es.get(e) || null; }
function ll(e) { Es.delete(e[fn]); }
function hM() { return Es; }
var Gi = class {
    lViewId;
    nodeIndex;
    native;
    component;
    directives;
    localRefs;
    get lView() { return vg(this.lViewId); }
    constructor(t, n, o) { this.lViewId = t, this.nodeIndex = n, this.native = o; }
};
function Ee(e) { let t = Ai(e); if (t) {
    if (J(t)) {
        let n = t, o, r, i;
        if (Ig(e)) {
            if (o = yM(n, e), o == -1)
                throw new Error("The provided component was not found in the application");
            r = e;
        }
        else if (gM(e)) {
            if (o = vM(n, e), o == -1)
                throw new Error("The provided directive was not found in the application");
            i = Dg(o, n);
        }
        else if (o = Vp(n, e), o == -1)
            return null;
        let s = k(n[o]), a = Ai(s), c = a && !Array.isArray(a) ? a : jp(n, o, s);
        if (r && c.component === void 0 && (c.component = r, be(c.component, c)), i && c.directives === void 0) {
            c.directives = i;
            for (let l = 0; l < i.length; l++)
                be(i[l], c);
        }
        be(c.native, c), t = c;
    }
}
else {
    let n = e, o = n;
    for (; o = o.parentNode;) {
        let r = Ai(o);
        if (r) {
            let i = Array.isArray(r) ? r : r.lView;
            if (!i)
                return null;
            let s = Vp(i, n);
            if (s >= 0) {
                let a = k(i[s]), c = jp(i, s, a);
                be(a, c), t = c;
                break;
            }
        }
    }
} return t || null; }
function jp(e, t, n) { return new Gi(e[fn], t, n); }
var ul = "__ngContext__";
function be(e, t) { J(t) ? (e[ul] = t[fn], pM(t)) : e[ul] = t; }
function Ai(e) { let t = e[ul]; return typeof t == "number" ? vg(t) : t || null; }
function Eg(e) { let t = Ai(e); return t ? J(t) ? t : t.lView : null; }
function Ig(e) { return e && e.constructor && e.constructor.\u0275cmp; }
function gM(e) { return e && e.constructor && e.constructor.\u0275dir; }
function Vp(e, t) { let n = e[y]; for (let o = E; o < n.bindingStartIndex; o++)
    if (k(e[o]) === t)
        return o; return -1; }
function mM(e) { if (e.child)
    return e.child; if (e.next)
    return e.next; for (; e.parent && !e.parent.next;)
    e = e.parent; return e.parent && e.parent.next; }
function yM(e, t) { let n = e[y].components; if (n)
    for (let o = 0; o < n.length; o++) {
        let r = n[o];
        if (de(r, e)[F] === t)
            return r;
    }
else if (de(E, e)[F] === t)
    return E; return -1; }
function vM(e, t) { let n = e[y].firstChild; for (; n;) {
    let o = n.directiveStart, r = n.directiveEnd;
    for (let i = o; i < r; i++)
        if (e[i] === t)
            return n.index;
    n = mM(n);
} return -1; }
function Dg(e, t) { let n = t[y].data[e]; if (n.directiveStart === 0)
    return L; let o = []; for (let r = n.directiveStart; r < n.directiveEnd; r++) {
    let i = t[r];
    Ig(i) || o.push(i);
} return o; }
function EM(e, t) { let n = t[y].data[e]; return ye(n) ? t[n.directiveStart + n.componentOffset] : null; }
function IM(e, t) { let n = e[y].data[t]; if (n && n.localNames) {
    let o = {}, r = n.index + 1;
    for (let i = 0; i < n.localNames.length; i += 2)
        o[n.localNames[i]] = e[r], r++;
    return o;
} return null; }
function Cg(e) { return Mg(e[It]); }
function Tg(e) { return Mg(e[ae]); }
function Mg(e) { for (; e !== null && !X(e);)
    e = e[ae]; return e; }
function Bp(e) { let t = Ee(e); if (t === null)
    return null; if (t.component === void 0) {
    let n = t.lView;
    if (n === null)
        return null;
    t.component = EM(t.nodeIndex, n);
} return t.component; }
function DM(e) { RM(e); let t = Ee(e), n = t ? t.lView : null; return n === null ? null : n[F]; }
function CM(e) { let t = Ee(e), n = t ? t.lView : null; if (n === null)
    return null; let o; for (; n[y].type === 2 && (o = Vt(n));)
    n = o; return Be(n) ? null : n[F]; }
function TM(e) { let t = Ee(e), n = t ? t.lView : null; if (n === null)
    return Me.NULL; let o = n[y].data[t.nodeIndex]; return new wt(o, n); }
function MM(e) { let t = Ee(e), n = t ? t.lView : null; if (n === null)
    return []; let o = n[y], r = o.data[t.nodeIndex], i = [], s = r.providerIndexes & 1048575, a = r.directiveEnd; for (let c = s; c < a; c++) {
    let l = o.data[c];
    AM(l) && (l = l.type), i.push(l);
} return i; }
function NM(e) { if (e instanceof Text)
    return []; let t = Ee(e), n = t ? t.lView : null; if (n === null)
    return []; let o = n[y], r = t.nodeIndex; return o?.data[r] ? (t.directives === void 0 && (t.directives = Dg(r, n)), t.directives === null ? [] : [...t.directives]) : []; }
var Ng = (function (e) { return e.Angular = "angular", e.ACX = "acx", e.Wiz = "wiz", e; })(Ng || {}), _g = (function (e) { return e[e.Default = 0] = "Default", e[e.OnPush = 1] = "OnPush", e; })(_g || {}), wg = (function (e) { return e[e.Emulated = 0] = "Emulated", e[e.None = 1] = "None", e; })(wg || {});
function _M(e) { let t = Ee(e); if (t === null)
    return {}; if (t.localRefs === void 0) {
    let n = t.lView;
    if (n === null)
        return {};
    t.localRefs = IM(n, t.nodeIndex);
} return t.localRefs || {}; }
function wM(e) { return Ee(e).native; }
function SM(e) { let t = Ee(e), n = t === null ? null : t.lView; if (n === null)
    return []; let o = n[y], r = n[Lt], i = o.cleanup, s = []; if (i && r)
    for (let a = 0; a < i.length;) {
        let c = i[a++], l = i[a++];
        if (typeof c == "string") {
            let u = c, d = k(n[l]), f = r[i[a++]], p = i[a++], h = typeof p == "boolean" || p >= 0 ? "dom" : "output", m = typeof p == "boolean" ? p : !1;
            e == d && s.push({ element: e, name: u, callback: f, useCapture: m, type: h });
        }
    } return s.sort(bM), s; }
function bM(e, t) { return e.name == t.name ? 0 : e.name < t.name ? -1 : 1; }
function AM(e) { return e.type !== void 0 && e.declaredInputs !== void 0 && e.resolveHostDirectives !== void 0; }
function RM(e) { if (typeof Element < "u" && !(e instanceof Element))
    throw new Error("Expecting instance of DOM Element"); }
var dl;
function OM(e) { dl = e; }
function ct() { if (dl !== void 0)
    return dl; if (typeof document < "u")
    return document; throw new _(210, !1); }
var lt = new S("", { providedIn: "root", factory: () => kM }), kM = "ng", mu = new S(""), xM = new S("", { providedIn: "platform", factory: () => "unknown" }), PM = new S(""), LM = new S(""), FM = new S("", { providedIn: "root", factory: () => ct().body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce") || null }), Sg = { breakpoints: [16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840], placeholderResolution: 30, disableImageSizeWarning: !1, disableImageLazyLoadWarning: !1 }, HM = new S("", { providedIn: "root", factory: () => Sg });
function jM(e) { return e; }
function VM() { let e = new tn; return (typeof ngServerMode > "u" || !ngServerMode) && (e.store = bg(ct(), D(lt))), e; }
var tn = (() => { class e {
    static \u0275prov = B({ token: e, providedIn: "root", factory: VM });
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
function bg(e, t) { let n = e.getElementById(t + "-state"); if (n?.tagName === "SCRIPT" && n.textContent)
    try {
        return JSON.parse(n.textContent);
    }
    catch (o) {
        console.warn("Exception while restoring TransferState for app " + t, o);
    } return {}; }
var yu = "h", vu = "b", Ag = "f", Rg = "n", pr = "e", Is = "t", Jn = "c", hr = "x", rt = "r", Ds = "i", gr = "n", Xn = "d", Cs = "l", Ts = "di", mr = "s", Eu = "p", Ms = "t", nn = new S(""), Og = !1, Iu = new S("", { providedIn: "root", factory: () => Og }), Du = new S(""), Ns = new S(""), Cu = !1, Tu = new S(""), yr = new S("", { providedIn: "root", factory: () => new Map }), BM = new S("");
var qi = { passive: !0, capture: !0 }, Fc = new WeakMap, Hc = new WeakMap, Tn = new WeakMap, Wi = ["click", "keydown"], zi = ["mouseenter", "mouseover", "focusin"], vn = null, jc = 0, Ko = class {
    callbacks = new Set;
    listener = () => { for (let t of this.callbacks)
        t(); };
};
function kg(e, t) { let n = Hc.get(e); if (!n) {
    n = new Ko, Hc.set(e, n);
    for (let o of Wi)
        e.addEventListener(o, n.listener, qi);
} return n.callbacks.add(t), () => { let { callbacks: o, listener: r } = n; if (o.delete(t), o.size === 0) {
    Hc.delete(e);
    for (let i of Wi)
        e.removeEventListener(i, r, qi);
} }; }
function xg(e, t) { let n = Fc.get(e); if (!n) {
    n = new Ko, Fc.set(e, n);
    for (let o of zi)
        e.addEventListener(o, n.listener, qi);
} return n.callbacks.add(t), () => { let { callbacks: o, listener: r } = n; if (o.delete(t), o.size === 0) {
    for (let i of zi)
        e.removeEventListener(i, r, qi);
    Fc.delete(e);
} }; }
function UM() { return new IntersectionObserver(e => { for (let t of e)
    t.isIntersecting && Tn.has(t.target) && Tn.get(t.target).listener(); }); }
function $M(e, t, n) { let o = Tn.get(e); return vn = vn || n(), o || (o = new Ko, vn.observe(e), Tn.set(e, o), jc++), o.callbacks.add(t), () => { Tn.has(e) && (o.callbacks.delete(t), o.callbacks.size === 0 && (vn?.unobserve(e), Tn.delete(e), jc--), jc === 0 && (vn?.disconnect(), vn = null)); }; }
var eo = "ngb";
function Mu(e, t, n = null) { if (t.length === 0 || e.nodeType !== Node.ELEMENT_NODE)
    return; let o = e.getAttribute(yn.JSACTION), r = t.reduce((s, a) => (o?.indexOf(a) ?? -1) === -1 ? s + a + ":;" : s, ""); e.setAttribute(yn.JSACTION, `${o ?? ""}${r}`); let i = n ?? ""; i !== "" && r.length > 0 && e.setAttribute(eo, i); }
var Pg = (e, t, n) => { let o = e, r = o.__jsaction_fns ?? new Map, i = r.get(t) ?? []; i.push(n), r.set(t, i), o.__jsaction_fns = r; }, Nu = (e, t) => { let n = e, o = n.getAttribute(eo) ?? "", r = t.get(o) ?? new Set; r.has(n) || r.add(n), t.set(o, r); };
function GM(e, t) { if (e.length > 0) {
    let n = [];
    for (let r of e)
        t.has(r) && (n = [...n, ...t.get(r)]);
    new Set(n).forEach(_u);
} }
var _u = e => { e.removeAttribute(yn.JSACTION), e.removeAttribute(eo), e.__jsaction_fns = void 0; }, wu = new S("", { providedIn: "root", factory: () => ({}) });
function Su(e, t) { let n = t?.__jsaction_fns?.get(e.type); if (!(!n || !t?.isConnected))
    for (let o of n)
        o(e); }
var fl = new Map;
function Lg(e, t) { return fl.set(e, t), () => fl.delete(e); }
var Up = !1, Fg = (e, t, n, o) => { };
function qM(e, t, n, o) { Fg(e, t, n, o); }
function Hg() { Up || (Fg = (e, t, n, o) => { let r = e[R].get(lt); fl.get(r)?.(t, n, o); }, Up = !0); }
var ut = new S(""), jg = (() => { class e {
    registry = new Map;
    cleanupFns = new Map;
    jsActionMap = D(yr);
    contract = D(wu);
    add(n, o) { if (this.registry.set(n, o), this.awaitingCallbacks.has(n)) {
        let r = this.awaitingCallbacks.get(n);
        for (let i of r)
            i();
    } }
    get(n) { return this.registry.get(n) ?? null; }
    has(n) { return this.registry.has(n); }
    cleanup(n) { GM(n, this.jsActionMap); for (let o of n)
        this.registry.delete(o), this.jsActionMap.delete(o), this.invokeTriggerCleanupFns(o), this.hydrating.delete(o), this.awaitingCallbacks.delete(o); this.size === 0 && this.contract.instance?.cleanUp(); }
    get size() { return this.registry.size; }
    addCleanupFn(n, o) { let r = []; this.cleanupFns.has(n) && (r = this.cleanupFns.get(n)), r.push(o), this.cleanupFns.set(n, r); }
    invokeTriggerCleanupFns(n) { let o = this.cleanupFns.get(n) ?? []; for (let r of o)
        r(); this.cleanupFns.delete(n); }
    hydrating = new Map;
    awaitingCallbacks = new Map;
    awaitParentBlock(n, o) { let r = this.awaitingCallbacks.get(n) ?? []; r.push(o), this.awaitingCallbacks.set(n, r); }
    static \u0275prov = B({ token: e, providedIn: null, factory: () => new e });
} return e; })();
function to(e) { return (e.flags & 32) === 32; }
var Vg = "__nghData__", _s = Vg, Bg = "__nghDeferData__", ws = Bg;
function WM(e) { return e === Vg || e === Bg; }
var Sn = "ngh", Ug = "nghm", $g = () => null;
function zM(e, t, n = !1) { let o = e.getAttribute(Sn); if (o == null)
    return null; let [r, i] = o.split("|"); if (o = n ? i : r, !o)
    return null; let s = i ? `|${i}` : "", a = n ? r : s, c = {}; if (o !== "") {
    let u = t.get(tn, null, { optional: !0 });
    u !== null && (c = u.get(_s, [])[Number(o)]);
} let l = { data: c, firstChild: e.firstChild ?? null }; return n && (l.firstChild = e, Ss(l, 0, e.nextSibling)), a ? e.setAttribute(Sn, a) : e.removeAttribute(Sn), l; }
function Gg() { $g = zM; }
function qg(e, t, n = !1) { return $g(e, t, n); }
function bu(e) { let t = e._lView; return t[y].type === 2 ? null : (Be(t) && (t = t[E]), t); }
function QM(e) { return e.textContent?.replace(/\s/gm, ""); }
function ZM(e) { let t = ct(), n = t.createNodeIterator(e, NodeFilter.SHOW_COMMENT, { acceptNode(i) { let s = QM(i); return s === "ngetn" || s === "ngtns" ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } }), o, r = []; for (; o = n.nextNode();)
    r.push(o); for (let i of r)
    i.textContent === "ngetn" ? i.replaceWith(t.createTextNode("")) : i.remove(); }
var Wg = (function (e) { return e.Hydrated = "hydrated", e.Skipped = "skipped", e.Mismatched = "mismatched", e; })(Wg || {}), YM = "__ngDebugHydrationInfo__";
function KM(e) { return e[YM] ?? null; }
function Ss(e, t, n) { e.segmentHeads ??= {}, e.segmentHeads[t] = n; }
function pl(e, t) { return e.segmentHeads?.[t] ?? null; }
function vr(e) { return e.get(Tu, !1, { optional: !0 }); }
var JM = !1;
function XM() { JM = !1; }
function zg(e, t) { let n = e.data, o = n[pr]?.[t] ?? null; return o === null && n[Jn]?.[t] && (o = Au(e, t)), o; }
function eN(e, t) { return e.data[pr]?.[t] !== void 0; }
function Qg(e, t) { return e.data[Jn]?.[t] ?? null; }
function Au(e, t) { let n = Qg(e, t) ?? [], o = 0; for (let r of n)
    o += r[rt] * (r[hr] ?? 1); return o; }
function Zg(e) { if (typeof e.disconnectedNodes > "u") {
    let t = e.data[Xn];
    e.disconnectedNodes = t ? new Set(t) : null;
} return e.disconnectedNodes; }
function bs(e, t) { if (typeof e.disconnectedNodes > "u") {
    let n = e.data[Xn];
    e.disconnectedNodes = n ? new Set(n) : null;
} return !!Zg(e)?.has(t); }
function As(e, t) { let n = e[re]; return n !== null && !Ro() && !to(t) && !bs(n, t.index - E); }
function Ru(e, t) { let n = t, o = e.corruptedTextNodes; n.textContent === "" ? o.set(n, "ngetn") : n.nextSibling?.nodeType === Node.TEXT_NODE && o.set(n, "ngtns"); }
function Yg(e) { let t = []; return e !== null && (e.has(4) && t.push(...zi), e.has(3) && t.push(...Wi)), t; }
function tN(e, t) { let n = t.get(ut), r = t.get(tn).get(ws, {}), i = !1, s = e, a = null, c = []; for (; !i && s;) {
    i = n.has(s);
    let l = n.hydrating.get(s);
    if (a === null && l != null) {
        a = l.promise;
        break;
    }
    c.unshift(s), s = r[s][Eu];
} return { parentBlockPromise: a, hydrationQueue: c }; }
function nN(e) { let t = e.body.querySelectorAll("[jsaction]"), n = new Set, o = [zi.join(":;"), Wi.join(":;")].join("|"); for (let r of t) {
    let i = r.getAttribute("jsaction"), s = r.getAttribute("ngb");
    i?.match(o) && s !== null && n.add(r);
} return n; }
function Kg(e, t) { let n = nN(e), o = t.get(yr); for (let r of n)
    Nu(r, o); }
var Jg = () => ({});
function oN(e) { let t = e.get(tn, null, { optional: !0 }); return t !== null ? t.get(ws, {}) : {}; }
function Xg() { Jg = oN; }
function rN(e) { return Jg(e); }
function iN(e) { return typeof e == "object" && e.trigger === 5; }
function sN(e) { return e[Ms]?.find(n => iN(n))?.delay ?? null; }
function Vc(e, t) { return e[Ms]?.includes(t) ?? !1; }
function aN(e) { return { data: e, hydrate: { idle: Vc(e, 0), immediate: Vc(e, 1), timer: sN(e), viewport: Vc(e, 2) } }; }
function em(e) { let t = rN(e), n = new Map; for (let o in t)
    n.set(o, aN(t[o])); return n; }
function Bc(e) { return !!e && e.nodeType === Node.COMMENT_NODE && e.textContent?.trim() === Ug; }
function $p(e) { for (; e && e.nodeType === Node.TEXT_NODE;)
    e = e.previousSibling; return e; }
function tm(e) { for (let o of e.body.childNodes)
    if (Bc(o))
        return; let t = $p(e.body.previousSibling); if (Bc(t))
    return; let n = $p(e.head.lastChild); if (!Bc(n))
    throw new _(-507, !1); }
function nm(e, t) { let n = e.contentQueries; if (n !== null) {
    let o = O(null);
    try {
        for (let r = 0; r < n.length; r += 2) {
            let i = n[r], s = n[r + 1];
            if (s !== -1) {
                let a = e.data[s];
                Oo(i), a.contentQueries(2, t[s], s);
            }
        }
    }
    finally {
        O(o);
    }
} }
function hl(e, t, n) { Oo(0); let o = O(null); try {
    t(e, n);
}
finally {
    O(o);
} }
function Ou(e, t, n) { if (tc(t)) {
    let o = O(null);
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
        O(o);
    }
} }
var it = (function (e) { return e[e.Emulated = 0] = "Emulated", e[e.None = 2] = "None", e[e.ShadowDom = 3] = "ShadowDom", e; })(it || {}), cN = { name: "custom-elements" }, lN = { name: "no-errors-schema" }, om = !1;
function uN(e) { om = e; }
function dN() { return om; }
var rm = !1;
function fN(e) { rm = e; }
function pN() { return rm; }
var im = "svg", sm = "math", am = { "http://www.w3.org/2000/svg": im, "http://www.w3.org/1998/Math/MathML": sm }, yi;
function cm() { if (yi === void 0 && (yi = null, Ie.trustedTypes))
    try {
        yi = Ie.trustedTypes.createPolicy("angular", { createHTML: e => e, createScript: e => e, createScriptURL: e => e });
    }
    catch { } return yi; }
function no(e) { return cm()?.createHTML(e) || e; }
function hN(e) { return cm()?.createScriptURL(e) || e; }
var vi;
function ku() { if (vi === void 0 && (vi = null, Ie.trustedTypes))
    try {
        vi = Ie.trustedTypes.createPolicy("angular#unsafe-bypass", { createHTML: e => e, createScript: e => e, createScriptURL: e => e });
    }
    catch { } return vi; }
function Gp(e) { return ku()?.createHTML(e) || e; }
function qp(e) { return ku()?.createScript(e) || e; }
function Wp(e) { return ku()?.createScriptURL(e) || e; }
var st = class {
    changingThisBreaksApplicationSecurity;
    constructor(t) { this.changingThisBreaksApplicationSecurity = t; }
    toString() { return `SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${Ur})`; }
}, gl = class extends st {
    getTypeName() { return "HTML"; }
}, ml = class extends st {
    getTypeName() { return "Style"; }
}, yl = class extends st {
    getTypeName() { return "Script"; }
}, vl = class extends st {
    getTypeName() { return "URL"; }
}, El = class extends st {
    getTypeName() { return "ResourceURL"; }
};
function dt(e) { return e instanceof st ? e.changingThisBreaksApplicationSecurity : e; }
function oo(e, t) { let n = lm(e); if (n != null && n !== t) {
    if (n === "ResourceURL" && t === "URL")
        return !0;
    throw new Error(`Required a safe ${t}, got a ${n} (see ${Ur})`);
} return n === t; }
function lm(e) { return e instanceof st && e.getTypeName() || null; }
function gN(e) { return new gl(e); }
function mN(e) { return new ml(e); }
function yN(e) { return new yl(e); }
function vN(e) { return new vl(e); }
function EN(e) { return new El(e); }
function um(e) { let t = new Dl(e); return IN() ? new Il(t) : t; }
var Il = class {
    inertDocumentHelper;
    constructor(t) { this.inertDocumentHelper = t; }
    getInertBodyElement(t) { t = "<body><remove></remove>" + t; try {
        let n = new window.DOMParser().parseFromString(no(t), "text/html").body;
        return n === null ? this.inertDocumentHelper.getInertBodyElement(t) : (n.firstChild?.remove(), n);
    }
    catch {
        return null;
    } }
}, Dl = class {
    defaultDoc;
    inertDocument;
    constructor(t) { this.defaultDoc = t, this.inertDocument = this.defaultDoc.implementation.createHTMLDocument("sanitization-inert"); }
    getInertBodyElement(t) { let n = this.inertDocument.createElement("template"); return n.innerHTML = no(t), n; }
};
function IN() { try {
    return !!new window.DOMParser().parseFromString(no(""), "text/html");
}
catch {
    return !1;
} }
var DN = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;
function Rs(e) { return e = String(e), e.match(DN) ? e : "unsafe:" + e; }
function ft(e) { let t = {}; for (let n of e.split(","))
    t[n] = !0; return t; }
function Er(...e) { let t = {}; for (let n of e)
    for (let o in n)
        n.hasOwnProperty(o) && (t[o] = !0); return t; }
var dm = ft("area,br,col,hr,img,wbr"), fm = ft("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"), pm = ft("rp,rt"), CN = Er(pm, fm), TN = Er(fm, ft("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")), MN = Er(pm, ft("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")), Cl = Er(dm, TN, MN, CN), hm = ft("background,cite,href,itemtype,longdesc,poster,src,xlink:href"), NN = ft("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"), _N = ft("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"), Tl = Er(hm, NN, _N), wN = ft("script,style,template"), Ml = class {
    sanitizedSomething = !1;
    buf = [];
    sanitizeChildren(t) { let n = t.firstChild, o = !0, r = []; for (; n;) {
        if (n.nodeType === Node.ELEMENT_NODE ? o = this.startElement(n) : n.nodeType === Node.TEXT_NODE ? this.chars(n.nodeValue) : this.sanitizedSomething = !0, o && n.firstChild) {
            r.push(n), n = AN(n);
            continue;
        }
        for (; n;) {
            n.nodeType === Node.ELEMENT_NODE && this.endElement(n);
            let i = bN(n);
            if (i) {
                n = i;
                break;
            }
            n = r.pop();
        }
    } return this.buf.join(""); }
    startElement(t) { let n = zp(t).toLowerCase(); if (!Cl.hasOwnProperty(n))
        return this.sanitizedSomething = !0, !wN.hasOwnProperty(n); this.buf.push("<"), this.buf.push(n); let o = t.attributes; for (let r = 0; r < o.length; r++) {
        let i = o.item(r), s = i.name, a = s.toLowerCase();
        if (!Tl.hasOwnProperty(a)) {
            this.sanitizedSomething = !0;
            continue;
        }
        let c = i.value;
        hm[a] && (c = Rs(c)), this.buf.push(" ", s, '="', Qp(c), '"');
    } return this.buf.push(">"), !0; }
    endElement(t) { let n = zp(t).toLowerCase(); Cl.hasOwnProperty(n) && !dm.hasOwnProperty(n) && (this.buf.push("</"), this.buf.push(n), this.buf.push(">")); }
    chars(t) { this.buf.push(Qp(t)); }
};
function SN(e, t) { return (e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY) !== Node.DOCUMENT_POSITION_CONTAINED_BY; }
function bN(e) { let t = e.nextSibling; if (t && e !== t.previousSibling)
    throw gm(t); return t; }
function AN(e) { let t = e.firstChild; if (t && SN(e, t))
    throw gm(t); return t; }
function zp(e) { let t = e.nodeName; return typeof t == "string" ? t : "FORM"; }
function gm(e) { return new Error(`Failed to sanitize html because the element is clobbered: ${e.outerHTML}`); }
var RN = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, ON = /([^\#-~ |!])/g;
function Qp(e) { return e.replace(/&/g, "&amp;").replace(RN, function (t) { let n = t.charCodeAt(0), o = t.charCodeAt(1); return "&#" + ((n - 55296) * 1024 + (o - 56320) + 65536) + ";"; }).replace(ON, function (t) { return "&#" + t.charCodeAt(0) + ";"; }).replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
var Ei;
function mm(e, t) { let n = null; try {
    Ei = Ei || um(e);
    let o = t ? String(t) : "";
    n = Ei.getInertBodyElement(o);
    let r = 5, i = o;
    do {
        if (r === 0)
            throw new Error("Failed to sanitize html because the input is unstable");
        r--, o = i, i = n.innerHTML, n = Ei.getInertBodyElement(o);
    } while (o !== i);
    let a = new Ml().sanitizeChildren(Nl(n) || n);
    return no(a);
}
finally {
    if (n) {
        let o = Nl(n) || n;
        for (; o.firstChild;)
            o.firstChild.remove();
    }
} }
function Nl(e) { return "content" in e && kN(e) ? e.content : null; }
function kN(e) { return e.nodeType === Node.ELEMENT_NODE && e.nodeName === "TEMPLATE"; }
var xN = /^>|^->|<!--|-->|--!>|<!-$/g, PN = /(<|>)/g, LN = "\u200B$1\u200B";
function FN(e) { return e.replace(xN, t => t.replace(PN, LN)); }
function xu(e, t) { return e.createText(t); }
function ym(e, t, n) { e.setValue(t, n); }
function Pu(e, t) { return e.createComment(FN(t)); }
function Os(e, t, n) { return e.createElement(t, n); }
function zt(e, t, n, o, r) { e.insertBefore(t, n, o, r); }
function vm(e, t, n) { e.appendChild(t, n); }
function Zp(e, t, n, o, r) { o !== null ? zt(e, t, n, o, r) : vm(e, t, n); }
function Ir(e, t, n, o) { e.removeChild(null, t, n, o); }
function Em(e) { e.textContent = ""; }
function HN(e, t, n) { e.setAttribute(t, "style", n); }
function jN(e, t, n) { n === "" ? e.removeAttribute(t, "class") : e.setAttribute(t, "class", n); }
function Im(e, t, n) { let { mergedAttrs: o, classes: r, styles: i } = n; o !== null && GT(e, t, o), r !== null && jN(e, t, r), i !== null && HN(e, t, i); }
function VN(e) { let t = g(); e.src = "", e.srcdoc = no(""), Ir(t[T], e); }
function Lu(e, t = !0) { if (e[0] != ":")
    return [null, e]; let n = e.indexOf(":", 1); if (n === -1) {
    if (t)
        throw new Error(`Unsupported format "${e}" expecting ":namespace:name"`);
    return [null, e];
} return [e.slice(1, n), e.slice(n + 1)]; }
function Fu(e, t, n) { if (t !== void 0 && n !== void 0 && Mm(t, n) !== ie.HTML)
    return e; let o = Dr(); return o ? Gp(o.sanitize(ie.HTML, e) || "") : oo(e, "HTML") ? Gp(dt(e)) : mm(ct(), N(e)); }
function Hu(e) { let t = Dr(); return t ? t.sanitize(ie.STYLE, e) || "" : oo(e, "Style") ? dt(e) : N(e); }
function ju(e) { let t = Dr(); return t ? t.sanitize(ie.URL, e) || "" : oo(e, "URL") ? dt(e) : Rs(N(e)); }
function ks(e) { let t = Dr(); if (t)
    return Wp(t.sanitize(ie.RESOURCE_URL, e) || ""); if (oo(e, "ResourceURL"))
    return Wp(dt(e)); throw new _(904, !1); }
function Vu(e) { let t = Dr(); if (t)
    return qp(t.sanitize(ie.SCRIPT, e) || ""); if (oo(e, "Script"))
    return qp(dt(e)); throw new _(905, !1); }
function Dm(e) { return no(e[0]); }
function Cm(e) { return hN(e[0]); }
function BN(e, t) { switch (Mm(e, t)) {
    case ie.RESOURCE_URL: return ks;
    case ie.URL: return ju;
    default: return null;
} }
function Tm(e, t, n) { return BN(t, n)?.(e) ?? e; }
function Dr() { let e = g(); return e && e[Ke].sanitizer; }
function Mm(e, t) { let [n, o] = Nm(e); return rc(o, t, n); }
function Nm(e) { e = e.toLowerCase(); let t = Lu(e, !1); if (t[0])
    return t; let o = Y() === -1 ? null : Te(), r = o?.namespace; if (e === "#host" && o?.type === 2) {
    let i = ee(o, g());
    if (i.tagName && (e = i.tagName.toLowerCase()), r == null) {
        let s = i.namespaceURI;
        r = s && am[s];
    }
} return [r, e]; }
var Ii = new Set(["href", "xlink:href"]), UN = { animate: { to: Ii, values: Ii, from: Ii }, set: { to: Ii } };
function Bu(e, t, n) { let r = Y() === -1 ? null : Te(); if (r && r.type !== 2)
    return e; let [i, s] = Nm(t); if (rc(s, n, i) !== ie.ATTRIBUTE_NO_BINDING)
    return e; let c = g(); if (r) {
    if (s === "iframe") {
        let u = ee(r, c);
        VN(u);
    }
    else if (i === oc) {
        let u = UN[s]?.[n.toLowerCase()];
        if (u) {
            let d = ee(r, c);
            if ($N(d, u))
                throw new _(-910, !1);
            return e;
        }
    }
} let l = !1; throw new _(-910, l); }
function $N(e, t) { for (let n of e.getAttributeNames()) {
    if (n.toLowerCase() !== "attributename")
        continue;
    let o = e.getAttribute(n);
    if (o !== null && t.has(o.toLowerCase()))
        return o;
} return null; }
function GN() { return Ye([]); }
function _m(e) { return e.ownerDocument.defaultView; }
function wm(e) { return e.ownerDocument; }
function Uu(e) { return e.ownerDocument.body; }
var qN = "\uFFFD";
function Mn(e) { return e instanceof Function ? e() : e; }
function WN(e, t, n) { let o = e.length; for (;;) {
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
var Sm = "ng-template";
function zN(e, t, n, o) { let r = 0; if (o) {
    for (; r < t.length && typeof t[r] == "string"; r += 2)
        if (t[r] === "class" && WN(t[r + 1].toLowerCase(), n, 0) !== -1)
            return !0;
}
else if ($u(e))
    return !1; if (r = t.indexOf(1, r), r > -1) {
    let i;
    for (; ++r < t.length && typeof (i = t[r]) == "string";)
        if (i.toLowerCase() === n)
            return !0;
} return !1; }
function $u(e) { return e.type === 4 && e.value !== Sm; }
function QN(e, t, n) { let o = e.type === 4 && !n ? Sm : e.value; return t === o; }
function ZN(e, t, n) { let o = 4, r = e.attrs, i = r !== null ? JN(r) : 0, s = !1; for (let a = 0; a < t.length; a++) {
    let c = t[a];
    if (typeof c == "number") {
        if (!s && !Le(o) && !Le(c))
            return !1;
        if (s && Le(c))
            continue;
        s = !1, o = c | o & 1;
        continue;
    }
    if (!s)
        if (o & 4) {
            if (o = 2 | o & 1, c !== "" && !QN(e, c, n) || c === "" && t.length === 1) {
                if (Le(o))
                    return !1;
                s = !0;
            }
        }
        else if (o & 8) {
            if (r === null || !zN(e, r, c, n)) {
                if (Le(o))
                    return !1;
                s = !0;
            }
        }
        else {
            let l = t[++a], u = YN(c, r, $u(e), n);
            if (u === -1) {
                if (Le(o))
                    return !1;
                s = !0;
                continue;
            }
            if (l !== "") {
                let d;
                if (u > i ? d = "" : d = r[u + 1].toLowerCase(), o & 2 && l !== d) {
                    if (Le(o))
                        return !1;
                    s = !0;
                }
            }
        }
} return Le(o) || s; }
function Le(e) { return (e & 1) === 0; }
function YN(e, t, n, o) { if (t === null)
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
    return XN(t, e); }
function bm(e, t, n = !1) { for (let o = 0; o < t.length; o++)
    if (ZN(e, t[o], n))
        return !0; return !1; }
function KN(e) { let t = e.attrs; if (t != null) {
    let n = t.indexOf(5);
    if ((n & 1) === 0)
        return t[n + 1];
} return null; }
function JN(e) { for (let t = 0; t < e.length; t++) {
    let n = e[t];
    if (ng(n))
        return t;
} return e.length; }
function XN(e, t) { let n = e.indexOf(4); if (n > -1)
    for (n++; n < e.length;) {
        let o = e[n];
        if (typeof o == "number")
            return -1;
        if (o === t)
            return n;
        n++;
    } return -1; }
function e_(e, t) { e: for (let n = 0; n < t.length; n++) {
    let o = t[n];
    if (e.length === o.length) {
        for (let r = 0; r < e.length; r++)
            if (e[r] !== o[r])
                continue e;
        return !0;
    }
} return !1; }
function Yp(e, t) { return e ? ":not(" + t.trim() + ")" : t; }
function t_(e) { let t = e[0], n = 1, o = 2, r = "", i = !1; for (; n < e.length;) {
    let s = e[n];
    if (typeof s == "string")
        if (o & 2) {
            let a = e[++n];
            r += "[" + s + (a.length > 0 ? '="' + a + '"' : "") + "]";
        }
        else
            o & 8 ? r += "." + s : o & 4 && (r += " " + s);
    else
        r !== "" && !Le(s) && (t += Yp(i, r), r = ""), o = s, i = i || !Le(o);
    n++;
} return r !== "" && (t += Yp(i, r)), t; }
function n_(e) { return e.map(t_).join(","); }
function o_(e) { let t = [], n = [], o = 1, r = 2; for (; o < e.length;) {
    let i = e[o];
    if (typeof i == "string")
        r === 2 ? i !== "" && t.push(i, e[++o]) : r === 8 && n.push(i);
    else {
        if (!Le(r))
            break;
        r = i;
    }
    o++;
} return n.length && t.push(1, ...n), t; }
var P = {};
function Gu(e, t, n, o, r, i, s, a, c, l, u) { let d = E + o, f = d + r, p = r_(d, f), h = typeof l == "function" ? l() : l; return p[y] = { type: e, blueprint: p, template: n, queries: null, viewQuery: a, declTNode: t, data: p.slice().fill(null, d), bindingStartIndex: d, expandoStartIndex: f, hostBindingOpCodes: null, firstCreatePass: !0, firstUpdatePass: !0, staticViewQueries: !1, staticContentQueries: !1, preOrderHooks: null, preOrderCheckHooks: null, contentHooks: null, contentCheckHooks: null, viewHooks: null, viewCheckHooks: null, destroyHooks: null, cleanup: null, contentQueries: null, components: null, directiveRegistry: typeof i == "function" ? i() : i, pipeRegistry: typeof s == "function" ? s() : s, firstChild: null, schemas: c, consts: h, incompleteFirstPass: !1, ssrId: u }; }
function r_(e, t) { let n = []; for (let o = 0; o < t; o++)
    n.push(o < e ? null : P); return n; }
function Am(e) { let t = e.tView; return t === null || t.incompleteFirstPass ? e.tView = Gu(1, null, e.template, e.decls, e.vars, e.directiveDefs, e.pipeDefs, e.viewQuery, e.schemas, e.consts, e.id) : t; }
function xs(e, t, n, o, r, i, s, a, c, l, u) { let d = t.blueprint.slice(); return d[V] = r, d[b] = o | 4 | 128 | 8 | 64 | 1024, (l !== null || e && e[b] & 2048) && (d[b] |= 2048), ic(d), d[z] = d[No] = e, d[F] = n, d[Ke] = s || e && e[Ke], d[T] = a || e && e[T], d[R] = c || e && e[R] || null, d[ce] = i, d[fn] = fM(), d[re] = u, d[Xa] = l, d[Z] = t.type == 2 ? e[Z] : d, d; }
function i_(e, t, n) { let o = ee(t, e), r = Am(n), i = e[Ke].rendererFactory, s = Wu(e, xs(e, r, null, qu(n), o, t, null, i.createRenderer(o, n), null, null, null)); return e[t.index] = s; }
function qu(e) { let t = 16; return e.signals ? t = 4096 : e.onPush && (t = 64), t; }
function Cr(e, t, n, o) { if (n === 0)
    return -1; let r = t.length; for (let i = 0; i < n; i++)
    t.push(o), e.blueprint.push(o), e.data.push(null); return r; }
function Wu(e, t) { return e[It] ? e[Mo][ae] = t : e[It] = t, e[Mo] = t, t; }
function Rm(e = 1) { Om(w(), g(), Y() + e, !1); }
function Om(e, t, n, o) { if (!o)
    if ((t[b] & 3) === 3) {
        let i = e.preOrderCheckHooks;
        i !== null && wi(t, i, n);
    }
    else {
        let i = e.preOrderHooks;
        i !== null && Si(t, i, 0, n);
    } qe(n); }
var Ps = (function (e) { return e[e.None = 0] = "None", e[e.SignalBased = 1] = "SignalBased", e[e.HasDecoratorInputTransform = 2] = "HasDecoratorInputTransform", e; })(Ps || {});
function Jo(e, t, n, o) { let r = O(null); try {
    let [i, s, a] = e.inputs[n], c = null;
    (s & Ps.SignalBased) !== 0 && (c = t[i][mt]), c !== null && c.transformFn !== void 0 ? o = c.transformFn(o) : a !== null && (o = a.call(t, o)), e.setInput !== null ? e.setInput(t, c, o, n, i) : Qh(t, c, i, o);
}
finally {
    O(r);
} }
var Qi = (function (e) { return e[e.Important = 1] = "Important", e[e.DashCase = 2] = "DashCase", e; })(Qi || {}), _l;
function zu(e, t) { return _l(e, t); }
function s_(e) { _l === void 0 && (_l = e()); }
function Zi(e) { if (!e)
    return 0; let t = e.toLowerCase().indexOf("ms") > -1 ? 1 : 1e3; return parseFloat(e) * t; }
function bn(e, t) { return e.getPropertyValue(t).split(",").map(o => o.trim()); }
function a_(e) { let t = bn(e, "transition-property"), n = bn(e, "transition-duration"), o = bn(e, "transition-delay"), r = { propertyName: "", duration: 0, animationName: void 0 }; for (let i = 0; i < t.length; i++) {
    let s = Zi(o[i]) + Zi(n[i]);
    s > r.duration && (r.propertyName = t[i], r.duration = s);
} return r; }
function c_(e) { let t = bn(e, "animation-name"), n = bn(e, "animation-delay"), o = bn(e, "animation-duration"), r = { animationName: "", propertyName: void 0, duration: 0 }; for (let i = 0; i < t.length; i++) {
    let s = Zi(n[i]) + Zi(o[i]);
    s > r.duration && (r.animationName = t[i], r.duration = s);
} return r; }
function km(e, t) { return e !== void 0 && e.duration > t.duration; }
function xm(e) { return (e.animationName != null || e.propertyName != null) && e.duration > 0; }
function l_(e, t) { let n = getComputedStyle(e), o = c_(n), r = a_(n), i = o.duration > r.duration ? o : r; km(t.get(e), i) || xm(i) && t.set(e, i); }
function Pm(e, t, n) { if (!n)
    return; let o = e.getAnimations(); return o.length === 0 ? l_(e, t) : u_(e, t, o); }
function u_(e, t, n) { let o = { animationName: void 0, propertyName: void 0, duration: 0 }; for (let r of n) {
    let i = r.effect?.getTiming(), s = typeof i?.duration == "number" ? i.duration : 0, a = (i?.delay ?? 0) + s, c, l;
    r.animationName ? l = r.animationName : c = r.transitionProperty, a >= o.duration && (o = { animationName: l, propertyName: c, duration: a });
} km(t.get(e), o) || xm(o) && t.set(e, o); }
var Qt = new Set, Ls = (function (e) { return e[e.CHANGE_DETECTION = 0] = "CHANGE_DETECTION", e[e.AFTER_NEXT_RENDER = 1] = "AFTER_NEXT_RENDER", e; })(Ls || {}), ro = new S(""), Kp = new Set;
function K(e) { Kp.has(e) || (Kp.add(e), performance?.mark?.("mark_feature_usage", { detail: { feature: e } })); }
var Lm = !1, wl = class extends uu {
    __isAsync;
    destroyRef = void 0;
    pendingTasks = void 0;
    constructor(t = !1) { super(), this.__isAsync = t, Ja() && (this.destroyRef = D(gn, { optional: !0 }) ?? void 0, this.pendingTasks = D(Nt, { optional: !0 }) ?? void 0); }
    emit(t) { let n = O(null); try {
        super.next(t);
    }
    finally {
        O(n);
    } }
    subscribe(t, n, o) { let r = t, i = n || (() => null), s = o; if (t && typeof t == "object") {
        let c = t;
        r = c.next?.bind(c), i = c.error?.bind(c), s = c.complete?.bind(c);
    } this.__isAsync && (i = this.wrapInTimeout(i), r && (r = this.wrapInTimeout(r)), s && (s = this.wrapInTimeout(s))); let a = super.subscribe({ next: r, error: i, complete: s }); return t instanceof du && t.add(a), a; }
    wrapInTimeout(t) { return n => { let o = this.pendingTasks?.add(); setTimeout(() => { try {
        t(n);
    }
    finally {
        o !== void 0 && this.pendingTasks?.remove(o);
    } }); }; }
}, nt = wl;
function Fm(e) { let t, n; function o() { e = xo; try {
    n !== void 0 && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(n), t !== void 0 && clearTimeout(t);
}
catch { } } return t = setTimeout(() => { e(), o(); }), typeof requestAnimationFrame == "function" && (n = requestAnimationFrame(() => { e(), o(); })), () => o(); }
function Jp(e) { return queueMicrotask(() => e()), () => { e = xo; }; }
var Qu = "isAngularZone", Yi = Qu + "_ID", d_ = 0, j = class e {
    hasPendingMacrotasks = !1;
    hasPendingMicrotasks = !1;
    isStable = !0;
    onUnstable = new nt(!1);
    onMicrotaskEmpty = new nt(!1);
    onStable = new nt(!1);
    onError = new nt(!1);
    constructor(t) { let { enableLongStackTrace: n = !1, shouldCoalesceEventChangeDetection: o = !1, shouldCoalesceRunChangeDetection: r = !1, scheduleInRootZone: i = Lm } = t; if (typeof Zone > "u")
        throw new _(908, !1); Zone.assertZonePatched(); let s = this; s._nesting = 0, s._outer = s._inner = Zone.current, Zone.TaskTrackingZoneSpec && (s._inner = s._inner.fork(new Zone.TaskTrackingZoneSpec)), n && Zone.longStackTraceZoneSpec && (s._inner = s._inner.fork(Zone.longStackTraceZoneSpec)), s.shouldCoalesceEventChangeDetection = !r && o, s.shouldCoalesceRunChangeDetection = r, s.callbackScheduled = !1, s.scheduleInRootZone = i, h_(s); }
    static isInAngularZone() { return typeof Zone < "u" && Zone.current.get(Qu) === !0; }
    static assertInAngularZone() { if (!e.isInAngularZone())
        throw new _(909, !1); }
    static assertNotInAngularZone() { if (e.isInAngularZone())
        throw new _(909, !1); }
    run(t, n, o) { return this._inner.run(t, n, o); }
    runTask(t, n, o, r) { let i = this._inner, s = i.scheduleEventTask("NgZoneEvent: " + r, t, f_, xo, xo); try {
        return i.runTask(s, n, o);
    }
    finally {
        i.cancelTask(s);
    } }
    runGuarded(t, n, o) { return this._inner.runGuarded(t, n, o); }
    runOutsideAngular(t) { return this._outer.run(t); }
}, f_ = {};
function Zu(e) { if (e._nesting == 0 && !e.hasPendingMicrotasks && !e.isStable)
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
function p_(e) { if (e.isCheckStableRunning || e.callbackScheduled)
    return; e.callbackScheduled = !0; function t() { Fm(() => { e.callbackScheduled = !1, Sl(e), e.isCheckStableRunning = !0, Zu(e), e.isCheckStableRunning = !1; }); } e.scheduleInRootZone ? Zone.root.run(() => { t(); }) : e._outer.run(() => { t(); }), Sl(e); }
function h_(e) { let t = () => { p_(e); }, n = d_++; e._inner = e._inner.fork({ name: "angular", properties: { [Qu]: !0, [Yi]: n, [Yi + n]: !0 }, onInvokeTask: (o, r, i, s, a, c) => { if (g_(c))
        return o.invokeTask(i, s, a, c); try {
        return Xp(e), o.invokeTask(i, s, a, c);
    }
    finally {
        (e.shouldCoalesceEventChangeDetection && s.type === "eventTask" || e.shouldCoalesceRunChangeDetection) && t(), eh(e);
    } }, onInvoke: (o, r, i, s, a, c, l) => { try {
        return Xp(e), o.invoke(i, s, a, c, l);
    }
    finally {
        e.shouldCoalesceRunChangeDetection && !e.callbackScheduled && !m_(c) && t(), eh(e);
    } }, onHasTask: (o, r, i, s) => { o.hasTask(i, s), r === i && (s.change == "microTask" ? (e._hasPendingMicrotasks = s.microTask, Sl(e), Zu(e)) : s.change == "macroTask" && (e.hasPendingMacrotasks = s.macroTask)); }, onHandleError: (o, r, i, s) => (o.handleError(i, s), e.runOutsideAngular(() => e.onError.emit(s)), !1) }); }
function Sl(e) { e._hasPendingMicrotasks || (e.shouldCoalesceEventChangeDetection || e.shouldCoalesceRunChangeDetection) && e.callbackScheduled === !0 ? e.hasPendingMicrotasks = !0 : e.hasPendingMicrotasks = !1; }
function Xp(e) { e._nesting++, e.isStable && (e.isStable = !1, e.onUnstable.emit(null)); }
function eh(e) { e._nesting--, Zu(e); }
var Ln = class {
    hasPendingMicrotasks = !1;
    hasPendingMacrotasks = !1;
    isStable = !0;
    onUnstable = new nt;
    onMicrotaskEmpty = new nt;
    onStable = new nt;
    onError = new nt;
    run(t, n, o) { return t.apply(n, o); }
    runGuarded(t, n, o) { return t.apply(n, o); }
    runOutsideAngular(t) { return t(); }
    runTask(t, n, o, r) { return t.apply(n, o); }
};
function g_(e) { return Hm(e, "__ignore_ng_zone__"); }
function m_(e) { return Hm(e, "__scheduler_tick__"); }
function Hm(e, t) { return !Array.isArray(e) || e.length !== 1 ? !1 : e[0]?.data?.[t] === !0; }
function jm(e = "zone.js", t) { return e === "noop" ? new Ln : e === "zone.js" ? new j(t) : e; }
var Fs = (() => { class e {
    impl = null;
    execute() { this.impl?.execute(); }
    static \u0275prov = B({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), Yu = [0, 1, 2, 3], Ku = (() => { class e {
    ngZone = D(j);
    scheduler = D(et);
    errorHandler = D(pi, { optional: !0 });
    sequences = new Set;
    deferredRegistrations = new Set;
    executing = !1;
    constructor() { D(ro, { optional: !0 }); }
    execute() { let n = this.sequences.size > 0; n && x(16), this.executing = !0; for (let o of Yu)
        for (let r of this.sequences)
            if (!(r.erroredOrDestroyed || !r.hooks[o]))
                try {
                    r.pipelinedValue = this.ngZone.runOutsideAngular(() => this.maybeTrace(() => { let i = r.hooks[o]; return i(r.pipelinedValue); }, r.snapshot));
                }
                catch (i) {
                    r.erroredOrDestroyed = !0, this.errorHandler?.handleError(i);
                } this.executing = !1; for (let o of this.sequences)
        o.afterRun(), o.once && (this.sequences.delete(o), o.destroy()); for (let o of this.deferredRegistrations)
        this.sequences.add(o); this.deferredRegistrations.size > 0 && this.scheduler.notify(7), this.deferredRegistrations.clear(), n && x(17); }
    register(n) { let { view: o } = n; o !== void 0 ? ((o[Ft] ??= []).push(n), ii(o), o[b] |= 8192) : this.executing ? this.deferredRegistrations.add(n) : this.addSequence(n); }
    addSequence(n) { this.sequences.add(n), this.scheduler.notify(7); }
    unregister(n) { this.executing && this.sequences.has(n) ? (n.erroredOrDestroyed = !0, n.pipelinedValue = void 0, n.once = !0) : (this.sequences.delete(n), this.deferredRegistrations.delete(n)); }
    maybeTrace(n, o) { return o ? o.run(Ls.AFTER_NEXT_RENDER, n) : n(); }
    static \u0275prov = B({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), Xo = class {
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
    destroy() { this.impl.unregister(this), this.unregisterOnDestroy?.(); let t = this.view?.[Ft]; t && (this.view[Ft] = t.filter(n => n !== this)); }
};
function Vm(e, t) { let n = t?.injector ?? D(Me); return typeof ngServerMode < "u" && ngServerMode ? Hs : (K("NgAfterRender"), Bm(e, n, t, !1)); }
function Ju(e, t) { let n = t?.injector ?? D(Me); return typeof ngServerMode < "u" && ngServerMode ? Hs : (K("NgAfterNextRender"), Bm(e, n, t, !0)); }
function y_(e) { return e instanceof Function ? [void 0, void 0, e, void 0] : [e.earlyRead, e.write, e.mixedReadWrite, e.read]; }
function Bm(e, t, n, o) { let r = t.get(Fs); r.impl ??= t.get(Ku); let i = t.get(ro, null, { optional: !0 }), s = n?.manualCleanup !== !0 ? t.get(gn) : null, a = t.get(hi, null, { optional: !0 }), c = new Xo(r.impl, y_(e), a?.view, o, s, i?.snapshot(null)); return r.impl.register(c), c; }
var Hs = { destroy() { } }, js = new S("", { providedIn: "root", factory: () => ({ queue: new Set, isScheduled: !1, scheduler: null }) });
function Um(e, t, n) { let o = e.get(js); if (Array.isArray(t))
    for (let r of t)
        o.queue.add(r), n?.detachedLeaveAnimationFns?.push(r);
else
    o.queue.add(t), n?.detachedLeaveAnimationFns?.push(t); o.scheduler && o.scheduler(e); }
function v_(e, t) { let n = e.get(js); if (t.detachedLeaveAnimationFns) {
    for (let o of t.detachedLeaveAnimationFns)
        n.queue.delete(o);
    t.detachedLeaveAnimationFns = void 0;
} }
function E_(e) { let t = e.get(js); t.isScheduled || (Ju(() => { t.isScheduled = !1; for (let n of t.queue)
    n(); t.queue.clear(); }, { injector: e }), t.isScheduled = !0); }
function Vs(e) { let t = e.get(js); t.scheduler = E_, t.scheduler(e); }
function Xu(e, t) { for (let [n, o] of t)
    Um(e, o.animateFns); }
function th(e, t, n, o) { let r = e?.[Xe]?.enter; t !== null && r && r.has(n.index) && Xu(o, r); }
function Nn(e, t, n, o, r, i, s, a) { if (r != null) {
    let c, l = !1;
    X(r) ? c = r : J(r) && (l = !0, r = r[V]);
    let u = k(r);
    e === 0 && o !== null ? (th(a, o, i, n), s == null ? vm(t, o, u) : zt(t, o, u, s || null, !0)) : e === 1 && o !== null ? (th(a, o, i, n), zt(t, o, u, s || null, !0)) : e === 2 ? nh(a, i, n, d => { Ir(t, u, l, d); }) : e === 3 && nh(a, i, n, () => { t.destroyNode(u); }), c != null && __(t, e, n, c, i, o, s);
} }
function $m(e, t) { Gm(e, t), t[V] = null, t[ce] = null; }
function I_(e, t, n, o, r, i) { o[V] = r, o[ce] = t, Bs(e, o, n, 1, r, i); }
function Gm(e, t) { t[Ke].changeDetectionScheduler?.notify(9), Bs(e, t, t[T], 2, null, null); }
function D_(e) { let t = e[It]; if (!t)
    return Uc(e[y], e); for (; t;) {
    let n = null;
    if (J(t))
        n = t[It];
    else {
        let o = t[H];
        o && (n = o);
    }
    if (!n) {
        for (; t && !t[ae] && t !== e;)
            J(t) && Uc(t[y], t), t = t[z];
        t === null && (t = e), J(t) && Uc(t[y], t), n = t && t[ae];
    }
    t = n;
} }
function ed(e, t) { let n = e[Ht], o = n.indexOf(t); n.splice(o, 1); }
function Tr(e, t) { if (Dt(t))
    return; let n = t[T]; n.destroyNode && Bs(e, t, n, 3, null, null), D_(t); }
function Uc(e, t) { if (Dt(t))
    return; let n = O(null); try {
    t[b] &= -129, t[b] |= 256, t[Se] && vo(t[Se]), M_(e, t), T_(e, t), t[y].type === 1 && t[T].destroy();
    let o = t[Je];
    if (o !== null && X(t[z])) {
        o !== t[z] && ed(o, t);
        let r = t[Ve];
        r !== null && r.detachView(e);
    }
    ll(t);
}
finally {
    O(n);
} }
function nh(e, t, n, o) { let r = e?.[Xe]; if (r == null || r.leave == null || !r.leave.has(t.index))
    return o(!1); e && Qt.add(e), Um(n, () => { if (r.leave && r.leave.has(t.index)) {
    let s = r.leave.get(t.index), a = [];
    if (s) {
        for (let c = 0; c < s.animateFns.length; c++) {
            let l = s.animateFns[c], { promise: u } = l();
            a.push(u);
        }
        r.detachedLeaveAnimationFns = void 0;
    }
    r.running = Promise.allSettled(a), C_(e, o);
}
else
    e && Qt.delete(e), o(!1); }, r); }
function C_(e, t) { let n = e[Xe]?.running; if (n) {
    n.then(() => { e[Xe].running = void 0, Qt.delete(e), t(!0); });
    return;
} t(!1); }
function T_(e, t) { let n = e.cleanup, o = t[Lt]; if (n !== null)
    for (let s = 0; s < n.length - 1; s += 2)
        if (typeof n[s] == "string") {
            let a = n[s + 3];
            a >= 0 ? o[a]() : o[-a].unsubscribe(), s += 2;
        }
        else {
            let a = o[n[s + 1]];
            n[s].call(a);
        } o !== null && (t[Lt] = null); let r = t[ec]; if (r !== null) {
    t[ec] = null;
    for (let s = 0; s < r.length; s++) {
        let a = r[s];
        a();
    }
} let i = t[_o]; if (i !== null) {
    t[_o] = null;
    for (let s of i)
        s.destroy();
} }
function M_(e, t) { let n; if (e != null && (n = e.destroyHooks) != null)
    for (let o = 0; o < n.length; o += 2) {
        let r = t[n[o]];
        if (!(r instanceof Wt)) {
            let i = n[o + 1];
            if (Array.isArray(i))
                for (let s = 0; s < i.length; s += 2) {
                    let a = r[i[s]], c = i[s + 1];
                    x(4, a, c);
                    try {
                        c.call(a);
                    }
                    finally {
                        x(5, a, c);
                    }
                }
            else {
                x(4, r, i);
                try {
                    i.call(r);
                }
                finally {
                    x(5, r, i);
                }
            }
        }
    } }
function td(e, t, n) { return qm(e, t.parent, n); }
function qm(e, t, n) { let o = t; for (; o !== null && o.type & 168;)
    t = o, o = t.parent; if (o === null)
    return n[V]; if (ye(o)) {
    let { encapsulation: r } = e.data[o.directiveStart + o.componentOffset];
    if (r === it.None || r === it.Emulated)
        return null;
} return ee(o, n); }
function Wm(e, t, n) { return Qm(e, t, n); }
function zm(e, t, n) { return e.type & 40 ? ee(e, n) : null; }
var Qm = zm, bl;
function Zm(e, t) { Qm = e, bl = t; }
function nd(e, t, n, o) { let r = td(e, o, t), i = t[T], s = o.parent || t[ce], a = Wm(s, o, t); if (r != null)
    if (Array.isArray(n))
        for (let c = 0; c < n.length; c++)
            Zp(i, r, n[c], a, !1);
    else
        Zp(i, r, n, a, !1); bl !== void 0 && bl(i, o, t, n, r); }
function Gt(e, t) { if (t !== null) {
    let n = t.type;
    if (n & 3)
        return ee(t, e);
    if (n & 4)
        return Ki(-1, e[t.index]);
    if (n & 8) {
        let o = t.child;
        if (o !== null)
            return Gt(e, o);
        {
            let r = e[t.index];
            return X(r) ? Ki(-1, r) : k(r);
        }
    }
    else {
        if (n & 128)
            return Gt(e, t.next);
        if (n & 32)
            return zu(t, e)() || k(e[t.index]);
        {
            let o = Ym(e, t);
            if (o !== null) {
                if (Array.isArray(o))
                    return o[0];
                let r = Vt(e[Z]);
                return Gt(r, o);
            }
            else
                return Gt(e, t.next);
        }
    }
} return null; }
function Ym(e, t) { if (t !== null) {
    let o = e[Z][ce], r = t.projection;
    return o.projection[r];
} return null; }
function Ki(e, t) { let n = H + e + 1; if (n < t.length) {
    let o = t[n], r = o[y].firstChild;
    if (r !== null)
        return Gt(o, r);
} return t[xe]; }
function od(e, t, n, o, r, i, s) { for (; n != null;) {
    let a = o[R];
    if (n.type === 128) {
        n = n.next;
        continue;
    }
    let c = o[n.index], l = n.type;
    if (s && t === 0 && (c && be(k(c), o), n.flags |= 2), !to(n))
        if (l & 8)
            od(e, t, n.child, o, r, i, !1), Nn(t, e, a, r, c, n, i, o);
        else if (l & 32) {
            let u = zu(n, o), d;
            for (; d = u();)
                Nn(t, e, a, r, d, n, i, o);
            Nn(t, e, a, r, c, n, i, o);
        }
        else
            l & 16 ? Km(e, t, o, n, r, i) : Nn(t, e, a, r, c, n, i, o);
    n = s ? n.projectionNext : n.next;
} }
function Bs(e, t, n, o, r, i) { od(n, o, e.firstChild, t, r, i, !1); }
function N_(e, t, n) { let o = t[T], r = td(e, n, t), i = n.parent || t[ce], s = Wm(i, n, t); Km(o, 0, t, n, r, s); }
function Km(e, t, n, o, r, i) { let s = n[Z], c = s[ce].projection[o.projection]; if (Array.isArray(c))
    for (let l = 0; l < c.length; l++) {
        let u = c[l];
        Nn(t, e, n[R], r, u, o, i, n);
    }
else {
    let l = c, u = s[z];
    Yo(o) && (l.flags |= 128), od(e, t, l, u, r, i, !0);
} }
function __(e, t, n, o, r, i, s) { let a = o[xe], c = k(o); a !== c && Nn(t, e, n, i, a, r, s); for (let l = H; l < o.length; l++) {
    let u = o[l];
    Bs(u[y], u, e, t, i, a);
} }
function w_(e, t, n, o, r) { if (t)
    r ? e.addClass(n, o) : e.removeClass(n, o);
else {
    let i = o.indexOf("-") === -1 ? void 0 : Qi.DashCase;
    r == null ? e.removeStyle(n, o, i) : (typeof r == "string" && r.endsWith("!important") && (r = r.slice(0, -10), i |= Qi.Important), e.setStyle(n, o, r, i));
} }
function Jm(e, t, n, o, r) { let i = Y(), s = o & 2; try {
    qe(-1), s && t.length > E && Om(e, t, E, !1), x(s ? 2 : 0, r, n), n(o, r);
}
finally {
    qe(i), x(s ? 3 : 1, r, n);
} }
function Us(e, t, n) { O_(e, t, n), (n.flags & 64) === 64 && k_(e, t, n); }
function io(e, t, n = ee) { let o = t.localNames; if (o !== null) {
    let r = t.index + 1;
    for (let i = 0; i < o.length; i += 2) {
        let s = o[i + 1], a = s === -1 ? n(t, e) : e[s];
        e[r++] = a;
    }
} }
function S_(e, t, n, o) { let i = o.get(Iu, Og) || n === it.ShadowDom, s = e.selectRootElement(t, i); return b_(s), s; }
function b_(e) { Xm(e); }
var Xm = () => null;
function A_(e) { mg(e) ? Em(e) : ZM(e); }
function ey() { Xm = A_; }
function R_(e) { return e === "class" ? "className" : e === "for" ? "htmlFor" : e === "formaction" ? "formAction" : e === "innerHtml" ? "innerHTML" : e === "readonly" ? "readOnly" : e === "tabindex" ? "tabIndex" : e; }
function rd(e, t, n, o, r, i) { let s = t[y]; if (Ws(e, s, t, n, o)) {
    ye(e) && ty(t, e.index);
    return;
} e.type & 3 && (n = R_(n)), id(e, t, n, o, r, i); }
function id(e, t, n, o, r, i) { if (e.type & 3) {
    let s = ee(e, t);
    o = i != null ? i(o, e.value || "", n) : o, r.setProperty(s, n, o);
}
else
    e.type & 12; }
function ty(e, t) { let n = de(t, e); n[b] & 16 || (n[b] |= 64); }
function O_(e, t, n) { let o = n.directiveStart, r = n.directiveEnd; ye(n) && i_(t, n, e.data[o + n.componentOffset]), e.firstCreatePass || Ui(n, t); let i = n.initialInputs; for (let s = o; s < r; s++) {
    let a = e.data[s], c = Zo(t, e, s, n);
    if (be(c, t), i !== null && L_(t, s - o, c, a, n, i), ve(a)) {
        let l = de(n.index, t);
        l[F] = Zo(t, e, s, n);
    }
} }
function k_(e, t, n) { let o = n.directiveStart, r = n.directiveEnd, i = n.index, s = Mp(); try {
    qe(i);
    for (let a = o; a < r; a++) {
        let c = e.data[a], l = t[a];
        Dc(a), (c.hostBindings !== null || c.hostVars !== 0 || c.hostAttrs !== null) && x_(c, l);
    }
}
finally {
    qe(-1), Dc(s);
} }
function x_(e, t) { e.hostBindings !== null && e.hostBindings(1, t); }
function sd(e, t) { let n = e.directiveRegistry, o = null; if (n)
    for (let r = 0; r < n.length; r++) {
        let i = n[r];
        bm(t, i.selectors, !1) && (o ??= [], ve(i) ? o.unshift(i) : o.push(i));
    } return o; }
function P_(e, t, n, o, r, i) { let s = ee(e, t); $s(t[T], s, i, e.value, n, o, r); }
function $s(e, t, n, o, r, i, s) { if (i == null)
    e.removeAttribute(t, r, n);
else {
    let a = s == null ? N(i) : s(i, o || "", r);
    e.setAttribute(t, r, a, n);
} }
function L_(e, t, n, o, r, i) { let s = i[t]; if (s !== null)
    for (let a = 0; a < s.length; a += 2) {
        let c = s[a], l = s[a + 1];
        Jo(o, n, c, l);
    } }
function Gs(e, t, n, o, r) { let i = E + n, s = t[y], a = r(s, t, e, o, n); t[i] = a, Ue(e, !0); let c = e.type === 2; return c ? (Im(t[T], a, e), (vp() === 0 || pn(e)) && be(a, t), Ep()) : be(a, t), ko() && (!c || !to(e)) && nd(s, t, a, e), e; }
function qs(e) { let t = e; return hc() ? gc() : (t = t.parent, Ue(t, !1)), t; }
function ny(e, t, n) { return (e === null || ve(e)) && (n = So(n[t.index])), n[T]; }
function ad(e, t) { let n = e[R]; if (!n)
    return; let o; try {
    o = n.get(Mt, null);
}
catch {
    o = null;
} o?.(t); }
function Ws(e, t, n, o, r) { let i = e.inputs?.[o], s = e.hostDirectiveInputs?.[o], a = !1; if (s)
    for (let c = 0; c < s.length; c += 2) {
        let l = s[c], u = s[c + 1], d = t.data[l];
        Jo(d, n[l], u, r), a = !0;
    } if (i)
    for (let c of i) {
        let l = n[c], u = t.data[c];
        Jo(u, l, o, r), a = !0;
    } return a; }
function F_(e, t, n, o, r, i) { let s = null, a = null, c = null, l = !1, u = e.directiveToIndex.get(o.type); if (typeof u == "number" ? s = u : [s, a, c] = u, a !== null && c !== null && e.hostDirectiveInputs?.hasOwnProperty(r)) {
    let d = e.hostDirectiveInputs[r];
    for (let f = 0; f < d.length; f += 2) {
        let p = d[f];
        if (p >= a && p <= c) {
            let h = t.data[p], m = d[f + 1];
            Jo(h, n[p], m, i), l = !0;
        }
        else if (p > c)
            break;
    }
} return s !== null && o.inputs.hasOwnProperty(r) && (Jo(o, n[s], r, i), l = !0), l; }
function H_(e, t) { let n = de(t, e), o = n[y]; j_(o, n); let r = n[V]; r !== null && n[re] === null && (n[re] = qg(r, n[R])), x(18), zs(o, n, n[F]), x(19, n[F]); }
function j_(e, t) { for (let n = t.length; n < e.blueprint.length; n++)
    t.push(e.blueprint[n]); }
function zs(e, t, n) { ui(t); try {
    let o = e.viewQuery;
    o !== null && hl(1, o, n);
    let r = e.template;
    r !== null && Jm(e, t, r, 1, n), e.firstCreatePass && (e.firstCreatePass = !1), t[Ve]?.finishViewCreation(e), e.staticContentQueries && nm(e, t), e.staticViewQueries && hl(2, e.viewQuery, n);
    let i = e.components;
    i !== null && V_(t, i);
}
catch (o) {
    throw e.firstCreatePass && (e.incompleteFirstPass = !0, e.firstCreatePass = !1), o;
}
finally {
    t[b] &= -5, di();
} }
function V_(e, t) { for (let n = 0; n < t.length; n++)
    H_(e, t[n]); }
function so(e, t, n, o) { let r = O(null); try {
    let i = t.tView, a = e[b] & 4096 ? 4096 : 16, c = xs(e, i, n, a, null, t, null, null, o?.injector ?? null, o?.embeddedViewInjector ?? null, o?.dehydratedView ?? null), l = e[t.index];
    c[Je] = l;
    let u = e[Ve];
    return u !== null && (c[Ve] = u.createEmbeddedView(i)), zs(i, c, n), c;
}
finally {
    O(r);
} }
function Zt(e, t) { return !t || t.firstChild === null || Yo(e); }
function Fn(e, t, n, o, r = !1) { for (; n !== null;) {
    if (n.type === 128) {
        n = r ? n.projectionNext : n.next;
        continue;
    }
    let i = t[n.index];
    i !== null && o.push(k(i)), X(i) && Qs(i, o);
    let s = n.type;
    if (s & 8)
        Fn(e, t, n.child, o);
    else if (s & 32) {
        let a = zu(n, t), c;
        for (; c = a();)
            o.push(c);
    }
    else if (s & 16) {
        let a = Ym(t, n);
        if (Array.isArray(a))
            o.push(...a);
        else {
            let c = Vt(t[Z]);
            Fn(c[y], c, a, o, !0);
        }
    }
    n = r ? n.projectionNext : n.next;
} return o; }
function Qs(e, t) { for (let n = H; n < e.length; n++) {
    let o = e[n], r = o[y].firstChild;
    r !== null && Fn(o[y], o, r, t);
} e[xe] !== e[V] && t.push(e[xe]); }
function oy(e) { if (e[Ft] !== null) {
    for (let t of e[Ft])
        t.impl.addSequence(t);
    e[Ft].length = 0;
} }
var ry = [];
function B_(e) { return e[Se] ?? U_(e); }
function U_(e) { let t = ry.pop() ?? Object.create(G_); return t.lView = e, t; }
function $_(e) { e.lView[Se] !== e && (e.lView = null, ry.push(e)); }
var G_ = He(W({}, ja), { consumerIsAlwaysLive: !0, kind: "template", consumerMarkedDirty: e => { ii(e.lView); }, consumerOnSignalRead() { this.lView[Se] = this; } });
function q_(e) { let t = e[Se] ?? Object.create(W_); return t.lView = e, t; }
var W_ = He(W({}, ja), { consumerIsAlwaysLive: !0, kind: "template", consumerMarkedDirty: e => { let t = Vt(e.lView); for (; t && !iy(t[y]);)
        t = Vt(t); t && oi(t); }, consumerOnSignalRead() { this.lView[Se] = this; } });
function iy(e) { return e.type !== 2; }
function sy(e) { if (e[_o] === null)
    return; let t = !0; for (; t;) {
    let n = !1;
    for (let o of e[_o])
        o.dirty && (n = !0, o.zone === null || Zone.current === o.zone ? o.run() : o.zone.run(() => o.run()));
    t = n && !!(e[b] & 8192);
} }
var z_ = 100;
function ay(e, t = 0) { let o = e[Ke].rendererFactory, r = !1; r || o.begin?.(); try {
    Q_(e, t);
}
finally {
    r || o.end?.();
} }
function Q_(e, t) { let n = yc(); try {
    vc(!0), Al(e, t);
    let o = 0;
    for (; Ao(e);) {
        if (o === z_)
            throw new _(103, !1);
        o++, Al(e, 1);
    }
}
finally {
    vc(n);
} }
function cy(e, t, n, o) { if (Dt(t))
    return; let r = t[b], i = !1, s = !1; ui(t); let a = !0, c = null, l = null; i || (iy(e) ? (l = B_(t), c = yo(l)) : Qf() === null ? (a = !1, l = q_(t), c = yo(l)) : t[Se] && (vo(t[Se]), t[Se] = null)); try {
    ic(t), Ec(e.bindingStartIndex), n !== null && Jm(e, t, n, 2, o);
    let u = (r & 3) === 3;
    if (!i)
        if (u) {
            let p = e.preOrderCheckHooks;
            p !== null && wi(t, p, null);
        }
        else {
            let p = e.preOrderHooks;
            p !== null && Si(t, p, 0, null), Pc(t, 0);
        }
    if (s || Z_(t), sy(t), ly(t, 0), e.contentQueries !== null && nm(e, t), !i)
        if (u) {
            let p = e.contentCheckHooks;
            p !== null && wi(t, p);
        }
        else {
            let p = e.contentHooks;
            p !== null && Si(t, p, 1), Pc(t, 1);
        }
    K_(e, t);
    let d = e.components;
    d !== null && dy(t, d, 0);
    let f = e.viewQuery;
    if (f !== null && hl(2, f, o), !i)
        if (u) {
            let p = e.viewCheckHooks;
            p !== null && wi(t, p);
        }
        else {
            let p = e.viewHooks;
            p !== null && Si(t, p, 2), Pc(t, 2);
        }
    if (e.firstUpdatePass === !0 && (e.firstUpdatePass = !1), t[ni]) {
        for (let p of t[ni])
            p();
        t[ni] = null;
    }
    i || (oy(t), t[b] &= -73);
}
catch (u) {
    throw i || ii(t), u;
}
finally {
    l !== null && (Vr(l, c), a && $_(l)), di();
} }
function ly(e, t) { for (let n = Cg(e); n !== null; n = Tg(n))
    for (let o = H; o < n.length; o++) {
        let r = n[o];
        uy(r, t);
    } }
function Z_(e) { for (let t = Cg(e); t !== null; t = Tg(t)) {
    if (!(t[b] & 2))
        continue;
    let n = t[Ht];
    for (let o = 0; o < n.length; o++) {
        let r = n[o];
        oi(r);
    }
} }
function Y_(e, t, n) { x(18); let o = de(t, e); uy(o, n), x(19, o[F]); }
function uy(e, t) { fp(e) && Al(e, t); }
function Al(e, t) { let o = e[y], r = e[b], i = e[Se], s = !!(t === 0 && r & 16); if (s ||= !!(r & 64 && t === 0), s ||= !!(r & 1024), s ||= !!(i?.dirty && Br(i)), s ||= !1, i && (i.dirty = !1), e[b] &= -9217, s)
    cy(o, e, o.template, e[F]);
else if (r & 8192) {
    let a = O(null);
    try {
        sy(e), ly(e, 1);
        let c = o.components;
        c !== null && dy(e, c, 1), oy(e);
    }
    finally {
        O(a);
    }
} }
function dy(e, t, n) { for (let o = 0; o < t.length; o++)
    Y_(e, t[o], n); }
function K_(e, t) { let n = e.hostBindingOpCodes; if (n !== null)
    try {
        for (let o = 0; o < n.length; o++) {
            let r = n[o];
            if (r < 0)
                qe(~r);
            else {
                let i = r, s = n[++o], a = n[++o];
                Tp(s, i);
                let c = t[i];
                x(24, c), a(2, c), x(25, c);
            }
        }
    }
    finally {
        qe(-1);
    } }
function Mr(e, t) { let n = yc() ? 64 : 1088; for (e[Ke].changeDetectionScheduler?.notify(t); e;) {
    e[b] |= n;
    let o = Vt(e);
    if (Be(e) && !o)
        return e;
    e = o;
} return null; }
function fy(e, t, n, o) { return [e, !0, 0, t, null, o, null, n, null, null]; }
function py(e, t) { let n = H + t; if (n < e.length)
    return e[n]; }
function ao(e, t, n, o = !0) { let r = t[y]; if (J_(r, t, e, n), o) {
    let s = Ki(n, e), a = t[T], c = a.parentNode(e[xe]);
    c !== null && I_(r, e[ce], a, t, c, s);
} let i = t[re]; i !== null && i.firstChild !== null && (i.firstChild = null); }
function cd(e, t) { let n = er(e, t); return n !== void 0 && Tr(n[y], n), n; }
function er(e, t) { if (e.length <= H)
    return; let n = H + t, o = e[n]; if (o) {
    let r = o[Je];
    r !== null && r !== e && ed(r, o), t > 0 && (e[n - 1][ae] = o[ae]);
    let i = Io(e, H + t);
    $m(o[y], o);
    let s = i[Ve];
    s !== null && s.detachView(i[y]), o[z] = null, o[ae] = null, o[b] &= -129;
} return o; }
function J_(e, t, n, o) { let r = H + o, i = n.length; o > 0 && (n[r - 1][ae] = t), o < i - H ? (t[ae] = n[r], Qa(n, H + o, t)) : (n.push(t), t[ae] = null), t[z] = n; let s = t[Je]; s !== null && n !== s && hy(s, t); let a = t[Ve]; a !== null && a.insertView(e), ri(t), t[b] |= 128; }
function hy(e, t) { let n = e[Ht], o = t[z]; if (J(o))
    e[b] |= 2;
else {
    let r = o[z][Z];
    t[Z] !== r && (e[b] |= 2);
} n === null ? e[Ht] = [t] : n.push(t); }
var bt = class {
    _lView;
    _cdRefInjectingView;
    _appRef = null;
    _attachedToViewContainer = !1;
    exhaustive;
    get rootNodes() { let t = this._lView, n = t[y]; return Fn(n, t, n.firstChild, []); }
    constructor(t, n) { this._lView = t, this._cdRefInjectingView = n; }
    get context() { return this._lView[F]; }
    set context(t) { this._lView[F] = t; }
    get destroyed() { return Dt(this._lView); }
    destroy() { if (this._appRef)
        this._appRef.detachView(this);
    else if (this._attachedToViewContainer) {
        let t = this._lView[z];
        if (X(t)) {
            let n = t[wo], o = n ? n.indexOf(this) : -1;
            o > -1 && (er(t, o), Io(n, o));
        }
        this._attachedToViewContainer = !1;
    } Tr(this._lView[y], this._lView); }
    onDestroy(t) { si(this._lView, t); }
    markForCheck() { Mr(this._cdRefInjectingView || this._lView, 4); }
    detach() { this._lView[b] &= -129; }
    reattach() { ri(this._lView), this._lView[b] |= 128; }
    detectChanges() { this._lView[b] |= 1024, ay(this._lView); }
    checkNoChanges() { }
    attachToViewContainerRef() { if (this._appRef)
        throw new _(902, !1); this._attachedToViewContainer = !0; }
    detachFromAppRef() { this._appRef = null; let t = Be(this._lView), n = this._lView[Je]; n !== null && !t && ed(n, this._lView), Gm(this._lView[y], this._lView); }
    attachToAppRef(t) { if (this._attachedToViewContainer)
        throw new _(902, !1); this._appRef = t; let n = Be(this._lView), o = this._lView[Je]; o !== null && !n && hy(o, this._lView), ri(this._lView); }
};
function X_(e) { return Ao(e._lView) || !!(e._lView[b] & 64); }
function ew(e) { oi(e._lView); }
var tr = (() => { class e {
    _declarationLView;
    _declarationTContainer;
    elementRef;
    static __NG_ELEMENT_ID__ = tw;
    constructor(n, o, r) { this._declarationLView = n, this._declarationTContainer = o, this.elementRef = r; }
    get ssrId() { return this._declarationTContainer.tView?.ssrId || null; }
    createEmbeddedView(n, o) { return this.createEmbeddedViewImpl(n, o); }
    createEmbeddedViewImpl(n, o, r) { let i = so(this._declarationLView, this._declarationTContainer, n, { embeddedViewInjector: o, dehydratedView: r }); return new bt(i); }
} return e; })();
function tw() { return Zs(M(), g()); }
function Zs(e, t) { return e.type & 4 ? new tr(t, e, Zn(e, t)) : null; }
var Rl = "<-- AT THIS LOCATION";
function nw(e) { switch (e) {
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
function ow(e, t) {
    let n = `During serialization, Angular was unable to find an element in the DOM:

`, o = `${aw(e, t, !1)}

`, r = lw();
    throw new _(-502, n + o + r);
}
function gy(e) {
    let t = "During serialization, Angular detected DOM nodes that were created outside of Angular context and provided as projectable nodes (likely via `ViewContainerRef.createComponent` or `createComponent` APIs). Hydration is not supported for such cases, consider refactoring the code to avoid this pattern or using `ngSkipHydration` on the host element of the component.\n\n", n = `${cw(e)}

`, o = t + n + uw();
    return new _(-503, o);
}
function rw(e) { let t = []; if (e.attrs)
    for (let n = 0; n < e.attrs.length;) {
        let o = e.attrs[n++];
        if (typeof o == "number")
            break;
        let r = e.attrs[n++];
        t.push(`${o}="${Ji(r)}"`);
    } return t.join(" "); }
var iw = new Set(["ngh", "ng-version", "ng-server-context"]);
function sw(e) { let t = []; for (let n = 0; n < e.attributes.length; n++) {
    let o = e.attributes[n];
    iw.has(o.name) || t.push(`${o.name}="${Ji(o.value)}"`);
} return t.join(" "); }
function $c(e, t = "\u2026") { switch (e.type) {
    case 1: return `#text${e.value ? `(${e.value})` : ""}`;
    case 2:
        let o = rw(e), r = e.value.toLowerCase();
        return `<${r}${o ? " " + o : ""}>${t}</${r}>`;
    case 8: return "<!-- ng-container -->";
    case 4: return "<!-- container -->";
    default: return `#node(${nw(e.type)})`;
} }
function Ri(e, t = "\u2026") { let n = e; switch (n.nodeType) {
    case Node.ELEMENT_NODE:
        let o = n.tagName.toLowerCase(), r = sw(n);
        return `<${o}${r ? " " + r : ""}>${t}</${o}>`;
    case Node.TEXT_NODE:
        let i = n.textContent ? Ji(n.textContent) : "";
        return `#text${i ? `(${i})` : ""}`;
    case Node.COMMENT_NODE: return `<!-- ${Ji(n.textContent ?? "")} -->`;
    default: return `#node(${n.nodeType})`;
} }
function aw(e, t, n) {
    let r = "";
    t.prev ? (r += `  \u2026
`, r += "  " + $c(t.prev) + `
`) : t.type && t.type & 12 && (r += `  \u2026
`), n ? (r += "  " + $c(t) + `
`, r += `  <!-- container -->  ${Rl}
`) : r += "  " + $c(t) + `  ${Rl}
`, r += `  \u2026
`;
    let i = t.type ? td(e[y], t, e) : null;
    return i && (r = Ri(i, `
` + r)), r;
}
function cw(e) {
    let n = "", o = e;
    return o.previousSibling && (n += `  \u2026
`, n += "  " + Ri(o.previousSibling) + `
`), n += "  " + Ri(o) + `  ${Rl}
`, e.nextSibling && (n += `  \u2026
`), e.parentNode && (n = Ri(o.parentNode, `
` + n)), n;
}
function lw(e) {
    return `To fix this problem:
  * check ${e ? `the "${e}"` : "corresponding"} component for hydration-related issues
  * check to see if your template has valid HTML structure
  * or skip hydration by adding the \`ngSkipHydration\` attribute to its host node in a template

`;
}
function uw() {
    return `Note: attributes are only displayed to better represent the DOM but have no effect on hydration mismatches.

`;
}
function dw(e) { return e.replace(/\s+/gm, ""); }
function Ji(e, t = 50) { return e ? (e = dw(e), e.length > t ? `${e.substring(0, t - 1)}\u2026` : e) : ""; }
function my(e, t, n) { let o = t.insertBeforeIndex, r = Array.isArray(o) ? o[0] : o; return r === null ? zm(e, t, n) : k(n[r]); }
function yy(e, t, n, o, r) { let i = t.insertBeforeIndex; if (Array.isArray(i)) {
    let s = o, a = null;
    if (t.type & 3 || (a = s, s = r), s !== null && t.componentOffset === -1)
        for (let c = 1; c < i.length; c++) {
            let l = n[i[c]];
            zt(e, s, l, a, !1);
        }
} }
function on(e, t, n, o, r) { let i = e.data[t]; if (i === null)
    i = ld(e, t, n, o, r), Cp() && (i.flags |= 32);
else if (i.type & 64) {
    i.type = n, i.value = o, i.attrs = r;
    let s = hn();
    i.injectorIndex = s === null ? -1 : s.injectorIndex;
} return Ue(i, !0), i; }
function ld(e, t, n, o, r) { let i = Dp(), s = hc(), a = s ? i : i && i.parent, c = e.data[t] = pw(e, a, n, t, o, r); return fw(e, c, i, s), c; }
function fw(e, t, n, o) { e.firstChild === null && (e.firstChild = t), n !== null && (o ? n.child == null && t.parent !== null && (n.child = t) : n.next === null && (n.next = t, t.prev = n)); }
function pw(e, t, n, o, r, i) { let s = t ? t.injectorIndex : -1, a = 0; return Ro() && (a |= 128), { type: n, index: o, insertBeforeIndex: null, injectorIndex: s, directiveStart: -1, directiveEnd: -1, directiveStylingLast: -1, componentOffset: -1, propertyBindings: null, flags: a, providerIndexes: 0, value: r, namespace: fi(), attrs: i, mergedAttrs: null, localNames: null, initialInputs: null, inputs: null, hostDirectiveInputs: null, outputs: null, hostDirectiveOutputs: null, directiveToIndex: null, tView: null, next: null, prev: null, projectionNext: null, child: null, parent: t, projection: null, styles: null, stylesWithoutHost: null, residualStyles: void 0, classes: null, classesWithoutHost: null, residualClasses: void 0, classBindings: 0, styleBindings: 0 }; }
function vy(e, t) { if (e.push(t), e.length > 1)
    for (let n = e.length - 2; n >= 0; n--) {
        let o = e[n];
        Ey(o) || hw(o, t) && gw(o) === null && mw(o, t.index);
    } }
function Ey(e) { return !(e.type & 64); }
function hw(e, t) { return Ey(t) || e.index > t.index; }
function gw(e) { let t = e.insertBeforeIndex; return Array.isArray(t) ? t[0] : t; }
function mw(e, t) { let n = e.insertBeforeIndex; Array.isArray(n) ? n[0] = t : (Zm(my, yy), e.insertBeforeIndex = t); }
function Ho(e, t) { let n = e.data[t]; return n === null || typeof n == "string" ? null : n.hasOwnProperty("currentCaseLViewIndex") ? n : n.value; }
function yw(e, t, n) { let o = e.data[t]; o === null ? e.data[t] = n : o.value = n; }
function vw(e, t) { let n = e.insertBeforeIndex; n === null ? (Zm(my, yy), n = e.insertBeforeIndex = [null, t]) : (Xf(Array.isArray(n), !0, "Expecting array here"), n.push(t)); }
function Ew(e, t, n) { let o = ld(e, n, 64, null, null); return vy(t, o), o; }
function Ys(e, t) { let n = t[e.currentCaseLViewIndex]; return n === null ? n : n < 0 ? ~n : n; }
function Iw(e) { return e >>> 17; }
function Dw(e) { return (e & 131070) >>> 1; }
function Cw(e, t, n) { return e | t << 17 | n << 1; }
function Iy(e) { return e === -1; }
function ud(e, t, n) { e.index = 0; let o = Ys(t, n); o !== null ? e.removes = t.remove[o] : e.removes = L; }
function Xi(e) { if (e.index < e.removes.length) {
    let t = e.removes[e.index++];
    if (t > 0)
        return e.lView[t];
    {
        e.stack.push(e.index, e.removes);
        let n = ~t, o = e.lView[y].data[n];
        return ud(e, o, e.lView), Xi(e);
    }
}
else
    return e.stack.length === 0 ? (e.lView = void 0, null) : (e.removes = e.stack.pop(), e.index = e.stack.pop(), Xi(e)); }
function Tw() { let e = { stack: [], index: -1 }; function t(n, o) { for (e.lView = o; e.stack.length;)
    e.stack.pop(); return ud(e, n.value, o), Xi.bind(null, e); } return t; }
function Mw(e, t) { let n = { stack: [], index: -1, lView: t }; return ud(n, e, t), Xi.bind(null, n); }
var Nw = new RegExp(`^(\\d+)*(${vu}|${yu})*(.*)`);
function _w(e, t) { let n = [e]; for (let o of t) {
    let r = n.length - 1;
    if (r > 0 && n[r - 1] === o) {
        let i = n[r] || 1;
        n[r] = i + 1;
    }
    else
        n.push(o, "");
} return n.join(""); }
function ww(e) { let t = e.match(Nw), [n, o, r, i] = t, s = o ? parseInt(o, 10) : r, a = []; for (let [c, l, u] of i.matchAll(/(f|n)(\d*)/g)) {
    let d = parseInt(u, 10) || 1;
    a.push(l, d);
} return [s, ...a]; }
function Sw(e) { return !e.prev && e.parent?.type === 8; }
function Gc(e) { return e.index - E; }
function co(e, t) { return !(e.type & 144) && !!t[e.index] && Dy(k(t[e.index])); }
function Dy(e) { return !!e && !e.isConnected; }
function Cy(e, t) { let n = e.i18nNodes; if (n)
    return n.get(t); }
function bw(e, t, n) { let r = e.data[gr]?.[n]; return r ? Ty(r, t) : null; }
function Nr(e, t, n, o) { let r = Gc(o), i = Cy(e, r); if (i === void 0) {
    let s = e.data[gr];
    if (s?.[r])
        i = Ty(s[r], n);
    else if (t.firstChild === o)
        i = e.firstChild;
    else {
        let a = o.prev === null, c = o.prev ?? o.parent;
        if (Sw(o)) {
            let l = Gc(o.parent);
            i = pl(e, l);
        }
        else {
            let l = ee(c, n);
            if (a)
                i = l.firstChild;
            else {
                let u = Gc(c), d = pl(e, u);
                if (c.type === 2 && d) {
                    let p = Au(e, u) + 1;
                    i = Ks(p, d);
                }
                else
                    i = l.nextSibling;
            }
        }
    }
} return i; }
function Ks(e, t) { let n = t; for (let o = 0; o < e; o++)
    n = n.nextSibling; return n; }
function Aw(e, t) { let n = e; for (let o = 0; o < t.length; o += 2) {
    let r = t[o], i = t[o + 1];
    for (let s = 0; s < i; s++)
        switch (r) {
            case Ag:
                n = n.firstChild;
                break;
            case Rg:
                n = n.nextSibling;
                break;
        }
} return n; }
function Ty(e, t) { let [n, ...o] = ww(e), r; if (n === yu)
    r = t[Z][V];
else if (n === vu)
    r = Uu(t[Z][V]);
else {
    let i = Number(n);
    r = k(t[i + E]);
} return Aw(r, o); }
function Ol(e, t) { if (e === t)
    return []; if (e.parentElement == null || t.parentElement == null)
    return null; if (e.parentElement === t.parentElement)
    return Rw(e, t); {
    let n = t.parentElement, o = Ol(e, n), r = Ol(n.firstChild, t);
    return !o || !r ? null : [...o, Ag, ...r];
} }
function Rw(e, t) { let n = [], o = null; for (o = e; o != null && o !== t; o = o.nextSibling)
    n.push(Rg); return o == null ? null : n; }
function oh(e, t, n) { let o = Ol(e, t); return o === null ? null : _w(n, o); }
function My(e, t, n) { let o = e.parent, r, i, s; for (; o !== null && (co(o, t) || n?.has(o.index));)
    o = o.parent; o === null || !(o.type & 3) ? (r = s = yu, i = t[Z][V]) : (r = o.index, i = k(t[r]), s = N(r - E)); let a = k(t[e.index]); if (e.type & 44) {
    let l = Gt(t, e);
    l && (a = l);
} let c = oh(i, a, s); if (c === null && i !== a) {
    let l = i.ownerDocument.body;
    if (c = oh(l, a, vu), c === null)
        throw ow(t, e);
} return c; }
function Ny(e, t) { let n = e.createNodeIterator(t, NodeFilter.SHOW_COMMENT, { acceptNode: Ow }), o, r = new Map; for (; o = n.nextNode();) {
    let i = "ngh=", s = o?.textContent, a = s?.indexOf(i) ?? -1;
    if (a > -1) {
        let c = s.substring(a + i.length).trim();
        r.set(c, o);
    }
} return r; }
function Ow(e) { return e.textContent?.trimStart().startsWith("ngh=") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; }
var _y = !1, wy = () => { };
function dd(e) { _y = e; }
function Js() { return _y; }
function kw(e, t, n, o) { wy(e, t, n, o); }
function Sy() { wy = Hw; }
function by(e) { return e = e ?? D(Me), e.get(Du, !1); }
function Ay(e, t) { let n = t.i18nChildren.get(e); return n === void 0 && (n = xw(e), t.i18nChildren.set(e, n)), n; }
function xw(e) { let t = new Set; function n(o) { switch (t.add(o.index), o.kind) {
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
} } for (let o = E; o < e.bindingStartIndex; o++) {
    let r = e.data[o];
    if (!(!r || !r.ast))
        for (let i of r.ast)
            n(i);
} return t.size === 0 ? null : t; }
function Ry(e, t, n) { if (!n.isI18nHydrationEnabled)
    return null; let o = e[y], r = o.data[t]; if (!r || !r.ast)
    return null; let i = o.data[r.parentTNodeIndex]; if (i && yg(i))
    return null; let s = { caseQueue: [], disconnectedNodes: new Set, disjointNodes: new Set }; return kl(e, s, n, r.ast), s.caseQueue.length === 0 && s.disconnectedNodes.size === 0 && s.disjointNodes.size === 0 ? null : s; }
function kl(e, t, n, o) { let r = null; for (let i of o) {
    let s = Lw(e, t, n, i);
    s && (Pw(r, s) && t.disjointNodes.add(i.index - E), r = s);
} return r; }
function Pw(e, t) { return e && e.nextSibling !== t; }
function Lw(e, t, n, o) { let r = k(e[o.index]); if (!r || Dy(r))
    return t.disconnectedNodes.add(o.index - E), null; let i = r; switch (o.kind) {
    case 0: {
        Ru(n, i);
        break;
    }
    case 1:
    case 2: {
        kl(e, t, n, o.children);
        break;
    }
    case 3: {
        let s = e[o.currentCaseLViewIndex];
        if (s != null) {
            let a = s < 0 ? ~s : s;
            t.caseQueue.push(a), kl(e, t, n, o.cases[a]);
        }
        break;
    }
} return Fw(e, o); }
function Fw(e, t) { let o = e[y].data[t.index]; return gs(o) ? Gt(e, o) : t.kind === 3 ? Mw(o, e)() ?? k(e[t.index]) : k(e[t.index]) ?? null; }
function Bt(e, t) { e.currentNode = t; }
function Po(e, t, n) { let o = n.index - E, { disconnectedNodes: r } = e, i = t.currentNode; return t.isConnected ? (e.i18nNodes.set(o, i), r.delete(o)) : r.add(o), i; }
function qc(e, t) { let n = e.currentNode; for (let o = 0; o < t && n; o++)
    n = n?.nextSibling ?? null; return n; }
function Wc(e, t) { return { currentNode: t, isConnected: e.isConnected }; }
function Hw(e, t, n, o) { let r = e[re]; if (!r || !Js() || n && (yg(n) || bs(r, n.index - E)))
    return; let i = e[y], s = i.data[t]; function a() { if (Iy(o)) {
    let p = Nr(r, i, e, n);
    return n.type & 8 ? p : p.firstChild;
} return r?.firstChild; } let c = a(), l = Zg(r) ?? new Set, u = r.i18nNodes ??= new Map, d = r.data[Cs]?.[t - E] ?? [], f = r.dehydratedIcuData ??= new Map; En({ hydrationInfo: r, lView: e, i18nNodes: u, disconnectedNodes: l, caseQueue: d, dehydratedIcuData: f }, { currentNode: c, isConnected: !0 }, s.ast), r.disconnectedNodes = l.size === 0 ? null : l; }
function En(e, t, n) { if (Array.isArray(n)) {
    let o = t;
    for (let r of n) {
        let i = bw(e.hydrationInfo, e.lView, r.index - E);
        i && (o = Wc(t, i)), En(e, o, r);
    }
}
else {
    if (e.disconnectedNodes.has(n.index - E))
        return;
    switch (n.kind) {
        case 0: {
            let o = Po(e, t, n);
            Bt(t, o?.nextSibling ?? null);
            break;
        }
        case 1: {
            En(e, Wc(t, t.currentNode?.firstChild ?? null), n.children);
            let o = Po(e, t, n);
            Bt(t, o?.nextSibling ?? null);
            break;
        }
        case 2: {
            let o = n.index - E, { hydrationInfo: r } = e, i = zg(r, o);
            switch (n.type) {
                case 0: {
                    let s = Po(e, t, n);
                    if (eN(r, o)) {
                        En(e, t, n.children);
                        let a = qc(t, 1);
                        Bt(t, a);
                    }
                    else if (En(e, Wc(t, t.currentNode?.firstChild ?? null), n.children), Bt(t, s?.nextSibling ?? null), i !== null) {
                        let a = qc(t, i + 1);
                        Bt(t, a);
                    }
                    break;
                }
                case 1: {
                    Po(e, t, n);
                    let s = qc(t, i + 1);
                    Bt(t, s);
                    break;
                }
            }
            break;
        }
        case 3: {
            let o = t.isConnected ? e.caseQueue.shift() : null, r = { currentNode: null, isConnected: !1 };
            for (let s = 0; s < n.cases.length; s++)
                En(e, s === o ? t : r, n.cases[s]);
            o !== null && e.dehydratedIcuData.set(n.index, { case: o, node: n });
            let i = Po(e, t, n);
            Bt(t, i?.nextSibling ?? null);
            break;
        }
    }
} }
var Oy = () => { };
function jw(e, t, n) { Oy(e, t, n); }
function ky() { Oy = Vw; }
function Vw(e, t, n) { let o = e[re]?.dehydratedIcuData; o && o.get(t)?.case === n && o.delete(t); }
function Bw(e) { let t = e[re]; if (t) {
    let { i18nNodes: n, dehydratedIcuData: o } = t;
    if (n && o) {
        let r = e[T];
        for (let i of o.values())
            Uw(r, n, i);
    }
    t.i18nNodes = void 0, t.dehydratedIcuData = void 0;
} }
function Uw(e, t, n) { for (let o of n.node.cases[n.case]) {
    let r = t.get(o.index - E);
    r && Ir(e, r, !1);
} }
function Xs(e) { let t = e[Ce] ?? [], o = e[z][T], r = []; for (let i of t)
    i.data[Ts] !== void 0 ? r.push(i) : xy(i, o); e[Ce] = r; }
function $w(e) { let { lContainer: t } = e, n = t[Ce]; if (n === null)
    return; let r = t[z][T]; for (let i of n)
    xy(i, r); }
function xy(e, t) { let n = 0, o = e.firstChild; if (o) {
    let r = e.data[rt];
    for (; n < r;) {
        let i = o.nextSibling;
        Ir(t, o, !1), o = i, n++;
    }
} }
function ea(e) { Xs(e); let t = e[V]; J(t) && es(t); for (let n = H; n < e.length; n++)
    es(e[n]); }
function es(e) { Bw(e); let t = e[y]; for (let n = E; n < t.bindingStartIndex; n++)
    if (X(e[n])) {
        let o = e[n];
        ea(o);
    }
    else
        J(e[n]) && es(e[n]); }
function fd(e) { let t = e._views; for (let n of t) {
    let o = bu(n);
    o !== null && o[V] !== null && (J(o) ? es(o) : ea(o));
} }
function Gw(e, t, n, o) { e !== null && (n.cleanup(t), ea(e.lContainer), fd(o)); }
function qw(e, t) { let n = []; for (let o of t)
    for (let r = 0; r < (o[hr] ?? 1); r++) {
        let i = { data: o, firstChild: null };
        o[rt] > 0 && (i.firstChild = e, e = Ks(o[rt], e)), n.push(i);
    } return [e, n]; }
var Py = () => null, Ly = () => null;
function Fy() { Py = Ww, Ly = zw; }
function Ww(e, t) { return jy(e, t) ? e[Ce].shift() : (Xs(e), null); }
function nr(e, t) { return Py(e, t); }
function zw(e, t, n) { if (t.tView.ssrId === null)
    return null; let o = nr(e, t.tView.ssrId); return n[y].firstUpdatePass && o === null && Qw(n, t), o; }
function Hy(e, t, n) { return Ly(e, t, n); }
function Qw(e, t) { let n = t; for (; n;) {
    if (rh(e, n))
        return;
    if ((n.flags & 256) === 256)
        break;
    n = n.prev;
} for (n = t.next; n && (n.flags & 512) === 512;) {
    if (rh(e, n))
        return;
    n = n.next;
} }
function jy(e, t) { let n = e[Ce]; return !t || n === null || n.length === 0 ? !1 : n[0].data[Ds] === t; }
function rh(e, t) { let n = t.tView?.ssrId; if (n == null)
    return !1; let o = e[t.index]; return X(o) && jy(o, n) ? (Xs(o), !0) : !1; }
var Vy = class {
}, ta = class {
}, xl = class {
    resolveComponentFactory(t) { throw new _(917, !1); }
}, _r = class {
    static NULL = new xl;
}, or = class {
}, Zw = (() => { class e {
    destroyNode = null;
    static __NG_ELEMENT_ID__ = () => Yw();
} return e; })();
function Yw() { let e = g(), t = M(), n = de(t.index, e); return (J(n) ? n : e)[T]; }
var By = (() => { class e {
    static \u0275prov = B({ token: e, providedIn: "root", factory: () => null });
} return e; })();
function pd(e) { return e.ngModule !== void 0; }
function Ut(e) { return !!un(e); }
function Di(e) { return !!je(e); }
function ih(e) { return !!we(e); }
function jo(e) { return !!q(e); }
function Kw(e) { return q(e) ? "component" : we(e) ? "directive" : je(e) ? "pipe" : "type"; }
function Jw(e, t) { if (Gr(e) && (e = G(e), !e))
    throw new Error(`Expected forwardRef function, imported from "${De(t)}", to return a standalone entity or NgModule but got "${De(e) || e}".`); if (un(e) == null) {
    let n = q(e) || we(e) || je(e);
    if (n != null) {
        if (!n.standalone)
            throw new Error(`The "${De(e)}" ${Kw(e)}, imported from "${De(t)}", is not standalone. Did you forget to add the standalone: true flag?`);
    }
    else
        throw pd(e) ? new Error(`A module with providers was imported from "${De(t)}". Modules with providers are not supported in standalone components imports.`) : new Error(`The "${De(e)}" type, imported from "${De(t)}", must be a standalone component / directive / pipe or an NgModule. Did you forget to add the required @Component / @Directive / @Pipe or @NgModule annotation?`);
} }
var Pl = class {
    ownerNgModule = new Map;
    ngModulesWithSomeUnresolvedDecls = new Set;
    ngModulesScopeCache = new Map;
    standaloneComponentsScopeCache = new Map;
    resolveNgModulesDecls() { if (this.ngModulesWithSomeUnresolvedDecls.size !== 0) {
        for (let t of this.ngModulesWithSomeUnresolvedDecls) {
            let n = un(t);
            if (n?.declarations)
                for (let o of Mn(n.declarations))
                    jo(o) && this.ownerNgModule.set(o, t);
        }
        this.ngModulesWithSomeUnresolvedDecls.clear();
    } }
    getComponentDependencies(t, n) { this.resolveNgModulesDecls(); let o = q(t); if (o === null)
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
    registerNgModule(t, n) { if (!Ut(t))
        throw new Error(`Attempting to register a Type which is not NgModule as NgModule: ${t}`); this.ngModulesWithSomeUnresolvedDecls.add(t); }
    clearScopeCacheFor(t) { this.ngModulesScopeCache.delete(t), this.standaloneComponentsScopeCache.delete(t); }
    getNgModuleScope(t) { if (this.ngModulesScopeCache.has(t))
        return this.ngModulesScopeCache.get(t); let n = this.computeNgModuleScope(t); return this.ngModulesScopeCache.set(t, n), n; }
    computeNgModuleScope(t) { let n = Jr(t), o = { exported: { directives: new Set, pipes: new Set }, compilation: { directives: new Set, pipes: new Set } }; for (let r of Mn(n.imports))
        if (Ut(r)) {
            let i = this.getNgModuleScope(r);
            _t(i.exported.directives, o.compilation.directives), _t(i.exported.pipes, o.compilation.pipes);
        }
        else if (To(r))
            if (ih(r) || jo(r))
                o.compilation.directives.add(r);
            else if (Di(r))
                o.compilation.pipes.add(r);
            else
                throw new _(980, "The standalone imported type is neither a component nor a directive nor a pipe");
        else {
            o.compilation.isPoisoned = !0;
            break;
        } if (!o.compilation.isPoisoned)
        for (let r of Mn(n.declarations)) {
            if (Ut(r) || To(r)) {
                o.compilation.isPoisoned = !0;
                break;
            }
            Di(r) ? o.compilation.pipes.add(r) : o.compilation.directives.add(r);
        } for (let r of Mn(n.exports))
        if (Ut(r)) {
            let i = this.getNgModuleScope(r);
            _t(i.exported.directives, o.exported.directives), _t(i.exported.pipes, o.exported.pipes), _t(i.exported.directives, o.compilation.directives), _t(i.exported.pipes, o.compilation.pipes);
        }
        else
            Di(r) ? o.exported.pipes.add(r) : o.exported.directives.add(r); return o; }
    getStandaloneComponentScope(t, n) { if (this.standaloneComponentsScopeCache.has(t))
        return this.standaloneComponentsScopeCache.get(t); let o = this.computeStandaloneComponentScope(t, n); return this.standaloneComponentsScopeCache.set(t, o), o; }
    computeStandaloneComponentScope(t, n) { let o = { compilation: { directives: new Set([t]), pipes: new Set, ngModules: new Set } }; for (let r of ke(n ?? [])) {
        let i = G(r);
        try {
            Jw(i, t);
        }
        catch {
            return o.compilation.isPoisoned = !0, o;
        }
        if (Ut(i)) {
            o.compilation.ngModules.add(i);
            let s = this.getNgModuleScope(i);
            if (s.exported.isPoisoned)
                return o.compilation.isPoisoned = !0, o;
            _t(s.exported.directives, o.compilation.directives), _t(s.exported.pipes, o.compilation.pipes);
        }
        else if (Di(i))
            o.compilation.pipes.add(i);
        else if (ih(i) || jo(i))
            o.compilation.directives.add(i);
        else
            return o.compilation.isPoisoned = !0, o;
    } return o; }
    isOrphanComponent(t) { let n = q(t); return !n || n.standalone ? !1 : (this.resolveNgModulesDecls(), !this.ownerNgModule.has(t)); }
};
function _t(e, t) { for (let n of e)
    t.add(n); }
var Hn = new Pl, Oi = {}, An = class {
    injector;
    parentInjector;
    constructor(t, n) { this.injector = t, this.parentInjector = n; }
    get(t, n, o) { let r = this.injector.get(t, Oi, o); return r !== Oi || n === Oi ? r : this.parentInjector.get(t, n, o); }
};
function ts(e, t, n) { let o = n ? e.styles : null, r = n ? e.classes : null, i = 0; if (t !== null)
    for (let s = 0; s < t.length; s++) {
        let a = t[s];
        if (typeof a == "number")
            i = a;
        else if (i == 1)
            r = $r(r, a);
        else if (i == 2) {
            let c = a, l = t[++s];
            o = $r(o, c + ": " + l + ";");
        }
    } n ? e.styles = o : e.stylesWithoutHost = o, n ? e.classes = r : e.classesWithoutHost = r; }
function lo(e, t = 0) { let n = g(); if (n === null)
    return Oe(e, t); let o = M(); return lg(o, n, G(e), t); }
function Uy() { let e = "invalid"; throw new Error(e); }
function $y(e, t, n, o, r) { let i = o === null ? null : { "": -1 }, s = r(e, n); if (s !== null) {
    let a = s, c = null, l = null;
    for (let u of s)
        if (u.resolveHostDirectives !== null) {
            [a, c, l] = u.resolveHostDirectives(s);
            break;
        }
    tS(e, t, n, a, i, c, l);
} i !== null && o !== null && Xw(n, o, i); }
function Xw(e, t, n) { let o = e.localNames = []; for (let r = 0; r < t.length; r += 2) {
    let i = n[t[r + 1]];
    if (i == null)
        throw new _(-301, !1);
    o.push(t[r], i);
} }
function eS(e, t, n) { t.componentOffset = n, (e.components ??= []).push(t.index); }
function tS(e, t, n, o, r, i, s) { let a = o.length, c = !1; for (let f = 0; f < a; f++) {
    let p = o[f];
    !c && ve(p) && (c = !0, eS(e, n, f)), al(Ui(n, t), e, p.type);
} aS(n, e.data.length, a); for (let f = 0; f < a; f++) {
    let p = o[f];
    p.providersResolver && p.providersResolver(p);
} let l = !1, u = !1, d = Cr(e, t, a, null); a > 0 && (n.directiveToIndex = new Map); for (let f = 0; f < a; f++) {
    let p = o[f];
    if (n.mergedAttrs = Pn(n.mergedAttrs, p.hostAttrs), oS(e, n, t, d, p), sS(d, p, r), s !== null && s.has(p)) {
        let [m, v] = s.get(p);
        n.directiveToIndex.set(p.type, [d, m + n.directiveStart, v + n.directiveStart]);
    }
    else
        (i === null || !i.has(p)) && n.directiveToIndex.set(p.type, d);
    p.contentQueries !== null && (n.flags |= 4), (p.hostBindings !== null || p.hostAttrs !== null || p.hostVars !== 0) && (n.flags |= 64);
    let h = p.type.prototype;
    !l && (h.ngOnChanges || h.ngOnInit || h.ngDoCheck) && ((e.preOrderHooks ??= []).push(n.index), l = !0), !u && (h.ngOnChanges || h.ngDoCheck) && ((e.preOrderCheckHooks ??= []).push(n.index), u = !0), d++;
} nS(e, n, i); }
function nS(e, t, n) { for (let o = t.directiveStart; o < t.directiveEnd; o++) {
    let r = e.data[o];
    if (n === null || !n.has(r))
        sh(0, t, r, o), sh(1, t, r, o), ch(t, o, !1);
    else {
        let i = n.get(r);
        ah(0, t, i, o), ah(1, t, i, o), ch(t, o, !0);
    }
} }
function sh(e, t, n, o) { let r = e === 0 ? n.inputs : n.outputs; for (let i in r)
    if (r.hasOwnProperty(i)) {
        let s;
        e === 0 ? s = t.inputs ??= {} : s = t.outputs ??= {}, s[i] ??= [], s[i].push(o), Gy(t, i);
    } }
function ah(e, t, n, o) { let r = e === 0 ? n.inputs : n.outputs; for (let i in r)
    if (r.hasOwnProperty(i)) {
        let s = r[i], a;
        e === 0 ? a = t.hostDirectiveInputs ??= {} : a = t.hostDirectiveOutputs ??= {}, a[s] ??= [], a[s].push(o, i), Gy(t, s);
    } }
function Gy(e, t) { t === "class" ? e.flags |= 8 : t === "style" && (e.flags |= 16); }
function ch(e, t, n) { let { attrs: o, inputs: r, hostDirectiveInputs: i } = e; if (o === null || !n && r === null || n && i === null || $u(e)) {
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
function oS(e, t, n, o, r) { e.data[o] = r; let i = r.factory || (r.factory = Zr(r.type, !0)), s = new Wt(i, ve(r), lo, null); e.blueprint[o] = s, n[o] = s, rS(e, t, o, Cr(e, n, r.hostVars, P), r); }
function rS(e, t, n, o, r) { let i = r.hostBindings; if (i) {
    let s = e.hostBindingOpCodes;
    s === null && (s = e.hostBindingOpCodes = []);
    let a = ~t.index;
    iS(s) != a && s.push(a), s.push(n, o, i);
} }
function iS(e) { let t = e.length; for (; t > 0;) {
    let n = e[--t];
    if (typeof n == "number" && n < 0)
        return n;
} return 0; }
function sS(e, t, n) { if (n) {
    if (t.exportAs)
        for (let o = 0; o < t.exportAs.length; o++)
            n[t.exportAs[o]] = e;
    ve(t) && (n[""] = e);
} }
function aS(e, t, n) { e.flags |= 1, e.directiveStart = t, e.directiveEnd = t + n, e.providerIndexes = t; }
function hd(e, t, n, o, r, i, s, a) { let c = t[y], l = c.consts, u = le(l, s), d = on(c, e, n, o, u); return i && $y(c, t, d, le(l, a), r), d.mergedAttrs = Pn(d.mergedAttrs, d.attrs), d.attrs !== null && ts(d, d.attrs, !1), d.mergedAttrs !== null && ts(d, d.mergedAttrs, !0), c.queries !== null && c.queries.elementStart(c, d), d; }
function gd(e, t) { Xh(e, t), tc(t) && e.queries.elementEnd(t); }
function qy(e, t, n, o, r, i) { let s = t.consts, a = le(s, r), c = on(t, e, n, o, a); if (c.mergedAttrs = Pn(c.mergedAttrs, c.attrs), i != null) {
    let l = le(s, i);
    c.localNames = [];
    for (let u = 0; u < l.length; u += 2)
        c.localNames.push(l[u], -1);
} return c.attrs !== null && ts(c, c.attrs, !1), c.mergedAttrs !== null && ts(c, c.mergedAttrs, !0), t.queries !== null && t.queries.elementStart(t, c), c; }
function rr(e) { return na(e) ? Array.isArray(e) || !(e instanceof Map) && Symbol.iterator in e : !1; }
function cS(e, t, n) { let o = e[Symbol.iterator](), r = t[Symbol.iterator](); for (;;) {
    let i = o.next(), s = r.next();
    if (i.done && s.done)
        return !0;
    if (i.done || s.done || !n(i.value, s.value))
        return !1;
} }
function Wy(e, t) { if (Array.isArray(e))
    for (let n = 0; n < e.length; n++)
        t(e[n]);
else {
    let n = e[Symbol.iterator](), o;
    for (; !(o = n.next()).done;)
        t(o.value);
} }
function na(e) { return e !== null && (typeof e == "function" || typeof e == "object"); }
function zy(e, t) { let n = rr(e), o = rr(t); return n && o ? cS(e, t, zy) : !n && (e && (typeof e == "object" || typeof e == "function")) && !o && (t && (typeof t == "object" || typeof t == "function")) ? !0 : Object.is(e, t); }
function Qe(e, t, n) { return e[t] = n; }
function wr(e, t) { return e[t]; }
function $(e, t, n) { if (n === P)
    return !1; let o = e[t]; return Object.is(o, n) ? !1 : (e[t] = n, !0); }
function Yt(e, t, n, o) { let r = $(e, t, n); return $(e, t + 1, o) || r; }
function oa(e, t, n, o, r) { let i = Yt(e, t, n, o); return $(e, t + 2, r) || i; }
function Ae(e, t, n, o, r, i) { let s = Yt(e, t, n, o); return Yt(e, t + 2, r, i) || s; }
function Vo(e, t, n) { return function o(r) { let i = ye(e) ? de(e.index, t) : t; Mr(i, 5); let s = t[F], a = lh(t, s, n, r), c = o.__ngNextListenerFn__; for (; c;)
    a = lh(t, s, c, r) && a, c = c.__ngNextListenerFn__; return a; }; }
function lh(e, t, n, o) { let r = bp(null); try {
    return x(6, t, n), n(o) !== !1;
}
catch (i) {
    return ad(e, i), !1;
}
finally {
    x(7, t, n), bp(r);
} }
function Qy(e, t, n, o, r, i, s, a) { let c = pn(e), l = !1, u = null; if (!o && c && (u = uS(t, n, i, e.index)), u !== null) {
    let d = u.__ngLastListenerFn__ || u;
    d.__ngNextListenerFn__ = s, u.__ngLastListenerFn__ = s, l = !0;
}
else {
    let d = ee(e, n), f = o ? o(d) : d;
    qM(n, f, i, a);
    let p = r.listen(f, i, a);
    if (!lS(i)) {
        let h = o ? m => o(k(m[e.index])) : e.index;
        Zy(h, t, n, i, a, p, !1);
    }
} return l; }
function lS(e) { return e.startsWith("animation") || e.startsWith("transition"); }
function uS(e, t, n, o) { let r = e.cleanup; if (r != null)
    for (let i = 0; i < r.length - 1; i += 2) {
        let s = r[i];
        if (s === n && r[i + 1] === o) {
            let a = t[Lt], c = r[i + 2];
            return a && a.length > c ? a[c] : null;
        }
        typeof s == "string" && (i += 2);
    } return null; }
function Zy(e, t, n, o, r, i, s) { let a = t.firstCreatePass ? mp(t) : null, c = gp(n), l = c.length; c.push(r, i), a && a.push(o, e, l, (l + 1) * (s ? -1 : 1)); }
function dS(e, t, n, o, r) { let i = Vo(e, t, n), s = fS(e, t, o, r, i); }
function fS(e, t, n, o, r) { let i = null, s = null, a = null, c = !1, l = e.directiveToIndex.get(n.type); if (typeof l == "number" ? i = l : [i, s, a] = l, s !== null && a !== null && e.hostDirectiveOutputs?.hasOwnProperty(o)) {
    let u = e.hostDirectiveOutputs[o];
    for (let d = 0; d < u.length; d += 2) {
        let f = u[d];
        if (f >= s && f <= a)
            c = !0, ns(e, t, f, u[d + 1], o, r);
        else if (f > a)
            break;
    }
} return n.outputs.hasOwnProperty(o) && (c = !0, ns(e, t, i, o, o, r)), c; }
function ns(e, t, n, o, r, i) { let s = t[n], a = t[y], l = a.data[n].outputs[o], d = s[l].subscribe(i); Zy(e.index, a, t, r, i, d, !0); }
var St = Symbol("BINDING"), pS = { kind: "input", requiredVars: 1 }, hS = { kind: "output", requiredVars: 0 };
function gS(e, t, n) { let o = g(), r = pe(); if ($(o, r, n)) {
    let i = o[y], s = Te(), a = de(s.index, o);
    Mr(a, 1);
    let c = i.directiveRegistry[e], l = F_(s, i, o, c, t, n);
} }
function Yy(e, t) { let n = { [St]: pS, update: () => gS(n.targetIdx, e, t()) }; return n; }
function Ky(e, t) { let n = { [St]: hS, create: () => { let o = g(), r = M(), s = o[y].directiveRegistry[n.targetIdx]; dS(r, o, t, s, e); } }; return n; }
function mS(e, t) { let n = Yy(e, t), o = Ky(e + "Change", i => t.set(i)); return { [St]: { kind: "twoWay", requiredVars: n[St].requiredVars + o[St].requiredVars }, set targetIdx(i) { n.targetIdx = i, o.targetIdx = i; }, create: o.create, update: n.update }; }
var os = class extends _r {
    ngModule;
    constructor(t) { super(), this.ngModule = t; }
    resolveComponentFactory(t) { let n = q(t); return new At(n, this.ngModule); }
};
function yS(e) { return Object.keys(e).map(t => { let [n, o, r] = e[t], i = { propName: n, templateName: t, isSignal: (o & Ps.SignalBased) !== 0 }; return r && (i.transform = r), i; }); }
function vS(e) { return Object.keys(e).map(t => ({ propName: e[t], templateName: t })); }
function ES(e, t, n) { let o = t instanceof Et ? t : t?.injector; return o && e.getStandaloneInjector !== null && (o = e.getStandaloneInjector(o) || o), o ? new An(n, o) : n; }
function IS(e) { let t = e.get(or, null); if (t === null)
    throw new _(407, !1); let n = e.get(By, null), o = e.get(et, null); return { rendererFactory: t, sanitizer: n, changeDetectionScheduler: o, ngReflect: !1 }; }
function DS(e, t) { let n = Jy(e); return Os(t, n, n === "svg" ? oc : n === "math" ? cp : null); }
function CS(e) { if (e?.toLowerCase() === "script")
    throw new _(905, !1); }
function Jy(e) { return (e.selectors[0][0] || "div").toLowerCase(); }
var At = class extends ta {
    componentDef;
    ngModule;
    selector;
    componentType;
    ngContentSelectors;
    isBoundToModule;
    cachedInputs = null;
    cachedOutputs = null;
    get inputs() { return this.cachedInputs ??= yS(this.componentDef.inputs), this.cachedInputs; }
    get outputs() { return this.cachedOutputs ??= vS(this.componentDef.outputs), this.cachedOutputs; }
    constructor(t, n) { super(), this.componentDef = t, this.ngModule = n, this.componentType = t.type, this.selector = n_(t.selectors), this.ngContentSelectors = t.ngContentSelectors ?? [], this.isBoundToModule = !!n; }
    create(t, n, o, r, i, s) { x(22); let a = O(null); try {
        let c = this.componentDef, l = TS(o, c, s, i), u = ES(c, r || this.ngModule, t), d = IS(u), f = d.rendererFactory.createRenderer(null, c), p = o ? S_(f, o, c.encapsulation, u) : DS(c, f);
        CS(p?.tagName);
        let h = s?.some(uh) || i?.some(I => typeof I != "function" && I.bindings.some(uh)), m = xs(null, l, null, 512 | qu(c), null, null, d, f, u, null, qg(p, u, !0));
        m[E] = p, ui(m);
        let v = null;
        try {
            let I = hd(E, m, 2, "#host", () => l.directiveRegistry, !0, 0);
            Im(f, p, I), be(p, m), Us(l, m, I), Ou(l, I, m), gd(l, I), n !== void 0 && NS(I, this.ngContentSelectors, n), v = de(I.index, m), m[F] = v[F], zs(l, m, null);
        }
        catch (I) {
            throw v !== null && ll(v), ll(m), I;
        }
        finally {
            x(23), di();
        }
        return new rs(this.componentType, m, !!h);
    }
    finally {
        O(a);
    } }
};
function TS(e, t, n, o) { let r = e ? ["ng-version", "20.3.34"] : o_(t.selectors[0]), i = null, s = null, a = 0; if (n)
    for (let u of n)
        a += u[St].requiredVars, u.create && (u.targetIdx = 0, (i ??= []).push(u)), u.update && (u.targetIdx = 0, (s ??= []).push(u)); if (o)
    for (let u = 0; u < o.length; u++) {
        let d = o[u];
        if (typeof d != "function")
            for (let f of d.bindings) {
                a += f[St].requiredVars;
                let p = u + 1;
                f.create && (f.targetIdx = p, (i ??= []).push(f)), f.update && (f.targetIdx = p, (s ??= []).push(f));
            }
    } let c = [t]; if (o)
    for (let u of o) {
        let d = typeof u == "function" ? u : u.type, f = we(d);
        c.push(f);
    } return Gu(0, null, MS(i, s), 1, a, c, null, null, null, [r], null); }
function MS(e, t) { return !e && !t ? null : n => { if (n & 1 && e)
    for (let o of e)
        o.create(); if (n & 2 && t)
    for (let o of t)
        o.update(); }; }
function uh(e) { let t = e[St].kind; return t === "input" || t === "twoWay"; }
var rs = class extends Vy {
    _rootLView;
    _hasInputBindings;
    instance;
    hostView;
    changeDetectorRef;
    componentType;
    location;
    previousInputValues = null;
    _tNode;
    constructor(t, n, o) { super(), this._rootLView = n, this._hasInputBindings = o, this._tNode = Ct(n[y], E), this.location = Zn(this._tNode, n), this.instance = de(this._tNode.index, n)[F], this.hostView = this.changeDetectorRef = new bt(n, void 0), this.componentType = t; }
    setInput(t, n) { this._hasInputBindings; let o = this._tNode; if (this.previousInputValues ??= new Map, this.previousInputValues.has(t) && Object.is(this.previousInputValues.get(t), n))
        return; let r = this._rootLView, i = Ws(o, r[y], r, t, n); this.previousInputValues.set(t, n); let s = de(o.index, r); Mr(s, 1); }
    get injector() { return new wt(this._tNode, this._rootLView); }
    destroy() { this.hostView.destroy(); }
    onDestroy(t) { this.hostView.onDestroy(t); }
};
function NS(e, t, n) { let o = e.projection = []; for (let r = 0; r < t.length; r++) {
    let i = n[r];
    o.push(i != null && i.length ? Array.from(i) : null);
} }
var ra = (() => { class e {
    static __NG_ELEMENT_ID__ = _S;
} return e; })();
function _S() { let e = M(); return ev(e, g()); }
var wS = ra, Xy = class extends wS {
    _lContainer;
    _hostTNode;
    _hostLView;
    constructor(t, n, o) { super(), this._lContainer = t, this._hostTNode = n, this._hostLView = o; }
    get element() { return Zn(this._hostTNode, this._hostLView); }
    get injector() { return new wt(this._hostTNode, this._hostLView); }
    get parentInjector() { let t = pu(this._hostTNode, this._hostLView); if (og(t)) {
        let n = Vi(t, this._hostLView), o = ji(t), r = n[y].data[o + 8];
        return new wt(r, n);
    }
    else
        return new wt(null, this._hostLView); }
    clear() { for (; this.length > 0;)
        this.remove(this.length - 1); }
    get(t) { let n = dh(this._lContainer); return n !== null && n[t] || null; }
    get length() { return this._lContainer.length - H; }
    createEmbeddedView(t, n, o) { let r, i; typeof o == "number" ? r = o : o != null && (r = o.index, i = o.injector); let s = nr(this._lContainer, t.ssrId), a = t.createEmbeddedViewImpl(n || {}, i, s); return this.insertImpl(a, r, Zt(this._hostTNode, s)), a; }
    createComponent(t, n, o, r, i, s, a) { let c = t && !Lo(t), l; if (c)
        l = n;
    else {
        let v = n || {};
        l = v.index, o = v.injector, r = v.projectableNodes, i = v.environmentInjector || v.ngModuleRef, s = v.directives, a = v.bindings;
    } let u = c ? t : new At(q(t)), d = o || this.parentInjector; if (!i && u.ngModule == null) {
        let I = (c ? d : this.parentInjector).get(Et, null);
        I && (i = I);
    } let f = q(u.componentType ?? {}), p = nr(this._lContainer, f?.id ?? null), h = p?.firstChild ?? null, m = u.create(d, r, h, i, s, a); return this.insertImpl(m.hostView, l, Zt(this._hostTNode, p)), m; }
    insert(t, n) { return this.insertImpl(t, n, !0); }
    insertImpl(t, n, o) { let r = t._lView; if (pp(r)) {
        let a = this.indexOf(t);
        if (a !== -1)
            this.detach(a);
        else {
            let c = r[z], l = new Xy(c, c[ce], c[z]);
            l.detach(l.indexOf(t));
        }
    } let i = this._adjustIndex(n), s = this._lContainer; return ao(s, r, i, o), t.attachToViewContainerRef(), Qa(zc(s), i, t), t; }
    move(t, n) { return this.insert(t, n); }
    indexOf(t) { let n = dh(this._lContainer); return n !== null ? n.indexOf(t) : -1; }
    remove(t) { let n = this._adjustIndex(t, -1), o = er(this._lContainer, n); o && (Io(zc(this._lContainer), n), Tr(o[y], o)); }
    detach(t) { let n = this._adjustIndex(t, -1), o = er(this._lContainer, n); return o && Io(zc(this._lContainer), n) != null ? new bt(o) : null; }
    _adjustIndex(t, n = 0) { return t ?? this.length + n; }
};
function dh(e) { return e[wo]; }
function zc(e) { return e[wo] || (e[wo] = []); }
function ev(e, t) { let n, o = t[e.index]; return X(o) ? n = o : (n = fy(o, t, null, e), t[e.index] = n, Wu(t, n)), tv(n, t, e, o), new Xy(n, e, t); }
function SS(e, t) { let n = e[T], o = n.createComment(""), r = ee(t, e), i = n.parentNode(r); return zt(n, i, o, n.nextSibling(r), !1), o; }
var tv = ov, md = () => !1;
function nv(e, t, n) { return md(e, t, n); }
function ov(e, t, n, o) { if (e[xe])
    return; let r; n.type & 8 ? r = k(o) : r = SS(t, n), e[xe] = r; }
function bS(e, t, n) { if (e[xe] && e[Ce])
    return !0; let o = n[re], r = t.index - E; if (!o || Kn(t) || bs(o, r))
    return !1; let s = pl(o, r), a = o.data[Jn]?.[r], [c, l] = qw(s, a); return e[xe] = c, e[Ce] = l, !0; }
function AS(e, t, n, o) { md(e, n, t) || ov(e, t, n, o); }
function rv() { tv = AS, md = bS; }
var Ll = class e {
    queryList;
    matches = null;
    constructor(t) { this.queryList = t; }
    clone() { return new e(this.queryList); }
    setDirty() { this.queryList.setDirty(); }
}, Fl = class e {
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
        vd(t, n).matches !== null && this.queries[n].setDirty(); }
}, is = class {
    flags;
    read;
    predicate;
    constructor(t, n, o = null) { this.flags = n, this.read = o, typeof t == "string" ? this.predicate = PS(t) : this.predicate = t; }
}, Hl = class e {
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
}, jl = class e {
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
            this.matchTNodeWithReadOption(t, n, RS(n, i)), this.matchTNodeWithReadOption(t, n, bi(n, t, i, !1, !1));
        }
    else
        o === tr ? n.type & 4 && this.matchTNodeWithReadOption(t, n, -1) : this.matchTNodeWithReadOption(t, n, bi(n, t, o, !1, !1)); }
    matchTNodeWithReadOption(t, n, o) { if (o !== null) {
        let r = this.metadata.read;
        if (r !== null)
            if (r === fr || r === ra || r === tr && n.type & 4)
                this.addMatch(n.index, -2);
            else {
                let i = bi(n, t, r, !1, !1);
                i !== null && this.addMatch(n.index, i);
            }
        else
            this.addMatch(n.index, o);
    } }
    addMatch(t, n) { this.matches === null ? this.matches = [t, n] : this.matches.push(t, n); }
};
function RS(e, t) { let n = e.localNames; if (n !== null) {
    for (let o = 0; o < n.length; o += 2)
        if (n[o] === t)
            return n[o + 1];
} return null; }
function OS(e, t) { return e.type & 11 ? Zn(e, t) : e.type & 4 ? Zs(e, t) : null; }
function kS(e, t, n, o) { return n === -1 ? OS(t, e) : n === -2 ? xS(e, t, o) : Zo(e, e[y], n, t); }
function xS(e, t, n) { if (n === fr)
    return Zn(t, e); if (n === tr)
    return Zs(t, e); if (n === ra)
    return ev(t, e); }
function iv(e, t, n, o) { let r = t[Ve].queries[o]; if (r.matches === null) {
    let i = e.data, s = n.matches, a = [];
    for (let c = 0; s !== null && c < s.length; c += 2) {
        let l = s[c];
        if (l < 0)
            a.push(null);
        else {
            let u = i[l];
            a.push(kS(t, u, s[c + 1], n.metadata.read));
        }
    }
    r.matches = a;
} return r.matches; }
function Vl(e, t, n, o) { let r = e.queries.getByIndex(n), i = r.matches; if (i !== null) {
    let s = iv(e, t, r, n);
    for (let a = 0; a < i.length; a += 2) {
        let c = i[a];
        if (c > 0)
            o.push(s[a / 2]);
        else {
            let l = i[a + 1], u = t[-c];
            for (let d = H; d < u.length; d++) {
                let f = u[d];
                f[Je] === f[z] && Vl(f[y], f, l, o);
            }
            if (u[Ht] !== null) {
                let d = u[Ht];
                for (let f = 0; f < d.length; f++) {
                    let p = d[f];
                    Vl(p[y], p, l, o);
                }
            }
        }
    }
} return o; }
function yd(e, t) { return e[Ve].queries[t].queryList; }
function sv(e, t, n) { let o = new $i((n & 4) === 4); return yp(e, t, o, o.destroy), (t[Ve] ??= new Fl).queries.push(new Ll(o)) - 1; }
function av(e, t, n) { let o = w(); return o.firstCreatePass && (lv(o, new is(e, t, n), -1), (t & 2) === 2 && (o.staticViewQueries = !0)), sv(o, g(), t); }
function cv(e, t, n, o) { let r = w(); if (r.firstCreatePass) {
    let i = M();
    lv(r, new is(t, n, o), i.index), LS(r, e), (n & 2) === 2 && (r.staticContentQueries = !0);
} return sv(r, g(), n); }
function PS(e) { return e.split(",").map(t => t.trim()); }
function lv(e, t, n) { e.queries === null && (e.queries = new Hl), e.queries.track(new jl(t, n)); }
function LS(e, t) { let n = e.contentQueries || (e.contentQueries = []), o = n.length ? n[n.length - 1] : -1; t !== o && n.push(e.queries.length - 1, t); }
function vd(e, t) { return e.queries.getByIndex(t); }
function uv(e, t) { let n = e[y], o = vd(n, t); return o.crossesNgTemplate ? Vl(n, e, t, []) : iv(n, e, o, t); }
function Ed(e, t, n) { let o, r = Zf(() => { o._dirtyCounter(); let i = FS(o, e); if (t && i === void 0)
    throw new _(-951, !1); return i; }); return o = r[mt], o._dirtyCounter = Sc(0), o._flatValue = void 0, r; }
function Id(e) { return Ed(!0, !1, e); }
function Dd(e) { return Ed(!0, !0, e); }
function Cd(e) { return Ed(!1, !1, e); }
function dv(e, t) { let n = e[mt]; n._lView = g(), n._queryIndex = t, n._queryList = yd(n._lView, t), n._queryList.onDirty(() => n._dirtyCounter.update(o => o + 1)); }
function FS(e, t) { let n = e._lView, o = e._queryIndex; if (n === void 0 || o === void 0 || n[b] & 4)
    return t ? void 0 : L; let r = yd(n, o), i = uv(n, o); return r.reset(i, gg), t ? r.first : r._changesDetected || e._flatValue === void 0 ? e._flatValue = r.toArray() : e._flatValue; }
function fv(e) { let t = [], n = new Map; function o(r) { let i = n.get(r); if (!i) {
    let s = e(r);
    n.set(r, i = s.then(a => BS(r, a)));
} return i; } return jn.forEach((r, i) => { let s = []; r.templateUrl && s.push(o(r.templateUrl).then(l => { r.template = l; })); let a = typeof r.styles == "string" ? [r.styles] : r.styles || []; if (r.styles = a, r.styleUrl && r.styleUrls?.length)
    throw new Error("@Component cannot define both `styleUrl` and `styleUrls`. Use `styleUrl` if the component has one stylesheet, or `styleUrls` if it has multiple"); if (r.styleUrls?.length) {
    let l = r.styles.length, u = r.styleUrls;
    r.styleUrls.forEach((d, f) => { a.push(""), s.push(o(d).then(p => { a[l + f] = p, u.splice(u.indexOf(d), 1), u.length == 0 && (r.styleUrls = void 0); })); });
}
else
    r.styleUrl && s.push(o(r.styleUrl).then(l => { a.push(l), r.styleUrl = void 0; })); let c = Promise.all(s).then(() => US(i)); t.push(c); }), hv(), Promise.all(t).then(() => { }); }
var jn = new Map, ir = new Set;
function HS(e, t) { pv(t) && (jn.set(e, t), ir.add(e)); }
function jS(e) { return ir.has(e); }
function pv(e) { return !!(e.templateUrl && !e.hasOwnProperty("template") || e.styleUrls && e.styleUrls.length || e.styleUrl); }
function hv() { let e = jn; return jn = new Map, e; }
function VS(e) { ir.clear(), e.forEach((t, n) => ir.add(n)), jn = e; }
function gv() { return jn.size === 0; }
function BS(e, t) { return typeof t == "string" ? t : t.status !== void 0 && t.status !== 200 ? Promise.reject(new _(918, !1)) : t.text(); }
function US(e) { ir.delete(e); }
var Bl = new Map, mv = !0;
function $S(e, t, n) { if (t && t !== n && mv)
    throw new Error(`Duplicate module registered for ${e} - ${an(t)} vs ${an(t.name)}`); }
function Td(e, t) { let n = Bl.get(t) || null; $S(t, n, e), Bl.set(t, e); }
function Md(e) { return Bl.get(e); }
function GS(e) { mv = !e; }
var Vn = class {
}, yv = class {
};
function vv(e, t) { return new Bn(e, t ?? null, []); }
var qS = vv, Bn = class extends Vn {
    ngModuleType;
    _parent;
    _bootstrapComponents = [];
    _r3Injector;
    instance;
    destroyCbs = [];
    componentFactoryResolver = new os(this);
    constructor(t, n, o, r = !0) { super(), this.ngModuleType = t, this._parent = n; let i = un(t); this._bootstrapComponents = Mn(i.bootstrap), this._r3Injector = _p(t, n, [{ provide: Vn, useValue: this }, { provide: _r, useValue: this.componentFactoryResolver }, ...o], an(t), new Set(["environment"])), r && this.resolveInjectorInitializers(); }
    resolveInjectorInitializers() { this._r3Injector.resolveInjectorInitializers(), this.instance = this._r3Injector.get(this.ngModuleType); }
    get injector() { return this._r3Injector; }
    destroy() { let t = this._r3Injector; !t.destroyed && t.destroy(), this.destroyCbs.forEach(n => n()), this.destroyCbs = null; }
    onDestroy(t) { this.destroyCbs.push(t); }
}, Un = class extends yv {
    moduleType;
    constructor(t) { super(), this.moduleType = t; }
    create(t) { return new Bn(this.moduleType, t, []); }
};
function Ev(e, t, n) { return new Bn(e, t, n, !1); }
var sr = class extends Vn {
    injector;
    componentFactoryResolver = new os(this);
    instance = null;
    constructor(t) { super(); let n = new Ka([...t.providers, { provide: Vn, useValue: this }, { provide: _r, useValue: this.componentFactoryResolver }], t.parent || ei(), t.debugName, new Set(["environment"])); this.injector = n, t.runEnvironmentInitializers && n.resolveInjectorInitializers(); }
    destroy() { this.injector.destroy(); }
    onDestroy(t) { this.injector.onDestroy(t); }
};
function Nd(e, t, n = null) { return new sr({ providers: e, parent: t, debugName: n, runEnvironmentInitializers: !0 }).injector; }
var WS = (() => { class e {
    _injector;
    cachedInjectors = new Map;
    constructor(n) { this._injector = n; }
    getOrCreateStandaloneInjector(n) { if (!n.standalone)
        return null; if (!this.cachedInjectors.has(n)) {
        let o = Ya(!1, n.type), r = o.length > 0 ? Nd([o], this._injector, `Standalone[${n.type.name}]`) : null;
        this.cachedInjectors.set(n, r);
    } return this.cachedInjectors.get(n); }
    ngOnDestroy() { try {
        for (let n of this.cachedInjectors.values())
            n !== null && n.destroy();
    }
    finally {
        this.cachedInjectors.clear();
    } }
    static \u0275prov = B({ token: e, providedIn: "environment", factory: () => new e(Oe(Et)) });
} return e; })();
function Iv(e) { return ze(() => { let t = Mv(e), n = He(W({}, t), { decls: e.decls, vars: e.vars, template: e.template, consts: e.consts || null, ngContentSelectors: e.ngContentSelectors, onPush: e.changeDetection === vs.OnPush, directiveDefs: null, pipeDefs: null, dependencies: t.standalone && e.dependencies || null, getStandaloneInjector: t.standalone ? r => r.get(WS).getOrCreateStandaloneInjector(n) : null, getExternalStyles: null, signals: e.signals ?? !1, data: e.data || {}, encapsulation: e.encapsulation || it.Emulated, styles: e.styles || L, _: null, schemas: e.schemas || null, tView: null, id: "" }); t.standalone && K("NgStandalone"), Nv(n); let o = e.dependencies; return n.directiveDefs = ss(o, Dv), n.pipeDefs = ss(o, je), n.id = YS(n), n; }); }
function Dv(e) { return q(e) || we(e); }
function _d(e) { return ze(() => ({ type: e.type, bootstrap: e.bootstrap || L, declarations: e.declarations || L, imports: e.imports || L, exports: e.exports || L, transitiveCompileScopes: null, schemas: e.schemas || null, id: e.id || null })); }
function zS(e, t) { if (e == null)
    return _e; let n = {}; for (let o in e)
    if (e.hasOwnProperty(o)) {
        let r = e[o], i, s, a, c;
        Array.isArray(r) ? (a = r[0], i = r[1], s = r[2] ?? i, c = r[3] || null) : (i = r, s = r, a = Ps.None, c = null), n[i] = [o, a, c], t[i] = s;
    } return n; }
function QS(e) { if (e == null)
    return _e; let t = {}; for (let n in e)
    e.hasOwnProperty(n) && (t[e[n]] = n); return t; }
function Cv(e) { return ze(() => { let t = Mv(e); return Nv(t), t; }); }
function Tv(e) { return { type: e.type, name: e.name, factory: null, pure: e.pure !== !1, standalone: e.standalone ?? !0, onDestroy: e.type.prototype.ngOnDestroy || null }; }
function Mv(e) { let t = {}; return { type: e.type, providersResolver: null, factory: null, hostBindings: e.hostBindings || null, hostVars: e.hostVars || 0, hostAttrs: e.hostAttrs || null, contentQueries: e.contentQueries || null, declaredInputs: t, inputConfig: e.inputs || _e, exportAs: e.exportAs || null, standalone: e.standalone ?? !0, signals: e.signals === !0, selectors: e.selectors || L, viewQuery: e.viewQuery || null, features: e.features || null, setInput: null, resolveHostDirectives: null, hostDirectives: null, inputs: zS(e.inputs, t), outputs: QS(e.outputs), debugInfo: null }; }
function Nv(e) { e.features?.forEach(t => t(e)); }
function ss(e, t) { return e ? () => { let n = typeof e == "function" ? e() : e, o = []; for (let r of n) {
    let i = t(r);
    i !== null && o.push(i);
} return o; } : null; }
var ZS = new Map;
function YS(e) { let t = 0, n = typeof e.consts == "function" ? "" : e.consts, o = [e.selectors, e.ngContentSelectors, e.hostVars, e.hostAttrs, n, e.vars, e.decls, e.encapsulation, e.standalone, e.signals, e.exportAs, JSON.stringify(e.inputs), JSON.stringify(e.outputs), Object.getOwnPropertyNames(e.type.prototype), !!e.contentQueries, !!e.viewQuery]; for (let i of o.join("|"))
    t = Math.imul(31, t) + i.charCodeAt(0) << 0; return t += 2147483648, "c" + t; }
function _v(e) { return Object.getPrototypeOf(e.prototype).constructor; }
function wd(e) { let t = _v(e.type), n = !0, o = [e]; for (; t;) {
    let r;
    if (ve(e))
        r = t.\u0275cmp || t.\u0275dir;
    else {
        if (t.\u0275cmp)
            throw new _(903, !1);
        r = t.\u0275dir;
    }
    if (r) {
        if (n) {
            o.push(r);
            let s = e;
            s.inputs = Qc(e.inputs), s.declaredInputs = Qc(e.declaredInputs), s.outputs = Qc(e.outputs);
            let a = r.hostBindings;
            a && tb(e, a);
            let c = r.viewQuery, l = r.contentQueries;
            if (c && XS(e, c), l && eb(e, l), KS(e, r), Jf(e.outputs, r.outputs), ve(r) && r.data.animation) {
                let u = e.data;
                u.animation = (u.animation || []).concat(r.data.animation);
            }
        }
        let i = r.features;
        if (i)
            for (let s = 0; s < i.length; s++) {
                let a = i[s];
                a && a.ngInherit && a(e), a === wd && (n = !1);
            }
    }
    t = Object.getPrototypeOf(t);
} JS(o); }
function KS(e, t) { for (let n in t.inputs) {
    if (!t.inputs.hasOwnProperty(n) || e.inputs.hasOwnProperty(n))
        continue;
    let o = t.inputs[n];
    o !== void 0 && (e.inputs[n] = o, e.declaredInputs[n] = t.declaredInputs[n]);
} }
function JS(e) { let t = 0, n = null; for (let o = e.length - 1; o >= 0; o--) {
    let r = e[o];
    r.hostVars = t += r.hostVars, r.hostAttrs = Pn(r.hostAttrs, n = Pn(n, r.hostAttrs));
} }
function Qc(e) { return e === _e ? {} : e === L ? [] : e; }
function XS(e, t) { let n = e.viewQuery; n ? e.viewQuery = (o, r) => { t(o, r), n(o, r); } : e.viewQuery = t; }
function eb(e, t) { let n = e.contentQueries; n ? e.contentQueries = (o, r, i) => { t(o, r, i), n(o, r, i); } : e.contentQueries = t; }
function tb(e, t) { let n = e.hostBindings; n ? e.hostBindings = (o, r) => { t(o, r), n(o, r); } : e.hostBindings = t; }
var nb = ["providersResolver"], ob = ["template", "decls", "consts", "vars", "onPush", "ngContentSelectors", "styles", "encapsulation", "schemas"];
function wv(e) { let t = _v(e.type), n; ve(e) ? n = t.\u0275cmp : n = t.\u0275dir; let o = e; for (let r of nb)
    o[r] = n[r]; if (ve(n))
    for (let r of ob)
        o[r] = n[r]; }
function Sv(e) { let t = n => { let o = Array.isArray(e); n.hostDirectives === null ? (n.resolveHostDirectives = rb, n.hostDirectives = o ? e.map(Ul) : [e]) : o ? n.hostDirectives.unshift(...e.map(Ul)) : n.hostDirectives.unshift(e); }; return t.ngInherit = !0, t; }
function rb(e) { let t = [], n = !1, o = null, r = null; for (let i = 0; i < e.length; i++) {
    let s = e[i];
    if (s.hostDirectives !== null) {
        let a = t.length;
        o ??= new Map, r ??= new Map, bv(s, t, o), r.set(s, [a, t.length - 1]);
    }
    i === 0 && ve(s) && (n = !0, t.push(s));
} for (let i = n ? 1 : 0; i < e.length; i++)
    t.push(e[i]); return [t, o, r]; }
function bv(e, t, n) { if (e.hostDirectives !== null)
    for (let o of e.hostDirectives)
        if (typeof o == "function") {
            let r = o();
            for (let i of r)
                fh(Ul(i), t, n);
        }
        else
            fh(o, t, n); }
function fh(e, t, n) { let o = we(e.directive); ib(o.declaredInputs, e.inputs), bv(o, t, n), n.set(o, e), t.push(o); }
function Ul(e) { return typeof e == "function" ? { directive: G(e), inputs: _e, outputs: _e } : { directive: G(e.directive), inputs: ph(e.inputs), outputs: ph(e.outputs) }; }
function ph(e) { if (e === void 0 || e.length === 0)
    return _e; let t = {}; for (let n = 0; n < e.length; n += 2)
    t[e[n]] = e[n + 1]; return t; }
function ib(e, t) { for (let n in t)
    if (t.hasOwnProperty(n)) {
        let o = t[n], r = e[n];
        e[o] = r;
    } }
function Av(e, t, n, o, r, i, s, a) { if (n.firstCreatePass) {
    e.mergedAttrs = Pn(e.mergedAttrs, e.attrs);
    let u = e.tView = Gu(2, e, r, i, s, n.directiveRegistry, n.pipeRegistry, null, n.schemas, n.consts, null);
    n.queries !== null && (n.queries.template(n, e), u.queries = n.queries.embeddedTView(e));
} a && (e.flags |= a), Ue(e, !1); let c = Rv(n, t, e, o); ko() && nd(n, t, c, e), be(c, t); let l = fy(c, t, c, e); t[o + E] = l, Wu(t, l), nv(l, e, t); }
function sb(e, t, n, o, r, i, s, a, c, l, u) { let d = n + E, f; return t.firstCreatePass ? (f = on(t, d, 4, s || null, a || null), ai() && $y(t, e, f, le(t.consts, l), sd), Xh(t, f)) : f = t.data[d], Av(f, e, t, n, o, r, i, c), pn(f) && Us(t, e, f), l != null && io(e, f, u), f; }
function Kt(e, t, n, o, r, i, s, a, c, l, u) { let d = n + E, f; if (t.firstCreatePass) {
    if (f = on(t, d, 4, s || null, a || null), l != null) {
        let p = le(t.consts, l);
        f.localNames = [];
        for (let h = 0; h < p.length; h += 2)
            f.localNames.push(p[h], -1);
    }
}
else
    f = t.data[d]; return Av(f, e, t, n, o, r, i, c), l != null && io(e, f, u), f; }
function Sd(e, t, n, o, r, i, s, a) { let c = g(), l = w(), u = le(l.consts, i); return sb(c, l, e, t, n, o, r, u, void 0, s, a), Sd; }
function bd(e, t, n, o, r, i, s, a) { let c = g(), l = w(), u = le(l.consts, i); return Kt(c, l, e, t, n, o, r, u, void 0, s, a), bd; }
var Rv = Ov;
function Ov(e, t, n, o) { return Pe(!0), t[T].createComment(""); }
function ab(e, t, n, o) { let r = !As(t, n); Pe(r); let i = t[re]?.data[Is]?.[o] ?? null; if (i !== null && n.tView !== null && n.tView.ssrId === null && (n.tView.ssrId = i), r)
    return Ov(e, t); let s = t[re], a = Nr(s, e, t, n); Ss(s, o, a); let c = Au(s, o); return Ks(c, a); }
function kv() { Rv = ab; }
var te = (function (e) { return e[e.NOT_STARTED = 0] = "NOT_STARTED", e[e.IN_PROGRESS = 1] = "IN_PROGRESS", e[e.COMPLETE = 2] = "COMPLETE", e[e.FAILED = 3] = "FAILED", e; })(te || {}), hh = 0, cb = 1, U = (function (e) { return e[e.Placeholder = 0] = "Placeholder", e[e.Loading = 1] = "Loading", e[e.Complete = 2] = "Complete", e[e.Error = 3] = "Error", e; })(U || {}), ar = (function (e) { return e[e.Initial = -1] = "Initial", e; })(ar || {}), Rn = 0, pt = 1, Fo = 2, Ci = 3, lb = 4, ub = 5, ia = 6, db = 7, On = 8, fb = 9, Ad = (function (e) { return e[e.Manual = 0] = "Manual", e[e.Playthrough = 1] = "Playthrough", e; })(Ad || {});
function Sr(e, t, n) { let o = Pv(e); t[o] === null && (t[o] = []), t[o].push(n); }
function ki(e, t) { let n = Pv(e), o = t[n]; if (o !== null) {
    for (let r of o)
        r();
    t[n] = null;
} }
function xv(e) { ki(1, e), ki(0, e), ki(2, e); }
function Pv(e) { let t = lb; return e === 1 ? t = ub : e === 2 && (t = fb), t; }
function br(e) { return e + 1; }
function ge(e, t) { let n = e[y], o = br(t.index); return e[o]; }
function pb(e, t, n) { let o = e[y], r = br(t); e[r] = n; }
function se(e, t) { let n = br(t.index); return e.data[n]; }
function hb(e, t, n) { let o = br(t); e.data[o] = n; }
function gb(e, t, n) { let o = t[y], r = se(o, n); switch (e) {
    case U.Complete: return r.primaryTmplIndex;
    case U.Loading: return r.loadingTmplIndex;
    case U.Error: return r.errorTmplIndex;
    case U.Placeholder: return r.placeholderTmplIndex;
    default: return null;
} }
function $l(e, t) { return t === U.Placeholder ? e.placeholderBlockConfig?.[hh] ?? null : t === U.Loading ? e.loadingBlockConfig?.[hh] ?? null : null; }
function Lv(e) { return e.loadingBlockConfig?.[cb] ?? null; }
function gh(e, t) { if (!e || e.length === 0)
    return t; let n = new Set(e); for (let o of t)
    n.add(o); return e.length === n.size ? e : Array.from(n); }
function mb(e, t) { let n = t.primaryTmplIndex + E; return Ct(e, n); }
function Fv(e) { return e !== null && typeof e == "object" && typeof e.primaryTmplIndex == "number"; }
function Hv(e, t) { let n = null, o = br(t.index); return E < o && o < e.bindingStartIndex && (n = se(e, t)), !!n && Fv(n); }
function Rd(e, t, n) { let o = n.get(j); return $M(e, () => o.run(t), () => o.runOutsideAngular(() => UM())); }
function yb(e, t, n) { return n == null ? e : n >= 0 ? hp(n, e) : e[t.index][H] ?? null; }
function vb(e, t) { return jt(E + t, e); }
function uo(e, t, n, o, r, i, s) { let a = e[R], c = a.get(j), l; function u() { if (Dt(e)) {
    l.destroy();
    return;
} let d = ge(e, t), f = d[pt]; if (f !== ar.Initial && f !== U.Placeholder) {
    l.destroy();
    return;
} let p = yb(e, t, o); if (!p || (l.destroy(), Dt(p)))
    return; let h = vb(p, n), m = r(h, () => { c.run(() => { e !== p && sc(p, m), i(); }); }, a); e !== p && si(p, m), Sr(s, d, m); } l = Vm({ read: u }, { injector: a }); }
function sa(e, t) { let n = t.get(Db), o = () => n.remove(e); return n.add(e), o; }
var Eb = () => typeof requestIdleCallback < "u" ? requestIdleCallback : setTimeout, Ib = () => typeof requestIdleCallback < "u" ? cancelIdleCallback : clearTimeout, Db = (() => { class e {
    executingCallbacks = !1;
    idleId = null;
    current = new Set;
    deferred = new Set;
    ngZone = D(j);
    requestIdleCallbackFn = Eb().bind(globalThis);
    cancelIdleCallbackFn = Ib().bind(globalThis);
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
    static \u0275prov = B({ token: e, providedIn: "root", factory: () => new e });
} return e; })();
function aa(e) { return (t, n) => jv(e, t, n); }
function jv(e, t, n) { let o = n.get(Vv), r = n.get(j), i = () => o.remove(t); return o.add(e, t, r), i; }
var Vv = (() => { class e {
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
        } op(n, i, o, r); }
    removeFromQueue(n, o) { let r = -1; for (let i = 0; i < n.length; i += 2)
        if (n[i + 1] === o) {
            r = i;
            break;
        } return r > -1 && Za(n, r, 2), r; }
    scheduleTimer(n) { let o = () => { this.clearTimeout(), this.executingCallbacks = !0; let i = [...this.current], s = Date.now(); for (let c = 0; c < i.length; c += 2) {
        let l = i[c], u = i[c + 1];
        if (l <= s)
            u();
        else
            break;
    } let a = -1; for (let c = 0; c < this.current.length && this.current[c] <= s; c += 2)
        a = c + 1; if (a >= 0 && Za(this.current, 0, a + 1), this.executingCallbacks = !1, this.deferred.length > 0) {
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
    static \u0275prov = B({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), Cb = (() => { class e {
    cachedInjectors = new Map;
    getOrCreateInjector(n, o, r, i) { if (!this.cachedInjectors.has(n)) {
        let s = r.length > 0 ? Nd(r, o, i) : null;
        this.cachedInjectors.set(n, s);
    } return this.cachedInjectors.get(n); }
    ngOnDestroy() { try {
        for (let n of this.cachedInjectors.values())
            n !== null && n.destroy();
    }
    finally {
        this.cachedInjectors.clear();
    } }
    static \u0275prov = B({ token: e, providedIn: "environment", factory: () => new e });
} return e; })(), Tb = new S("DEFER_BLOCK_DEPENDENCY_INTERCEPTOR"), Bv = new S("");
function Zc(e, t, n) { return e.get(Cb).getOrCreateInjector(t, e, n, ""); }
function Mb(e, t, n) { if (e instanceof An) {
    let r = e.injector, i = e.parentInjector, s = Zc(i, t, n);
    return new An(r, s);
} let o = e.get(Et); if (o !== e) {
    let r = Zc(o, t, n);
    return new An(e, r);
} return Zc(e, t, n); }
function ot(e, t, n, o = !1) { let r = n[z], i = r[y]; if (Dt(r))
    return; let s = ge(r, t), a = s[pt], c = s[db]; if (!(c !== null && e < c) && yh(a, e) && yh(s[Rn] ?? -1, e)) {
    let l = se(i, t), d = !o && (typeof ngServerMode > "u" || !ngServerMode) && (Lv(l) !== null || $l(l, U.Loading) !== null || $l(l, U.Placeholder)) ? Gl : Uv;
    try {
        d(e, s, n, t, r);
    }
    catch (f) {
        ad(r, f);
    }
} }
function Nb(e, t) { let n = e[Ce]?.findIndex(r => r.data[mr] === t[pt]) ?? -1; return { dehydratedView: n > -1 ? e[Ce][n] : null, dehydratedViewIx: n }; }
function Uv(e, t, n, o, r) { x(20); let i = gb(e, r, o); if (i !== null) {
    t[pt] = e;
    let s = r[y], a = i + E, c = Ct(s, a), l = 0;
    cd(n, l);
    let u;
    if (e === U.Complete) {
        let h = se(s, o), m = h.providers;
        m && m.length > 0 && (u = Mb(r[R], h, m));
    }
    let { dehydratedView: d, dehydratedViewIx: f } = Nb(n, t), p = so(r, c, null, { injector: u, dehydratedView: d });
    if (ao(n, p, l, Zt(c, d)), Mr(p, 2), f > -1 && n[Ce]?.splice(f, 1), (e === U.Complete || e === U.Error) && Array.isArray(t[On])) {
        for (let h of t[On])
            h();
        t[On] = null;
    }
} x(21); }
function _b(e, t, n, o, r) { let i = Date.now(), s = r[y], a = se(s, o); if (t[Fo] === null || t[Fo] <= i) {
    t[Fo] = null;
    let c = Lv(a), l = t[Ci] !== null;
    if (e === U.Loading && c !== null && !l) {
        t[Rn] = e;
        let u = mh(c, t, o, n, r);
        t[Ci] = u;
    }
    else {
        e > U.Loading && l && (t[Ci](), t[Ci] = null, t[Rn] = null), Uv(e, t, n, o, r);
        let u = $l(a, e);
        u !== null && (t[Fo] = i + u, mh(u, t, o, n, r));
    }
}
else
    t[Rn] = e; }
function mh(e, t, n, o, r) { return jv(e, () => { let s = t[Rn]; t[Fo] = null, t[Rn] = null, s !== null && ot(s, n, o); }, r[R]); }
function yh(e, t) { return e < t; }
function fo(e, t) { let n = e[t.index]; ot(U.Placeholder, t, n); }
function vh(e, t, n) { e.loadingPromise.then(() => { e.loadingState === te.COMPLETE ? ot(U.Complete, t, n) : e.loadingState === te.FAILED && ot(U.Error, t, n); }); }
var Gl = null;
function $v(e, t, n, o) { let r = e.consts; n != null && (t.placeholderBlockConfig = le(r, n)), o != null && (t.loadingBlockConfig = le(r, o)), Gl === null && (Gl = _b); }
var xi = "__ngAsyncComponentMetadataFn__";
function wb(e) { return e[xi] ?? null; }
function Gv(e, t, n) { let o = e; return o[xi] = () => Promise.all(t()).then(r => (n(...r), o[xi] = null, r)), o[xi]; }
function Od(e, t, n, o) { return ze(() => { let r = e; t !== null && (r.hasOwnProperty("decorators") && r.decorators !== void 0 ? r.decorators.push(...t) : r.decorators = t), n !== null && (r.ctorParameters = n), o !== null && (r.hasOwnProperty("propDecorators") && r.propDecorators !== void 0 ? r.propDecorators = W(W({}, r.propDecorators), o) : r.propDecorators = o); }); }
var Sb = (() => { class e {
    log(n) { console.log(n); }
    warn(n) { console.warn(n); }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = B({ token: e, factory: e.\u0275fac, providedIn: "platform" });
} return e; })();
function Pi(e, t) { let n = e[y]; for (let o = E; o < n.bindingStartIndex; o++)
    if (X(e[o])) {
        let r = e[o];
        if (!(o === n.bindingStartIndex - 1)) {
            let s = n.data[o], a = se(n, s);
            if (Fv(a)) {
                t.push({ lContainer: r, lView: e, tNode: s, tDetails: a });
                continue;
            }
        }
        J(r[V]) && Pi(r[V], t);
        for (let s = H; s < r.length; s++)
            Pi(r[s], t);
    }
    else
        J(e[o]) && Pi(e[o], t); }
function bb() { return K("Chrome DevTools profiling"), () => { }; }
function Ab(e) { let t = ct(), n = e.get(lt), o = bg(t, n), r = {}; for (let [i, s] of Object.entries(o))
    WM(i) || (r[i] = s); return r; }
var Eh = "ng";
function Rb(e, t) { Ob(e, t); }
function Ob(e, t) { if (typeof COMPILED > "u" || !COMPILED) {
    let n = Ie;
    n[Eh] ??= {}, n[Eh][e] = t;
} }
var qv = new S(""), Wv = new S(""), kb = (() => { class e {
    _ngZone;
    registry;
    _isZoneStable = !0;
    _callbacks = [];
    _taskTrackingZone = null;
    _destroyRef;
    constructor(n, o, r) { this._ngZone = n, this.registry = o, Ja() && (this._destroyRef = D(gn, { optional: !0 }) ?? void 0), kd || (Qv(r), r.addToWindow(o)), this._watchAngularEvents(), n.run(() => { this._taskTrackingZone = typeof Zone > "u" ? null : Zone.current.get("TaskTrackingZone"); }); }
    _watchAngularEvents() { let n = this._ngZone.onUnstable.subscribe({ next: () => { this._isZoneStable = !1; } }), o = this._ngZone.runOutsideAngular(() => this._ngZone.onStable.subscribe({ next: () => { j.assertNotInAngularZone(), queueMicrotask(() => { this._isZoneStable = !0, this._runCallbacksIfReady(); }); } })); this._destroyRef?.onDestroy(() => { n.unsubscribe(), o.unsubscribe(); }); }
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
    static \u0275fac = function (o) { return new (o || e)(Oe(j), Oe(zv), Oe(Wv)); };
    static \u0275prov = B({ token: e, factory: e.\u0275fac });
} return e; })(), zv = (() => { class e {
    _applications = new Map;
    registerApplication(n, o) { this._applications.set(n, o); }
    unregisterApplication(n) { this._applications.delete(n); }
    unregisterAllApplications() { this._applications.clear(); }
    getTestability(n) { return this._applications.get(n) || null; }
    getAllTestabilities() { return Array.from(this._applications.values()); }
    getAllRootElements() { return Array.from(this._applications.keys()); }
    findTestabilityInTree(n, o = !0) { return kd?.findTestabilityInTree(this, n, o) ?? null; }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = B({ token: e, factory: e.\u0275fac, providedIn: "platform" });
} return e; })();
function Qv(e) { kd = e; }
var kd;
function xd(e) { return !!e && typeof e.then == "function"; }
function Zv(e) { return !!e && typeof e.subscribe == "function"; }
var Pd = new S("");
function xb(e) { return Ye([{ provide: Pd, multi: !0, useValue: e }]); }
var Ld = (() => { class e {
    resolve;
    reject;
    initialized = !1;
    done = !1;
    donePromise = new Promise((n, o) => { this.resolve = n, this.reject = o; });
    appInits = D(Pd, { optional: !0 }) ?? [];
    injector = D(Me);
    constructor() { }
    runInitializers() { if (this.initialized)
        return; let n = []; for (let r of this.appInits) {
        let i = ti(this.injector, r);
        if (xd(i))
            n.push(i);
        else if (Zv(i)) {
            let s = new Promise((a, c) => { i.subscribe({ complete: a, error: c }); });
            n.push(s);
        }
    } let o = () => { this.done = !0, this.resolve(); }; Promise.all(n).then(() => { o(); }).catch(r => { this.reject(r); }), n.length === 0 && o(), this.initialized = !0; }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = B({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })(), Ar = new S("");
function Fd() { Yf(() => { let e = ""; throw new _(600, e); }); }
function Yv(e) { return e.isBoundToModule; }
var ql = class {
    name;
    token;
    constructor(t, n) { this.name = t, this.token = n; }
}, Pb = 10;
function Hd(e, t) { return Array.isArray(t) ? t.reduce(Hd, e) : W(W({}, e), t); }
var Fe = (() => { class e {
    _runningTick = !1;
    _destroyed = !1;
    _destroyListeners = [];
    _views = [];
    internalErrorHandler = D(Mt);
    afterRenderManager = D(Fs);
    zonelessEnabled = D(mn);
    rootEffectScheduler = D(Oc);
    dirtyFlags = 0;
    tracingSnapshot = null;
    allTestViews = new Set;
    autoDetectTestViews = new Set;
    includeAllTestViews = !1;
    afterTick = new uu;
    get allViews() { return [...(this.includeAllTestViews ? this.allTestViews : this.autoDetectTestViews).keys(), ...this._views]; }
    get destroyed() { return this._destroyed; }
    componentTypes = [];
    components = [];
    internalPendingTask = D(Nt);
    get isStable() { return this.internalPendingTask.hasPendingTasksObservable.pipe(RT(n => !n)); }
    constructor() { D(ro, { optional: !0 }); }
    whenStable() { let n; return new Promise(o => { n = this.isStable.subscribe({ next: r => { r && o(); } }); }).finally(() => { n.unsubscribe(); }); }
    _injector = D(Et);
    _rendererFactory = null;
    get injector() { return this._injector; }
    bootstrap(n, o) { return this.bootstrapImpl(n, o); }
    bootstrapImpl(n, o, r = Me.NULL) { return this._injector.get(j).run(() => { x(10); let s = n instanceof ta; if (!this._injector.get(Ld).done) {
        let h = "";
        throw new _(405, h);
    } let c; s ? c = n : c = this._injector.get(_r).resolveComponentFactory(n), this.componentTypes.push(c.componentType); let l = Yv(c) ? void 0 : this._injector.get(Vn), u = o || c.selector, d = c.create(r, [], u, l), f = d.location.nativeElement, p = d.injector.get(qv, null); return p?.registerApplication(f), d.onDestroy(() => { this.detachView(d.hostView), Bo(this.components, d), p?.unregisterApplication(f); }), this._loadComponent(d), x(11, d), d; }); }
    tick() { this.zonelessEnabled || (this.dirtyFlags |= 1), this._tick(); }
    _tick() { x(12), this.tracingSnapshot !== null ? this.tracingSnapshot.run(Ls.CHANGE_DETECTION, this.tickImpl) : this.tickImpl(); }
    tickImpl = () => { if (this._runningTick)
        throw new _(101, !1); let n = O(null); try {
        this._runningTick = !0, this.synchronize();
    }
    finally {
        this._runningTick = !1, this.tracingSnapshot?.dispose(), this.tracingSnapshot = null, O(n), this.afterTick.next(), x(13);
    } };
    synchronize() { this._rendererFactory === null && !this._injector.destroyed && (this._rendererFactory = this._injector.get(or, null, { optional: !0 })); let n = 0; for (; this.dirtyFlags !== 0 && n++ < Pb;)
        x(14), this.synchronizeOnce(), x(15); }
    synchronizeOnce() { this.dirtyFlags & 16 && (this.dirtyFlags &= -17, this.rootEffectScheduler.flush()); let n = !1; if (this.dirtyFlags & 7) {
        let o = !!(this.dirtyFlags & 1);
        this.dirtyFlags &= -8, this.dirtyFlags |= 8;
        for (let { _lView: r } of this.allViews) {
            if (!o && !Ao(r))
                continue;
            let i = o && !this.zonelessEnabled ? 0 : 1;
            ay(r, i), n = !0;
        }
        if (this.dirtyFlags &= -5, this.syncDirtyFlagsWithViews(), this.dirtyFlags & 23)
            return;
    } n || (this._rendererFactory?.begin?.(), this._rendererFactory?.end?.()), this.dirtyFlags & 8 && (this.dirtyFlags &= -9, this.afterRenderManager.execute()), this.syncDirtyFlagsWithViews(); }
    syncDirtyFlagsWithViews() { if (this.allViews.some(({ _lView: n }) => Ao(n))) {
        this.dirtyFlags |= 2;
        return;
    }
    else
        this.dirtyFlags &= -8; }
    attachView(n) { let o = n; this._views.push(o), o.attachToAppRef(this); }
    detachView(n) { let o = n; Bo(this._views, o), o.detachFromAppRef(); }
    _loadComponent(n) { this.attachView(n.hostView); try {
        this.tick();
    }
    catch (r) {
        this.internalErrorHandler(r);
    } this.components.push(n), this._injector.get(Ar, []).forEach(r => r(n)); }
    ngOnDestroy() { if (!this._destroyed)
        try {
            this._destroyListeners.forEach(n => n()), this._views.slice().forEach(n => n.destroy());
        }
        finally {
            this._destroyed = !0, this._views = [], this._destroyListeners = [];
        } }
    onDestroy(n) { return this._destroyListeners.push(n), () => Bo(this._destroyListeners, n); }
    destroy() { if (this._destroyed)
        throw new _(406, !1); let n = this._injector; n.destroy && !n.destroyed && n.destroy(); }
    get viewCount() { return this._views.length; }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = B({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })();
function Bo(e, t) { let n = e.indexOf(t); n > -1 && e.splice(n, 1); }
function jd() { let e, t; return { promise: new Promise((o, r) => { e = o, t = r; }), resolve: e, reject: t }; }
function Kv(e) { let t = g(), n = M(); if (fo(t, n), !eE(0, t))
    return; let o = t[R], r = ge(t, n), i = e(() => me(0, t, n), o); Sr(0, r, i); }
function Jv(e) { if (typeof ngServerMode < "u" && ngServerMode)
    return; let t = g(), n = t[R], o = M(), r = t[y], i = se(r, o); if (i.loadingState === te.NOT_STARTED) {
    let s = ge(t, o), c = e(() => Rr(i, t, o), n);
    Sr(1, s, c);
} }
function Xv(e, t, n) { if (typeof ngServerMode < "u" && ngServerMode)
    return; let o = t[R], r = ge(t, n), i = r[ia], s = e(() => ht(o, i), o); Sr(2, r, s); }
function Rr(e, t, n) { ca(e, t, n); }
function ca(e, t, n) { let o = t[R], r = t[y]; if (e.loadingState !== te.NOT_STARTED)
    return e.loadingPromise ?? Promise.resolve(); let i = ge(t, n), s = mb(r, e); e.loadingState = te.IN_PROGRESS, ki(1, i); let a = e.dependencyResolverFn, c = o.get(Rc).add(); return a ? (e.loadingPromise = Promise.allSettled(a()).then(l => { let u = !1, d = [], f = []; for (let p of l)
    if (p.status === "fulfilled") {
        let h = p.value, m = q(h) || we(h);
        if (m)
            d.push(m);
        else {
            let v = je(h);
            v && f.push(v);
        }
    }
    else {
        u = !0;
        break;
    } if (u) {
    if (e.loadingState = te.FAILED, e.errorTmplIndex === null) {
        let h = new _(-750, !1);
        ad(t, h);
    }
}
else {
    e.loadingState = te.COMPLETE;
    let p = s.tView;
    if (d.length > 0) {
        p.directiveRegistry = gh(p.directiveRegistry, d);
        let h = d.map(v => v.type), m = Ya(!1, ...h);
        e.providers = m;
    }
    f.length > 0 && (p.pipeRegistry = gh(p.pipeRegistry, f));
} }), e.loadingPromise.finally(() => { e.loadingPromise = null, c(); })) : (e.loadingPromise = Promise.resolve().then(() => { e.loadingPromise = null, e.loadingState = te.COMPLETE, c(); }), e.loadingPromise); }
function eE(e, t) { return !(e === 0 && typeof ngServerMode < "u" && ngServerMode || t[R].get(Bv, null, { optional: !0 })?.behavior === Ad.Manual); }
function me(e, t, n) { let o = t[y], r = t[n.index]; if (!eE(e, t))
    return; let i = ge(t, n), s = se(o, n); switch (xv(i), s.loadingState) {
    case te.NOT_STARTED:
        ot(U.Loading, n, r), ca(s, t, n), s.loadingState === te.IN_PROGRESS && vh(s, n, r);
        break;
    case te.IN_PROGRESS:
        ot(U.Loading, n, r), vh(s, n, r);
        break;
    case te.COMPLETE:
        ot(U.Complete, n, r);
        break;
    case te.FAILED:
        ot(U.Error, n, r);
        break;
    default:
} }
function ht(e, t, n) { return mo(this, null, function* () { let o = e.get(ut); if (o.hydrating.has(t))
    return; let { parentBlockPromise: i, hydrationQueue: s } = tN(t, e); if (s.length === 0)
    return; i !== null && s.shift(), Hb(o, s), i !== null && (yield i); let a = s[0]; o.has(a) ? yield Ih(e, s, n) : o.awaitParentBlock(a, () => mo(null, null, function* () { return yield Ih(e, s, n); })); }); }
function Ih(e, t, n) { return mo(this, null, function* () { let o = e.get(ut), r = o.hydrating, i = e.get(Nt), s = i.add(); for (let c = 0; c < t.length; c++) {
    let l = t[c], u = o.get(l);
    if (u != null) {
        if (yield Vb(u), yield jb(e), Lb(u)) {
            $w(u), Dh(t.slice(c), o);
            break;
        }
        r.get(l).resolve();
    }
    else {
        Fb(c, t, o), Dh(t.slice(c), o);
        break;
    }
} let a = t[t.length - 1]; yield r.get(a)?.promise, i.remove(s), n && n(t), Gw(o.get(a), t, o, e.get(Fe)); }); }
function Lb(e) { return ge(e.lView, e.tNode)[pt] === U.Error; }
function Fb(e, t, n) { let o = e - 1, r = o > -1 ? n.get(t[o]) : null; r && ea(r.lContainer); }
function Dh(e, t) { let n = t.hydrating; for (let o in e)
    n.get(o)?.reject(); t.cleanup(e); }
function Hb(e, t) { for (let n of t)
    e.hydrating.set(n, jd()); }
function jb(e) { return new Promise(t => Ju(t, { injector: e })); }
function Vb(e) { return mo(this, null, function* () { let { tNode: t, lView: n } = e, o = ge(n, t); return new Promise(r => { Bb(o, r), me(2, n, t); }); }); }
function Bb(e, t) { Array.isArray(e[On]) || (e[On] = []), e[On].push(t); }
function Q(e, t, n) { return e === 0 ? Ch(t, n) : e === 2 ? !Ch(t, n) : !(typeof ngServerMode < "u" && ngServerMode); }
function Ub(e) { return e != null && (e & 1) === 1; }
function Ch(e, t) { let n = e[R], o = se(e[y], t), r = vr(n), i = Ub(o.flags); if (typeof ngServerMode < "u" && ngServerMode)
    return !r || !i; let a = ge(e, t)[ia] !== null; return !(i && a && r); }
function Rt(e, t) { let n = se(e, t); return n.hydrateTriggers ??= new Map; }
function tE(e, t, n) { let o = [], r = [], i = [], s = []; for (let [a, c] of t) {
    let l = n.get(a);
    if (l !== void 0) {
        let u = c.data[rt], d = l;
        for (let f = 0; f < u; f++) {
            if (d = d.previousSibling, d.nodeType !== Node.ELEMENT_NODE)
                continue;
            let p = { el: d, blockName: a };
            c.hydrate.idle && o.push(p), c.hydrate.immediate && s.push(p), c.hydrate.timer !== null && (p.delay = c.hydrate.timer, r.push(p)), c.hydrate.viewport && i.push(p);
        }
    }
} $b(e, o), Wb(e, s), Gb(e, i), qb(e, r); }
function $b(e, t) { for (let n of t) {
    let o = e.get(ut), i = sa(() => ht(e, n.blockName), e);
    o.addCleanupFn(n.blockName, i);
} }
function Gb(e, t) { if (t.length > 0) {
    let n = e.get(ut);
    for (let o of t) {
        let r = Rd(o.el, () => ht(e, o.blockName), e);
        n.addCleanupFn(o.blockName, r);
    }
} }
function qb(e, t) { for (let n of t) {
    let o = e.get(ut), r = () => ht(e, n.blockName), s = aa(n.delay)(r, e);
    o.addCleanupFn(n.blockName, s);
} }
function Wb(e, t) { for (let n of t)
    ht(e, n.blockName); }
function nE(e, t, n, o, r, i, s, a, c, l) { let u = g(), d = w(), f = e + E, p = Kt(u, d, e, null, 0, 0), h = u[R], m = vr(h); if (d.firstCreatePass) {
    K("NgDefer");
    let Ze = { primaryTmplIndex: t, loadingTmplIndex: o ?? null, placeholderTmplIndex: r ?? null, errorTmplIndex: i ?? null, placeholderBlockConfig: null, loadingBlockConfig: null, dependencyResolverFn: n ?? null, loadingState: te.NOT_STARTED, loadingPromise: null, providers: null, hydrateTriggers: null, debug: null, flags: l ?? 0 };
    c?.(d, Ze, a, s), hb(d, f, Ze);
} let v = u[f]; nv(v, p, u); let I = null, A = null; if (v[Ce]?.length > 0) {
    let Ze = v[Ce][0].data;
    A = Ze[Ts] ?? null, I = Ze[mr];
} let ue = [null, ar.Initial, null, null, null, null, A, I, null, null]; pb(u, f, ue); let Re = null; A !== null && m && (Re = h.get(ut), Re.add(A, { lView: u, tNode: p, lContainer: v })); let Ne = () => { xv(ue), A !== null && Re?.cleanup([A]); }; Sr(0, ue, () => sc(u, Ne)), si(u, Ne); }
function oE(e) { let t = g(), n = Te(); if (!Q(0, t, n))
    return; let o = pe(); if ($(t, o, e)) {
    let r = O(null);
    try {
        let i = !!e, a = ge(t, n)[pt];
        i === !1 && a === ar.Initial ? fo(t, n) : i === !0 && (a === ar.Initial || a === U.Placeholder) && me(0, t, n);
    }
    finally {
        O(r);
    }
} }
function rE(e) { let t = g(), n = Te(); if (!Q(1, t, n))
    return; let o = pe(); if ($(t, o, e)) {
    let r = O(null);
    try {
        let i = !!e, s = t[y], a = se(s, n);
        i === !0 && a.loadingState === te.NOT_STARTED && Rr(a, t, n);
    }
    finally {
        O(r);
    }
} }
function iE(e) { let t = g(), n = Te(); if (!Q(2, t, n))
    return; let o = pe(), r = w(); if (Rt(r, n).set(6, null), $(t, o, e))
    if (typeof ngServerMode < "u" && ngServerMode)
        me(2, t, n);
    else {
        let s = t[R], a = O(null);
        try {
            if (!!e === !0) {
                let u = ge(t, n)[ia];
                ht(s, u);
            }
        }
        finally {
            O(a);
        }
    } }
function sE() { let e = g(), t = M(); if (!Q(2, e, t))
    return; Rt(w(), t).set(7, null), typeof ngServerMode < "u" && ngServerMode && me(2, e, t); }
function aE() { let e = g(), t = M(); Q(0, e, t) && Kv(sa); }
function cE() { let e = g(), t = M(); Q(1, e, t) && Jv(sa); }
function lE() { let e = g(), t = M(); if (!Q(2, e, t))
    return; Rt(w(), t).set(0, null), typeof ngServerMode < "u" && ngServerMode ? me(2, e, t) : Xv(sa, e, t); }
function uE() { let e = g(), t = M(); if (!Q(0, e, t))
    return; se(e[y], t).loadingTmplIndex === null && fo(e, t), me(0, e, t); }
function dE() { let e = g(), t = M(); if (!Q(1, e, t))
    return; let n = e[y], o = se(n, t); o.loadingState === te.NOT_STARTED && ca(o, e, t); }
function fE() { let e = g(), t = M(); if (!Q(2, e, t))
    return; if (Rt(w(), t).set(1, null), typeof ngServerMode < "u" && ngServerMode)
    me(2, e, t);
else {
    let o = e[R], i = ge(e, t)[ia];
    ht(o, i);
} }
function pE(e) { let t = g(), n = M(); Q(0, t, n) && Kv(aa(e)); }
function hE(e) { let t = g(), n = M(); Q(1, t, n) && Jv(aa(e)); }
function gE(e) { let t = g(), n = M(); if (!Q(2, t, n))
    return; Rt(w(), n).set(5, { delay: e }), typeof ngServerMode < "u" && ngServerMode ? me(2, t, n) : Xv(aa(e), t, n); }
function mE(e, t) { let n = g(), o = M(); Q(0, n, o) && (fo(n, o), typeof ngServerMode < "u" && ngServerMode || uo(n, o, e, t, xg, () => me(0, n, o), 0)); }
function yE(e, t) { let n = g(), o = M(); if (!Q(1, n, o))
    return; let r = n[y], i = se(r, o); i.loadingState === te.NOT_STARTED && uo(n, o, e, t, xg, () => Rr(i, n, o), 1); }
function vE() { let e = g(), t = M(); if (!Q(2, e, t))
    return; Rt(w(), t).set(4, null), typeof ngServerMode < "u" && ngServerMode && me(2, e, t); }
function EE(e, t) { let n = g(), o = M(); Q(0, n, o) && (fo(n, o), typeof ngServerMode < "u" && ngServerMode || uo(n, o, e, t, kg, () => me(0, n, o), 0)); }
function IE(e, t) { let n = g(), o = M(); if (!Q(1, n, o))
    return; let r = n[y], i = se(r, o); i.loadingState === te.NOT_STARTED && uo(n, o, e, t, kg, () => Rr(i, n, o), 1); }
function DE() { let e = g(), t = M(); if (!Q(2, e, t))
    return; Rt(w(), t).set(3, null), typeof ngServerMode < "u" && ngServerMode && me(2, e, t); }
function CE(e, t) { let n = g(), o = M(); Q(0, n, o) && (fo(n, o), typeof ngServerMode < "u" && ngServerMode || uo(n, o, e, t, Rd, () => me(0, n, o), 0)); }
function TE(e, t) { let n = g(), o = M(); if (!Q(1, n, o))
    return; let r = n[y], i = se(r, o); i.loadingState === te.NOT_STARTED && uo(n, o, e, t, Rd, () => Rr(i, n, o), 1); }
function ME() { let e = g(), t = M(); if (!Q(2, e, t))
    return; Rt(w(), t).set(2, null), typeof ngServerMode < "u" && ngServerMode && me(2, e, t); }
function Vd(e, t) { let n = g(), o = pe(); if ($(n, o, t)) {
    let r = w(), i = Te();
    if (Ws(i, r, n, e, t))
        ye(i) && ty(n, i.index);
    else {
        let a = ee(i, n);
        $s(n[T], a, null, i.value, e, t, null);
    }
} return Vd; }
function Bd(e, t, n, o) { let r = g(), i = pe(); if ($(r, i, t)) {
    let s = w(), a = Te();
    P_(a, r, e, t, n, o);
} return Bd; }
var NE = new S("", { providedIn: "root", factory: () => !1 }), _E = new S("", { providedIn: "root", factory: () => zb }), zb = 4e3, Qb = !1, rn = (typeof ngServerMode > "u" || !ngServerMode) && typeof document < "u" && typeof document?.documentElement?.getAnimations == "function";
function la(e) { return e[R].get(NE, Qb); }
function Zb(e, t, n) { let o = $n.get(e); if (o) {
    for (let r of t)
        o.classList.push(r);
    for (let r of n)
        o.cleanupFns.push(r);
}
else
    $n.set(e, { classList: t, cleanupFns: n }); }
function Ud(e) { let t = $n.get(e); if (t) {
    for (let n of t.cleanupFns)
        n();
    $n.delete(e);
} qt.delete(e); }
var Yb = () => { }, $n = new WeakMap, qt = new WeakMap, kn = new WeakMap;
function Wl(e, t) { let n = kn.get(e); if (n && n.length > 0) {
    let o = n.findIndex(r => r === t);
    o > -1 && n.splice(o, 1);
} n?.length === 0 && kn.delete(e); }
function ua(e, t) { let n = kn.get(e)?.shift(), o = t[Je]; if (o) {
    let i = Ki(e.index, o)?.previousSibling;
    n && i && n === i && n.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: !0 } }));
} }
function wE(e, t) { kn.has(e) ? kn.get(e)?.push(t) : kn.set(e, [t]); }
function as(e) { let t = e[Xe] ??= {}; return t.enter ??= new Map; }
function Jt(e) { let t = e[Xe] ??= {}; return t.leave ??= new Map; }
function SE(e) { let t = typeof e == "function" ? e() : e, n = Array.isArray(t) ? t : null; return typeof t == "string" && (n = t.trim().split(/\s+/).filter(o => o)), n; }
function Kb(e, t) { if (!rn)
    return; let n = $n.get(e); if (n && n.classList.length > 0 && Jb(e, n.classList))
    for (let o of n.classList)
        t.removeClass(e, o); Ud(e); }
function Jb(e, t) { for (let n of t)
    if (e.classList.contains(n))
        return !0; return !1; }
function bE(e, t) { let n = qt.get(t); return n === void 0 ? !0 : t === e.target && (n.animationName !== void 0 && e.animationName === n.animationName || n.propertyName !== void 0 && e.propertyName === n.propertyName); }
function da(e, t, n) { let o = e.get(t.index) ?? { animateFns: [] }; o.animateFns.push(n), e.set(t.index, o); }
function zl(e, t) { if (e)
    for (let n of e)
        n(); for (let n of t)
    n(); }
function Ql(e, t) { let n = Jt(e).get(t.index); n && (n.resolvers = void 0); }
function Ti(e, t, n, o, r) { Wl(t, n), zl(o, r), Ql(e, t); }
function Uo(e) { if (K("NgAnimateEnter"), typeof ngServerMode < "u" && ngServerMode || !rn)
    return Uo; let t = g(); if (la(t))
    return Uo; let n = M(); return ua(n, t), da(as(t), n, () => Xb(t, n, e)), Vs(t[R]), Xu(t[R], as(t)), Uo; }
function Xb(e, t, n) { let o = ee(t, e), r = e[T], i = e[R].get(j), s = SE(n), a = [], c = u => { if (u.target !== o)
    return; let d = u instanceof AnimationEvent ? "animationend" : "transitionend"; i.runOutsideAngular(() => { r.listen(o, d, l); }); }, l = u => { u.target === o && eA(u, o, r); }; if (s && s.length > 0) {
    i.runOutsideAngular(() => { a.push(r.listen(o, "animationstart", c)), a.push(r.listen(o, "transitionstart", c)); }), Zb(o, s, a);
    for (let u of s)
        r.addClass(o, u);
    i.runOutsideAngular(() => { requestAnimationFrame(() => { if (Pm(o, qt, rn), !qt.has(o)) {
        for (let u of s)
            r.removeClass(o, u);
        Ud(o);
    } }); });
} }
function eA(e, t, n) { let o = $n.get(t); if (!(e.target !== t || !o) && bE(e, t)) {
    e.stopImmediatePropagation();
    for (let r of o.classList)
        n.removeClass(t, r);
    Ud(t);
} }
function $o(e) { if (K("NgAnimateEnter"), typeof ngServerMode < "u" && ngServerMode || !rn)
    return $o; let t = g(); if (la(t))
    return $o; let n = M(); return ua(n, t), da(as(t), n, () => tA(t, n, e)), Vs(t[R]), Xu(t[R], as(t)), $o; }
function tA(e, t, n) { let o = ee(t, e); n.call(e[F], { target: o, animationComplete: Yb }); }
function Go(e) { if (K("NgAnimateLeave"), typeof ngServerMode < "u" && ngServerMode || !rn)
    return Go; let t = g(); if (la(t))
    return Go; let o = M(); return ua(o, t), da(Jt(t), o, () => nA(t, o, e)), Vs(t[R]), Go; }
function nA(e, t, n) { let { promise: o, resolve: r } = jd(), i = ee(t, e), s = e[T], a = e[R].get(j); Qt.add(e), (Jt(e).get(t.index).resolvers ??= []).push(r); let c = SE(n); return c && c.length > 0 ? oA(i, t, e, c, s, a) : r(), { promise: o, resolve: r }; }
function oA(e, t, n, o, r, i) { Kb(e, r); let s = [], a = Jt(n).get(t.index)?.resolvers, c = l => { if (l.target === e && (l instanceof CustomEvent || bE(l, e))) {
    if (l.stopImmediatePropagation(), qt.delete(e), Wl(t, e), Array.isArray(t.projection))
        for (let u of o)
            r.removeClass(e, u);
    zl(a, s), Ql(n, t);
} }; i.runOutsideAngular(() => { s.push(r.listen(e, "animationend", c)), s.push(r.listen(e, "transitionend", c)); }), wE(t, e); for (let l of o)
    r.addClass(e, l); i.runOutsideAngular(() => { requestAnimationFrame(() => { Pm(e, qt, rn), qt.has(e) || (Wl(t, e), zl(a, s), Ql(n, t)); }); }); }
function cs(e) { if (K("NgAnimateLeave"), typeof ngServerMode < "u" && ngServerMode || !rn)
    return cs; let t = g(), n = M(); return ua(n, t), Qt.add(t), da(Jt(t), n, () => rA(t, n, e)), Vs(t[R]), cs; }
function rA(e, t, n) { let { promise: o, resolve: r } = jd(), i = ee(t, e), s = [], a = e[T], c = la(e), l = e[R].get(j), u = e[R].get(_E); (Jt(e).get(t.index).resolvers ??= []).push(r); let d = Jt(e).get(t.index)?.resolvers; if (c)
    Ti(e, t, i, d, s);
else {
    let f = setTimeout(() => Ti(e, t, i, d, s), u), p = { target: i, animationComplete: () => { Ti(e, t, i, d, s), clearTimeout(f); } };
    wE(t, i), l.runOutsideAngular(() => { s.push(a.listen(i, "animationend", () => { Ti(e, t, i, d, s), clearTimeout(f); }, { once: !0 })); }), n.call(e[F], p);
} return { promise: o, resolve: r }; }
function AE() { return g()[Z][F]; }
var Zl = class {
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
function Yc(e, t, n, o, r) { return e === n && Object.is(t, o) ? 1 : Object.is(r(e, t), r(n, o)) ? -1 : 0; }
function iA(e, t, n) { let o, r, i = 0, s = e.length - 1, a = void 0; if (Array.isArray(t)) {
    let c = t.length - 1;
    for (; i <= s && i <= c;) {
        let l = e.at(i), u = t[i], d = Yc(i, l, i, u, n);
        if (d !== 0) {
            d < 0 && e.updateValue(i, u), i++;
            continue;
        }
        let f = e.at(s), p = t[c], h = Yc(s, f, c, p, n);
        if (h !== 0) {
            h < 0 && e.updateValue(s, p), s--, c--;
            continue;
        }
        let m = n(i, l), v = n(s, f), I = n(i, u);
        if (Object.is(I, v)) {
            let A = n(c, p);
            Object.is(A, m) ? (e.swap(i, s), e.updateValue(s, p), c--, s--) : e.move(s, i), e.updateValue(i, u), i++;
            continue;
        }
        if (o ??= new ls, r ??= Mh(e, i, s, n), Yl(e, o, i, I))
            e.updateValue(i, u), i++, s++;
        else if (r.has(I))
            o.set(m, e.detach(i)), s--;
        else {
            let A = e.create(i, t[i]);
            e.attach(i, A), i++, s++;
        }
    }
    for (; i <= c;)
        Th(e, o, n, i, t[i]), i++;
}
else if (t != null) {
    let c = t[Symbol.iterator](), l = c.next();
    for (; !l.done && i <= s;) {
        let u = e.at(i), d = l.value, f = Yc(i, u, i, d, n);
        if (f !== 0)
            f < 0 && e.updateValue(i, d), i++, l = c.next();
        else {
            o ??= new ls, r ??= Mh(e, i, s, n);
            let p = n(i, d);
            if (Yl(e, o, i, p))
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
        Th(e, o, n, e.length, l.value), l = c.next();
} for (; i <= s;)
    e.destroy(e.detach(s--)); o?.forEach(c => { e.destroy(c); }); }
function Yl(e, t, n, o) { return t !== void 0 && t.has(o) ? (e.attach(n, t.get(o)), t.delete(o), !0) : !1; }
function Th(e, t, n, o, r) { if (Yl(e, t, o, n(o, r)))
    e.updateValue(o, r);
else {
    let i = e.create(o, r);
    e.attach(o, i);
} }
function Mh(e, t, n, o) { let r = new Set; for (let i = t; i <= n; i++)
    r.add(o(i, e.at(i))); return r; }
var ls = class {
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
function RE(e, t, n, o, r, i, s, a) { K("NgControlFlow"); let c = g(), l = w(), u = le(l.consts, i); return Kt(c, l, e, t, n, o, r, u, 256, s, a), fa; }
function fa(e, t, n, o, r, i, s, a) { K("NgControlFlow"); let c = g(), l = w(), u = le(l.consts, i); return Kt(c, l, e, t, n, o, r, u, 512, s, a), fa; }
function OE(e, t) { K("NgControlFlow"); let n = g(), o = pe(), r = n[o] !== P ? n[o] : -1, i = r !== -1 ? us(n, E + r) : void 0, s = 0; if ($(n, o, e)) {
    let a = O(null);
    try {
        if (i !== void 0 && cd(i, s), e !== -1) {
            let c = E + e, l = us(n, c), u = eu(n[y], c), d = Hy(l, u, n), f = so(n, u, t, { dehydratedView: d });
            ao(l, f, s, Zt(u, d));
        }
    }
    finally {
        O(a);
    }
}
else if (i !== void 0) {
    let a = py(i, s);
    a !== void 0 && (a[F] = t);
} }
var Kl = class {
    lContainer;
    $implicit;
    $index;
    constructor(t, n, o) { this.lContainer = t, this.$implicit = n, this.$index = o; }
    get $count() { return this.lContainer.length - H; }
};
function kE(e) { return e; }
function xE(e, t) { return t; }
var Jl = class {
    hasEmptyBlock;
    trackByFn;
    liveCollection;
    constructor(t, n, o) { this.hasEmptyBlock = t, this.trackByFn = n, this.liveCollection = o; }
};
function PE(e, t, n, o, r, i, s, a, c, l, u, d, f) { K("NgControlFlow"); let p = g(), h = w(), m = c !== void 0, v = g(), I = a ? s.bind(v[Z][F]) : s, A = new Jl(m, I); v[E + e] = A, Kt(p, h, e + 1, t, n, o, r, le(h.consts, i), 256), m && Kt(p, h, e + 2, c, l, u, d, le(h.consts, f), 512); }
var Xl = class extends Zl {
    lContainer;
    hostLView;
    templateTNode;
    operationsCounter = void 0;
    needsIndexUpdate = !1;
    constructor(t, n, o) { super(), this.lContainer = t, this.hostLView = n, this.templateTNode = o; }
    get length() { return this.lContainer.length - H; }
    at(t) { return this.getLView(t)[F].$implicit; }
    attach(t, n) { let o = n[re]; this.needsIndexUpdate ||= t !== this.length, ao(this.lContainer, n, t, Zt(this.templateTNode, o)), sA(this.lContainer, t); }
    detach(t) { return this.needsIndexUpdate ||= t !== this.length - 1, aA(this.lContainer, t), cA(this.lContainer, t); }
    create(t, n) { let o = nr(this.lContainer, this.templateTNode.tView.ssrId), r = so(this.hostLView, this.templateTNode, new Kl(this.lContainer, n, t), { dehydratedView: o }); return this.operationsCounter?.recordCreate(), r; }
    destroy(t) { Tr(t[y], t), this.operationsCounter?.recordDestroy(); }
    updateValue(t, n) { this.getLView(t)[F].$implicit = n; }
    reset() { this.needsIndexUpdate = !1, this.operationsCounter?.reset(); }
    updateIndexes() { if (this.needsIndexUpdate)
        for (let t = 0; t < this.length; t++)
            this.getLView(t)[F].$index = t; }
    getLView(t) { return lA(this.lContainer, t); }
};
function LE(e) { let t = O(null), n = Y(); try {
    let o = g(), r = o[y], i = o[n], s = n + 1, a = us(o, s);
    if (i.liveCollection === void 0) {
        let l = eu(r, s);
        i.liveCollection = new Xl(a, o, l);
    }
    else
        i.liveCollection.reset();
    let c = i.liveCollection;
    if (iA(c, e, i.trackByFn), c.updateIndexes(), i.hasEmptyBlock) {
        let l = pe(), u = c.length === 0;
        if ($(o, l, u)) {
            let d = n + 2, f = us(o, d);
            if (u) {
                let p = eu(r, d), h = Hy(f, p, o), m = so(o, p, void 0, { dehydratedView: h });
                ao(f, m, 0, Zt(p, h));
            }
            else
                r.firstUpdatePass && Xs(f), cd(f, 0);
        }
    }
}
finally {
    O(t);
} }
function us(e, t) { return e[t]; }
function sA(e, t) { if (e.length <= H)
    return; let n = H + t, o = e[n], r = o ? o[Xe] : void 0; if (o && r && r.detachedLeaveAnimationFns && r.detachedLeaveAnimationFns.length > 0) {
    let i = o[R];
    v_(i, r), Qt.delete(o), r.detachedLeaveAnimationFns = void 0;
} }
function aA(e, t) { if (e.length <= H)
    return; let n = H + t, o = e[n], r = o ? o[Xe] : void 0; r && r.leave && r.leave.size > 0 && (r.detachedLeaveAnimationFns = []); }
function cA(e, t) { return er(e, t); }
function lA(e, t) { return py(e, t); }
function eu(e, t) { return Ct(e, t); }
function $d(e, t, n) { let o = g(), r = pe(); if ($(o, r, t)) {
    let i = w(), s = Te();
    rd(s, o, e, t, o[T], n);
} return $d; }
function tu(e, t, n, o, r) { Ws(t, e, n, r ? "class" : "style", o); }
function pa(e, t, n, o) { let r = g(), i = r[y], s = e + E, a = i.firstCreatePass ? hd(s, r, 2, t, sd, ai(), n, o) : i.data[s]; if (Gs(a, r, e, t, Wd), pn(a)) {
    let c = r[y];
    Us(c, r, a), Ou(c, a, r);
} return o != null && io(r, a), pa; }
function ha() { let e = w(), t = M(), n = qs(t); return e.firstCreatePass && gd(e, n), cc(n) && dc(), ac(), n.classesWithoutHost != null && UT(n) && tu(e, n, g(), n.classesWithoutHost, !0), n.stylesWithoutHost != null && $T(n) && tu(e, n, g(), n.stylesWithoutHost, !1), ha; }
function Gd(e, t, n, o) { return pa(e, t, n, o), ha(), Gd; }
function ga(e, t, n, o) { let r = g(), i = r[y], s = e + E, a = i.firstCreatePass ? qy(s, i, 2, t, n, o) : i.data[s]; return Gs(a, r, e, t, Wd), o != null && io(r, a), ga; }
function ma() { let e = M(), t = qs(e); return cc(t) && dc(), ac(), ma; }
function qd(e, t, n, o) { return ga(e, t, n, o), ma(), qd; }
var Wd = (e, t, n, o, r) => (Pe(!0), Os(t[T], o, fi()));
function uA(e, t, n, o, r) { let i = !As(t, n); if (Pe(i), i)
    return Os(t[T], o, fi()); let s = t[re], a = Nr(s, e, t, n); return Qg(s, r) && Ss(s, r, a.nextSibling), s && (gu(n) || mg(a)) && ye(n) && (Ip(n), Em(a)), a; }
function FE() { Wd = uA; }
function ya(e, t, n) { let o = g(), r = o[y], i = e + E, s = r.firstCreatePass ? hd(i, o, 8, "ng-container", sd, ai(), t, n) : r.data[i]; if (Gs(s, o, e, "ng-container", Yd), pn(s)) {
    let a = o[y];
    Us(a, o, s), Ou(a, s, o);
} return n != null && io(o, s), ya; }
function Or() { let e = w(), t = M(), n = qs(t); return e.firstCreatePass && gd(e, n), Or; }
function zd(e, t, n) { return ya(e, t, n), Or(), zd; }
function va(e, t, n) { let o = g(), r = o[y], i = e + E, s = r.firstCreatePass ? qy(i, r, 8, "ng-container", t, n) : r.data[i]; return Gs(s, o, e, "ng-container", Yd), n != null && io(o, s), va; }
function Qd() { let e = M(), t = qs(e); return Or; }
function Zd(e, t, n) { return va(e, t, n), Qd(), Zd; }
var Yd = (e, t, n, o, r) => (Pe(!0), Pu(t[T], ""));
function dA(e, t, n, o, r) { let i, s = !As(t, n); if (Pe(s), s)
    return Pu(t[T], ""); let a = t[re], c = Nr(a, e, t, n), l = zg(a, r); return Ss(a, r, c), i = Ks(l, c), i; }
function HE() { Yd = dA; }
function jE() { return g(); }
function Kd(e, t, n) { let o = g(), r = pe(); if ($(o, r, t)) {
    let i = w(), s = Te();
    id(s, o, e, t, o[T], n);
} return Kd; }
function Jd(e, t, n) { let o = g(), r = pe(); if ($(o, r, t)) {
    let i = w(), s = Te(), a = ci(i.data), c = ny(a, s, o);
    id(s, o, e, t, c, n);
} return Jd; }
var Mi = void 0;
function fA(e) { let t = Math.floor(Math.abs(e)), n = e.toString().replace(/^[^.]*\.?/, "").length; return t === 1 && n === 0 ? 1 : 5; }
var pA = ["en", [["a", "p"], ["AM", "PM"]], [["AM", "PM"]], [["S", "M", "T", "W", "T", "F", "S"], ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]], Mi, [["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]], Mi, [["B", "A"], ["BC", "AD"], ["Before Christ", "Anno Domini"]], 0, [6, 0], ["M/d/yy", "MMM d, y", "MMMM d, y", "EEEE, MMMM d, y"], ["h:mm a", "h:mm:ss a", "h:mm:ss a z", "h:mm:ss a zzzz"], ["{1}, {0}", Mi, "{1} 'at' {0}", Mi], [".", ",", ";", "%", "+", "-", "E", "\xD7", "\u2030", "\u221E", "NaN", ":"], ["#,##0.###", "#,##0%", "\xA4#,##0.00", "#E0"], "USD", "$", "US Dollar", {}, "ltr", fA], xn = {};
function hA(e, t, n) { typeof t != "string" && (n = t, t = e[Gn.LocaleId]), t = t.toLowerCase().replace(/_/g, "-"), xn[t] = e, n && (xn[t][Gn.ExtraData] = n); }
function Xd(e) { let t = yA(e), n = Nh(t); if (n)
    return n; let o = t.split("-")[0]; if (n = Nh(o), n)
    return n; if (o === "en")
    return pA; throw new _(701, !1); }
function gA(e) { return Xd(e)[Gn.CurrencyCode] || null; }
function VE(e) { return Xd(e)[Gn.PluralCase]; }
function Nh(e) { if (!(e in xn)) {
    let t = Ie.ng && Ie.ng.common && Ie.ng.common.locales && Ie.ng.common.locales[e];
    return t !== void 0 && (xn[e] = t), t;
} return xn[e]; }
function mA() { xn = {}; }
var Gn = (function (e) { return e[e.LocaleId = 0] = "LocaleId", e[e.DayPeriodsFormat = 1] = "DayPeriodsFormat", e[e.DayPeriodsStandalone = 2] = "DayPeriodsStandalone", e[e.DaysFormat = 3] = "DaysFormat", e[e.DaysStandalone = 4] = "DaysStandalone", e[e.MonthsFormat = 5] = "MonthsFormat", e[e.MonthsStandalone = 6] = "MonthsStandalone", e[e.Eras = 7] = "Eras", e[e.FirstDayOfWeek = 8] = "FirstDayOfWeek", e[e.WeekendRange = 9] = "WeekendRange", e[e.DateFormat = 10] = "DateFormat", e[e.TimeFormat = 11] = "TimeFormat", e[e.DateTimeFormat = 12] = "DateTimeFormat", e[e.NumberSymbols = 13] = "NumberSymbols", e[e.NumberFormats = 14] = "NumberFormats", e[e.CurrencyCode = 15] = "CurrencyCode", e[e.CurrencySymbol = 16] = "CurrencySymbol", e[e.CurrencyName = 17] = "CurrencyName", e[e.Currencies = 18] = "Currencies", e[e.Directionality = 19] = "Directionality", e[e.PluralCase = 20] = "PluralCase", e[e.ExtraData = 21] = "ExtraData", e; })(Gn || {});
function yA(e) { return e.toLowerCase().replace(/_/g, "-"); }
var vA = ["zero", "one", "two", "few", "many"];
function EA(e, t) { let n = VE(t)(parseInt(e, 10)), o = vA[n]; return o !== void 0 ? o : "other"; }
var kr = "en-US", IA = "USD", BE = { marker: "element" }, UE = { marker: "ICU" }, tt = (function (e) { return e[e.SHIFT = 2] = "SHIFT", e[e.APPEND_EAGERLY = 1] = "APPEND_EAGERLY", e[e.COMMENT = 2] = "COMMENT", e; })(tt || {}), $E = kr;
function GE(e) { typeof e == "string" && ($E = e.toLowerCase().replace(/_/g, "-")); }
function DA() { return $E; }
var cr = 0, qo = 0;
function CA(e) { e && (cr = cr | 1 << Math.min(qo, 31)), qo++; }
function TA(e, t, n) { try {
    if (qo > 0) {
        let o = e.data[n], r = Array.isArray(o) ? o : o.update, i = $e() - qo - 1;
        QE(e, t, r, i, cr);
    }
}
finally {
    cr = 0, qo = 0;
} }
function qE(e, t, n) { let o = e[T]; switch (n) {
    case Node.COMMENT_NODE: return Pu(o, t);
    case Node.TEXT_NODE: return xu(o, t);
    case Node.ELEMENT_NODE: return Os(o, t, null);
} }
var Wo = (e, t, n, o) => (Pe(!0), qE(e, n, o));
function MA(e, t, n, o) { let r = e[re], i = t - E, s = !Js() || !r || Ro() || bs(r, i); return Pe(s), s ? qE(e, n, o) : Cy(r, i); }
function WE() { Wo = MA; }
function NA(e, t, n, o) { let r = e[T]; for (let i = 0; i < t.length; i++) {
    let s = t[i++], a = t[i], c = (s & tt.COMMENT) === tt.COMMENT, l = (s & tt.APPEND_EAGERLY) === tt.APPEND_EAGERLY, u = s >>> tt.SHIFT, d = e[u], f = !1;
    d === null && (d = e[u] = Wo(e, u, a, c ? Node.COMMENT_NODE : Node.TEXT_NODE), f = ko()), l && n !== null && f && zt(r, n, d, o, !1);
} }
function zE(e, t, n, o) { let r = n[T], i = null, s; for (let a = 0; a < t.length; a++) {
    let c = t[a];
    if (typeof c == "string") {
        let l = t[++a];
        n[l] === null && (n[l] = Wo(n, l, c, Node.TEXT_NODE));
    }
    else if (typeof c == "number")
        switch (c & 1) {
            case 0:
                let l = Iw(c);
                i === null && (i = l, s = r.parentNode(o));
                let u, d;
                if (l === i ? (u = o, d = s) : (u = null, d = k(n[l])), d !== null) {
                    let m = Dw(c), v = n[m];
                    zt(r, d, v, u, !1);
                    let I = Ho(e, m);
                    if (I !== null && typeof I == "object") {
                        let A = Ys(I, n);
                        A !== null && zE(e, I.create[A], n, n[I.anchorIdx]);
                    }
                }
                break;
            case 1:
                let f = c >>> 1, p = t[++a], h = t[++a];
                $s(r, jt(f, n), null, null, p, h, null);
                break;
            default:
        }
    else
        switch (c) {
            case UE:
                let l = t[++a], u = t[++a];
                if (n[u] === null) {
                    let p = n[u] = Wo(n, u, l, Node.COMMENT_NODE);
                    be(p, n);
                }
                break;
            case BE:
                let d = t[++a], f = t[++a];
                if (n[f] === null) {
                    let p = n[f] = Wo(n, f, d, Node.ELEMENT_NODE);
                    be(p, n);
                }
                break;
            default:
        }
} }
function QE(e, t, n, o, r) { for (let i = 0; i < n.length; i++) {
    let s = n[i], a = n[++i];
    if (s & r) {
        let c = "";
        for (let l = i + 1; l <= i + a; l++) {
            let u = n[l];
            if (typeof u == "string")
                c += u;
            else if (typeof u == "number")
                if (u < 0)
                    c += N(t[o - u]);
                else {
                    let d = u >>> 2;
                    switch (u & 3) {
                        case 1:
                            let f = n[++l], p = n[++l], h = e.data[d];
                            if (typeof h == "string")
                                $s(t[T], t[d], null, h, f, c, p);
                            else {
                                let v = Y();
                                qe(d);
                                try {
                                    rd(h, t, f, c, t[T], p);
                                }
                                finally {
                                    qe(v);
                                }
                            }
                            break;
                        case 0:
                            let m = t[d];
                            m !== null && ym(t[T], m, c);
                            break;
                        case 2:
                            _A(e, Ho(e, d), t, c);
                            break;
                        case 3:
                            _h(e, Ho(e, d), o, t);
                            break;
                    }
                }
        }
    }
    else {
        let c = n[i + 1];
        if (c > 0 && (c & 3) === 3) {
            let l = c >>> 2, u = Ho(e, l);
            t[u.currentCaseLViewIndex] < 0 && _h(e, u, o, t);
        }
    }
    i += a;
} }
function _h(e, t, n, o) { let r = o[t.currentCaseLViewIndex]; if (r !== null) {
    let i = cr;
    r < 0 && (r = o[t.currentCaseLViewIndex] = ~r, i = -1), QE(e, o, t.update[r], n, i);
} }
function _A(e, t, n, o) { let r = wA(t, o); if (Ys(t, n) !== r && (ZE(e, t, n), n[t.currentCaseLViewIndex] = r === null ? null : ~r, r !== null)) {
    let s = n[t.anchorIdx];
    s && zE(e, t.create[r], n, s), jw(n, t.anchorIdx, r);
} }
function ZE(e, t, n) { let o = Ys(t, n); if (o !== null) {
    let r = t.remove[o];
    for (let i = 0; i < r.length; i++) {
        let s = r[i];
        if (s > 0) {
            let a = jt(s, n);
            a !== null && Ir(n[T], a);
        }
        else
            ZE(e, Ho(e, ~s), n);
    }
} }
function wA(e, t) { let n = e.cases.indexOf(t); if (n === -1)
    switch (e.type) {
        case 1: {
            let o = EA(t, DA());
            n = e.cases.indexOf(o), n === -1 && o !== "other" && (n = e.cases.indexOf("other"));
            break;
        }
        case 0: {
            n = e.cases.indexOf("other");
            break;
        }
    } return n === -1 ? null : n; }
var ds = /�(\d+):?\d*�/gi, SA = /({\s*�\d+:?\d*�\s*,\s*\S{6}\s*,[\s\S]*})/gi, bA = /�(\d+)�/, YE = /^\s*(�\d+:?\d*�)\s*,\s*(select|plural)\s*,/, zo = "\uFFFD", AA = /�\/?\*(\d+:\d+)�/gi, RA = /�(\/?[#*]\d+):?\d*�/gi, OA = /\uE500/g;
function kA(e) { return e.replace(OA, " "); }
function xA(e, t, n, o, r, i) { let s = hn(), a = [], c = [], l = [[]], u = [[]]; r = HA(r, i); let d = kA(r).split(RA); for (let f = 0; f < d.length; f++) {
    let p = d[f];
    if ((f & 1) === 0) {
        let h = nu(p);
        for (let m = 0; m < h.length; m++) {
            let v = h[m];
            if ((m & 1) === 0) {
                let I = v;
                I !== "" && PA(u[0], e, s, l[0], a, c, n, I);
            }
            else {
                let I = v;
                if (typeof I != "object")
                    throw new Error(`Unable to parse ICU expression in "${r}" message.`);
                let ue = KE(e, s, l[0], n, a, "", !0).index;
                XE(u[0], e, n, c, t, I, ue);
            }
        }
    }
    else {
        let h = p.charCodeAt(0) === 47, m = p.charCodeAt(h ? 1 : 0), v = E + Number.parseInt(p.substring(h ? 2 : 1));
        if (h)
            l.shift(), u.shift(), Ue(hn(), !1);
        else {
            let I = Ew(e, l[0], v);
            l.unshift([]), Ue(I, !0);
            let A = { kind: 2, index: v, children: [], type: m === 35 ? 0 : 1 };
            u[0].push(A), u.unshift(A.children);
        }
    }
} e.data[o] = { create: a, update: c, ast: u[0], parentTNodeIndex: t }; }
function KE(e, t, n, o, r, i, s) { let a = Cr(e, o, 1, null), c = a << tt.SHIFT, l = hn(); t === l && (l = null), l === null && (c |= tt.APPEND_EAGERLY), s && (c |= tt.COMMENT, s_(Tw)), r.push(c, i === null ? "" : i); let u = ld(e, a, s ? 32 : 1, i === null ? "" : i, null); vy(n, u); let d = u.index; return Ue(u, !1), l !== null && t !== l && vw(l, d), u; }
function PA(e, t, n, o, r, i, s, a) { let c = a.match(ds), u = KE(t, n, o, s, r, c ? null : a, !1).index; c && fs(i, a, u, null, 0, null), e.push({ kind: 0, index: u }); }
function LA(e, t, n) { let o = M(), r = o.index, i = []; if (e.firstCreatePass && e.data[t] === null) {
    for (let s = 0; s < n.length; s += 2) {
        let a = n[s], c = n[s + 1];
        if (c !== "") {
            if (SA.test(c))
                throw new Error(`ICU expressions are not supported in attributes. Message: "${c}".`);
            let l = o.namespace ? `:${o.namespace}:${o.value}` : o.value;
            fs(i, c, r, a, FA(i), ou(a, l));
        }
    }
    e.data[t] = i;
} }
function fs(e, t, n, o, r, i) { let s = e.length, a = s + 1; e.push(null, null); let c = s + 2, l = t.split(ds), u = 0; for (let d = 0; d < l.length; d++) {
    let f = l[d];
    if (d & 1) {
        let p = r + parseInt(f, 10);
        e.push(-1 - p), u = u | JE(p);
    }
    else
        f !== "" && e.push(f);
} return e.push(n << 2 | (o ? 1 : 0)), o && e.push(o, i), e[s] = u, e[a] = e.length - c, u; }
function FA(e) { let t = 0; for (let n = 0; n < e.length; n++) {
    let o = e[n];
    typeof o == "number" && o < 0 && t++;
} return t; }
function JE(e) { return 1 << Math.min(e, 31); }
function wh(e) { let t, n = "", o = 0, r = !1, i; for (; (t = AA.exec(e)) !== null;)
    r ? t[0] === `${zo}/*${i}${zo}` && (o = t.index, r = !1) : (n += e.substring(o, t.index + t[0].length), i = t[1], r = !0); return n += e.slice(o), n; }
function HA(e, t) { if (Iy(t))
    return wh(e); {
    let n = e.indexOf(`:${t}${zo}`) + 2 + t.toString().length, o = e.search(new RegExp(`${zo}\\/\\*\\d+:${t}${zo}`));
    return wh(e.substring(n, o));
} }
function XE(e, t, n, o, r, i, s) { let a = 0, c = { type: i.type, currentCaseLViewIndex: Cr(t, n, 1, null), anchorIdx: s, cases: [], create: [], remove: [], update: [] }; UA(o, i, s), yw(t, s, c); let l = i.values, u = []; for (let d = 0; d < l.length; d++) {
    let f = l[d], p = [];
    for (let m = 0; m < f.length; m++) {
        let v = f[m];
        if (typeof v != "string") {
            let I = p.push(v) - 1;
            f[m] = `<!--\uFFFD${I}\uFFFD-->`;
        }
    }
    let h = [];
    u.push(h), a = VA(h, t, c, n, o, r, i.cases[d], f.join(""), p) | a;
} a && $A(o, a, s), e.push({ kind: 3, index: s, cases: u, currentCaseLViewIndex: c.currentCaseLViewIndex }); }
function jA(e) { let t = [], n = [], o = 1, r = 0; e = e.replace(YE, function (s, a, c) { return c === "select" ? o = 0 : o = 1, r = parseInt(a.slice(1), 10), ""; }); let i = nu(e); for (let s = 0; s < i.length;) {
    let a = i[s++].trim();
    o === 1 && (a = a.replace(/\s*(?:=)?(\w+)\s*/, "$1")), a.length && t.push(a);
    let c = nu(i[s++]);
    t.length > n.length && n.push(c);
} return { type: o, mainBinding: r, cases: t, values: n }; }
function nu(e) { if (!e)
    return []; let t = 0, n = [], o = [], r = /[{}]/g; r.lastIndex = 0; let i; for (; i = r.exec(e);) {
    let a = i.index;
    if (i[0] == "}") {
        if (n.pop(), n.length == 0) {
            let c = e.substring(t, a);
            YE.test(c) ? o.push(jA(c)) : o.push(c), t = a + 1;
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
function VA(e, t, n, o, r, i, s, a, c) { let l = [], u = [], d = []; n.cases.push(s), n.create.push(l), n.remove.push(u), n.update.push(d); let p = um(ct()).getInertBodyElement(a), h = Nl(p) || p; return h ? eI(e, t, n, o, r, l, u, d, h, i, c, 0) : 0; }
function eI(e, t, n, o, r, i, s, a, c, l, u, d) { let f = 0, p = c.firstChild; for (; p;) {
    let h = Cr(t, o, 1, null);
    switch (p.nodeType) {
        case Node.ELEMENT_NODE:
            let m = p, v = m.tagName.toLowerCase();
            if (Cl.hasOwnProperty(v)) {
                Kc(i, BE, v, l, h), t.data[h] = v;
                let Re = m.attributes;
                for (let Ze = 0; Ze < Re.length; Ze++) {
                    let kt = Re.item(Ze), Hr = kt.name.toLowerCase(), nT = !!kt.value.match(ds), qf = m.namespaceURI, Wf = qf && am[qf], zf = Wf ? `:${Wf}:${v}` : v;
                    if (nT)
                        Tl.hasOwnProperty(Hr) && fs(a, kt.value, h, kt.name, 0, ou(Hr, zf));
                    else if (Tl[Hr]) {
                        let oT = kt.value;
                        ou(Hr, zf) ? bh(i, h, kt.name, "unsafe:blocked") : bh(i, h, kt.name, oT);
                    }
                }
                let Ne = { kind: 1, index: h, children: [] };
                e.push(Ne), f = eI(Ne.children, t, n, o, r, i, s, a, p, h, u, d + 1) | f, Sh(s, h, d);
            }
            break;
        case Node.TEXT_NODE:
            let I = p.textContent || "", A = I.match(ds);
            Kc(i, null, A ? "" : I, l, h), Sh(s, h, d), A && (f = fs(a, I, h, null, 0, null) | f), e.push({ kind: 0, index: h });
            break;
        case Node.COMMENT_NODE:
            let ue = bA.exec(p.textContent || "");
            if (ue) {
                let Re = parseInt(ue[1], 10), Ne = u[Re];
                Kc(i, UE, "", l, h), XE(e, t, o, r, l, Ne, h), BA(s, h, d);
            }
            break;
    }
    p = p.nextSibling;
} return f; }
function Sh(e, t, n) { n === 0 && e.push(t); }
function BA(e, t, n) { n === 0 && (e.push(~t), e.push(t)); }
function UA(e, t, n) { e.push(JE(t.mainBinding), 2, -1 - t.mainBinding, n << 2 | 2); }
function $A(e, t, n) { e.push(t, 1, n << 2 | 3); }
function Kc(e, t, n, o, r) { t !== null && e.push(t), e.push(n, r, Cw(0, o, r)); }
function bh(e, t, n, o) { e.push(t << 1 | 1, n, o); }
function GA(e) { let t = e.toLowerCase(), [n, o] = Lu(t, !1); return n === im || n === sm ? `:${n}:${o}` : o; }
function ou(e, t) { let n = e.toLowerCase(), o = t ? GA(t) : "*", [r] = Lu(o, !1), i = lp(); switch (i[`${o}|${n}`] || (r ? i[`:${r}:*|${n}`] : void 0) || i[`*|${n}`] || ie.NONE) {
    case ie.HTML: return Fu;
    case ie.STYLE: return Hu;
    case ie.SCRIPT: return Vu;
    case ie.URL: return Rs;
    case ie.RESOURCE_URL: return ks;
    case ie.ATTRIBUTE_NO_BINDING: return Bu;
    default: return null;
} }
var Ah = 0, qA = /\[(�.+?�?)\]/, WA = /\[(�.+?�?)\]|(�\/?\*\d+:\d+�)/g, zA = /({\s*)(VAR_(PLURAL|SELECT)(_\d+)?)(\s*,)/g, QA = /{([A-Z0-9_]+)}/g, ZA = /�I18N_EXP_(ICU(_\d+)?)�/g, YA = /\/\*/, KA = /\d+\:(\d+)/;
function JA(e, t = {}) { let n = e; if (qA.test(e)) {
    let o = {}, r = [Ah];
    n = n.replace(WA, (i, s, a) => { let c = s || a, l = o[c] || []; if (l.length || (c.split("|").forEach(m => { let v = m.match(KA), I = v ? parseInt(v[1], 10) : Ah, A = YA.test(m); l.push([I, A, m]); }), o[c] = l), !l.length)
        throw new Error(`i18n postprocess: unmatched placeholder - ${c}`); let u = r[r.length - 1], d = 0; for (let m = 0; m < l.length; m++)
        if (l[m][0] === u) {
            d = m;
            break;
        } let [f, p, h] = l[d]; return p ? r.pop() : u !== f && r.push(f), l.splice(d, 1), h; });
} return Object.keys(t).length && (n = n.replace(zA, (o, r, i, s, a, c) => t.hasOwnProperty(i) ? `${r}${t[i]}${c}` : o), n = n.replace(QA, (o, r) => t.hasOwnProperty(r) ? t[r] : o), n = n.replace(ZA, (o, r) => { if (t.hasOwnProperty(r)) {
    let i = t[r];
    if (!i.length)
        throw new Error(`i18n postprocess: unmatched ICU - ${o} with key: ${r}`);
    return i.shift();
} return o; })), n; }
function ef(e, t, n = -1) { let o = w(), r = g(), i = E + e, s = le(o.consts, t), a = hn(); if (o.firstCreatePass && xA(o, a === null ? 0 : a.index, r, i, s, n), o.type === 2) {
    let f = r[Z];
    f[b] |= 32;
}
else
    r[b] |= 32; let c = o.data[i], l = a === r[ce] ? null : a, u = qm(o, l, r), d = a && a.type & 8 ? r[a.index] : null; kw(r, i, a, n), NA(r, c.create, u, d), Ic(!0); }
function tf() { Ic(!1); }
function tI(e, t, n) { ef(e, t, n), tf(); }
function nI(e, t) { let n = w(), o = le(n.consts, t); LA(n, e + E, o); }
function nf(e) { let t = g(); return CA($(t, pe(), e)), nf; }
function oI(e) { TA(w(), g(), e + E); }
function rI(e, t = {}) { return JA(e, t); }
function of(e, t, n) { let o = g(), r = w(), i = M(); return af(r, o, o[T], i, e, t, n), of; }
function rf(e, t) { let n = M(), o = g(), r = w(), i = ci(r.data), s = ny(i, n, o); return af(r, o, s, n, e, t), rf; }
function sf(e, t, n) { let o = g(), r = w(), i = M(); return (i.type & 3 || n) && Qy(i, r, o, n, o[T], e, t, Vo(i, o, t)), sf; }
function af(e, t, n, o, r, i, s) { let a = !0, c = null; if ((o.type & 3 || s) && (c ??= Vo(o, t, i), Qy(o, e, t, s, n, r, i, c) && (a = !1)), a) {
    let l = o.outputs?.[r], u = o.hostDirectiveOutputs?.[r];
    if (u && u.length)
        for (let d = 0; d < u.length; d += 2) {
            let f = u[d], p = u[d + 1];
            c ??= Vo(o, t, i), ns(o, t, f, p, r, c);
        }
    if (l && l.length)
        for (let d of l)
            c ??= Vo(o, t, i), ns(o, t, d, r, r, c);
} }
function iI(e = 1) { return Np(e); }
function XA(e, t) { let n = null, o = KN(e); for (let r = 0; r < t.length; r++) {
    let i = t[r];
    if (i === "*") {
        n = r;
        continue;
    }
    if (o === null ? bm(e, i, !0) : e_(o, i))
        return r;
} return n; }
function sI(e) { let t = g()[Z][ce]; if (!t.projection) {
    let n = e ? e.length : 1, o = t.projection = Do(n, null), r = o.slice(), i = t.child;
    for (; i !== null;) {
        if (i.type !== 128) {
            let s = e ? XA(i, e) : 0;
            s !== null && (r[s] ? r[s].projectionNext = i : o[s] = i, r[s] = i);
        }
        i = i.next;
    }
} }
function aI(e, t = 0, n, o, r, i) { let s = g(), a = w(), c = o ? e + 1 : null; c !== null && Kt(s, a, c, o, r, i, null, n); let l = on(a, E + e, 16, null, n || null); l.projection === null && (l.projection = t), gc(); let d = !s[re] || Ro(); s[Z][ce].projection[l.projection] === null && c !== null ? eR(s, a, c) : d && !to(l) && N_(a, s, l); }
function eR(e, t, n) { let o = E + n, r = t.data[o], i = e[o], s = nr(i, r.tView.ssrId), a = so(e, r, void 0, { dehydratedView: s }); ao(i, a, 0, Zt(r, s)); }
function cI(e, t, n, o) { cv(e, t, n, o); }
function lI(e, t, n) { av(e, t, n); }
function uI(e) { let t = g(), n = w(), o = li(); Oo(o + 1); let r = vd(n, o); if (e.dirty && dp(t) === ((r.metadata.flags & 2) === 2)) {
    if (r.matches === null)
        e.reset([]);
    else {
        let i = uv(t, o);
        e.reset(i, gg), e.notifyOnChanges();
    }
    return !0;
} return !1; }
function dI() { return yd(g(), li()); }
function fI(e, t, n, o, r) { dv(t, cv(e, n, o, r)); }
function pI(e, t, n, o) { dv(e, av(t, n, o)); }
function hI(e = 1) { Oo(li() + e); }
function gI(e) { let t = mc(); return Tt(t, E + e); }
function Ni(e, t) { return e << 17 | t << 2; }
function Xt(e) { return e >> 17 & 32767; }
function tR(e) { return (e & 2) == 2; }
function nR(e, t) { return e & 131071 | t << 17; }
function ru(e) { return e | 2; }
function qn(e) { return (e & 131068) >> 2; }
function Jc(e, t) { return e & -131069 | t << 2; }
function oR(e) { return (e & 1) === 1; }
function iu(e) { return e | 1; }
function rR(e, t, n, o, r, i) { let s = i ? t.classBindings : t.styleBindings, a = Xt(s), c = qn(s); e[o] = n; let l = !1, u; if (Array.isArray(n)) {
    let d = n;
    u = d[1], (u === null || Kr(d, u) > 0) && (l = !0);
}
else
    u = n; if (r)
    if (c !== 0) {
        let f = Xt(e[a + 1]);
        e[o + 1] = Ni(f, a), f !== 0 && (e[f + 1] = Jc(e[f + 1], o)), e[a + 1] = nR(e[a + 1], o);
    }
    else
        e[o + 1] = Ni(a, 0), a !== 0 && (e[a + 1] = Jc(e[a + 1], o)), a = o;
else
    e[o + 1] = Ni(c, 0), a === 0 ? a = o : e[c + 1] = Jc(e[c + 1], o), c = o; l && (e[o + 1] = ru(e[o + 1])), Rh(e, u, o, !0), Rh(e, u, o, !1), iR(t, u, e, o, i), s = Ni(a, c), i ? t.classBindings = s : t.styleBindings = s; }
function iR(e, t, n, o, r) { let i = r ? e.residualClasses : e.residualStyles; i != null && typeof t == "string" && Kr(i, t) >= 0 && (n[o + 1] = iu(n[o + 1])); }
function Rh(e, t, n, o) { let r = e[n + 1], i = t === null, s = o ? Xt(r) : qn(r), a = !1; for (; s !== 0 && (a === !1 || i);) {
    let c = e[s], l = e[s + 1];
    sR(c, t) && (a = !0, e[s + 1] = o ? iu(l) : ru(l)), s = o ? Xt(l) : qn(l);
} a && (e[n + 1] = o ? ru(r) : iu(r)); }
function sR(e, t) { return e === null || t == null || (Array.isArray(e) ? e[1] : e) === t ? !0 : Array.isArray(e) && typeof t == "string" ? Kr(e, t) >= 0 : !1; }
var oe = { textEnd: 0, key: 0, keyEnd: 0, value: 0, valueEnd: 0 };
function mI(e) { return e.substring(oe.key, oe.keyEnd); }
function aR(e) { return e.substring(oe.value, oe.valueEnd); }
function cR(e) { return EI(e), yI(e, Wn(e, 0, oe.textEnd)); }
function yI(e, t) { let n = oe.textEnd; return n === t ? -1 : (t = oe.keyEnd = uR(e, oe.key = t, n), Wn(e, t, n)); }
function lR(e) { return EI(e), vI(e, Wn(e, 0, oe.textEnd)); }
function vI(e, t) { let n = oe.textEnd, o = oe.key = Wn(e, t, n); return n === o ? -1 : (o = oe.keyEnd = dR(e, o, n), o = Oh(e, o, n, 58), o = oe.value = Wn(e, o, n), o = oe.valueEnd = fR(e, o, n), Oh(e, o, n, 59)); }
function EI(e) { oe.key = 0, oe.keyEnd = 0, oe.value = 0, oe.valueEnd = 0, oe.textEnd = e.length; }
function Wn(e, t, n) { for (; t < n && e.charCodeAt(t) <= 32;)
    t++; return t; }
function uR(e, t, n) { for (; t < n && e.charCodeAt(t) > 32;)
    t++; return t; }
function dR(e, t, n) { let o; for (; t < n && ((o = e.charCodeAt(t)) === 45 || o === 95 || (o & -33) >= 65 && (o & -33) <= 90 || o >= 48 && o <= 57);)
    t++; return t; }
function Oh(e, t, n, o) { return t = Wn(e, t, n), t < n && t++, t; }
function fR(e, t, n) { let o = -1, r = -1, i = -1, s = t, a = s; for (; s < n;) {
    let c = e.charCodeAt(s++);
    if (c === 59)
        return a;
    c === 34 || c === 39 ? a = s = kh(e, c, s, n) : t === s - 4 && i === 85 && r === 82 && o === 76 && c === 40 ? a = s = kh(e, 41, s, n) : c > 32 && (a = s), i = r, r = o, o = c & -33;
} return a; }
function kh(e, t, n, o) { let r = -1, i = n; for (; i < o;) {
    let s = e.charCodeAt(i++);
    if (s == t && r !== 92)
        return i;
    s == 92 && r === 92 ? r = 0 : r = s;
} throw new Error; }
function cf(e, t, n) { return CI(e, t, n, !1), cf; }
function lf(e, t) { return CI(e, t, null, !0), lf; }
function II(e) { TI(_I, pR, e, !1); }
function pR(e, t) { for (let n = lR(t); n >= 0; n = vI(t, n))
    _I(e, mI(t), aR(t)); }
function DI(e) { TI(IR, hR, e, !0); }
function hR(e, t) { for (let n = cR(t); n >= 0; n = yI(t, n))
    Co(e, mI(t), !0); }
function CI(e, t, n, o) { let r = g(), i = w(), s = Ge(2); if (i.firstUpdatePass && NI(i, e, s, o), t !== P && $(r, s, t)) {
    let a = i.data[Y()];
    wI(i, a, r, r[T], e, r[s + 1] = CR(t, n), o, s);
} }
function TI(e, t, n, o) { let r = w(), i = Ge(2); r.firstUpdatePass && NI(r, null, i, o); let s = g(); if (n !== P && $(s, i, n)) {
    let a = r.data[Y()];
    if (SI(a, o) && !MI(r, i)) {
        let c = o ? a.classesWithoutHost : a.stylesWithoutHost;
        c !== null && (n = $r(c, n || "")), tu(r, a, s, n, o);
    }
    else
        DR(r, a, s, s[T], s[i + 1], s[i + 1] = ER(e, t, n), o, i);
} }
function MI(e, t) { return t >= e.expandoStartIndex; }
function NI(e, t, n, o) { let r = e.data; if (r[n + 1] === null) {
    let i = r[Y()], s = MI(e, n);
    SI(i, o) && t === null && !s && (t = !1), t = gR(r, i, t, o), rR(r, i, t, n, s, o);
} }
function gR(e, t, n, o) { let r = ci(e), i = o ? t.residualClasses : t.residualStyles; if (r === null)
    (o ? t.classBindings : t.styleBindings) === 0 && (n = Xc(null, e, t, n, o), n = lr(n, t.attrs, o), i = null);
else {
    let s = t.directiveStylingLast;
    if (s === -1 || e[s] !== r)
        if (n = Xc(r, e, t, n, o), i === null) {
            let c = mR(e, t, o);
            c !== void 0 && Array.isArray(c) && (c = Xc(null, e, t, c[1], o), c = lr(c, t.attrs, o), yR(e, t, o, c));
        }
        else
            i = vR(e, t, o);
} return i !== void 0 && (o ? t.residualClasses = i : t.residualStyles = i), n; }
function mR(e, t, n) { let o = n ? t.classBindings : t.styleBindings; if (qn(o) !== 0)
    return e[Xt(o)]; }
function yR(e, t, n, o) { let r = n ? t.classBindings : t.styleBindings; e[Xt(r)] = o; }
function vR(e, t, n) { let o, r = t.directiveEnd; for (let i = 1 + t.directiveStylingLast; i < r; i++) {
    let s = e[i].hostAttrs;
    o = lr(o, s, n);
} return lr(o, t.attrs, n); }
function Xc(e, t, n, o, r) { let i = null, s = n.directiveEnd, a = n.directiveStylingLast; for (a === -1 ? a = n.directiveStart : a++; a < s && (i = t[a], o = lr(o, i.hostAttrs, r), i !== e);)
    a++; return e !== null && (n.directiveStylingLast = a), o; }
function lr(e, t, n) { let o = n ? 1 : 2, r = -1; if (t !== null)
    for (let i = 0; i < t.length; i++) {
        let s = t[i];
        typeof s == "number" ? r = s : r === o && (Array.isArray(e) || (e = e === void 0 ? [] : ["", e]), Co(e, s, n ? !0 : t[++i]));
    } return e === void 0 ? null : e; }
function ER(e, t, n) { if (n == null || n === "")
    return L; let o = [], r = dt(n); if (Array.isArray(r))
    for (let i = 0; i < r.length; i++)
        e(o, r[i], !0);
else if (typeof r == "object")
    for (let i in r)
        r.hasOwnProperty(i) && e(o, i, r[i]);
else
    typeof r == "string" && t(o, r); return o; }
function _I(e, t, n) { Co(e, t, dt(n)); }
function IR(e, t, n) { let o = String(t); o !== "" && !o.includes(" ") && Co(e, o, n); }
function DR(e, t, n, o, r, i, s, a) { r === P && (r = L); let c = 0, l = 0, u = 0 < r.length ? r[0] : null, d = 0 < i.length ? i[0] : null; for (; u !== null || d !== null;) {
    let f = c < r.length ? r[c + 1] : void 0, p = l < i.length ? i[l + 1] : void 0, h = null, m;
    u === d ? (c += 2, l += 2, f !== p && (h = d, m = p)) : d === null || u !== null && u < d ? (c += 2, h = u) : (l += 2, h = d, m = p), h !== null && wI(e, t, n, o, h, m, s, a), u = c < r.length ? r[c] : null, d = l < i.length ? i[l] : null;
} }
function wI(e, t, n, o, r, i, s, a) { if (!(t.type & 3))
    return; let c = e.data, l = c[a + 1], u = oR(l) ? xh(c, t, n, r, qn(l), s) : void 0; if (!ps(u)) {
    ps(i) || tR(l) && (i = xh(c, null, n, r, a, s));
    let d = jt(Y(), n);
    w_(o, s, d, r, i);
} }
function xh(e, t, n, o, r, i) { let s = t === null, a; for (; r > 0;) {
    let c = e[r], l = Array.isArray(c), u = l ? c[1] : c, d = u === null, f = n[r + 1];
    f === P && (f = d ? L : void 0);
    let p = d ? Yr(f, o) : u === o ? f : void 0;
    if (l && !ps(p) && (p = Yr(c, o)), ps(p) && (a = p, s))
        return a;
    let h = e[r + 1];
    r = s ? Xt(h) : qn(h);
} if (t !== null) {
    let c = i ? t.residualClasses : t.residualStyles;
    c != null && (a = Yr(c, o));
} return a; }
function ps(e) { return e !== void 0; }
function CR(e, t) { return e == null || e === "" || (typeof t == "string" ? e = e + t : typeof e == "object" && (e = an(dt(e)))), e; }
function SI(e, t) { return (e.flags & (t ? 8 : 16)) !== 0; }
function bI(e, t = "") { let n = g(), o = w(), r = e + E, i = o.firstCreatePass ? on(o, r, 1, t, null) : o.data[r], s = AI(o, n, i, t, e); n[r] = s, ko() && nd(o, n, s, i), Ue(i, !1); }
var AI = (e, t, n, o, r) => (Pe(!0), xu(t[T], o));
function TR(e, t, n, o, r) { let i = !As(t, n); if (Pe(i), i)
    return xu(t[T], o); let s = t[re]; return Nr(s, e, t, n); }
function RI() { AI = TR; }
function OI(e, t) { let n = !1, o = $e(); for (let i = 1; i < t.length; i += 2)
    n = $(e, o++, t[i]) || n; if (Ec(o), !n)
    return P; let r = t[0]; for (let i = 1; i < t.length; i += 2)
    r += N(t[i]) + (i + 1 !== t.length ? t[i + 1] : ""); return r; }
function kI(e, t, n, o = "") { return $(e, pe(), n) ? t + N(n) + o : P; }
function xI(e, t, n, o, r, i = "") { let s = $e(), a = Yt(e, s, n, r); return Ge(2), a ? t + N(n) + o + N(r) + i : P; }
function PI(e, t, n, o, r, i, s, a = "") { let c = $e(), l = oa(e, c, n, r, s); return Ge(3), l ? t + N(n) + o + N(r) + i + N(s) + a : P; }
function LI(e, t, n, o, r, i, s, a, c, l = "") { let u = $e(), d = Ae(e, u, n, r, s, c); return Ge(4), d ? t + N(n) + o + N(r) + i + N(s) + a + N(c) + l : P; }
function FI(e, t, n, o, r, i, s, a, c, l, u, d = "") { let f = $e(), p = Ae(e, f, n, r, s, c); return p = $(e, f + 4, u) || p, Ge(5), p ? t + N(n) + o + N(r) + i + N(s) + a + N(c) + l + N(u) + d : P; }
function HI(e, t, n, o, r, i, s, a, c, l, u, d, f, p = "") { let h = $e(), m = Ae(e, h, n, r, s, c); return m = Yt(e, h + 4, u, f) || m, Ge(6), m ? t + N(n) + o + N(r) + i + N(s) + a + N(c) + l + N(u) + d + N(f) + p : P; }
function jI(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, m = "") { let v = $e(), I = Ae(e, v, n, r, s, c); return I = oa(e, v + 4, u, f, h) || I, Ge(7), I ? t + N(n) + o + N(r) + i + N(s) + a + N(c) + l + N(u) + d + N(f) + p + N(h) + m : P; }
function VI(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, m, v, I = "") { let A = $e(), ue = Ae(e, A, n, r, s, c); return ue = Ae(e, A + 4, u, f, h, v) || ue, Ge(8), ue ? t + N(n) + o + N(r) + i + N(s) + a + N(c) + l + N(u) + d + N(f) + p + N(h) + m + N(v) + I : P; }
function uf(e) { return Ea("", e), uf; }
function Ea(e, t, n) { let o = g(), r = kI(o, e, t, n); return r !== P && gt(o, Y(), r), Ea; }
function df(e, t, n, o, r) { let i = g(), s = xI(i, e, t, n, o, r); return s !== P && gt(i, Y(), s), df; }
function ff(e, t, n, o, r, i, s) { let a = g(), c = PI(a, e, t, n, o, r, i, s); return c !== P && gt(a, Y(), c), ff; }
function pf(e, t, n, o, r, i, s, a, c) { let l = g(), u = LI(l, e, t, n, o, r, i, s, a, c); return u !== P && gt(l, Y(), u), pf; }
function hf(e, t, n, o, r, i, s, a, c, l, u) { let d = g(), f = FI(d, e, t, n, o, r, i, s, a, c, l, u); return f !== P && gt(d, Y(), f), hf; }
function gf(e, t, n, o, r, i, s, a, c, l, u, d, f) { let p = g(), h = HI(p, e, t, n, o, r, i, s, a, c, l, u, d, f); return h !== P && gt(p, Y(), h), gf; }
function mf(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h) { let m = g(), v = jI(m, e, t, n, o, r, i, s, a, c, l, u, d, f, p, h); return v !== P && gt(m, Y(), v), mf; }
function yf(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, m, v) { let I = g(), A = VI(I, e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, m, v); return A !== P && gt(I, Y(), A), yf; }
function vf(e) { let t = g(), n = OI(t, e); return n !== P && gt(t, Y(), n), vf; }
function gt(e, t, n) { let o = jt(t, e); ym(e[T], o, n); }
function Ef(e, t, n) { bc(t) && (t = t()); let o = g(), r = pe(); if ($(o, r, t)) {
    let i = w(), s = Te();
    rd(s, o, e, t, o[T], n);
} return Ef; }
function BI(e, t) { let n = bc(e); return n && e.set(t), n; }
function If(e, t) { let n = g(), o = w(), r = M(); return af(o, n, n[T], r, e, t), If; }
var UI = {};
function Df(e) { let t = w(), n = g(), o = e + E, r = on(t, o, 128, null, null); return Ue(r, !1), bo(t, n, o, UI), Df; }
function $I(e) { K("NgLet"); let t = w(), n = g(), o = Y(); return bo(t, n, o, e), e; }
function GI(e) { let t = mc(), n = Tt(t, E + e); if (n === UI)
    throw new _(314, !1); return n; }
function qI(e, t) { let n = w(), o = g(), r = o[T], i = "data-ng-source-location"; for (let [s, a, c, l] of t) {
    let u = Ct(n, s + E), d = jt(s + E, o);
    if (!d.hasAttribute(i)) {
        let f = `${e}@o:${a},l:${c},c:${l}`;
        r.setAttribute(d, i, f);
    }
} }
function WI(e) { return $(g(), pe(), e) ? N(e) : P; }
function zI(e, t, n = "") { return kI(g(), e, t, n); }
function QI(e, t, n, o, r = "") { return xI(g(), e, t, n, o, r); }
function ZI(e, t, n, o, r, i, s = "") { return PI(g(), e, t, n, o, r, i, s); }
function YI(e, t, n, o, r, i, s, a, c = "") { return LI(g(), e, t, n, o, r, i, s, a, c); }
function KI(e, t, n, o, r, i, s, a, c, l, u = "") { return FI(g(), e, t, n, o, r, i, s, a, c, l, u); }
function JI(e, t, n, o, r, i, s, a, c, l, u, d, f = "") { return HI(g(), e, t, n, o, r, i, s, a, c, l, u, d, f); }
function XI(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h = "") { return jI(g(), e, t, n, o, r, i, s, a, c, l, u, d, f, p, h); }
function eD(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, m, v = "") { return VI(g(), e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, m, v); }
function tD(e) { return OI(g(), e); }
function MR(e, t, n) { let o = w(); if (o.firstCreatePass) {
    let r = ve(e);
    su(n, o.data, o.blueprint, r, !0), su(t, o.data, o.blueprint, r, !1);
} }
function su(e, t, n, o, r) { if (e = G(e), Array.isArray(e))
    for (let i = 0; i < e.length; i++)
        su(e[i], t, n, o, r);
else {
    let i = w(), s = g(), a = M(), c = Xr(e) ? e : G(e.provide), l = sp(e), u = a.providerIndexes & 1048575, d = a.directiveStart, f = a.providerIndexes >> 20;
    if (Xr(e) || !e.multi) {
        let p = new Wt(l, r, lo, null), h = tl(c, t, r ? u : u + f, d);
        h === -1 ? (al(Ui(a, s), i, c), el(i, e, t.length), t.push(c), a.directiveStart++, a.directiveEnd++, r && (a.providerIndexes += 1048576), n.push(p), s.push(p)) : (n[h] = p, s[h] = p);
    }
    else {
        let p = tl(c, t, u + f, d), h = tl(c, t, u, u + f), m = p >= 0 && n[p], v = h >= 0 && n[h];
        if (r && !v || !r && !m) {
            al(Ui(a, s), i, c);
            let I = wR(r ? _R : NR, n.length, r, o, l, e);
            !r && v && (n[h].providerFactory = I), el(i, e, t.length, 0), t.push(c), a.directiveStart++, a.directiveEnd++, r && (a.providerIndexes += 1048576), n.push(I), s.push(I);
        }
        else {
            let I = nD(n[r ? h : p], l, !r && o);
            el(i, e, p > -1 ? p : h, I);
        }
        !r && o && v && n[h].componentProviders++;
    }
} }
function el(e, t, n, o) { let r = Xr(t), i = rp(t); if (r || i) {
    let c = (i ? G(t.useClass) : t).prototype.ngOnDestroy;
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
function nD(e, t, n) { return n && e.componentProviders++, e.multi.push(t) - 1; }
function tl(e, t, n, o) { for (let r = n; r < o; r++)
    if (t[r] === e)
        return r; return -1; }
function NR(e, t, n, o, r) { return au(this.multi, []); }
function _R(e, t, n, o, r) { let i = this.multi, s; if (this.providerFactory) {
    let a = this.providerFactory.componentProviders, c = Zo(o, o[y], this.providerFactory.index, r);
    s = c.slice(0, a), au(i, s);
    for (let l = a; l < c.length; l++)
        s.push(c[l]);
}
else
    s = [], au(i, s); return s; }
function au(e, t) { for (let n = 0; n < e.length; n++) {
    let o = e[n];
    t.push(o());
} return t; }
function wR(e, t, n, o, r, i) { let s = new Wt(e, n, lo, null); return s.multi = [], s.index = t, s.componentProviders = 0, nD(s, r, o && !n), s; }
function oD(e, t = []) { return n => { n.providersResolver = (o, r) => MR(o, r ? r(e) : e, t); }; }
function rD(e) { return t => { e.length < 1 || (t.getExternalStyles = n => e.map(r => r + "?ngcomp" + (n ? "=" + encodeURIComponent(n) : "") + "&e=" + t.encapsulation)); }; }
function iD(e, t, n) { let o = e.\u0275cmp; o.directiveDefs = ss(t, Dv), o.pipeDefs = ss(n, je); }
function sD(e, t) { return ze(() => { let n = Jr(e); n.declarations = _i(t.declarations || L), n.imports = _i(t.imports || L), n.exports = _i(t.exports || L), t.bootstrap && (n.bootstrap = _i(t.bootstrap)), Hn.registerNgModule(e, t); }); }
function _i(e) { if (typeof e == "function")
    return e; let t = ke(e); return t.some(Gr) ? () => t.map(G).map(Ph) : t.map(Ph); }
function Ph(e) { return pd(e) ? e.ngModule : e; }
function aD(e, t, n) { let o = fe() + e, r = g(); return r[o] === P ? Qe(r, o, n ? t.call(n) : t()) : wr(r, o); }
function cD(e, t, n, o) { return yD(g(), fe(), e, t, n, o); }
function lD(e, t, n, o, r) { return vD(g(), fe(), e, t, n, o, r); }
function uD(e, t, n, o, r, i) { return ED(g(), fe(), e, t, n, o, r, i); }
function dD(e, t, n, o, r, i, s) { return ID(g(), fe(), e, t, n, o, r, i, s); }
function fD(e, t, n, o, r, i, s, a) { let c = fe() + e, l = g(), u = Ae(l, c, n, o, r, i); return $(l, c + 4, s) || u ? Qe(l, c + 5, a ? t.call(a, n, o, r, i, s) : t(n, o, r, i, s)) : wr(l, c + 5); }
function pD(e, t, n, o, r, i, s, a, c) { let l = fe() + e, u = g(), d = Ae(u, l, n, o, r, i); return Yt(u, l + 4, s, a) || d ? Qe(u, l + 6, c ? t.call(c, n, o, r, i, s, a) : t(n, o, r, i, s, a)) : wr(u, l + 6); }
function hD(e, t, n, o, r, i, s, a, c, l) { let u = fe() + e, d = g(), f = Ae(d, u, n, o, r, i); return oa(d, u + 4, s, a, c) || f ? Qe(d, u + 7, l ? t.call(l, n, o, r, i, s, a, c) : t(n, o, r, i, s, a, c)) : wr(d, u + 7); }
function gD(e, t, n, o, r, i, s, a, c, l, u) { let d = fe() + e, f = g(), p = Ae(f, d, n, o, r, i); return Ae(f, d + 4, s, a, c, l) || p ? Qe(f, d + 8, u ? t.call(u, n, o, r, i, s, a, c, l) : t(n, o, r, i, s, a, c, l)) : wr(f, d + 8); }
function mD(e, t, n, o) { return DD(g(), fe(), e, t, n, o); }
function xr(e, t) { let n = e[t]; return n === P ? void 0 : n; }
function yD(e, t, n, o, r, i) { let s = t + n; return $(e, s, r) ? Qe(e, s + 1, i ? o.call(i, r) : o(r)) : xr(e, s + 1); }
function vD(e, t, n, o, r, i, s) { let a = t + n; return Yt(e, a, r, i) ? Qe(e, a + 2, s ? o.call(s, r, i) : o(r, i)) : xr(e, a + 2); }
function ED(e, t, n, o, r, i, s, a) { let c = t + n; return oa(e, c, r, i, s) ? Qe(e, c + 3, a ? o.call(a, r, i, s) : o(r, i, s)) : xr(e, c + 3); }
function ID(e, t, n, o, r, i, s, a, c) { let l = t + n; return Ae(e, l, r, i, s, a) ? Qe(e, l + 4, c ? o.call(c, r, i, s, a) : o(r, i, s, a)) : xr(e, l + 4); }
function DD(e, t, n, o, r, i) { let s = t + n, a = !1; for (let c = 0; c < r.length; c++)
    $(e, s++, r[c]) && (a = !0); return a ? Qe(e, s, o.apply(i, r)) : xr(e, s); }
function CD(e, t) { let n = w(), o, r = e + E; n.firstCreatePass ? (o = SR(t, n.pipeRegistry), n.data[r] = o, o.onDestroy && (n.destroyHooks ??= []).push(r, o.onDestroy)) : o = n.data[r]; let i = o.factory || (o.factory = Zr(o.type, !0)), s, a = Pt(lo); try {
    let c = Bi(!1), l = i();
    return Bi(c), bo(n, g(), r, l), l;
}
finally {
    Pt(a);
} }
function SR(e, t) { if (t)
    for (let n = t.length - 1; n >= 0; n--) {
        let o = t[n];
        if (e === o.name)
            return o;
    } }
function TD(e, t, n) { let o = e + E, r = g(), i = Tt(r, o); return Pr(r, o) ? yD(r, fe(), t, i.transform, n, i) : i.transform(n); }
function MD(e, t, n, o) { let r = e + E, i = g(), s = Tt(i, r); return Pr(i, r) ? vD(i, fe(), t, s.transform, n, o, s) : s.transform(n, o); }
function ND(e, t, n, o, r) { let i = e + E, s = g(), a = Tt(s, i); return Pr(s, i) ? ED(s, fe(), t, a.transform, n, o, r, a) : a.transform(n, o, r); }
function _D(e, t, n, o, r, i) { let s = e + E, a = g(), c = Tt(a, s); return Pr(a, s) ? ID(a, fe(), t, c.transform, n, o, r, i, c) : c.transform(n, o, r, i); }
function wD(e, t, n) { let o = e + E, r = g(), i = Tt(r, o); return Pr(r, o) ? DD(r, fe(), t, i.transform, n, i) : i.transform.apply(i, n); }
function Pr(e, t) { return e[y].data[t].pure; }
function SD(e, t) { return Zs(e, t); }
function bD(e, t) { return () => { try {
    return Hn.getComponentDependencies(e, t).dependencies;
}
catch (n) {
    throw console.error(`Computing dependencies in local compilation mode for the component "${e.name}" failed with the exception:`, n), n;
} }; }
function AD(e, t) { let n = q(e); n !== null && (n.debugInfo = t); }
function RD(e, t, n) { let o = `./@ng/component?c=${e}&t=${encodeURIComponent(t)}`; return new URL(o, n).href; }
function OD(e, t, n, o, r = null, i = null) { let s = q(e); t.apply(null, [e, n, ...o]); let { newDef: a, oldDef: c } = bR(s, q(e)); if (e[cn] = a, c.tView) {
    let l = hM().values();
    for (let u of l)
        Be(u) && u[z] === null && Li(r, i, a, c, u);
} }
function bR(e, t) { let n = W({}, e); return { newDef: Object.assign(e, t, { directiveDefs: n.directiveDefs, pipeDefs: n.pipeDefs, setInput: n.setInput, type: n.type }), oldDef: n }; }
function Li(e, t, n, o, r) { let i = r[y]; if (i === o.tView) {
    RR(e, t, n, o, r);
    return;
} for (let s = E; s < i.bindingStartIndex; s++) {
    let a = r[s];
    if (X(a)) {
        J(a[V]) && Li(e, t, n, o, a[V]);
        for (let c = H; c < a.length; c++)
            Li(e, t, n, o, a[c]);
    }
    else
        J(a) && Li(e, t, n, o, a);
} }
function AR(e, t) { e.componentReplaced?.(t.id); }
function RR(e, t, n, o, r) { let i = r[F], s = r[V], a = r[z], c = r[ce], l = r[R].get(j, null), u = () => { if (o.encapsulation === it.ShadowDom) {
    let h = s.cloneNode(!1);
    s.replaceWith(h), s = h;
} let d = Am(n), f = xs(a, d, i, qu(n), s, c, null, null, null, null, null); OR(a, r, f, c.index), Tr(r[y], r); let p = r[Ke].rendererFactory; AR(p, o), f[T] = p.createRenderer(s, n), $m(r[y], r), kR(c), zs(d, f, i), cy(d, f, d.template, i); }; l === null ? Lh(e, t, u) : l.run(() => Lh(e, t, u)); }
function Lh(e, t, n) {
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
function OR(e, t, n, o) { for (let r = E; r < e[y].bindingStartIndex; r++) {
    let i = e[r];
    if ((J(i) || X(i)) && i[ae] === t) {
        i[ae] = n;
        break;
    }
} e[It] === t && (e[It] = n), e[Mo] === t && (e[Mo] = n), n[ae] = t[ae], t[ae] = null, e[o] = n; }
function kR(e) { if (e.projection !== null) {
    for (let t of e.projection)
        gs(t) && (t.projectionNext = null, t.flags &= -3);
    e.projection = null;
} }
var he = { \u0275\u0275animateEnter: Uo, \u0275\u0275animateEnterListener: $o, \u0275\u0275animateLeave: Go, \u0275\u0275animateLeaveListener: cs, \u0275\u0275attribute: Bd, \u0275\u0275defineComponent: Iv, \u0275\u0275defineDirective: Cv, \u0275\u0275defineInjectable: B, \u0275\u0275defineInjector: Eo, \u0275\u0275defineNgModule: _d, \u0275\u0275definePipe: Tv, \u0275\u0275directiveInject: lo, \u0275\u0275getInheritedFactory: dg, \u0275\u0275inject: Oe, \u0275\u0275injectAttribute: ms, \u0275\u0275invalidFactory: Uy, \u0275\u0275invalidFactoryDep: Qr, \u0275\u0275templateRefExtractor: SD, \u0275\u0275resetView: pc, \u0275\u0275HostDirectivesFeature: Sv, \u0275\u0275NgOnChangesFeature: Zh, \u0275\u0275ProvidersFeature: oD, \u0275\u0275CopyDefinitionFeature: wv, \u0275\u0275InheritDefinitionFeature: wd, \u0275\u0275ExternalStylesFeature: rD, \u0275\u0275nextContext: iI, \u0275\u0275namespaceHTML: _c, \u0275\u0275namespaceMathML: Nc, \u0275\u0275namespaceSVG: Mc, \u0275\u0275enableBindings: lc, \u0275\u0275disableBindings: uc, \u0275\u0275elementStart: pa, \u0275\u0275elementEnd: ha, \u0275\u0275element: Gd, \u0275\u0275elementContainerStart: ya, \u0275\u0275elementContainerEnd: Or, \u0275\u0275domElement: qd, \u0275\u0275domElementStart: ga, \u0275\u0275domElementEnd: ma, \u0275\u0275domElementContainer: Zd, \u0275\u0275domElementContainerStart: va, \u0275\u0275domElementContainerEnd: Qd, \u0275\u0275domTemplate: bd, \u0275\u0275domListener: sf, \u0275\u0275elementContainer: zd, \u0275\u0275pureFunction0: aD, \u0275\u0275pureFunction1: cD, \u0275\u0275pureFunction2: lD, \u0275\u0275pureFunction3: uD, \u0275\u0275pureFunction4: dD, \u0275\u0275pureFunction5: fD, \u0275\u0275pureFunction6: pD, \u0275\u0275pureFunction7: hD, \u0275\u0275pureFunction8: gD, \u0275\u0275pureFunctionV: mD, \u0275\u0275getCurrentView: jE, \u0275\u0275restoreView: fc, \u0275\u0275listener: of, \u0275\u0275projection: aI, \u0275\u0275syntheticHostProperty: Jd, \u0275\u0275syntheticHostListener: rf, \u0275\u0275pipeBind1: TD, \u0275\u0275pipeBind2: MD, \u0275\u0275pipeBind3: ND, \u0275\u0275pipeBind4: _D, \u0275\u0275pipeBindV: wD, \u0275\u0275projectionDef: sI, \u0275\u0275domProperty: Kd, \u0275\u0275ariaProperty: Vd, \u0275\u0275property: $d, \u0275\u0275pipe: CD, \u0275\u0275queryRefresh: uI, \u0275\u0275queryAdvance: hI, \u0275\u0275viewQuery: lI, \u0275\u0275viewQuerySignal: pI, \u0275\u0275loadQuery: dI, \u0275\u0275contentQuery: cI, \u0275\u0275contentQuerySignal: fI, \u0275\u0275reference: gI, \u0275\u0275classMap: DI, \u0275\u0275styleMap: II, \u0275\u0275styleProp: cf, \u0275\u0275classProp: lf, \u0275\u0275advance: Rm, \u0275\u0275template: Sd, \u0275\u0275conditional: OE, \u0275\u0275conditionalCreate: RE, \u0275\u0275conditionalBranchCreate: fa, \u0275\u0275defer: nE, \u0275\u0275deferWhen: oE, \u0275\u0275deferOnIdle: aE, \u0275\u0275deferOnImmediate: uE, \u0275\u0275deferOnTimer: pE, \u0275\u0275deferOnHover: mE, \u0275\u0275deferOnInteraction: EE, \u0275\u0275deferOnViewport: CE, \u0275\u0275deferPrefetchWhen: rE, \u0275\u0275deferPrefetchOnIdle: cE, \u0275\u0275deferPrefetchOnImmediate: dE, \u0275\u0275deferPrefetchOnTimer: hE, \u0275\u0275deferPrefetchOnHover: yE, \u0275\u0275deferPrefetchOnInteraction: IE, \u0275\u0275deferPrefetchOnViewport: TE, \u0275\u0275deferHydrateWhen: iE, \u0275\u0275deferHydrateNever: sE, \u0275\u0275deferHydrateOnIdle: lE, \u0275\u0275deferHydrateOnImmediate: fE, \u0275\u0275deferHydrateOnTimer: gE, \u0275\u0275deferHydrateOnHover: vE, \u0275\u0275deferHydrateOnInteraction: DE, \u0275\u0275deferHydrateOnViewport: ME, \u0275\u0275deferEnableTimerScheduling: $v, \u0275\u0275repeater: LE, \u0275\u0275repeaterCreate: PE, \u0275\u0275repeaterTrackByIndex: kE, \u0275\u0275repeaterTrackByIdentity: xE, \u0275\u0275componentInstance: AE, \u0275\u0275text: bI, \u0275\u0275textInterpolate: uf, \u0275\u0275textInterpolate1: Ea, \u0275\u0275textInterpolate2: df, \u0275\u0275textInterpolate3: ff, \u0275\u0275textInterpolate4: pf, \u0275\u0275textInterpolate5: hf, \u0275\u0275textInterpolate6: gf, \u0275\u0275textInterpolate7: mf, \u0275\u0275textInterpolate8: yf, \u0275\u0275textInterpolateV: vf, \u0275\u0275i18n: tI, \u0275\u0275i18nAttributes: nI, \u0275\u0275i18nExp: nf, \u0275\u0275i18nStart: ef, \u0275\u0275i18nEnd: tf, \u0275\u0275i18nApply: oI, \u0275\u0275i18nPostprocess: rI, \u0275\u0275resolveWindow: _m, \u0275\u0275resolveDocument: wm, \u0275\u0275resolveBody: Uu, \u0275\u0275setComponentScope: iD, \u0275\u0275setNgModuleScope: sD, \u0275\u0275registerNgModuleType: Td, \u0275\u0275getComponentDepsFactory: bD, \u0275setClassDebugInfo: AD, \u0275\u0275declareLet: Df, \u0275\u0275storeLet: $I, \u0275\u0275readContextLet: GI, \u0275\u0275attachSourceLocations: qI, \u0275\u0275interpolate: WI, \u0275\u0275interpolate1: zI, \u0275\u0275interpolate2: QI, \u0275\u0275interpolate3: ZI, \u0275\u0275interpolate4: YI, \u0275\u0275interpolate5: KI, \u0275\u0275interpolate6: JI, \u0275\u0275interpolate7: XI, \u0275\u0275interpolate8: eD, \u0275\u0275interpolateV: tD, \u0275\u0275sanitizeHtml: Fu, \u0275\u0275sanitizeStyle: Hu, \u0275\u0275sanitizeResourceUrl: ks, \u0275\u0275sanitizeScript: Vu, \u0275\u0275validateAttribute: Bu, \u0275\u0275sanitizeUrl: ju, \u0275\u0275sanitizeUrlOrResourceUrl: Tm, \u0275\u0275trustConstantHtml: Dm, \u0275\u0275trustConstantResourceUrl: Cm, forwardRef: $a, resolveForwardRef: G, \u0275\u0275twoWayProperty: Ef, \u0275\u0275twoWayBindingSet: BI, \u0275\u0275twoWayListener: If, \u0275\u0275replaceMetadata: OD, \u0275\u0275getReplaceMetadataURL: RD }, _n = null;
function kD(e) { _n !== null && (e.defaultEncapsulation !== _n.defaultEncapsulation || e.preserveWhitespaces !== _n.preserveWhitespaces) || (_n = e); }
function xR() { return _n; }
function PR() { _n = null; }
var Qo = [];
function LR(e, t) { Qo.push({ moduleType: e, ngModule: t }); }
var nl = !1;
function xD() { if (!nl) {
    nl = !0;
    try {
        for (let e = Qo.length - 1; e >= 0; e--) {
            let { moduleType: t, ngModule: n } = Qo[e];
            n.declarations && n.declarations.every(PD) && (Qo.splice(e, 1), BR(t, n));
        }
    }
    finally {
        nl = !1;
    }
} }
function PD(e) { return Array.isArray(e) ? e.every(PD) : !!G(e); }
function LD(e, t = {}) { FD(e, t), t.id !== void 0 && Td(e, t.id), LR(e, t); }
function FD(e, t, n = !1) { let o = ke(t.declarations || L), r = null; Object.defineProperty(e, qa, { configurable: !0, get: () => (r === null && (r = ne({ usage: 0, kind: "NgModule", type: e }).compileNgModule(he, `ng:///${e.name}/\u0275mod.js`, { type: e, bootstrap: ke(t.bootstrap || L).map(G), declarations: o.map(G), imports: ke(t.imports || L).map(G).map(Fh), exports: ke(t.exports || L).map(G).map(Fh), schemas: t.schemas ? ke(t.schemas) : null, id: t.id || null }), r.schemas || (r.schemas = [])), r) }); let i = null; Object.defineProperty(e, yt, { get: () => { if (i === null) {
        let a = ne({ usage: 0, kind: "NgModule", type: e });
        i = a.compileFactory(he, `ng:///${e.name}/\u0275fac.js`, { name: e.name, type: e, deps: ys(e), target: a.FactoryTarget.NgModule, typeArgumentCount: 0 });
    } return i; }, configurable: !1 }); let s = null; Object.defineProperty(e, Ga, { get: () => { if (s === null) {
        let a = { name: e.name, type: e, providers: t.providers || L, imports: [(t.imports || L).map(G), (t.exports || L).map(G)] };
        s = ne({ usage: 0, kind: "NgModule", type: e }).compileInjector(he, `ng:///${e.name}/\u0275inj.js`, a);
    } return s; }, configurable: !1 }); }
function FR(e, t) { let n = `Unexpected "${De(e)}" found in the "declarations" array of the`, o = `"${De(e)}" is marked as standalone and can't be declared in any NgModule - did you intend to import it instead (by adding it to the "imports" array)?`; return `${n} ${t}, ${o}`; }
var HR = new WeakMap, jR = new WeakMap;
function VR() { HR = new WeakMap, jR = new WeakMap, Qo.length = 0, ZS.clear(); }
function BR(e, t) { let n = ke(t.declarations || L), o = Tf(e); n.forEach(r => { if (r = G(r), r.hasOwnProperty(cn)) {
    let s = q(r);
    Cf(s, o);
}
else
    !r.hasOwnProperty(Wr) && !r.hasOwnProperty(zr) && (r.ngSelectorScope = e); }); }
function Cf(e, t) { e.directiveDefs = () => Array.from(t.compilation.directives).map(n => n.hasOwnProperty(cn) ? q(n) : we(n)).filter(n => !!n), e.pipeDefs = () => Array.from(t.compilation.pipes).map(n => je(n)), e.schemas = t.schemas, e.tView = null; }
function Tf(e) { if (Ut(e)) {
    let t = Hn.getNgModuleScope(e), n = Jr(e);
    return W({ schemas: n.schemas || null }, t);
}
else if (To(e)) {
    if ((q(e) || we(e)) !== null)
        return { schemas: null, compilation: { directives: new Set, pipes: new Set }, exported: { directives: new Set([e]), pipes: new Set } };
    if (je(e) !== null)
        return { schemas: null, compilation: { directives: new Set, pipes: new Set }, exported: { directives: new Set, pipes: new Set([e]) } };
} throw new Error(`${e.name} does not have a module def (\u0275mod property)`); }
function Fh(e) { return pd(e) ? e.ngModule : e; }
var ol = 0;
function HD(e, t) {
    let n = null;
    HS(e, t), VD(e, t), Object.defineProperty(e, cn, { get: () => {
            if (n === null) {
                let o = ne({ usage: 0, kind: "component", type: e });
                if (pv(t)) {
                    let u = [`Component '${e.name}' is not resolved:`];
                    throw t.templateUrl && u.push(` - templateUrl: ${t.templateUrl}`), t.styleUrls && t.styleUrls.length && u.push(` - styleUrls: ${JSON.stringify(t.styleUrls)}`), t.styleUrl && u.push(` - styleUrl: ${t.styleUrl}`), u.push("Did you run and wait for 'resolveComponentResources()'?"), new Error(u.join(`
`));
                }
                let r = xR(), i = t.preserveWhitespaces;
                i === void 0 && (r !== null && r.preserveWhitespaces !== void 0 ? i = r.preserveWhitespaces : i = !1);
                let s = t.encapsulation;
                s === void 0 && (r !== null && r.defaultEncapsulation !== void 0 ? s = r.defaultEncapsulation : s = it.Emulated);
                let a = t.templateUrl || `ng:///${e.name}/template.html`, c = BD(e, t), l = He(W({}, c), { typeSourceSpan: o.createParseSourceSpan("Component", e.name, a), template: t.template || "", preserveWhitespaces: i, styles: typeof t.styles == "string" ? [t.styles] : t.styles || L, animations: t.animations, declarations: [], changeDetection: t.changeDetection, encapsulation: s, interpolation: t.interpolation, viewProviders: t.viewProviders || null, hasDirectiveDependencies: !c.isStandalone || t.imports != null && t.imports.length > 0 });
                ol++;
                try {
                    if (l.usesInheritance && UD(e), n = o.compileComponent(he, a, l), l.isStandalone) {
                        let u = ke(t.imports || L), { directiveDefs: d, pipeDefs: f } = UR(e, u);
                        n.directiveDefs = d, n.pipeDefs = f, n.dependencies = () => u.map(G);
                    }
                }
                finally {
                    ol--;
                }
                if (ol === 0 && xD(), $R(e)) {
                    let u = Tf(e.ngSelectorScope);
                    Cf(n, u);
                }
                if (t.schemas)
                    if (l.isStandalone)
                        n.schemas = t.schemas;
                    else
                        throw new Error(`The 'schemas' was specified for the ${De(e)} but is only valid on a component that is standalone.`);
                else
                    l.isStandalone && (n.schemas = []);
            }
            return n;
        }, set: o => { n = o; }, configurable: !1 });
}
function UR(e, t) { return { directiveDefs: () => jo(e) ? [...Hn.getStandaloneComponentScope(e, t).compilation.directives].map(i => q(i) || we(i)).filter(i => i !== null) : [], pipeDefs: () => jo(e) ? [...Hn.getStandaloneComponentScope(e, t).compilation.pipes].map(i => je(i)).filter(i => i !== null) : [] }; }
function $R(e) { return e.ngSelectorScope !== void 0; }
function Mf(e, t) { let n = null; VD(e, t || {}), Object.defineProperty(e, Wr, { get: () => { if (n === null) {
        let o = jD(e, t || {});
        n = ne({ usage: 0, kind: "directive", type: e }).compileDirective(he, o.sourceMapUrl, o.metadata);
    } return n; }, configurable: !1 }); }
function jD(e, t) { let n = e && e.name, o = `ng:///${n}/\u0275dir.js`, r = ne({ usage: 0, kind: "directive", type: e }), i = BD(e, t); return i.typeSourceSpan = r.createParseSourceSpan("Directive", n, o), i.usesInheritance && UD(e), { metadata: i, sourceMapUrl: o }; }
function VD(e, t) { let n = null; Object.defineProperty(e, yt, { get: () => { if (n === null) {
        let o = jD(e, t), r = ne({ usage: 0, kind: "directive", type: e });
        n = r.compileFactory(he, `ng:///${e.name}/\u0275fac.js`, { name: o.metadata.name, type: o.metadata.type, typeArgumentCount: 0, deps: ys(e), target: r.FactoryTarget.Directive });
    } return n; }, configurable: !1 }); }
function GR(e) { return Object.getPrototypeOf(e.prototype) === Object.prototype; }
function BD(e, t) { let n = hu(), o = n.ownPropMetadata(e); return { name: e.name, type: e, selector: t.selector !== void 0 ? t.selector : null, host: t.host || _e, propMetadata: o, inputs: t.inputs || L, outputs: t.outputs || L, queries: Hh(e, o, $D), lifecycle: { usesOnChanges: n.hasLifecycleHook(e, "ngOnChanges") }, typeSourceSpan: null, usesInheritance: !GR(e), exportAs: zR(t.exportAs), providers: t.providers || null, viewQueries: Hh(e, o, GD), isStandalone: t.standalone === void 0 ? !0 : !!t.standalone, isSignal: !!t.signals, hostDirectives: t.hostDirectives?.map(r => typeof r == "function" ? { directive: r } : r) || null }; }
function UD(e) { let t = Object.prototype, n = Object.getPrototypeOf(e.prototype).constructor; for (; n && n !== t;)
    !we(n) && !q(n) && ZR(n) && Mf(n, null), n = Object.getPrototypeOf(n); }
function qR(e) { return typeof e == "string" ? WD(e) : G(e); }
function WR(e, t) { return { propertyName: e, predicate: qR(t.selector), descendants: t.descendants, first: t.first, read: t.read ? t.read : null, static: !!t.static, emitDistinctChangesOnly: !!t.emitDistinctChangesOnly, isSignal: !!t.isSignal }; }
function Hh(e, t, n) { let o = []; for (let r in t)
    if (t.hasOwnProperty(r)) {
        let i = t[r];
        i.forEach(s => { if (n(s)) {
            if (!s.selector)
                throw new Error(`Can't construct a query for the property "${r}" of "${De(e)}" since the query selector wasn't defined.`);
            if (i.some(qD))
                throw new Error("Cannot combine @Input decorators with query decorators");
            o.push(WR(r, s));
        } });
    } return o; }
function zR(e) { return e === void 0 ? null : WD(e); }
function $D(e) { let t = e.ngMetadataName; return t === "ContentChild" || t === "ContentChildren"; }
function GD(e) { let t = e.ngMetadataName; return t === "ViewChild" || t === "ViewChildren"; }
function qD(e) { return e.ngMetadataName === "Input"; }
function WD(e) { return e.split(",").map(t => t.trim()); }
var QR = ["ngOnChanges", "ngOnInit", "ngOnDestroy", "ngDoCheck", "ngAfterViewInit", "ngAfterViewChecked", "ngAfterContentInit", "ngAfterContentChecked"];
function ZR(e) { let t = hu(); if (QR.some(o => t.hasLifecycleHook(e, o)))
    return !0; let n = t.propMetadata(e); for (let o in n) {
    let r = n[o];
    for (let i = 0; i < r.length; i++) {
        let s = r[i], a = s.ngMetadataName;
        if (qD(s) || $D(s) || GD(s) || a === "Output" || a === "HostBinding" || a === "HostListener")
            return !0;
    }
} return !1; }
function zD(e, t) { let n = null, o = null; Object.defineProperty(e, yt, { get: () => { if (o === null) {
        let r = jh(e, t), i = ne({ usage: 0, kind: "pipe", type: r.type });
        o = i.compileFactory(he, `ng:///${r.name}/\u0275fac.js`, { name: r.name, type: r.type, typeArgumentCount: 0, deps: ys(e), target: i.FactoryTarget.Pipe });
    } return o; }, configurable: !1 }), Object.defineProperty(e, zr, { get: () => { if (n === null) {
        let r = jh(e, t);
        n = ne({ usage: 0, kind: "pipe", type: r.type }).compilePipe(he, `ng:///${r.name}/\u0275pipe.js`, r);
    } return n; }, configurable: !1 }); }
function jh(e, t) { return { type: e, name: e.name, pipeName: t.name, pure: t.pure !== void 0 ? t.pure : !0, isStandalone: t.standalone === void 0 ? !0 : !!t.standalone }; }
var QD = dr("Directive", (e = {}) => e, void 0, void 0, (e, t) => Mf(e, t)), YR = dr("Component", (e = {}) => W({ changeDetection: vs.Default }, e), QD, void 0, (e, t) => HD(e, t)), KR = dr("Pipe", e => W({ pure: !0 }, e), void 0, void 0, (e, t) => zD(e, t)), JR = at("Input", e => e ? typeof e == "string" ? { alias: e } : e : {}), XR = at("Output", e => ({ alias: e })), eO = at("HostBinding", e => ({ hostPropertyName: e })), tO = at("HostListener", (e, t) => ({ eventName: e, args: t })), nO = dr("NgModule", e => e, void 0, void 0, (e, t) => LD(e, t)), hs = class {
    ngModuleFactory;
    componentFactories;
    constructor(t, n) { this.ngModuleFactory = t, this.componentFactories = n; }
}, oO = (() => { class e {
    compileModuleSync(n) { return new Un(n); }
    compileModuleAsync(n) { return Promise.resolve(this.compileModuleSync(n)); }
    compileModuleAndAllComponentsSync(n) { let o = this.compileModuleSync(n), r = un(n), i = Mn(r.declarations).reduce((s, a) => { let c = q(a); return c && s.push(new At(c)), s; }, []); return new hs(o, i); }
    compileModuleAndAllComponentsAsync(n) { return Promise.resolve(this.compileModuleAndAllComponentsSync(n)); }
    clearCache() { }
    clearCacheFor(n) { }
    getModuleId(n) { }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = B({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })(), ZD = new S(""), cu = class {
}, rO = (() => { class e {
    zone = D(j);
    changeDetectionScheduler = D(et);
    applicationRef = D(Fe);
    applicationErrorHandler = D(Mt);
    _onMicrotaskEmptySubscription;
    initialize() { this._onMicrotaskEmptySubscription || (this._onMicrotaskEmptySubscription = this.zone.onMicrotaskEmpty.subscribe({ next: () => { this.changeDetectionScheduler.runningTick || this.zone.run(() => { try {
            this.applicationRef.dirtyFlags |= 1, this.applicationRef._tick();
        }
        catch (n) {
            this.applicationErrorHandler(n);
        } }); } })); }
    ngOnDestroy() { this._onMicrotaskEmptySubscription?.unsubscribe(); }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = B({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })(), YD = new S("", { factory: () => !1 });
function Ia({ ngZoneFactory: e, ignoreChangesOutsideZone: t, scheduleInRootZone: n }) { return e ??= () => new j(He(W({}, Da()), { scheduleInRootZone: n })), [{ provide: j, useFactory: e }, { provide: vt, multi: !0, useFactory: () => { let o = D(rO, { optional: !0 }); return () => o.initialize(); } }, { provide: vt, multi: !0, useFactory: () => { let o = D(sO); return () => { o.initialize(); }; } }, t === !0 ? { provide: Ac, useValue: !0 } : [], { provide: gi, useValue: n ?? Lm }, { provide: Mt, useFactory: () => { let o = D(j), r = D(Et), i; return s => { o.runOutsideAngular(() => { r.destroyed && !i ? setTimeout(() => { throw s; }) : (i ??= r.get(pi), i.handleError(s)); }); }; } }]; }
function iO(e) { let t = e?.ignoreChangesOutsideZone, n = e?.scheduleInRootZone, o = Ia({ ngZoneFactory: () => { let r = Da(e); return r.scheduleInRootZone = n, r.shouldCoalesceEventChangeDetection && K("NgZone_CoalesceEvent"), new j(r); }, ignoreChangesOutsideZone: t, scheduleInRootZone: n }); return Ye([{ provide: YD, useValue: !0 }, { provide: mn, useValue: !1 }, o]); }
function Da(e) { return { enableLongStackTrace: !1, shouldCoalesceEventChangeDetection: e?.eventCoalescing ?? !1, shouldCoalesceRunChangeDetection: e?.runCoalescing ?? !1 }; }
var sO = (() => { class e {
    subscription = new du;
    initialized = !1;
    zone = D(j);
    pendingTasks = D(Nt);
    initialize() { if (this.initialized)
        return; this.initialized = !0; let n = null; !this.zone.isStable && !this.zone.hasPendingMacrotasks && !this.zone.hasPendingMicrotasks && (n = this.pendingTasks.add()), this.zone.runOutsideAngular(() => { this.subscription.add(this.zone.onStable.subscribe(() => { j.assertNotInAngularZone(), queueMicrotask(() => { n !== null && !this.zone.hasPendingMacrotasks && !this.zone.hasPendingMicrotasks && (this.pendingTasks.remove(n), n = null); }); })); }), this.subscription.add(this.zone.onUnstable.subscribe(() => { j.assertInAngularZone(), n ??= this.pendingTasks.add(); })); }
    ngOnDestroy() { this.subscription.unsubscribe(); }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = B({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })();
var Ca = (() => { class e {
    applicationErrorHandler = D(Mt);
    appRef = D(Fe);
    taskService = D(Nt);
    ngZone = D(j);
    zonelessEnabled = D(mn);
    tracing = D(ro, { optional: !0 });
    disableScheduling = D(Ac, { optional: !0 }) ?? !1;
    zoneIsDefined = typeof Zone < "u" && !!Zone.root.run;
    schedulerTickApplyArgs = [{ data: { __scheduler_tick__: !0 } }];
    subscriptions = new du;
    angularZoneId = this.zoneIsDefined ? this.ngZone._inner?.get(Yi) : null;
    scheduleInRootZone = !this.zonelessEnabled && this.zoneIsDefined && (D(gi, { optional: !0 }) ?? !1);
    cancelScheduledCallback = null;
    useMicrotaskScheduler = !1;
    runningTick = !1;
    pendingRenderTaskId = null;
    constructor() { this.subscriptions.add(this.appRef.afterTick.subscribe(() => { this.runningTick || this.cleanup(); })), this.subscriptions.add(this.ngZone.onUnstable.subscribe(() => { this.runningTick || this.cleanup(); })), this.disableScheduling ||= !this.zonelessEnabled && (this.ngZone instanceof Ln || !this.zoneIsDefined); }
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
        return; let r = this.useMicrotaskScheduler ? Jp : Fm; this.pendingRenderTaskId = this.taskService.add(), this.scheduleInRootZone ? this.cancelScheduledCallback = Zone.root.run(() => r(() => this.tick())) : this.cancelScheduledCallback = this.ngZone.runOutsideAngular(() => r(() => this.tick())); }
    shouldScheduleTick(n) { return !(this.disableScheduling && !n || this.appRef.destroyed || this.pendingRenderTaskId !== null || this.runningTick || this.appRef._runningTick || !this.zonelessEnabled && this.zoneIsDefined && Zone.current.get(Yi + this.angularZoneId)); }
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
    } this.useMicrotaskScheduler = !0, Jp(() => { this.useMicrotaskScheduler = !1, this.taskService.remove(n); }); }
    ngOnDestroy() { this.subscriptions.unsubscribe(), this.cleanup(); }
    cleanup() { if (this.runningTick = !1, this.cancelScheduledCallback?.(), this.cancelScheduledCallback = null, this.pendingRenderTaskId !== null) {
        let n = this.pendingRenderTaskId;
        this.pendingRenderTaskId = null, this.taskService.remove(n);
    } }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = B({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })();
function aO() { return K("NgZoneless"), Ye([{ provide: et, useExisting: Ca }, { provide: j, useClass: Ln }, { provide: mn, useValue: !0 }, { provide: gi, useValue: !1 }, []]); }
function cO() { return typeof $localize < "u" && $localize.locale || kr; }
var Nf = new S("", { providedIn: "root", factory: () => D(Nf, { optional: !0, skipSelf: !0 }) || cO() }), lO = new S("", { providedIn: "root", factory: () => IA }), uO = new S(""), dO = new S(""), KD = (function (e) { return e[e.Error = 0] = "Error", e[e.Warning = 1] = "Warning", e[e.Ignore = 2] = "Ignore", e; })(KD || {}), lu = class {
    name;
    callback;
    constructor(t, n) { this.name = t, this.callback = n; }
};
function fO(e) { return e.map(t => t.nativeElement); }
var ur = class {
    nativeNode;
    constructor(t) { this.nativeNode = t; }
    get parent() { let t = this.nativeNode.parentNode; return t ? new en(t) : null; }
    get injector() { return TM(this.nativeNode); }
    get componentInstance() { let t = this.nativeNode; return t && (Bp(t) || CM(t)); }
    get context() { return Bp(this.nativeNode) || DM(this.nativeNode); }
    get listeners() { return SM(this.nativeNode).filter(t => t.type === "dom"); }
    get references() { return _M(this.nativeNode); }
    get providerTokens() { return MM(this.nativeNode); }
}, en = class extends ur {
    constructor(t) { super(t); }
    get nativeElement() { return this.nativeNode.nodeType == Node.ELEMENT_NODE ? this.nativeNode : null; }
    get name() { let t = Ee(this.nativeNode), n = t ? t.lView : null; return n !== null ? n[y].data[t.nodeIndex].value : this.nativeNode.nodeName; }
    get properties() { let t = Ee(this.nativeNode), n = t ? t.lView : null; if (n === null)
        return {}; let o = n[y].data, r = o[t.nodeIndex], i = {}; return pO(this.nativeElement, i), gO(i, r, n, o), i; }
    get attributes() { let t = {}, n = this.nativeElement; if (!n)
        return t; let o = Ee(n), r = o ? o.lView : null; if (r === null)
        return {}; let i = r[y].data[o.nodeIndex].attrs, s = []; if (i) {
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
        n.push(zn(r));
    } return n; }
    get children() { let t = this.nativeElement; if (!t)
        return []; let n = t.children, o = []; for (let r = 0; r < n.length; r++) {
        let i = n[r];
        o.push(zn(i));
    } return o; }
    query(t) { return this.queryAll(t)[0] || null; }
    queryAll(t) { let n = []; return Vh(this, t, n, !0), n; }
    queryAllNodes(t) { let n = []; return Vh(this, t, n, !1), n; }
    triggerEventHandler(t, n) { let o = this.nativeNode, r = []; this.listeners.forEach(i => { if (i.name === t) {
        let s = i.callback;
        s.call(o, n), r.push(s);
    } }), typeof o.eventListeners == "function" && o.eventListeners(t).forEach(i => { if (i.toString().indexOf("__ngUnwrap__") !== -1) {
        let s = i("__ngUnwrap__");
        return r.indexOf(s) === -1 && s.call(o, n);
    } }); }
};
function pO(e, t) { if (e) {
    let n = Object.getPrototypeOf(e), o = Node.prototype;
    for (; n !== null && n !== o;) {
        let r = Object.getOwnPropertyDescriptors(n);
        for (let i in r)
            if (!i.startsWith("__") && !i.startsWith("on")) {
                let s = e[i];
                hO(s) && (t[i] = s);
            }
        n = Object.getPrototypeOf(n);
    }
} }
function hO(e) { return typeof e == "string" || typeof e == "boolean" || typeof e == "number" || e === null; }
function Vh(e, t, n, o) { let r = Ee(e.nativeNode), i = r ? r.lView : null; if (i !== null) {
    let s = i[y].data[r.nodeIndex];
    $t(s, i, t, n, o, e.nativeNode);
}
else
    _f(e.nativeNode, t, n, o); }
function $t(e, t, n, o, r, i) { let s = up(e, t); if (e.type & 11) {
    if (rl(s, n, o, r, i), ye(e)) {
        let c = de(e.index, t);
        c && c[y].firstChild && $t(c[y].firstChild, c, n, o, r, i);
    }
    else
        e.child && $t(e.child, t, n, o, r, i), s && _f(s, n, o, r);
    let a = t[e.index];
    X(a) && Bh(a, n, o, r, i);
}
else if (e.type & 4) {
    let a = t[e.index];
    rl(a[xe], n, o, r, i), Bh(a, n, o, r, i);
}
else if (e.type & 16) {
    let a = t[Z], l = a[ce].projection[e.projection];
    if (Array.isArray(l))
        for (let u of l)
            rl(u, n, o, r, i);
    else if (l) {
        let u = a[z], d = u[y].data[l.index];
        $t(d, u, n, o, r, i);
    }
}
else
    e.child && $t(e.child, t, n, o, r, i); if (i !== s) {
    let a = e.flags & 2 ? e.projectionNext : e.next;
    a && $t(a, t, n, o, r, i);
} }
function Bh(e, t, n, o, r) { for (let i = H; i < e.length; i++) {
    let s = e[i], a = s[y].firstChild;
    a && $t(a, s, t, n, o, r);
} }
function rl(e, t, n, o, r) { if (r !== e) {
    let i = zn(e);
    if (!i)
        return;
    (o && i instanceof en && t(i) && n.indexOf(i) === -1 || !o && t(i) && n.indexOf(i) === -1) && n.push(i);
} }
function _f(e, t, n, o) { let r = e.childNodes, i = r.length; for (let s = 0; s < i; s++) {
    let a = r[s], c = zn(a);
    c && ((o && c instanceof en && t(c) && n.indexOf(c) === -1 || !o && t(c) && n.indexOf(c) === -1) && n.push(c), _f(a, t, n, o));
} }
function gO(e, t, n, o) { let r = t.propertyBindings; if (r !== null)
    for (let i = 0; i < r.length; i++) {
        let s = r[i], c = o[s].split(qN), l = c[0];
        if (c.length > 1) {
            let u = c[1];
            for (let d = 1; d < c.length - 1; d++)
                u += N(n[s + d - 1]) + c[d + 1];
            e[l] = u;
        }
        else
            e[l] = n[s];
    } }
var il = "__ng_debug__";
function zn(e) { return e instanceof Node ? (e.hasOwnProperty(il) || (e[il] = e.nodeType == Node.ELEMENT_NODE ? new en(e) : new ur(e)), e[il]) : null; }
var Rf = { JSACTION: "__jsaction", OWNER: "__owner" }, tC = {};
function mO(e) { return e[Rf.JSACTION]; }
function JD(e, t) { e[Rf.JSACTION] = t; }
function yO(e) { return tC[e]; }
function vO(e, t) { tC[e] = t; }
var C = { AUXCLICK: "auxclick", CHANGE: "change", CLICK: "click", CLICKMOD: "clickmod", CLICKONLY: "clickonly", DBLCLICK: "dblclick", FOCUS: "focus", FOCUSIN: "focusin", BLUR: "blur", FOCUSOUT: "focusout", SUBMIT: "submit", KEYDOWN: "keydown", KEYPRESS: "keypress", KEYUP: "keyup", MOUSEUP: "mouseup", MOUSEDOWN: "mousedown", MOUSEOVER: "mouseover", MOUSEOUT: "mouseout", MOUSEENTER: "mouseenter", MOUSELEAVE: "mouseleave", MOUSEMOVE: "mousemove", POINTERUP: "pointerup", POINTERDOWN: "pointerdown", POINTEROVER: "pointerover", POINTEROUT: "pointerout", POINTERENTER: "pointerenter", POINTERLEAVE: "pointerleave", POINTERMOVE: "pointermove", POINTERCANCEL: "pointercancel", GOTPOINTERCAPTURE: "gotpointercapture", LOSTPOINTERCAPTURE: "lostpointercapture", ERROR: "error", LOAD: "load", UNLOAD: "unload", TOUCHSTART: "touchstart", TOUCHEND: "touchend", TOUCHMOVE: "touchmove", INPUT: "input", SCROLL: "scroll", TOGGLE: "toggle", CUSTOM: "_custom" }, EO = [C.MOUSEENTER, C.MOUSELEAVE, "pointerenter", "pointerleave"], IO = [C.CLICK, C.DBLCLICK, C.FOCUSIN, C.FOCUSOUT, C.KEYDOWN, C.KEYUP, C.KEYPRESS, C.MOUSEOVER, C.MOUSEOUT, C.SUBMIT, C.TOUCHSTART, C.TOUCHEND, C.TOUCHMOVE, "touchcancel", "auxclick", "change", "compositionstart", "compositionupdate", "compositionend", "beforeinput", "input", "select", "copy", "cut", "paste", "mousedown", "mouseup", "wheel", "contextmenu", "dragover", "dragenter", "dragleave", "drop", "dragstart", "dragend", "pointerdown", "pointermove", "pointerup", "pointercancel", "pointerover", "pointerout", "gotpointercapture", "lostpointercapture", "ended", "loadedmetadata", "pagehide", "pageshow", "visibilitychange", "beforematch"], nC = [C.FOCUS, C.BLUR, C.ERROR, C.LOAD, C.TOGGLE], Sa = e => nC.indexOf(e) >= 0, DO = IO.concat(nC), oC = e => DO.indexOf(e) >= 0;
function CO(e) { return e === C.MOUSEENTER ? C.MOUSEOVER : e === C.MOUSELEAVE ? C.MOUSEOUT : e === C.POINTERENTER ? C.POINTEROVER : e === C.POINTERLEAVE ? C.POINTEROUT : e; }
function TO(e, t, n, o) { let r = !1; Sa(t) && (r = !0); let i = typeof o == "boolean" ? { capture: r, passive: o } : r; return e.addEventListener(t, n, i), { eventType: t, handler: n, capture: r, passive: o }; }
function MO(e, t) { if (e.removeEventListener) {
    let n = typeof t.passive == "boolean" ? { capture: t.capture } : t.capture;
    e.removeEventListener(t.eventType, t.handler, n);
}
else
    e.detachEvent && e.detachEvent(`on${t.eventType}`, t.handler); }
function NO(e) { e.preventDefault ? e.preventDefault() : e.returnValue = !1; }
var XD = typeof navigator < "u" && /Macintosh/.test(navigator.userAgent);
function _O(e) { return e.which === 2 || e.which == null && e.button === 4; }
function wO(e) { return XD && e.metaKey || !XD && e.ctrlKey || _O(e) || e.shiftKey; }
function SO(e, t, n) { let o = e.relatedTarget; return (e.type === C.MOUSEOVER && t === C.MOUSEENTER || e.type === C.MOUSEOUT && t === C.MOUSELEAVE || e.type === C.POINTEROVER && t === C.POINTERENTER || e.type === C.POINTEROUT && t === C.POINTERLEAVE) && (!o || o !== n && !n.contains(o)); }
function bO(e, t) { let n = {}; for (let o in e) {
    if (o === "srcElement" || o === "target")
        continue;
    let r = o, i = e[r];
    typeof i != "function" && (n[r] = i);
} return e.type === C.MOUSEOVER ? n.type = C.MOUSEENTER : e.type === C.MOUSEOUT ? n.type = C.MOUSELEAVE : e.type === C.POINTEROVER ? n.type = C.POINTERENTER : n.type = C.POINTERLEAVE, n.target = n.srcElement = t, n.bubbles = !1, n._originalEvent = e, n; }
var AO = typeof navigator < "u" && /iPhone|iPad|iPod/.test(navigator.userAgent), _a = class {
    element;
    handlerInfos = [];
    constructor(t) { this.element = t; }
    addEventListener(t, n, o) { AO && (this.element.style.cursor = "pointer"), this.handlerInfos.push(TO(this.element, t, n(this.element), o)); }
    cleanUp() { for (let t = 0; t < this.handlerInfos.length; t++)
        MO(this.element, this.handlerInfos[t]); this.handlerInfos = []; }
}, RO = { NAMESPACE_ACTION_SEPARATOR: ".", EVENT_ACTION_SEPARATOR: ":" };
function Ot(e) { return e.eventType; }
function Of(e, t) { e.eventType = t; }
function Ma(e) { return e.event; }
function rC(e, t) { e.event = t; }
function iC(e) { return e.targetElement; }
function sC(e, t) { e.targetElement = t; }
function aC(e) { return e.eic; }
function OO(e, t) { e.eic = t; }
function kO(e) { return e.timeStamp; }
function xO(e, t) { e.timeStamp = t; }
function Na(e) { return e.eia; }
function cC(e, t, n) { e.eia = [t, n]; }
function wf(e) { e.eia = void 0; }
function Ta(e) { return e[1]; }
function PO(e) { return e.eirp; }
function lC(e, t) { e.eirp = t; }
function uC(e) { return e.eir; }
function dC(e, t) { e.eir = t; }
function fC(e) { return { eventType: e.eventType, event: e.event, targetElement: e.targetElement, eic: e.eic, eia: e.eia, timeStamp: e.timeStamp, eirp: e.eirp, eiack: e.eiack, eir: e.eir }; }
function LO(e, t, n, o, r, i, s, a) { return { eventType: e, event: t, targetElement: n, eic: o, timeStamp: r, eia: i, eirp: s, eiack: a }; }
var Sf = class e {
    eventInfo;
    constructor(t) { this.eventInfo = t; }
    getEventType() { return Ot(this.eventInfo); }
    setEventType(t) { Of(this.eventInfo, t); }
    getEvent() { return Ma(this.eventInfo); }
    setEvent(t) { rC(this.eventInfo, t); }
    getTargetElement() { return iC(this.eventInfo); }
    setTargetElement(t) { sC(this.eventInfo, t); }
    getContainer() { return aC(this.eventInfo); }
    setContainer(t) { OO(this.eventInfo, t); }
    getTimestamp() { return kO(this.eventInfo); }
    setTimestamp(t) { xO(this.eventInfo, t); }
    getAction() { let t = Na(this.eventInfo); if (t)
        return { name: t[0], element: t[1] }; }
    setAction(t) { if (!t) {
        wf(this.eventInfo);
        return;
    } cC(this.eventInfo, t.name, t.element); }
    getIsReplay() { return PO(this.eventInfo); }
    setIsReplay(t) { lC(this.eventInfo, t); }
    getResolved() { return uC(this.eventInfo); }
    setResolved(t) { dC(this.eventInfo, t); }
    clone() { return new e(fC(this.eventInfo)); }
}, FO = {}, HO = /\s*;\s*/, jO = C.CLICK, bf = class {
    a11yClickSupport = !1;
    clickModSupport = !0;
    syntheticMouseEventSupport;
    updateEventInfoForA11yClick = void 0;
    preventDefaultForA11yClick = void 0;
    populateClickOnlyAction = void 0;
    constructor({ syntheticMouseEventSupport: t = !1, clickModSupport: n = !0 } = {}) { this.syntheticMouseEventSupport = t, this.clickModSupport = n; }
    resolveEventType(t) { this.clickModSupport && Ot(t) === C.CLICK && wO(Ma(t)) ? Of(t, C.CLICKMOD) : this.a11yClickSupport && this.updateEventInfoForA11yClick(t); }
    resolveAction(t) { uC(t) || (this.populateAction(t, iC(t)), dC(t, !0)); }
    resolveParentAction(t) { let n = Na(t), o = n && Ta(n); wf(t); let r = o && this.getParentNode(o); r && this.populateAction(t, r); }
    populateAction(t, n) { let o = n; for (; o && o !== aC(t) && (o.nodeType === Node.ELEMENT_NODE && this.populateActionOnElement(o, t), !Na(t));)
        o = this.getParentNode(o); let r = Na(t); if (r && (this.a11yClickSupport && this.preventDefaultForA11yClick(t), this.syntheticMouseEventSupport && (Ot(t) === C.MOUSEENTER || Ot(t) === C.MOUSELEAVE || Ot(t) === C.POINTERENTER || Ot(t) === C.POINTERLEAVE)))
        if (SO(Ma(t), Ot(t), Ta(r))) {
            let i = bO(Ma(t), Ta(r));
            rC(t, i), sC(t, Ta(r));
        }
        else
            wf(t); }
    getParentNode(t) { let n = t[Rf.OWNER]; if (n)
        return n; let o = t.parentNode; return o?.nodeName === "#document-fragment" ? o?.host ?? null : o; }
    populateActionOnElement(t, n) { let o = this.parseActions(t), r = o[Ot(n)]; r !== void 0 && cC(n, r, t), this.a11yClickSupport && this.populateClickOnlyAction(t, n, o); }
    parseActions(t) { let n = mO(t); if (!n) {
        let o = t.getAttribute(yn.JSACTION);
        if (!o)
            n = FO, JD(t, n);
        else {
            if (n = yO(o), !n) {
                n = {};
                let r = o.split(HO);
                for (let i = 0; i < r.length; i++) {
                    let s = r[i];
                    if (!s)
                        continue;
                    let a = s.indexOf(RO.EVENT_ACTION_SEPARATOR), c = a !== -1, l = c ? s.substr(0, a).trim() : jO, u = c ? s.substr(a + 1).trim() : s;
                    n[l] = u;
                }
                vO(o, n);
            }
            JD(t, n);
        }
    } return n; }
    addA11yClickSupport(t, n, o) { this.a11yClickSupport = !0, this.updateEventInfoForA11yClick = t, this.preventDefaultForA11yClick = n, this.populateClickOnlyAction = o; }
}, pC = (function (e) { return e[e.I_AM_THE_JSACTION_FRAMEWORK = 0] = "I_AM_THE_JSACTION_FRAMEWORK", e; })(pC || {}), Af = class {
    dispatchDelegate;
    actionResolver;
    eventReplayer;
    eventReplayScheduled = !1;
    replayEventInfoWrappers = [];
    constructor(t, { actionResolver: n, eventReplayer: o } = {}) { this.dispatchDelegate = t, this.actionResolver = n, this.eventReplayer = o; }
    dispatch(t) { let n = new Sf(t); this.actionResolver?.resolveEventType(t), this.actionResolver?.resolveAction(t); let o = n.getAction(); if (o && VO(o.element, n) && NO(n.getEvent()), this.eventReplayer && n.getIsReplay()) {
        this.scheduleEventInfoWrapperReplay(n);
        return;
    } this.dispatchDelegate(n); }
    scheduleEventInfoWrapperReplay(t) { this.replayEventInfoWrappers.push(t), !this.eventReplayScheduled && (this.eventReplayScheduled = !0, Promise.resolve().then(() => { this.eventReplayScheduled = !1, this.eventReplayer(this.replayEventInfoWrappers); })); }
};
function VO(e, t) { return e.tagName === "A" && (t.getEventType() === C.CLICK || t.getEventType() === C.CLICKMOD); }
var hC = Symbol.for("propagationStopped"), kf = { REPLAY: 101 };
var BO = "`preventDefault` called during event replay.";
var UO = "`composedPath` called during event replay.", wa = class {
    dispatchDelegate;
    clickModSupport;
    actionResolver;
    dispatcher;
    constructor(t, n = !0) { this.dispatchDelegate = t, this.clickModSupport = n, this.actionResolver = new bf({ clickModSupport: n }), this.dispatcher = new Af(o => { this.dispatchToDelegate(o); }, { actionResolver: this.actionResolver }); }
    dispatch(t) { this.dispatcher.dispatch(t); }
    dispatchToDelegate(t) { for (t.getIsReplay() && qO(t), $O(t); t.getAction();) {
        if (WO(t), Sa(t.getEventType()) && t.getAction().element !== t.getTargetElement() || (this.dispatchDelegate(t.getEvent(), t.getAction().name), GO(t)))
            return;
        this.actionResolver.resolveParentAction(t.eventInfo);
    } }
};
function $O(e) { let t = e.getEvent(), n = e.getEvent().stopPropagation.bind(t), o = () => { t[hC] = !0, n(); }; sn(t, "stopPropagation", o), sn(t, "stopImmediatePropagation", o); }
function GO(e) { return !!e.getEvent()[hC]; }
function qO(e) { let t = e.getEvent(), n = e.getTargetElement(), o = t.preventDefault.bind(t); sn(t, "target", n), sn(t, "eventPhase", kf.REPLAY), sn(t, "preventDefault", () => { throw o(), new Error(BO + ""); }), sn(t, "composedPath", () => { throw new Error(UO + ""); }); }
function WO(e) { let t = e.getEvent(), n = e.getAction()?.element; n && sn(t, "currentTarget", n, { configurable: !0 }); }
function sn(e, t, n, { configurable: o = !1 } = {}) { Object.defineProperty(e, t, { value: n, configurable: o }); }
function gC(e, t) { e.ecrd(n => { t.dispatch(n); }, pC.I_AM_THE_JSACTION_FRAMEWORK); }
function zO(e) { return e?.q ?? []; }
function QO(e) { e && (eC(e.c, e.et, e.h), eC(e.c, e.etc, e.h, !0)); }
function eC(e, t, n, o) { for (let r = 0; r < t.length; r++)
    e.removeEventListener(t[r], n, o); }
var ZO = !1, mC = (() => { class e {
    static MOUSE_SPECIAL_SUPPORT = ZO;
    containerManager;
    eventHandlers = {};
    browserEventTypeToExtraEventTypes = {};
    dispatcher = null;
    queuedEventInfos = [];
    constructor(n) { this.containerManager = n; }
    handleEvent(n, o, r) { let i = LO(n, o, o.target, r, Date.now()); this.handleEventInfo(i); }
    handleEventInfo(n) { if (!this.dispatcher) {
        lC(n, !0), this.queuedEventInfos?.push(n);
        return;
    } this.dispatcher(n); }
    addEvent(n, o, r) { if (n in this.eventHandlers || !this.containerManager || !e.MOUSE_SPECIAL_SUPPORT && EO.indexOf(n) >= 0)
        return; let i = (a, c, l) => { this.handleEvent(a, c, l); }; this.eventHandlers[n] = i; let s = CO(o || n); if (s !== n) {
        let a = this.browserEventTypeToExtraEventTypes[s] || [];
        a.push(n), this.browserEventTypeToExtraEventTypes[s] = a;
    } this.containerManager.addEventListener(s, a => c => { i(n, c, a); }, r); }
    replayEarlyEvents(n = window._ejsa) { n && (this.replayEarlyEventInfos(n.q), QO(n), delete window._ejsa); }
    replayEarlyEventInfos(n) { for (let o = 0; o < n.length; o++) {
        let r = n[o], i = this.getEventTypesForBrowserEventType(r.eventType);
        for (let s = 0; s < i.length; s++) {
            let a = fC(r);
            Of(a, i[s]), this.handleEventInfo(a);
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
function yC(e, t = window) { return zO(t._ejsas?.[e]); }
function xf(e, t = window) { t._ejsas && (t._ejsas[e] = void 0); }
import "rxjs";
import "@angular/core/primitives/signals";
import "@angular/core/primitives/di";
import "rxjs/operators";
typeof globalThis.ngServerMode > "u" && (globalThis.ngServerMode = typeof window > "u");
var La = Symbol("InputSignalNode#UNSET"), FC = He(W({}, Ba), { transformFn: void 0, applyValueToInputSignal(e, t) { Va(e, t); } }), wP = Symbol();
function HC(e, t) { let n = Object.create(FC); n.value = e, n.transformFn = t?.transform; function o() { if (jr(n), n.value === La) {
    let r = null;
    throw new _(-950, r);
} return n.value; } return o[mt] = n, o; }
var po = (function (e) { return e[e.Directive = 0] = "Directive", e[e.Component = 1] = "Component", e[e.Injectable = 2] = "Injectable", e[e.Pipe = 3] = "Pipe", e[e.NgModule = 4] = "NgModule", e; })(po || {});
var vC = class {
    attributeName;
    constructor(t) { this.attributeName = t; }
    __NG_ELEMENT_ID__ = () => ms(this.attributeName);
    toString() { return `HostAttributeToken ${this.attributeName}`; }
}, YO = new S("");
YO.__NG_ELEMENT_ID__ = e => { let t = M(); if (t === null)
    throw new _(204, !1); if (t.type & 2)
    return t.value; if (e & 8)
    return null; throw new _(204, !1); };
function SP(e) { return new kc; }
function EC(e, t) { return HC(e, t); }
function KO(e) { return HC(La, e); }
var bP = (EC.required = KO, EC);
function IC(e, t) { return Id(t); }
function JO(e, t) { return Dd(t); }
var AP = (IC.required = JO, IC);
function RP(e, t) { return Cd(t); }
function DC(e, t) { return Id(t); }
function XO(e, t) { return Dd(t); }
var OP = (DC.required = XO, DC);
function kP(e, t) { return Cd(t); }
function jC(e, t) { let n = Object.create(FC), o = new kc; n.value = e; function r() { return jr(n), CC(n.value), n.value; } return r[mt] = n, r.asReadonly = Sp.bind(r), r.set = i => { n.equal(n.value, i) || (Va(n, i), o.emit(i)); }, r.update = i => { CC(n.value), r.set(i(n.value)); }, r.subscribe = o.subscribe.bind(o), r.destroyRef = o.destroyRef, r; }
function CC(e) { if (e === La)
    throw new _(952, !1); }
function TC(e, t) { return jC(e, t); }
function ek(e) { return jC(La, e); }
var xP = (TC.required = ek, TC), VC = !0, go = class {
}, PP = at("ContentChildren", (e, t = {}) => W({ selector: e, first: !1, isViewQuery: !1, descendants: !1, emitDistinctChangesOnly: VC }, t), go), LP = at("ContentChild", (e, t = {}) => W({ selector: e, first: !0, isViewQuery: !1, descendants: !0 }, t), go), FP = at("ViewChildren", (e, t = {}) => W({ selector: e, first: !1, isViewQuery: !0, descendants: !0, emitDistinctChangesOnly: VC }, t), go), HP = at("ViewChild", (e, t) => W({ selector: e, first: !0, isViewQuery: !0, descendants: !0 }, t), go);
function tk(e, t, n) { let o = new Un(n); return Promise.resolve(o); }
function MC(e) { for (let t = e.length - 1; t >= 0; t--)
    if (e[t] !== void 0)
        return e[t]; }
var Ra = new S(""), nk = new S("");
function Lr(e) { return !e.moduleRef; }
function BC(e) { let t = Lr(e) ? e.r3Injector : e.moduleRef.injector, n = t.get(j); return n.run(() => { Lr(e) ? e.r3Injector.resolveInjectorInitializers() : e.moduleRef.resolveInjectorInitializers(); let o = t.get(Mt), r; if (n.runOutsideAngular(() => { r = n.onError.subscribe({ next: o }); }), Lr(e)) {
    let i = () => t.destroy(), s = e.platformInjector.get(Ra);
    s.add(i), t.onDestroy(() => { r.unsubscribe(), s.delete(i); });
}
else {
    let i = () => e.moduleRef.destroy(), s = e.platformInjector.get(Ra);
    s.add(i), e.moduleRef.onDestroy(() => { Bo(e.allPlatformModules, e.moduleRef), r.unsubscribe(), s.delete(i); });
} return rk(o, n, () => { let i = t.get(Nt), s = i.add(), a = t.get(Ld); return a.runInitializers(), a.donePromise.then(() => { let c = t.get(Nf, kr); if (GE(c || kr), !t.get(nk, !0))
    return Lr(e) ? t.get(Fe) : (e.allPlatformModules.push(e.moduleRef), e.moduleRef); if (Lr(e)) {
    let u = t.get(Fe);
    return e.rootComponent !== void 0 && u.bootstrap(e.rootComponent), u;
}
else
    return UC?.(e.moduleRef, e.allPlatformModules), e.moduleRef; }).finally(() => void i.remove(s)); }); }); }
var UC;
function NC() { UC = ok; }
function ok(e, t) { let n = e.injector.get(Fe); if (e._bootstrapComponents.length > 0)
    e._bootstrapComponents.forEach(o => n.bootstrap(o));
else if (e.instance.ngDoBootstrap)
    e.instance.ngDoBootstrap(n);
else
    throw new _(-403, !1); t.push(e); }
function rk(e, t, n) { try {
    let o = n();
    return xd(o) ? o.catch(r => { throw t.runOutsideAngular(() => e(r)), r; }) : o;
}
catch (o) {
    throw t.runOutsideAngular(() => e(o)), o;
} }
var $C = (() => { class e {
    _injector;
    _modules = [];
    _destroyListeners = [];
    _destroyed = !1;
    constructor(n) { this._injector = n; }
    bootstrapModuleFactory(n, o) { let r = o?.scheduleInRootZone, i = () => jm(o?.ngZone, He(W({}, Da({ eventCoalescing: o?.ngZoneEventCoalescing, runCoalescing: o?.ngZoneRunCoalescing })), { scheduleInRootZone: r })), s = o?.ignoreChangesOutsideZone, a = [Ia({ ngZoneFactory: i, ignoreChangesOutsideZone: s }), { provide: et, useExisting: Ca }, wc], c = Ev(n.moduleType, this.injector, a); return NC(), BC({ moduleRef: c, allPlatformModules: this._modules, platformInjector: this.injector }); }
    bootstrapModule(n, o = []) { let r = Hd({}, o); return NC(), tk(this.injector, r, n).then(i => this.bootstrapModuleFactory(i, r)); }
    onDestroy(n) { this._destroyListeners.push(n); }
    get injector() { return this._injector; }
    destroy() { if (this._destroyed)
        throw new _(404, !1); this._modules.slice().forEach(o => o.destroy()), this._destroyListeners.forEach(o => o()); let n = this._injector.get(Ra, null); n && (n.forEach(o => o()), n.clear()), this._destroyed = !0; }
    get destroyed() { return this._destroyed; }
    static \u0275fac = function (o) { return new (o || e)(Oe(Me)); };
    static \u0275prov = B({ token: e, factory: e.\u0275fac, providedIn: "platform" });
} return e; })(), ho = null;
function ik(e) { if (Fa())
    throw new _(400, !1); Fd(), ho = typeof ngServerMode > "u" || !ngServerMode ? e : null; let t = e.get($C); return qC(e), t; }
function sk(e, t, n = []) { let o = `Platform: ${t}`, r = new S(o); return (i = []) => { let s = Fa(); if (!s) {
    let a = [...n, ...i, { provide: r, useValue: !0 }];
    s = e?.(a) ?? ik(GC(a, o));
} return typeof ngServerMode < "u" && ngServerMode ? s : ak(r); }; }
function GC(e = [], t) { return Me.create({ name: t, providers: [{ provide: ip, useValue: "platform" }, { provide: Ra, useValue: new Set([() => ho = null]) }, ...e] }); }
function ak(e) { let t = Fa(); if (!t)
    throw new _(-401, !1); return t; }
function Fa() { return typeof ngServerMode < "u" && ngServerMode ? null : ho?.get($C) ?? null; }
function jP() { Fa()?.destroy(); }
function ck(e = []) { if (ho)
    return ho; let t = GC(e); return (typeof ngServerMode > "u" || !ngServerMode) && (ho = t), Fd(), qC(t), t; }
function VP(e) { return Ye([{ provide: mu, useValue: e, multi: !0 }]); }
function qC(e) { let t = e.get(mu, null); ti(e, () => { t?.forEach(n => n()); }); }
function BP(e) { return Ye([]); }
function UP() { return !1; }
function $P() { }
function GP(e) { let t = Md(e); if (!t)
    throw WC(e); return new Un(t); }
function qP(e) { let t = Md(e); if (!t)
    throw WC(e); return t; }
function WC(e) { return new Error(`No module with ID ${e} loaded`); }
var lk = (() => { class e {
    static __NG_ELEMENT_ID__ = uk;
} return e; })();
function uk(e) { return dk(M(), g(), (e & 16) === 16); }
function dk(e, t, n) { if (ye(e) && !n) {
    let o = de(e.index, t);
    return new bt(o, o);
}
else if (e.type & 175) {
    let o = t[Z];
    return new bt(o, t);
} return null; }
var Ff = class extends lk {
}, _C = class extends Ff {
}, Oa = class {
    constructor() { }
    supports(t) { return rr(t); }
    create(t) { return new Hf(t); }
}, fk = (e, t) => t, Hf = class {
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
    constructor(t) { this._trackByFn = t || fk; }
    forEachItem(t) { let n; for (n = this._itHead; n !== null; n = n._next)
        t(n); }
    forEachOperation(t) { let n = this._itHead, o = this._removalsHead, r = 0, i = null; for (; n || o;) {
        let s = !o || n && n.currentIndex < wC(o, r, i) ? n : o, a = wC(s, r, i), c = s.currentIndex;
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
    diff(t) { if (t == null && (t = []), !rr(t))
        throw new _(900, !1); return this.check(t) ? this : null; }
    onDestroy() { }
    check(t) { this._reset(); let n = this._itHead, o = !1, r, i, s; if (Array.isArray(t)) {
        this.length = t.length;
        for (let a = 0; a < this.length; a++)
            i = t[a], s = this._trackByFn(a, i), n === null || !Object.is(n.trackById, s) ? (n = this._mismatch(n, i, s, a), o = !0) : (o && (n = this._verifyReinsertion(n, i, s, a)), Object.is(n.item, i) || this._addIdentityChange(n, i)), n = n._next;
    }
    else
        r = 0, Wy(t, a => { s = this._trackByFn(r, a), n === null || !Object.is(n.trackById, s) ? (n = this._mismatch(n, a, s, r), o = !0) : (o && (n = this._verifyReinsertion(n, a, s, r)), Object.is(n.item, a) || this._addIdentityChange(n, a)), n = n._next, r++; }), this.length = r; return this._truncate(n), this.collection = t, this.isDirty; }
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
    _mismatch(t, n, o, r) { let i; return t === null ? i = this._itTail : (i = t._prev, this._remove(t)), t = this._unlinkedRecords === null ? null : this._unlinkedRecords.get(o, null), t !== null ? (Object.is(t.item, n) || this._addIdentityChange(t, n), this._reinsertAfter(t, i, r)) : (t = this._linkedRecords === null ? null : this._linkedRecords.get(o, r), t !== null ? (Object.is(t.item, n) || this._addIdentityChange(t, n), this._moveAfter(t, i, r)) : t = this._addAfter(new jf(n, o), i, r)), t; }
    _verifyReinsertion(t, n, o, r) { let i = this._unlinkedRecords === null ? null : this._unlinkedRecords.get(o, null); return i !== null ? t = this._reinsertAfter(i, t._prev, r) : t.currentIndex != r && (t.currentIndex = r, this._addToMoves(t, r)), t; }
    _truncate(t) { for (; t !== null;) {
        let n = t._next;
        this._addToRemovals(this._unlink(t)), t = n;
    } this._unlinkedRecords !== null && this._unlinkedRecords.clear(), this._additionsTail !== null && (this._additionsTail._nextAdded = null), this._movesTail !== null && (this._movesTail._nextMoved = null), this._itTail !== null && (this._itTail._next = null), this._removalsTail !== null && (this._removalsTail._nextRemoved = null), this._identityChangesTail !== null && (this._identityChangesTail._nextIdentityChange = null); }
    _reinsertAfter(t, n, o) { this._unlinkedRecords !== null && this._unlinkedRecords.remove(t); let r = t._prevRemoved, i = t._nextRemoved; return r === null ? this._removalsHead = i : r._nextRemoved = i, i === null ? this._removalsTail = r : i._prevRemoved = r, this._insertAfter(t, n, o), this._addToMoves(t, o), t; }
    _moveAfter(t, n, o) { return this._unlink(t), this._insertAfter(t, n, o), this._addToMoves(t, o), t; }
    _addAfter(t, n, o) { return this._insertAfter(t, n, o), this._additionsTail === null ? this._additionsTail = this._additionsHead = t : this._additionsTail = this._additionsTail._nextAdded = t, t; }
    _insertAfter(t, n, o) { let r = n === null ? this._itHead : n._next; return t._next = r, t._prev = n, r === null ? this._itTail = t : r._prev = t, n === null ? this._itHead = t : n._next = t, this._linkedRecords === null && (this._linkedRecords = new ka), this._linkedRecords.put(t), t.currentIndex = o, t; }
    _remove(t) { return this._addToRemovals(this._unlink(t)); }
    _unlink(t) { this._linkedRecords !== null && this._linkedRecords.remove(t); let n = t._prev, o = t._next; return n === null ? this._itHead = o : n._next = o, o === null ? this._itTail = n : o._prev = n, t; }
    _addToMoves(t, n) { return t.previousIndex === n || (this._movesTail === null ? this._movesTail = this._movesHead = t : this._movesTail = this._movesTail._nextMoved = t), t; }
    _addToRemovals(t) { return this._unlinkedRecords === null && (this._unlinkedRecords = new ka), this._unlinkedRecords.put(t), t.currentIndex = null, t._nextRemoved = null, this._removalsTail === null ? (this._removalsTail = this._removalsHead = t, t._prevRemoved = null) : (t._prevRemoved = this._removalsTail, this._removalsTail = this._removalsTail._nextRemoved = t), t; }
    _addIdentityChange(t, n) { return t.item = n, this._identityChangesTail === null ? this._identityChangesTail = this._identityChangesHead = t : this._identityChangesTail = this._identityChangesTail._nextIdentityChange = t, t; }
}, jf = class {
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
}, Vf = class {
    _head = null;
    _tail = null;
    add(t) { this._head === null ? (this._head = this._tail = t, t._nextDup = null, t._prevDup = null) : (this._tail._nextDup = t, t._prevDup = this._tail, t._nextDup = null, this._tail = t); }
    get(t, n) { let o; for (o = this._head; o !== null; o = o._nextDup)
        if ((n === null || n <= o.currentIndex) && Object.is(o.trackById, t))
            return o; return null; }
    remove(t) { let n = t._prevDup, o = t._nextDup; return n === null ? this._head = o : n._nextDup = o, o === null ? this._tail = n : o._prevDup = n, this._head === null; }
}, ka = class {
    map = new Map;
    put(t) { let n = t.trackById, o = this.map.get(n); o || (o = new Vf, this.map.set(n, o)), o.add(t); }
    get(t, n) { let o = t, r = this.map.get(o); return r ? r.get(t, n) : null; }
    remove(t) { let n = t.trackById; return this.map.get(n).remove(t) && this.map.delete(n), t; }
    get isEmpty() { return this.map.size === 0; }
    clear() { this.map.clear(); }
};
function wC(e, t, n) { let o = e.previousIndex; if (o === null)
    return o; let r = 0; return n && o < n.length && (r = n[o]), o + t + r; }
var xa = class {
    constructor() { }
    supports(t) { return t instanceof Map || na(t); }
    create() { return new Bf; }
}, Bf = class {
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
    else if (!(t instanceof Map || na(t)))
        throw new _(900, !1); return this.check(t) ? this : null; }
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
    } let o = new Uf(t); return this._records.set(t, o), o.currentValue = n, this._addToAdditions(o), o; }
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
}, Uf = class {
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
function SC() { return new zC([new Oa]); }
var zC = (() => { class e {
    factories;
    static \u0275prov = B({ token: e, providedIn: "root", factory: SC });
    constructor(n) { this.factories = n; }
    static create(n, o) { if (o != null) {
        let r = o.factories.slice();
        n = n.concat(r);
    } return new e(n); }
    static extend(n) { return { provide: e, useFactory: () => { let o = D(e, { optional: !0, skipSelf: !0 }); return e.create(n, o || SC()); } }; }
    find(n) { let o = this.factories.find(r => r.supports(n)); if (o != null)
        return o; throw new _(901, !1); }
} return e; })();
function bC() { return new QC([new xa]); }
var QC = (() => { class e {
    static \u0275prov = B({ token: e, providedIn: "root", factory: bC });
    factories;
    constructor(n) { this.factories = n; }
    static create(n, o) { if (o) {
        let r = o.factories.slice();
        n = n.concat(r);
    } return new e(n); }
    static extend(n) { return { provide: e, useFactory: () => { let o = D(e, { optional: !0, skipSelf: !0 }); return e.create(n, o || bC()); } }; }
    find(n) { let o = this.factories.find(r => r.supports(n)); if (o)
        return o; throw new _(901, !1); }
} return e; })(), pk = [new xa], hk = [new Oa], WP = new zC(hk), zP = new QC(pk), QP = sk(null, "core", []), ZP = (() => { class e {
    constructor(n) { }
    static \u0275fac = function (o) { return new (o || e)(Oe(Fe)); };
    static \u0275mod = _d({ type: e });
    static \u0275inj = Eo({});
} return e; })();
function YP(e) { let { rootComponent: t, appProviders: n, platformProviders: o, platformRef: r } = e; if (x(8), typeof ngServerMode < "u" && ngServerMode && !r)
    throw new _(-401, !1); try {
    let i = r?.injector ?? ck(o), s = [Ia({}), { provide: et, useExisting: Ca }, wc, ...n || []], a = new sr({ providers: s, parent: i, debugName: "", runEnvironmentInitializers: !1 });
    return BC({ r3Injector: a.injector, platformInjector: i, rootComponent: t });
}
catch (i) {
    return Promise.reject(i);
}
finally {
    x(9);
} }
var ba = new WeakSet, AC = "", Aa = [];
function RC(e) { return e.get(Ns, Cu); }
function gk() { let e = [{ provide: Ns, useFactory: () => { let t = !0; if (typeof ngServerMode > "u" || !ngServerMode) {
            let n = D(lt);
            t = !!window._ejsas?.[n];
        } return t && K("NgEventReplay"), t; } }]; return (typeof ngServerMode > "u" || !ngServerMode) && e.push({ provide: vt, useValue: () => { let t = D(Fe), { injector: n } = t; if (!ba.has(t)) {
        let o = D(yr);
        if (RC(n)) {
            Hg();
            let r = n.get(lt), i = Lg(r, (s, a, c) => { s.nodeType === Node.ELEMENT_NODE && (Pg(s, a, c), Nu(s, o)); });
            t.onDestroy(i);
        }
    } }, multi: !0 }, { provide: Ar, useFactory: () => { let t = D(Fe), { injector: n } = t; return () => { if (!RC(n) || ba.has(t))
        return; ba.add(t); let o = n.get(lt); t.onDestroy(() => { ba.delete(t), typeof ngServerMode < "u" && !ngServerMode && xf(o); }), t.whenStable().then(() => { if (t.destroyed)
        return; let r = n.get(wu); mk(r, n); let i = n.get(yr); i.get(AC)?.forEach(_u), i.delete(AC); let s = r.instance; vr(n) ? t.onDestroy(() => s.cleanUp()) : s.cleanUp(); }); }; }, multi: !0 }), e; }
var mk = (e, t) => { let n = t.get(lt), o = window._ejsas[n], r = e.instance = new mC(new _a(o.c)); for (let a of o.et)
    r.addEvent(a); for (let a of o.etc)
    r.addEvent(a); let i = yC(n); r.replayEarlyEventInfos(i), xf(n); let s = new wa(a => { vk(t, a, a.currentTarget); }); gC(r, s); };
function yk(e, t, n) { let o = new Map, r = t[Lt], i = e.cleanup; if (!i || !r)
    return o; for (let s = 0; s < i.length;) {
    let a = i[s++], c = i[s++];
    if (typeof a != "string")
        continue;
    let l = a;
    if (!oC(l))
        continue;
    Sa(l) ? n.capture.add(l) : n.regular.add(l);
    let u = k(t[c]);
    s++;
    let d = i[s++];
    (typeof d == "boolean" || d >= 0) && (o.has(u) ? o.get(u).push(l) : o.set(u, [l]));
} return o; }
function vk(e, t, n) { let o = (n && n.getAttribute(eo)) ?? ""; /d\d+/.test(o) ? Ek(o, e, t, n) : t.eventPhase === kf.REPLAY && Su(t, n); }
function Ek(e, t, n, o) { Aa.push({ event: n, currentTarget: o }), ht(t, e, Ik); }
function Ik(e) { let t = [...Aa], n = new Set(e); Aa = []; for (let { event: o, currentTarget: r } of t) {
    let i = r.getAttribute(eo);
    n.has(i) ? Su(o, r) : Aa.push({ event: o, currentTarget: r });
} }
var $f = class {
    views = [];
    indexByContent = new Map;
    add(t) { let n = JSON.stringify(t); if (!this.indexByContent.has(n)) {
        let o = this.views.length;
        return this.views.push(t), this.indexByContent.set(n, o), o;
    } return this.indexByContent.get(n); }
    getAll() { return this.views; }
}, Dk = 0;
function ZC(e) { return e.ssrId || (e.ssrId = `t${Dk++}`), e.ssrId; }
function YC(e, t, n) { let o = []; return Fn(e, t, n, o), o.length; }
function Ck(e) { let t = []; return Qs(e, t), t.length; }
function KC(e, t, n) { let o = e[V]; return o && !o.hasAttribute(Yn) ? Pa(o, e, null, t) : null; }
function JC(e, t, n) { let o = So(e[V]), r = KC(o, t); if (r === null)
    return; let i = k(o[V]), s = e[z], a = Pa(i, s, null, t), c = o[T], l = `${r}|${a}`; c.setAttribute(i, Sn, l); }
function KP(e, t) { let n = e.injector, o = by(n), r = vr(n), i = new $f, s = new Map, a = e._views, c = n.get(Ns, Cu), l = { regular: new Set, capture: new Set }, u = new Map, d = e.injector.get(lt); for (let h of a) {
    let m = bu(h);
    if (m !== null) {
        let v = { serializedViewCollection: i, corruptedTextNodes: s, isI18nHydrationEnabled: o, isIncrementalHydrationEnabled: r, i18nChildren: new Map, eventTypesToReplay: l, shouldReplayEvents: c, appId: d, deferBlocks: u };
        X(m) ? JC(m, v) : KC(m, v), wk(s, t);
    }
} let f = i.getAll(), p = n.get(tn); if (p.set(_s, f), u.size > 0) {
    let h = {};
    for (let [m, v] of u.entries())
        h[m] = v;
    p.set(ws, h);
} return l; }
function Tk(e, t, n, o, r) { let i = [], s = ""; for (let a = H; a < e.length; a++) {
    let c = e[a], l, u, d;
    if (Be(c) && (c = c[E], X(c))) {
        u = Ck(c) + 1, JC(c, r);
        let p = So(c[V]);
        d = { [Ds]: p[y].ssrId, [rt]: u };
    }
    if (!d) {
        let p = c[y];
        p.type === 1 ? (l = p.ssrId, u = 1) : (l = ZC(p), u = YC(p, c, p.firstChild)), d = { [Ds]: l, [rt]: u };
        let h = !1;
        if (Hv(n[y], t)) {
            let m = ge(n, t), v = se(n[y], t);
            if (r.isIncrementalHydrationEnabled && v.hydrateTriggers !== null) {
                let I = `d${r.deferBlocks.size}`;
                v.hydrateTriggers.has(7) && (h = !0);
                let A = [];
                Qs(e, A);
                let ue = { [rt]: A.length, [mr]: m[pt] }, Re = Mk(v.hydrateTriggers);
                Re.length > 0 && (ue[Ms] = Re), o !== null && (ue[Eu] = o), r.deferBlocks.set(I, ue);
                let Ne = k(e);
                Ne !== void 0 ? Ne.nodeType === Node.COMMENT_NODE && OC(Ne, I) : OC(Ne, I), h || bk(v, A, I, r), o = I, d[Ts] = I;
            }
            d[mr] = m[pt];
        }
        h || Object.assign(d, XC(e[a], o, r));
    }
    let f = JSON.stringify(d);
    if (i.length > 0 && f === s) {
        let p = i[i.length - 1];
        p[hr] ??= 1, p[hr]++;
    }
    else
        s = f, i.push(d);
} return i; }
function Mk(e) { let t = new Set([0, 1, 2, 5]), n = []; for (let [o, r] of e)
    t.has(o) && (r === null ? n.push(o) : n.push({ trigger: o, delay: r.delay })); return n; }
function Fr(e, t, n, o) { let r = t.index - E; e[gr] ??= {}, e[gr][r] ??= My(t, n, o); }
function Pf(e, t) { let n = typeof t == "number" ? t : t.index - E; e[Xn] ??= [], e[Xn].includes(n) || e[Xn].push(n); }
function XC(e, t = null, n) { let o = {}, r = e[y], i = Ay(r, n), s = n.shouldReplayEvents ? yk(r, e, n.eventTypesToReplay) : null; for (let a = E; a < r.bindingStartIndex; a++) {
    let c = r.data[a], l = a - E, u = Ry(e, a, n);
    if (u) {
        o[Cs] ??= {}, o[Cs][l] = u.caseQueue;
        for (let d of u.disconnectedNodes)
            Pf(o, d);
        for (let d of u.disjointNodes) {
            let f = r.data[d + E];
            Fr(o, f, e, i);
        }
        continue;
    }
    if (gs(c) && !to(c)) {
        if (X(e[a]) && c.tView && (o[Is] ??= {}, o[Is][l] = ZC(c.tView)), co(c, e) && Sk(c)) {
            Pf(o, c);
            continue;
        }
        if (Array.isArray(c.projection)) {
            for (let d of c.projection)
                if (d)
                    if (!Array.isArray(d))
                        !nc(d) && !Kn(d) && (co(d, e) ? Pf(o, d) : Fr(o, d, e, i));
                    else
                        throw gy(k(e[a]));
        }
        if (Nk(o, c, e, i), X(e[a])) {
            let d = e[a][V];
            if (Array.isArray(d)) {
                let f = k(d);
                f.hasAttribute(Yn) || Pa(f, d, t, n);
            }
            o[Jn] ??= {}, o[Jn][l] = Tk(e[a], c, e, t, n);
        }
        else if (Array.isArray(e[a]) && !tg(c)) {
            let d = k(e[a][V]);
            d.hasAttribute(Yn) || Pa(d, e[a], t, n);
        }
        else if (c.type & 8)
            o[pr] ??= {}, o[pr][l] = YC(r, e, c.child);
        else if (c.type & 144) {
            let d = c.next;
            for (; d !== null && d.type & 144;)
                d = d.next;
            d && !Kn(d) && Fr(o, d, e, i);
        }
        else if (c.type & 1) {
            let d = k(e[a]);
            Ru(n, d);
        }
        if (s && c.type & 2) {
            let d = k(e[a]);
            s.has(d) && Mu(d, s.get(d), t);
        }
    }
} return o; }
function Nk(e, t, n, o) { nc(t) || (t.projectionNext && t.projectionNext !== t.next && !Kn(t.projectionNext) && Fr(e, t.projectionNext, n, o), t.prev === null && t.parent !== null && co(t.parent, n) && !co(t, n) && Fr(e, t, n, o)); }
function _k(e) { let t = e[F]; return t?.constructor ? q(t.constructor)?.encapsulation === it.ShadowDom : !1; }
function Pa(e, t, n, o) { let r = t[T]; if (ap(t) && !Js() || _k(t))
    return r.setAttribute(e, Yn, ""), null; {
    let i = XC(t, n, o), s = o.serializedViewCollection.add(i);
    return r.setAttribute(e, Sn, s.toString()), s;
} }
function OC(e, t) { e.textContent = `ngh=${t}`; }
function wk(e, t) { for (let [n, o] of e)
    n.after(t.createComment(o)); }
function Sk(e) { let t = e; for (; t != null;) {
    if (ye(t))
        return !0;
    t = t.parent;
} return !1; }
function bk(e, t, n, o) { let r = Yg(e.hydrateTriggers); for (let i of r)
    o.eventTypesToReplay.regular.add(i); if (r.length > 0) {
    let i = t.filter(s => s.nodeType === Node.ELEMENT_NODE);
    for (let s of i)
        Mu(s, r, n);
} }
var kC = !1, xC = !1, PC = !1;
function Ak() { kC || (kC = !0, Gg(), FE(), RI(), HE(), kv(), rv(), Fy(), ey()); }
function Rk() { xC || (xC = !0, WE(), Sy(), ky()); }
function Ok() { PC || (PC = !0, Xg()); }
function kk(e) { return e.whenStable(); }
var JP = "ngcm";
function XP() { let e = [{ provide: nn, useFactory: () => { let t = !0; return (typeof ngServerMode > "u" || !ngServerMode) && (t = !!D(tn, { optional: !0 })?.get(_s, null)), t && K("NgHydration"), t; } }, { provide: vt, useValue: () => { dd(!1), !(typeof ngServerMode < "u" && ngServerMode) && D(nn) && (tm(ct()), Ak()); }, multi: !0 }]; return (typeof ngServerMode > "u" || !ngServerMode) && e.push({ provide: Iu, useFactory: () => D(nn) }, { provide: Ar, useFactory: () => { if (D(nn)) {
        let t = D(Fe);
        return () => { kk(t).then(() => { t.destroyed || fd(t); }); };
    } return () => { }; }, multi: !0 }), Ye(e); }
function eL() { return [{ provide: Du, useFactory: () => D(nn) }, { provide: vt, useValue: () => { D(nn) && (Rk(), dd(!0), K("NgI18nHydration")); }, multi: !0 }]; }
function tL() { let e = [gk(), { provide: Tu, useValue: !0 }, { provide: ut, useClass: jg }, { provide: vt, useValue: () => { Ok(), K("NgIncrementalHydration"); }, multi: !0 }]; return (typeof ngServerMode > "u" || !ngServerMode) && e.push({ provide: Ar, useFactory: () => { let t = D(Me), n = ct(); return () => { let o = em(t), r = Ny(n, n.body); tE(t, o, r), Kg(n, t); }; }, multi: !0 }), e; }
function nL(e) { return typeof e == "boolean" ? e : e != null && e !== "false"; }
function oL(e, t = NaN) { return !isNaN(parseFloat(e)) && !isNaN(Number(e)) ? Number(e) : t; }
var xk = "\u{1F170}\uFE0F", Ha = !1;
function rL(e) { if (!Ha)
    return; let { startLabel: t } = eT(e); performance.mark(t); }
function iL(e) { if (!Ha)
    return; let { startLabel: t, labelName: n, endLabel: o } = eT(e); performance.mark(o), performance.measure(n, t, o), performance.clearMarks(t), performance.clearMarks(o); }
function eT(e) { let t = `${xk}:${e}`; return { labelName: t, startLabel: `start:${t}`, endLabel: `end:${t}` }; }
var LC = !1;
function sL() { if (!LC && (typeof performance > "u" || !performance.mark || !performance.measure)) {
    LC = !0, console.warn("Performance API is not supported on this platform");
    return;
} Ha = !0; }
function aL() { Ha = !1; }
function cL(e) { let t = e; for (; t;) {
    let n = Eg(t);
    if (n !== null)
        for (let o = E; o < n.length; o++) {
            let r = n[o];
            if (!J(r) && !X(r) || r[V] !== t)
                continue;
            let i = n[y], s = Ct(i, o);
            if (ye(s)) {
                let a = i.data[s.directiveStart + s.componentOffset], c = a.debugInfo?.className || a.type.name;
                if (c)
                    return c;
                break;
            }
        }
    t = t.parentNode;
} return null; }
function lL(e) { }
function uL(e) { return ne({ usage: 1, kind: "directive", type: e.type }).compileDirectiveDeclaration(he, `ng:///${e.type.name}/\u0275fac.js`, e); }
function dL(e) { Od(e.type, e.decorators, e.ctorParameters ?? null, e.propDecorators ?? null); }
function fL(e) { Gv(e.type, e.resolveDeferredDeps, (...t) => { let n = e.resolveMetadata(...t); Od(e.type, n.decorators, n.ctorParameters, n.propDecorators); }); }
function pL(e) { return ne({ usage: 1, kind: "component", type: e.type }).compileComponentDeclaration(he, `ng:///${e.type.name}/\u0275cmp.js`, e); }
function hL(e) { return ne({ usage: 1, kind: Pk(e.target), type: e.type }).compileFactoryDeclaration(he, `ng:///${e.type.name}/\u0275fac.js`, e); }
function Pk(e) { switch (e) {
    case po.Directive: return "directive";
    case po.Component: return "component";
    case po.Injectable: return "injectable";
    case po.Pipe: return "pipe";
    case po.NgModule: return "NgModule";
} }
function gL(e) { return ne({ usage: 1, kind: "injectable", type: e.type }).compileInjectableDeclaration(he, `ng:///${e.type.name}/\u0275prov.js`, e); }
function mL(e) { return ne({ usage: 1, kind: "NgModule", type: e.type }).compileInjectorDeclaration(he, `ng:///${e.type.name}/\u0275inj.js`, e); }
function yL(e) { return ne({ usage: 1, kind: "NgModule", type: e.type }).compileNgModuleDeclaration(he, `ng:///${e.type.name}/\u0275mod.js`, e); }
function vL(e) { return ne({ usage: 1, kind: "pipe", type: e.type }).compilePipeDeclaration(he, `ng:///${e.type.name}/\u0275pipe.js`, e); }
var Lf = Symbol("NOT_SET"), tT = new Set, Lk = He(W({}, Ba), { consumerIsAlwaysLive: !0, consumerAllowSignalWrites: !0, value: Lf, cleanup: null, consumerMarkedDirty() { if (this.sequence.impl.executing) {
        if (this.sequence.lastPhase === null || this.sequence.lastPhase < this.phase)
            return;
        this.sequence.erroredOrDestroyed = !0;
    } this.sequence.scheduler.notify(7); }, phaseFn(e) { if (this.sequence.lastPhase = this.phase, !this.dirty)
        return this.signal; if (this.dirty = !1, this.value !== Lf && !Br(this))
        return this.signal; try {
        for (let r of this.cleanup ?? tT)
            r();
    }
    finally {
        this.cleanup?.clear();
    } let t = []; e !== void 0 && t.push(e), t.push(this.registerCleanupFn); let n = yo(this), o; try {
        o = this.userFn.apply(null, t);
    }
    finally {
        Vr(this, n);
    } return (this.value === Lf || !this.equal(this.value, o)) && (this.value = o, this.version++), this.signal; } }), Gf = class extends Xo {
    scheduler;
    lastPhase = null;
    nodes = [void 0, void 0, void 0, void 0];
    constructor(t, n, o, r, i, s = null) { super(t, [void 0, void 0, void 0, void 0], o, !1, i.get(gn), s), this.scheduler = r; for (let a of Yu) {
        let c = n[a];
        if (c === void 0)
            continue;
        let l = Object.create(Lk);
        l.sequence = this, l.phase = a, l.userFn = c, l.dirty = !0, l.signal = () => (jr(l), l.value), l.signal[mt] = l, l.registerCleanupFn = u => (l.cleanup ??= new Set).add(u), this.nodes[a] = l, this.hooks[a] = u => l.phaseFn(u);
    } }
    afterRun() { super.afterRun(), this.lastPhase = null; }
    destroy() { super.destroy(); for (let t of this.nodes)
        if (t)
            try {
                for (let n of t.cleanup ?? tT)
                    n();
            }
            finally {
                vo(t);
            } }
};
function EL(e, t) { if (typeof ngServerMode < "u" && ngServerMode)
    return Hs; let n = t?.injector ?? D(Me), o = n.get(et), r = n.get(Fs), i = n.get(ro, null, { optional: !0 }); r.impl ??= n.get(Ku); let s = e; typeof s == "function" && (s = { mixedReadWrite: e }); let a = n.get(hi, null, { optional: !0 }), c = new Gf(r.impl, [s.earlyRead, s.write, s.mixedReadWrite, s.read], a?.view, o, n, i?.snapshot(null)); return r.impl.register(c), c; }
function IL(e, t) { let n = q(e), o = t.elementInjector || ei(); return new At(n).create(o, t.projectableNodes, t.hostElement, t.environmentInjector, t.directives, t.bindings); }
function DL(e) { let t = q(e); if (!t)
    return null; let n = new At(t); return { get selector() { return n.selector; }, get type() { return n.componentType; }, get inputs() { return n.inputs; }, get outputs() { return n.outputs; }, get ngContentSelectors() { return n.ngContentSelectors; }, get isStandalone() { return t.standalone; }, get isSignal() { return t.signals; } }; }
function CL(...e) { return e.reduce((t, n) => Object.assign(t, n, { providers: [...t.providers, ...n.providers] }), { providers: [] }); }
var TL = new S("", { providedIn: "platform", factory: () => null }), ML = new S("", { providedIn: "platform", factory: () => null }), NL = new S("", { providedIn: "platform", factory: () => null });
export { LM as ANIMATION_MODULE_TYPE, Ar as APP_BOOTSTRAP_LISTENER, lt as APP_ID, Pd as APP_INITIALIZER, Ld as ApplicationInitStatus, ZP as ApplicationModule, Fe as ApplicationRef, pg as Attribute, ZD as COMPILER_OPTIONS, FM as CSP_NONCE, cN as CUSTOM_ELEMENTS_SCHEMA, vs as ChangeDetectionStrategy, lk as ChangeDetectorRef, oO as Compiler, cu as CompilerFactory, YR as Component, ta as ComponentFactory, _r as ComponentFactoryResolver, Vy as ComponentRef, LP as ContentChild, PP as ContentChildren, lO as DEFAULT_CURRENCY_CODE, vT as DOCUMENT, en as DebugElement, lu as DebugEventListener, ur as DebugNode, Hf as DefaultIterableDiffer, gn as DestroyRef, QD as Directive, vt as ENVIRONMENT_INITIALIZER, fr as ElementRef, _C as EmbeddedViewRef, Et as EnvironmentInjector, pi as ErrorHandler, nt as EventEmitter, YO as HOST_TAG_NAME, Wh as Host, vC as HostAttributeToken, eO as HostBinding, tO as HostListener, pT as INJECTOR, Uh as Inject, aM as Injectable, S as InjectionToken, Me as Injector, JR as Input, zC as IterableDiffers, QC as KeyValueDiffers, Nf as LOCALE_ID, _E as MAX_ANIMATION_TIMEOUT, KD as MissingTranslationStrategy, hs as ModuleWithComponentFactories, lN as NO_ERRORS_SCHEMA, nO as NgModule, yv as NgModuleFactory, Vn as NgModuleRef, ql as NgProbeToken, j as NgZone, $h as Optional, XR as Output, kc as OutputEmitterRef, PM as PACKAGE_ROOT_URL, xM as PLATFORM_ID, mu as PLATFORM_INITIALIZER, Rc as PendingTasks, KR as Pipe, $C as PlatformRef, go as Query, $i as QueryList, TL as REQUEST, NL as REQUEST_CONTEXT, ML as RESPONSE_INIT, Zw as Renderer2, or as RendererFactory2, Qi as RendererStyleFlags2, By as Sanitizer, ie as SecurityContext, Gh as Self, Hi as SimpleChange, qh as SkipSelf, uO as TRANSLATIONS, dO as TRANSLATIONS_FORMAT, tr as TemplateRef, kb as Testability, zv as TestabilityRegistry, tn as TransferState, zh as Type, sT as VERSION, iT as Version, HP as ViewChild, FP as ViewChildren, ra as ViewContainerRef, it as ViewEncapsulation, Ff as ViewRef, Vm as afterEveryRender, Ju as afterNextRender, EL as afterRenderEffect, fO as asNativeElements, mT as assertInInjectionContext, DT as assertNotInReactiveContext, ak as assertPlatform, nL as booleanAttribute, MT as computed, OP as contentChild, kP as contentChildren, IL as createComponent, Nd as createEnvironmentInjector, vv as createNgModule, qS as createNgModuleRef, ik as createPlatform, sk as createPlatformFactory, cT as defineInjectable, jP as destroyPlatform, NT as effect, $P as enableProdMode, bb as enableProfiling, $a as forwardRef, zn as getDebugNode, GP as getModuleFactory, qP as getNgModuleById, Fa as getPlatform, gT as importProvidersFrom, D as inject, bP as input, Yy as inputBinding, UP as isDevMode, wp as isSignal, To as isStandalone, _T as linkedSignal, Ye as makeEnvironmentProviders, jM as makeStateKey, CL as mergeApplicationConfig, xP as model, oL as numberAttribute, SP as output, Ky as outputBinding, QP as platformCore, xb as provideAppInitializer, ET as provideBrowserGlobalErrorListeners, BP as provideCheckNoChangesConfig, hT as provideEnvironmentInitializer, GN as provideNgReflectAttributes, VP as providePlatformInitializer, iO as provideZoneChangeDetection, aO as provideZonelessChangeDetection, DL as reflectComponentType, G as resolveForwardRef, wT as resource, ti as runInInjectionContext, Qv as setTestabilityGetter, Sc as signal, mS as twoWayBinding, TT as untracked, AP as viewChild, RP as viewChildren, NE as \u0275ANIMATIONS_DISABLED, _g as \u0275AcxChangeDetectionStrategy, wg as \u0275AcxViewEncapsulation, Fs as \u0275AfterRenderManager, JP as \u0275CLIENT_RENDER_MODE_FLAG, H as \u0275CONTAINER_HEADER_OFFSET, et as \u0275ChangeDetectionScheduler, Ca as \u0275ChangeDetectionSchedulerImpl, ta as \u0275ComponentFactory, Sb as \u0275Console, kr as \u0275DEFAULT_LOCALE_ID, Bv as \u0275DEFER_BLOCK_CONFIG, Tb as \u0275DEFER_BLOCK_DEPENDENCY_INTERCEPTOR, ut as \u0275DEHYDRATED_BLOCK_REGISTRY, Ad as \u0275DeferBlockBehavior, U as \u0275DeferBlockState, nk as \u0275ENABLE_ROOT_COMPONENT_BOOTSTRAP, Oc as \u0275EffectScheduler, Ng as \u0275Framework, Wg as \u0275HydrationStatus, HM as \u0275IMAGE_CONFIG, Sg as \u0275IMAGE_CONFIG_DEFAULTS, ip as \u0275INJECTOR_SCOPE, wP as \u0275INPUT_SIGNAL_BRAND_WRITE_TYPE, Mt as \u0275INTERNAL_APPLICATION_ERROR_HANDLER, BM as \u0275IS_ENABLED_BLOCKING_INITIAL_NAVIGATION, nn as \u0275IS_HYDRATION_DOM_REUSE_ENABLED, Tu as \u0275IS_INCREMENTAL_HYDRATION_ENABLED, yr as \u0275JSACTION_BLOCK_ELEMENT_MAP, wu as \u0275JSACTION_EVENT_CONTRACT, Gi as \u0275LContext, Gn as \u0275LocaleDataIndex, cn as \u0275NG_COMP_DEF, Wr as \u0275NG_DIR_DEF, xt as \u0275NG_ELEMENT_ID, Ga as \u0275NG_INJ_DEF, qa as \u0275NG_MOD_DEF, zr as \u0275NG_PIPE_DEF, qr as \u0275NG_PROV_DEF, Oi as \u0275NOT_FOUND_CHECK_ONLY_ELEMENT_INJECTOR, P as \u0275NO_CHANGE, Un as \u0275NgModuleFactory, Ln as \u0275NoopNgZone, xk as \u0275PERFORMANCE_MARK_PREFIX, YD as \u0275PROVIDED_NG_ZONE, Nt as \u0275PendingTasksInternal, Ka as \u0275R3Injector, Fi as \u0275ReflectionCapabilities, At as \u0275Render3ComponentFactory, rs as \u0275Render3ComponentRef, Bn as \u0275Render3NgModuleRef, ST as \u0275ResourceImpl, _ as \u0275RuntimeError, mt as \u0275SIGNAL, Ug as \u0275SSR_CONTENT_INTEGRITY_MARKER, qv as \u0275TESTABILITY, Wv as \u0275TESTABILITY_GETTER, Vv as \u0275TimerScheduler, Ls as \u0275TracingAction, ro as \u0275TracingService, bt as \u0275ViewRef, Ur as \u0275XSS_SECURITY_URL, mn as \u0275ZONELESS_ENABLED, mm as \u0275_sanitizeHtml, Rs as \u0275_sanitizeUrl, Qt as \u0275allLeavingAnimations, oo as \u0275allowSanitizationBypassAndThrow, KP as \u0275annotateForHydration, lL as \u0275assertType, gN as \u0275bypassSanitizationTrustHtml, EN as \u0275bypassSanitizationTrustResourceUrl, yN as \u0275bypassSanitizationTrustScript, mN as \u0275bypassSanitizationTrustStyle, vN as \u0275bypassSanitizationTrustUrl, hv as \u0275clearResolutionOfComponentResourcesQueue, HD as \u0275compileComponent, Mf as \u0275compileDirective, LD as \u0275compileNgModule, FD as \u0275compileNgModuleDefs, tk as \u0275compileNgModuleFactory, zD as \u0275compilePipe, za as \u0275convertToBitFlags, yT as \u0275createInjector, ck as \u0275createOrReusePlatformInjector, WP as \u0275defaultIterableDiffers, zP as \u0275defaultKeyValueDiffers, Hn as \u0275depsTracker, zy as \u0275devModeEqual, aL as \u0275disableProfiling, sL as \u0275enableProfiling, bT as \u0275encapsulateResourceError, Xd as \u0275findLocaleData, xD as \u0275flushModuleScopingQueueAsMuchAsPossible, Kf as \u0275formatRuntimeError, FR as \u0275generateStandaloneInDeclarationsError, wb as \u0275getAsyncClassMetadataFn, cL as \u0275getClosestComponentName, q as \u0275getComponentDef, zn as \u0275getDebugNode, Pi as \u0275getDeferBlocks, NM as \u0275getDirectives, ct as \u0275getDocument, wM as \u0275getHostElement, lT as \u0275getInjectableDef, Ee as \u0275getLContext, gA as \u0275getLocaleCurrencyCode, VE as \u0275getLocalePluralCase, CT as \u0275getOutputDestroyRef, lm as \u0275getSanitizationBypassType, Ab as \u0275getTransferState, dN as \u0275getUnknownElementStrictMode, pN as \u0275getUnknownPropertyStrictMode, Ie as \u0275global, Jy as \u0275inferTagNameFromDefinition, uk as \u0275injectChangeDetectorRef, YP as \u0275internalCreateApplication, Ia as \u0275internalProvideZoneChangeDetection, Yv as \u0275isBoundToModule, jS as \u0275isComponentDefPendingResolution, fT as \u0275isEnvironmentProviders, uT as \u0275isInjectable, Ut as \u0275isNgModule, xd as \u0275isPromise, Zv as \u0275isSubscribable, X_ as \u0275isViewDirty, ew as \u0275markForRefresh, ze as \u0275noSideEffects, Cf as \u0275patchComponentDefWithScope, K as \u0275performanceMarkFeature, Rb as \u0275publishExternalGlobalUtil, KM as \u0275readHydrationInfo, hA as \u0275registerLocaleData, ot as \u0275renderDeferBlockState, VR as \u0275resetCompiledComponents, XM as \u0275resetIncrementalHydrationEnabledWarnedForTests, PR as \u0275resetJitOptions, fv as \u0275resolveComponentResources, VS as \u0275restoreComponentResolutionQueue, GS as \u0275setAllowDuplicateNgModuleIdsForTest, AT as \u0275setAlternateWeakRefImpl, AD as \u0275setClassDebugInfo, Od as \u0275setClassMetadata, Gv as \u0275setClassMetadataAsync, rT as \u0275setCurrentInjector, OM as \u0275setDocument, dT as \u0275setInjectorProfilerContext, GE as \u0275setLocaleId, uN as \u0275setUnknownElementStrictMode, fN as \u0275setUnknownPropertyStrictMode, rL as \u0275startMeasuring, iL as \u0275stopMeasuring, bo as \u0275store, an as \u0275stringify, Tf as \u0275transitiveScopesFor, ca as \u0275triggerResourceLoading, aT as \u0275truncateMiddle, mA as \u0275unregisterLocaleData, dt as \u0275unwrapSafeValue, IT as \u0275unwrapWritableSignal, XP as \u0275withDomHydration, gk as \u0275withEventReplay, eL as \u0275withI18nSupport, tL as \u0275withIncrementalHydration, wv as \u0275\u0275CopyDefinitionFeature, rD as \u0275\u0275ExternalStylesFeature, po as \u0275\u0275FactoryTarget, Sv as \u0275\u0275HostDirectivesFeature, wd as \u0275\u0275InheritDefinitionFeature, Zh as \u0275\u0275NgOnChangesFeature, oD as \u0275\u0275ProvidersFeature, Rm as \u0275\u0275advance, Uo as \u0275\u0275animateEnter, $o as \u0275\u0275animateEnterListener, Go as \u0275\u0275animateLeave, cs as \u0275\u0275animateLeaveListener, Vd as \u0275\u0275ariaProperty, qI as \u0275\u0275attachSourceLocations, Bd as \u0275\u0275attribute, DI as \u0275\u0275classMap, lf as \u0275\u0275classProp, AE as \u0275\u0275componentInstance, OE as \u0275\u0275conditional, fa as \u0275\u0275conditionalBranchCreate, RE as \u0275\u0275conditionalCreate, cI as \u0275\u0275contentQuery, fI as \u0275\u0275contentQuerySignal, Df as \u0275\u0275declareLet, nE as \u0275\u0275defer, $v as \u0275\u0275deferEnableTimerScheduling, sE as \u0275\u0275deferHydrateNever, vE as \u0275\u0275deferHydrateOnHover, lE as \u0275\u0275deferHydrateOnIdle, fE as \u0275\u0275deferHydrateOnImmediate, DE as \u0275\u0275deferHydrateOnInteraction, gE as \u0275\u0275deferHydrateOnTimer, ME as \u0275\u0275deferHydrateOnViewport, iE as \u0275\u0275deferHydrateWhen, mE as \u0275\u0275deferOnHover, aE as \u0275\u0275deferOnIdle, uE as \u0275\u0275deferOnImmediate, EE as \u0275\u0275deferOnInteraction, pE as \u0275\u0275deferOnTimer, CE as \u0275\u0275deferOnViewport, yE as \u0275\u0275deferPrefetchOnHover, cE as \u0275\u0275deferPrefetchOnIdle, dE as \u0275\u0275deferPrefetchOnImmediate, IE as \u0275\u0275deferPrefetchOnInteraction, hE as \u0275\u0275deferPrefetchOnTimer, TE as \u0275\u0275deferPrefetchOnViewport, rE as \u0275\u0275deferPrefetchWhen, oE as \u0275\u0275deferWhen, Iv as \u0275\u0275defineComponent, Cv as \u0275\u0275defineDirective, B as \u0275\u0275defineInjectable, Eo as \u0275\u0275defineInjector, _d as \u0275\u0275defineNgModule, Tv as \u0275\u0275definePipe, lo as \u0275\u0275directiveInject, uc as \u0275\u0275disableBindings, qd as \u0275\u0275domElement, Zd as \u0275\u0275domElementContainer, Qd as \u0275\u0275domElementContainerEnd, va as \u0275\u0275domElementContainerStart, ma as \u0275\u0275domElementEnd, ga as \u0275\u0275domElementStart, sf as \u0275\u0275domListener, Kd as \u0275\u0275domProperty, bd as \u0275\u0275domTemplate, Gd as \u0275\u0275element, zd as \u0275\u0275elementContainer, Or as \u0275\u0275elementContainerEnd, ya as \u0275\u0275elementContainerStart, ha as \u0275\u0275elementEnd, pa as \u0275\u0275elementStart, lc as \u0275\u0275enableBindings, bD as \u0275\u0275getComponentDepsFactory, jE as \u0275\u0275getCurrentView, dg as \u0275\u0275getInheritedFactory, RD as \u0275\u0275getReplaceMetadataURL, tI as \u0275\u0275i18n, oI as \u0275\u0275i18nApply, nI as \u0275\u0275i18nAttributes, tf as \u0275\u0275i18nEnd, nf as \u0275\u0275i18nExp, rI as \u0275\u0275i18nPostprocess, ef as \u0275\u0275i18nStart, Oe as \u0275\u0275inject, ms as \u0275\u0275injectAttribute, WI as \u0275\u0275interpolate, zI as \u0275\u0275interpolate1, QI as \u0275\u0275interpolate2, ZI as \u0275\u0275interpolate3, YI as \u0275\u0275interpolate4, KI as \u0275\u0275interpolate5, JI as \u0275\u0275interpolate6, XI as \u0275\u0275interpolate7, eD as \u0275\u0275interpolate8, tD as \u0275\u0275interpolateV, Uy as \u0275\u0275invalidFactory, Qr as \u0275\u0275invalidFactoryDep, of as \u0275\u0275listener, dI as \u0275\u0275loadQuery, _c as \u0275\u0275namespaceHTML, Nc as \u0275\u0275namespaceMathML, Mc as \u0275\u0275namespaceSVG, iI as \u0275\u0275nextContext, dL as \u0275\u0275ngDeclareClassMetadata, fL as \u0275\u0275ngDeclareClassMetadataAsync, pL as \u0275\u0275ngDeclareComponent, uL as \u0275\u0275ngDeclareDirective, hL as \u0275\u0275ngDeclareFactory, gL as \u0275\u0275ngDeclareInjectable, mL as \u0275\u0275ngDeclareInjector, yL as \u0275\u0275ngDeclareNgModule, vL as \u0275\u0275ngDeclarePipe, CD as \u0275\u0275pipe, TD as \u0275\u0275pipeBind1, MD as \u0275\u0275pipeBind2, ND as \u0275\u0275pipeBind3, _D as \u0275\u0275pipeBind4, wD as \u0275\u0275pipeBindV, aI as \u0275\u0275projection, sI as \u0275\u0275projectionDef, $d as \u0275\u0275property, aD as \u0275\u0275pureFunction0, cD as \u0275\u0275pureFunction1, lD as \u0275\u0275pureFunction2, uD as \u0275\u0275pureFunction3, dD as \u0275\u0275pureFunction4, fD as \u0275\u0275pureFunction5, pD as \u0275\u0275pureFunction6, hD as \u0275\u0275pureFunction7, gD as \u0275\u0275pureFunction8, mD as \u0275\u0275pureFunctionV, hI as \u0275\u0275queryAdvance, uI as \u0275\u0275queryRefresh, GI as \u0275\u0275readContextLet, gI as \u0275\u0275reference, Td as \u0275\u0275registerNgModuleType, LE as \u0275\u0275repeater, PE as \u0275\u0275repeaterCreate, xE as \u0275\u0275repeaterTrackByIdentity, kE as \u0275\u0275repeaterTrackByIndex, OD as \u0275\u0275replaceMetadata, pc as \u0275\u0275resetView, Uu as \u0275\u0275resolveBody, wm as \u0275\u0275resolveDocument, _m as \u0275\u0275resolveWindow, fc as \u0275\u0275restoreView, Fu as \u0275\u0275sanitizeHtml, ks as \u0275\u0275sanitizeResourceUrl, Vu as \u0275\u0275sanitizeScript, Hu as \u0275\u0275sanitizeStyle, ju as \u0275\u0275sanitizeUrl, Tm as \u0275\u0275sanitizeUrlOrResourceUrl, iD as \u0275\u0275setComponentScope, sD as \u0275\u0275setNgModuleScope, $I as \u0275\u0275storeLet, II as \u0275\u0275styleMap, cf as \u0275\u0275styleProp, rf as \u0275\u0275syntheticHostListener, Jd as \u0275\u0275syntheticHostProperty, Sd as \u0275\u0275template, SD as \u0275\u0275templateRefExtractor, bI as \u0275\u0275text, uf as \u0275\u0275textInterpolate, Ea as \u0275\u0275textInterpolate1, df as \u0275\u0275textInterpolate2, ff as \u0275\u0275textInterpolate3, pf as \u0275\u0275textInterpolate4, hf as \u0275\u0275textInterpolate5, gf as \u0275\u0275textInterpolate6, mf as \u0275\u0275textInterpolate7, yf as \u0275\u0275textInterpolate8, vf as \u0275\u0275textInterpolateV, Dm as \u0275\u0275trustConstantHtml, Cm as \u0275\u0275trustConstantResourceUrl, BI as \u0275\u0275twoWayBindingSet, If as \u0275\u0275twoWayListener, Ef as \u0275\u0275twoWayProperty, Bu as \u0275\u0275validateAttribute, lI as \u0275\u0275viewQuery, pI as \u0275\u0275viewQuerySignal };
/*! Bundled license information:

@angular/core/fesm2022/attribute.mjs:
@angular/core/fesm2022/debug_node.mjs:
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
