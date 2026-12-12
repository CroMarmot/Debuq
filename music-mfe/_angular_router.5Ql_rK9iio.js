import { a as h, b as N, d as dr } from "@nf-internal/chunk-4CLCTAJ7";
import { DOCUMENT as Mn, Location as Kt } from "@angular/common";
import * as m from "@angular/core";
import { \u0275isPromise as Dn, \u0275RuntimeError as I, \u0275isNgModule as gs, isStandalone as vs, createEnvironmentInjector as Nn, InjectionToken as oe, EventEmitter as Qe, input as Un, inject as p, ViewContainerRef as Pn, ChangeDetectorRef as _n, reflectComponentType as xn, \u0275isInjectable as Ln, runInInjectionContext as x, Compiler as jn, NgModuleFactory as kn, afterNextRender as $n, signal as zn, EnvironmentInjector as br, DestroyRef as Fn, untracked as Te, \u0275Console as qn, \u0275PendingTasksInternal as Bn, \u0275INTERNAL_APPLICATION_ERROR_HANDLER as Hn, \u0275formatRuntimeError as Vn } from "@angular/core";
import { isObservable as Gn, from as $, of as d, BehaviorSubject as U, combineLatest as Yt, EmptyError as Wn, concat as Qn, defer as Zt, pipe as Kn, throwError as St, EMPTY as W, ConnectableObservable as fr, Subject as De, Observable as Yn, Subscription as Zn } from "rxjs";
import { map as R, switchMap as T, take as Ne, startWith as Jn, filter as he, mergeMap as _, first as se, concatMap as et, tap as C, catchError as Ee, scan as Xn, defaultIfEmpty as Ir, last as ei, takeLast as Ar, finalize as _t, refCount as pr, takeUntil as gr } from "rxjs/operators";
import * as Tr from "@angular/platform-browser";
var f = "primary", ze = Symbol("RouteTitle"), xt = class {
    params;
    constructor(n) { this.params = n || {}; }
    has(n) { return Object.prototype.hasOwnProperty.call(this.params, n); }
    get(n) { if (this.has(n)) {
        let e = this.params[n];
        return Array.isArray(e) ? e[0] : e;
    } return null; }
    getAll(n) { if (this.has(n)) {
        let e = this.params[n];
        return Array.isArray(e) ? e : [e];
    } return []; }
    get keys() { return Object.keys(this.params); }
};
function ie(t) { return new xt(t); }
function Er(t, n, e) { let r = e.path.split("/"); if (r.length > t.length || e.pathMatch === "full" && (n.hasChildren() || r.length < t.length))
    return null; let i = {}; for (let o = 0; o < r.length; o++) {
    let s = r[o], a = t[o];
    if (s[0] === ":")
        i[s.substring(1)] = a;
    else if (s !== a.path)
        return null;
} return { consumed: t.slice(0, r.length), posParams: i }; }
function ti(t, n) { if (t.length !== n.length)
    return !1; for (let e = 0; e < t.length; ++e)
    if (!j(t[e], n[e]))
        return !1; return !0; }
function j(t, n) { let e = t ? Lt(t) : void 0, r = n ? Lt(n) : void 0; if (!e || !r || e.length != r.length)
    return !1; let i; for (let o = 0; o < e.length; o++)
    if (i = e[o], !Or(t[i], n[i]))
        return !1; return !0; }
function Lt(t) { return [...Object.keys(t), ...Object.getOwnPropertySymbols(t)]; }
function Or(t, n) { if (Array.isArray(t) && Array.isArray(n)) {
    if (t.length !== n.length)
        return !1;
    let e = [...t].sort(), r = [...n].sort();
    return e.every((i, o) => r[o] === i);
}
else
    return t === n; }
function Mr(t) { return t.length > 0 ? t[t.length - 1] : null; }
function H(t) { return Gn(t) ? t : Dn(t) ? $(Promise.resolve(t)) : d(t); }
var ri = { exact: Nr, subset: Ur }, Dr = { exact: ni, subset: ii, ignored: () => !0 };
function vr(t, n, e) { return ri[e.paths](t.root, n.root, e.matrixParams) && Dr[e.queryParams](t.queryParams, n.queryParams) && !(e.fragment === "exact" && t.fragment !== n.fragment); }
function ni(t, n) { return j(t, n); }
function Nr(t, n, e) { if (!re(t.segments, n.segments) || !Ze(t.segments, n.segments, e) || t.numberOfChildren !== n.numberOfChildren)
    return !1; for (let r in n.children)
    if (!t.children[r] || !Nr(t.children[r], n.children[r], e))
        return !1; return !0; }
function ii(t, n) { return Object.keys(n).length <= Object.keys(t).length && Object.keys(n).every(e => Or(t[e], n[e])); }
function Ur(t, n, e) { return Pr(t, n, n.segments, e); }
function Pr(t, n, e, r) { if (t.segments.length > e.length) {
    let i = t.segments.slice(0, e.length);
    return !(!re(i, e) || n.hasChildren() || !Ze(i, e, r));
}
else if (t.segments.length === e.length) {
    if (!re(t.segments, e) || !Ze(t.segments, e, r))
        return !1;
    for (let i in n.children)
        if (!t.children[i] || !Ur(t.children[i], n.children[i], r))
            return !1;
    return !0;
}
else {
    let i = e.slice(0, t.segments.length), o = e.slice(t.segments.length);
    return !re(t.segments, i) || !Ze(t.segments, i, r) || !t.children[f] ? !1 : Pr(t.children[f], n, o, r);
} }
function Ze(t, n, e) { return n.every((r, i) => Dr[e](t[i].parameters, r.parameters)); }
var z = class {
    root;
    queryParams;
    fragment;
    _queryParamMap;
    constructor(n = new v([], {}), e = {}, r = null) { this.root = n, this.queryParams = e, this.fragment = r; }
    get queryParamMap() { return this._queryParamMap ??= ie(this.queryParams), this._queryParamMap; }
    toString() { return ai.serialize(this); }
}, v = class {
    segments;
    children;
    parent = null;
    constructor(n, e) { this.segments = n, this.children = e, Object.values(e).forEach(r => r.parent = this); }
    hasChildren() { return this.numberOfChildren > 0; }
    get numberOfChildren() { return Object.keys(this.children).length; }
    toString() { return Je(this); }
}, Q = class {
    path;
    parameters;
    _parameterMap;
    constructor(n, e) { this.path = n, this.parameters = e; }
    get parameterMap() { return this._parameterMap ??= ie(this.parameters), this._parameterMap; }
    toString() { return xr(this); }
};
function oi(t, n) { return re(t, n) && t.every((e, r) => j(e.parameters, n[r].parameters)); }
function re(t, n) { return t.length !== n.length ? !1 : t.every((e, r) => e.path === n[r].path); }
function si(t, n) { let e = []; return Object.entries(t.children).forEach(([r, i]) => { r === f && (e = e.concat(n(i, r))); }), Object.entries(t.children).forEach(([r, i]) => { r !== f && (e = e.concat(n(i, r))); }), e; }
var J = (() => { class t {
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: () => new K, providedIn: "root" });
} return t; })(), K = class {
    parse(n) { let e = new kt(n); return new z(e.parseRootSegment(), e.parseQueryParams(), e.parseFragment()); }
    serialize(n) { let e = `/${Ie(n.root, !0)}`, r = li(n.queryParams), i = typeof n.fragment == "string" ? `#${ui(n.fragment)}` : ""; return `${e}${r}${i}`; }
}, ai = new K;
function Je(t) { return t.segments.map(n => xr(n)).join("/"); }
function Ie(t, n) { if (!t.hasChildren())
    return Je(t); if (n) {
    let e = t.children[f] ? Ie(t.children[f], !1) : "", r = [];
    return Object.entries(t.children).forEach(([i, o]) => { i !== f && r.push(`${i}:${Ie(o, !1)}`); }), r.length > 0 ? `${e}(${r.join("//")})` : e;
}
else {
    let e = si(t, (r, i) => i === f ? [Ie(t.children[f], !1)] : [`${i}:${Ie(r, !1)}`]);
    return Object.keys(t.children).length === 1 && t.children[f] != null ? `${Je(t)}/${e[0]}` : `${Je(t)}/(${e.join("//")})`;
} }
function _r(t) { return encodeURIComponent(t).replace(/%40/g, "@").replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ","); }
function Ke(t) { return _r(t).replace(/%3B/gi, ";"); }
function ui(t) { return encodeURI(t); }
function jt(t) { return _r(t).replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/%26/gi, "&"); }
function Xe(t) { return decodeURIComponent(t); }
function mr(t) { return Xe(t.replace(/\+/g, "%20")); }
function xr(t) { return `${jt(t.path)}${ci(t.parameters)}`; }
function ci(t) { return Object.entries(t).map(([n, e]) => `;${jt(n)}=${jt(e)}`).join(""); }
function li(t) { let n = Object.entries(t).map(([e, r]) => Array.isArray(r) ? r.map(i => `${Ke(e)}=${Ke(i)}`).join("&") : `${Ke(e)}=${Ke(r)}`).filter(e => e); return n.length ? `?${n.join("&")}` : ""; }
var Mt = 1073741824;
function tt(t, n, e) { Number(n) >= 32 && !Object.hasOwn(t, Mt) && (t[Mt] = e, delete t[Mt]), t[n] = e; }
var hi = /^[^\/()?;#]+/;
function Dt(t) { let n = t.match(hi); return n ? n[0] : ""; }
var di = /^[^\/()?;=#]+/;
function fi(t) { let n = t.match(di); return n ? n[0] : ""; }
var pi = /^[^=?&#]+/;
function gi(t) { let n = t.match(pi); return n ? n[0] : ""; }
var vi = /^[^&#]+/;
function mi(t) { let n = t.match(vi); return n ? n[0] : ""; }
var kt = class {
    url;
    remaining;
    constructor(n) { this.url = n, this.remaining = n; }
    parseRootSegment() { return this.consumeOptional("/"), this.remaining === "" || this.peekStartsWith("?") || this.peekStartsWith("#") ? new v([], {}) : new v([], this.parseChildren()); }
    parseQueryParams() { let n = {}; if (this.consumeOptional("?"))
        do
            this.parseQueryParam(n);
        while (this.consumeOptional("&")); return n; }
    parseFragment() { return this.consumeOptional("#") ? decodeURIComponent(this.remaining) : null; }
    parseChildren() { if (this.remaining === "")
        return {}; this.consumeOptional("/"); let n = []; for (this.peekStartsWith("(") || n.push(this.parseSegment()); this.peekStartsWith("/") && !this.peekStartsWith("//") && !this.peekStartsWith("/(");)
        this.capture("/"), n.push(this.parseSegment()); let e = {}; this.peekStartsWith("/(") && (this.capture("/"), e = this.parseParens(!0)); let r = {}; return this.peekStartsWith("(") && (r = this.parseParens(!1)), (n.length > 0 || Object.keys(e).length > 0) && (r[f] = new v(n, e)), r; }
    parseSegment() { let n = Dt(this.remaining); if (n === "" && this.peekStartsWith(";"))
        throw new I(4009, !1); return this.capture(n), new Q(Xe(n), this.parseMatrixParams()); }
    parseMatrixParams() { let n = {}; for (; this.consumeOptional(";");)
        this.parseParam(n); return n; }
    parseParam(n) { let e = fi(this.remaining); if (!e)
        return; this.capture(e); let r = ""; if (this.consumeOptional("=")) {
        let i = Dt(this.remaining);
        i && (r = i, this.capture(r));
    } tt(n, Xe(e), Xe(r)); }
    parseQueryParam(n) { let e = gi(this.remaining); if (!e)
        return; this.capture(e); let r = ""; if (this.consumeOptional("=")) {
        let s = mi(this.remaining);
        s && (r = s, this.capture(r));
    } let i = mr(e), o = mr(r); if (n.hasOwnProperty(i)) {
        let s = n[i];
        Array.isArray(s) || (s = [s], n[i] = s), s.push(o);
    }
    else
        n[i] = o; }
    parseParens(n) { let e = {}; for (this.capture("("); !this.consumeOptional(")") && this.remaining.length > 0;) {
        let r = Dt(this.remaining), i = this.remaining[r.length];
        if (i !== "/" && i !== ")" && i !== ";")
            throw new I(4010, !1);
        let o;
        r.indexOf(":") > -1 ? (o = r.slice(0, r.indexOf(":")), this.capture(o), this.capture(":")) : n && (o = f);
        let s = this.parseChildren(), a = Object.keys(s).length === 1 && s[f] ? s[f] : new v([], s);
        tt(e, o ?? f, a), this.consumeOptional("//");
    } return e; }
    peekStartsWith(n) { return this.remaining.startsWith(n); }
    consumeOptional(n) { return this.peekStartsWith(n) ? (this.remaining = this.remaining.substring(n.length), !0) : !1; }
    capture(n) { if (!this.consumeOptional(n))
        throw new I(4011, !1); }
};
function Lr(t) { return t.segments.length > 0 ? new v([], { [f]: t }) : t; }
function jr(t) { let n = {}; for (let [r, i] of Object.entries(t.children)) {
    let o = jr(i);
    if (r === f && o.segments.length === 0 && o.hasChildren())
        for (let [s, a] of Object.entries(o.children))
            tt(n, s, a);
    else
        (o.segments.length > 0 || o.hasChildren()) && tt(n, r, o);
} let e = new v(t.segments, n); return Ri(e); }
function Ri(t) { if (t.numberOfChildren === 1 && t.children[f]) {
    let n = t.children[f];
    return new v(t.segments.concat(n.segments), n.children);
} return t; }
function Y(t) { return t instanceof z; }
function kr(t, n, e = null, r = null) { let i = $r(t); return zr(i, n, e, r); }
function $r(t) { let n; function e(o) { let s = {}; for (let u of o.children) {
    let c = e(u);
    s[u.outlet] = c;
} let a = new v(o.url, s); return o === t && (n = a), a; } let r = e(t.root), i = Lr(r); return n ?? i; }
function zr(t, n, e, r) { let i = t; for (; i.parent;)
    i = i.parent; if (n.length === 0)
    return Nt(i, i, i, e, r); let o = yi(n); if (o.toRoot())
    return Nt(i, i, new v([], {}), e, r); let s = Si(o, i, t), a = s.processChildren ? Oe(s.segmentGroup, s.index, o.commands) : qr(s.segmentGroup, s.index, o.commands); return Nt(i, s.segmentGroup, a, e, r); }
function rt(t) { return typeof t == "object" && t != null && !t.outlets && !t.segmentPath; }
function Ue(t) { return typeof t == "object" && t != null && t.outlets; }
function Nt(t, n, e, r, i) { let o = {}; r && Object.entries(r).forEach(([u, c]) => { o[u] = Array.isArray(c) ? c.map(g => `${g}`) : `${c}`; }); let s; t === n ? s = e : s = Fr(t, n, e); let a = Lr(jr(s)); return new z(a, o, i); }
function Fr(t, n, e) { let r = {}; return Object.entries(t.children).forEach(([i, o]) => { o === n ? r[i] = e : r[i] = Fr(o, n, e); }), new v(t.segments, r); }
var nt = class {
    isAbsolute;
    numberOfDoubleDots;
    commands;
    constructor(n, e, r) { if (this.isAbsolute = n, this.numberOfDoubleDots = e, this.commands = r, n && r.length > 0 && rt(r[0]))
        throw new I(4003, !1); let i = r.find(Ue); if (i && i !== Mr(r))
        throw new I(4004, !1); }
    toRoot() { return this.isAbsolute && this.commands.length === 1 && this.commands[0] == "/"; }
};
function yi(t) { if (typeof t[0] == "string" && t.length === 1 && t[0] === "/")
    return new nt(!0, 0, t); let n = 0, e = !1, r = t.reduce((i, o, s) => { if (typeof o == "object" && o != null) {
    if (o.outlets) {
        let a = {};
        return Object.entries(o.outlets).forEach(([u, c]) => { a[u] = typeof c == "string" ? c.split("/") : c; }), [...i, { outlets: a }];
    }
    if (o.segmentPath)
        return [...i, o.segmentPath];
} return typeof o != "string" ? [...i, o] : s === 0 ? (o.split("/").forEach((a, u) => { u == 0 && a === "." || (u == 0 && a === "" ? e = !0 : a === ".." ? n++ : a != "" && i.push(a)); }), i) : [...i, o]; }, []); return new nt(e, n, r); }
var de = class {
    segmentGroup;
    processChildren;
    index;
    constructor(n, e, r) { this.segmentGroup = n, this.processChildren = e, this.index = r; }
};
function Si(t, n, e) { if (t.isAbsolute)
    return new de(n, !0, 0); if (!e)
    return new de(n, !1, NaN); if (e.parent === null)
    return new de(e, !0, 0); let r = rt(t.commands[0]) ? 0 : 1, i = e.segments.length - 1 + r; return Ci(e, i, t.numberOfDoubleDots); }
function Ci(t, n, e) { let r = t, i = n, o = e; for (; o > i;) {
    if (o -= i, r = r.parent, !r)
        throw new I(4005, !1);
    i = r.segments.length;
} return new de(r, !1, i - o); }
function wi(t) { return Ue(t[0]) ? t[0].outlets : { [f]: t }; }
function qr(t, n, e) { if (t ??= new v([], {}), t.segments.length === 0 && t.hasChildren())
    return Oe(t, n, e); let r = bi(t, n, e), i = e.slice(r.commandIndex); if (r.match && r.pathIndex < t.segments.length) {
    let o = new v(t.segments.slice(0, r.pathIndex), {});
    return o.children[f] = new v(t.segments.slice(r.pathIndex), t.children), Oe(o, 0, i);
}
else
    return r.match && i.length === 0 ? new v(t.segments, {}) : r.match && !t.hasChildren() ? $t(t, n, e) : r.match ? Oe(t, 0, i) : $t(t, n, e); }
function Oe(t, n, e) { if (e.length === 0)
    return new v(t.segments, {}); {
    let r = wi(e), i = {};
    if (Object.keys(r).some(o => o !== f) && t.children[f] && t.numberOfChildren === 1 && t.children[f].segments.length === 0) {
        let o = Oe(t.children[f], n, e);
        return new v(t.segments, o.children);
    }
    return Object.entries(r).forEach(([o, s]) => { typeof s == "string" && (s = [s]), s !== null && (i[o] = qr(t.children[o], n, s)); }), Object.entries(t.children).forEach(([o, s]) => { r[o] === void 0 && (i[o] = s); }), new v(t.segments, i);
} }
function bi(t, n, e) { let r = 0, i = n, o = { match: !1, pathIndex: 0, commandIndex: 0 }; for (; i < t.segments.length;) {
    if (r >= e.length)
        return o;
    let s = t.segments[i], a = e[r];
    if (Ue(a))
        break;
    let u = `${a}`, c = r < e.length - 1 ? e[r + 1] : null;
    if (i > 0 && u === void 0)
        break;
    if (u && c && typeof c == "object" && c.outlets === void 0) {
        if (!yr(u, c, s))
            return o;
        r += 2;
    }
    else {
        if (!yr(u, {}, s))
            return o;
        r++;
    }
    i++;
} return { match: !0, pathIndex: i, commandIndex: r }; }
function $t(t, n, e) { let r = t.segments.slice(0, n), i = 0; for (; i < e.length;) {
    let o = e[i];
    if (Ue(o)) {
        let u = Ii(o.outlets);
        return new v(r, u);
    }
    if (i === 0 && rt(e[0])) {
        let u = t.segments[n];
        r.push(new Q(u.path, Rr(e[0]))), i++;
        continue;
    }
    let s = Ue(o) ? o.outlets[f] : `${o}`, a = i < e.length - 1 ? e[i + 1] : null;
    s && a && rt(a) ? (r.push(new Q(s, Rr(a))), i += 2) : (r.push(new Q(s, {})), i++);
} return new v(r, {}); }
function Ii(t) { let n = {}; return Object.entries(t).forEach(([e, r]) => { typeof r == "string" && (r = [r]), r !== null && (n[e] = $t(new v([], {}), 0, r)); }), n; }
function Rr(t) { let n = {}; return Object.entries(t).forEach(([e, r]) => n[e] = `${r}`), n; }
function yr(t, n, e) { return t == e.path && j(n, e.parameters); }
var fe = "imperative", y = (function (t) { return t[t.NavigationStart = 0] = "NavigationStart", t[t.NavigationEnd = 1] = "NavigationEnd", t[t.NavigationCancel = 2] = "NavigationCancel", t[t.NavigationError = 3] = "NavigationError", t[t.RoutesRecognized = 4] = "RoutesRecognized", t[t.ResolveStart = 5] = "ResolveStart", t[t.ResolveEnd = 6] = "ResolveEnd", t[t.GuardsCheckStart = 7] = "GuardsCheckStart", t[t.GuardsCheckEnd = 8] = "GuardsCheckEnd", t[t.RouteConfigLoadStart = 9] = "RouteConfigLoadStart", t[t.RouteConfigLoadEnd = 10] = "RouteConfigLoadEnd", t[t.ChildActivationStart = 11] = "ChildActivationStart", t[t.ChildActivationEnd = 12] = "ChildActivationEnd", t[t.ActivationStart = 13] = "ActivationStart", t[t.ActivationEnd = 14] = "ActivationEnd", t[t.Scroll = 15] = "Scroll", t[t.NavigationSkipped = 16] = "NavigationSkipped", t; })(y || {}), O = class {
    id;
    url;
    constructor(n, e) { this.id = n, this.url = e; }
}, Z = class extends O {
    type = y.NavigationStart;
    navigationTrigger;
    restoredState;
    constructor(n, e, r = "imperative", i = null) { super(n, e), this.navigationTrigger = r, this.restoredState = i; }
    toString() { return `NavigationStart(id: ${this.id}, url: '${this.url}')`; }
}, M = class extends O {
    urlAfterRedirects;
    type = y.NavigationEnd;
    constructor(n, e, r) { super(n, e), this.urlAfterRedirects = r; }
    toString() { return `NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`; }
}, b = (function (t) { return t[t.Redirect = 0] = "Redirect", t[t.SupersededByNewNavigation = 1] = "SupersededByNewNavigation", t[t.NoDataFromResolver = 2] = "NoDataFromResolver", t[t.GuardRejected = 3] = "GuardRejected", t[t.Aborted = 4] = "Aborted", t; })(b || {}), ge = (function (t) { return t[t.IgnoredSameUrlNavigation = 0] = "IgnoredSameUrlNavigation", t[t.IgnoredByUrlHandlingStrategy = 1] = "IgnoredByUrlHandlingStrategy", t; })(ge || {}), k = class extends O {
    reason;
    code;
    type = y.NavigationCancel;
    constructor(n, e, r, i) { super(n, e), this.reason = r, this.code = i; }
    toString() { return `NavigationCancel(id: ${this.id}, url: '${this.url}')`; }
}, F = class extends O {
    reason;
    code;
    type = y.NavigationSkipped;
    constructor(n, e, r, i) { super(n, e), this.reason = r, this.code = i; }
}, ve = class extends O {
    error;
    target;
    type = y.NavigationError;
    constructor(n, e, r, i) { super(n, e), this.error = r, this.target = i; }
    toString() { return `NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`; }
}, Pe = class extends O {
    urlAfterRedirects;
    state;
    type = y.RoutesRecognized;
    constructor(n, e, r, i) { super(n, e), this.urlAfterRedirects = r, this.state = i; }
    toString() { return `RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`; }
}, it = class extends O {
    urlAfterRedirects;
    state;
    type = y.GuardsCheckStart;
    constructor(n, e, r, i) { super(n, e), this.urlAfterRedirects = r, this.state = i; }
    toString() { return `GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`; }
}, ot = class extends O {
    urlAfterRedirects;
    state;
    shouldActivate;
    type = y.GuardsCheckEnd;
    constructor(n, e, r, i, o) { super(n, e), this.urlAfterRedirects = r, this.state = i, this.shouldActivate = o; }
    toString() { return `GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`; }
}, st = class extends O {
    urlAfterRedirects;
    state;
    type = y.ResolveStart;
    constructor(n, e, r, i) { super(n, e), this.urlAfterRedirects = r, this.state = i; }
    toString() { return `ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`; }
}, at = class extends O {
    urlAfterRedirects;
    state;
    type = y.ResolveEnd;
    constructor(n, e, r, i) { super(n, e), this.urlAfterRedirects = r, this.state = i; }
    toString() { return `ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`; }
}, ut = class {
    route;
    type = y.RouteConfigLoadStart;
    constructor(n) { this.route = n; }
    toString() { return `RouteConfigLoadStart(path: ${this.route.path})`; }
}, ct = class {
    route;
    type = y.RouteConfigLoadEnd;
    constructor(n) { this.route = n; }
    toString() { return `RouteConfigLoadEnd(path: ${this.route.path})`; }
}, lt = class {
    snapshot;
    type = y.ChildActivationStart;
    constructor(n) { this.snapshot = n; }
    toString() { return `ChildActivationStart(path: '${this.snapshot.routeConfig && this.snapshot.routeConfig.path || ""}')`; }
}, ht = class {
    snapshot;
    type = y.ChildActivationEnd;
    constructor(n) { this.snapshot = n; }
    toString() { return `ChildActivationEnd(path: '${this.snapshot.routeConfig && this.snapshot.routeConfig.path || ""}')`; }
}, dt = class {
    snapshot;
    type = y.ActivationStart;
    constructor(n) { this.snapshot = n; }
    toString() { return `ActivationStart(path: '${this.snapshot.routeConfig && this.snapshot.routeConfig.path || ""}')`; }
}, ft = class {
    snapshot;
    type = y.ActivationEnd;
    constructor(n) { this.snapshot = n; }
    toString() { return `ActivationEnd(path: '${this.snapshot.routeConfig && this.snapshot.routeConfig.path || ""}')`; }
}, me = class {
    routerEvent;
    position;
    anchor;
    type = y.Scroll;
    constructor(n, e, r) { this.routerEvent = n, this.position = e, this.anchor = r; }
    toString() { let n = this.position ? `${this.position[0]}, ${this.position[1]}` : null; return `Scroll(anchor: '${this.anchor}', position: '${n}')`; }
}, _e = class {
}, Re = class {
    url;
    navigationBehaviorOptions;
    constructor(n, e) { this.url = n, this.navigationBehaviorOptions = e; }
};
function Ai(t) { return !(t instanceof _e) && !(t instanceof Re); }
function Ti(t, n) { return t.providers && !t._injector && (t._injector = Nn(t.providers, n, `Route: ${t.path}`)), t._injector ?? n; }
function P(t) { return t.outlet || f; }
function Ei(t, n) { let e = t.filter(r => P(r) === n); return e.push(...t.filter(r => P(r) !== n)), e; }
function Ce(t) { if (!t)
    return null; if (t.routeConfig?._injector)
    return t.routeConfig._injector; for (let n = t.parent; n; n = n.parent) {
    let e = n.routeConfig;
    if (e?._loadedInjector)
        return e._loadedInjector;
    if (e?._injector)
        return e._injector;
} return null; }
var pt = class {
    rootInjector;
    outlet = null;
    route = null;
    children;
    attachRef = null;
    get injector() { return Ce(this.route?.snapshot) ?? this.rootInjector; }
    constructor(n) { this.rootInjector = n, this.children = new ae(this.rootInjector); }
}, ae = (() => { class t {
    rootInjector;
    contexts = new Map;
    constructor(e) { this.rootInjector = e; }
    onChildOutletCreated(e, r) { let i = this.getOrCreateContext(e); i.outlet = r, this.contexts.set(e, i); }
    onChildOutletDestroyed(e) { let r = this.getContext(e); r && (r.outlet = null, r.attachRef = null); }
    onOutletDeactivated() { let e = this.contexts; return this.contexts = new Map, e; }
    onOutletReAttached(e) { this.contexts = e; }
    getOrCreateContext(e) { let r = this.getContext(e); return r || (r = new pt(this.rootInjector), this.contexts.set(e, r)), r; }
    getContext(e) { return this.contexts.get(e) || null; }
    static \u0275fac = function (r) { return new (r || t)(m.\u0275\u0275inject(m.EnvironmentInjector)); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac, providedIn: "root" });
} return t; })(), gt = class {
    _root;
    constructor(n) { this._root = n; }
    get root() { return this._root.value; }
    parent(n) { let e = this.pathFromRoot(n); return e.length > 1 ? e[e.length - 2] : null; }
    children(n) { let e = zt(n, this._root); return e ? e.children.map(r => r.value) : []; }
    firstChild(n) { let e = zt(n, this._root); return e && e.children.length > 0 ? e.children[0].value : null; }
    siblings(n) { let e = Ft(n, this._root); return e.length < 2 ? [] : e[e.length - 2].children.map(i => i.value).filter(i => i !== n); }
    pathFromRoot(n) { return Ft(n, this._root).map(e => e.value); }
};
function zt(t, n) { if (t === n.value)
    return n; for (let e of n.children) {
    let r = zt(t, e);
    if (r)
        return r;
} return null; }
function Ft(t, n) { if (t === n.value)
    return [n]; for (let e of n.children) {
    let r = Ft(t, e);
    if (r.length)
        return r.unshift(n), r;
} return []; }
var w = class {
    value;
    children;
    constructor(n, e) { this.value = n, this.children = e; }
    toString() { return `TreeNode(${this.value})`; }
};
function le(t) { let n = {}; return t && t.children.forEach(e => n[e.value.outlet] = e), n; }
var xe = class extends gt {
    snapshot;
    constructor(n, e) { super(n), this.snapshot = e, Jt(this, n); }
    toString() { return this.snapshot.toString(); }
};
function Br(t) { let n = Oi(t), e = new U([new Q("", {})]), r = new U({}), i = new U({}), o = new U({}), s = new U(""), a = new q(e, r, o, s, i, f, t, n.root); return a.snapshot = n.root, new xe(new w(a, []), n); }
function Oi(t) { let n = {}, e = {}, r = {}, o = new ne([], n, r, "", e, f, t, null, {}); return new Le("", new w(o, [])); }
var q = class {
    urlSubject;
    paramsSubject;
    queryParamsSubject;
    fragmentSubject;
    dataSubject;
    outlet;
    component;
    snapshot;
    _futureSnapshot;
    _routerState;
    _paramMap;
    _queryParamMap;
    title;
    url;
    params;
    queryParams;
    fragment;
    data;
    constructor(n, e, r, i, o, s, a, u) { this.urlSubject = n, this.paramsSubject = e, this.queryParamsSubject = r, this.fragmentSubject = i, this.dataSubject = o, this.outlet = s, this.component = a, this._futureSnapshot = u, this.title = this.dataSubject?.pipe(R(c => c[ze])) ?? d(void 0), this.url = n, this.params = e, this.queryParams = r, this.fragment = i, this.data = o; }
    get routeConfig() { return this._futureSnapshot.routeConfig; }
    get root() { return this._routerState.root; }
    get parent() { return this._routerState.parent(this); }
    get firstChild() { return this._routerState.firstChild(this); }
    get children() { return this._routerState.children(this); }
    get pathFromRoot() { return this._routerState.pathFromRoot(this); }
    get paramMap() { return this._paramMap ??= this.params.pipe(R(n => ie(n))), this._paramMap; }
    get queryParamMap() { return this._queryParamMap ??= this.queryParams.pipe(R(n => ie(n))), this._queryParamMap; }
    toString() { return this.snapshot ? this.snapshot.toString() : `Future(${this._futureSnapshot})`; }
};
function vt(t, n, e = "emptyOnly") { let r, { routeConfig: i } = t; return n !== null && (e === "always" || i?.path === "" || !n.component && !n.routeConfig?.loadComponent) ? r = { params: Object.keys(t.params).length === 0 ? n.params : Object.freeze(h(h({}, n.params), t.params)), data: Object.freeze(h(h({}, n.data), t.data)), resolve: h(h(h(h({}, t.data), n.data), i?.data), t._resolvedData) } : r = { params: Object.freeze(h({}, t.params)), data: Object.freeze(h({}, t.data)), resolve: h(h({}, t.data), t._resolvedData ?? {}) }, i && Vr(i) && (r.resolve[ze] = i.title), r; }
var ne = class {
    url;
    params;
    queryParams;
    fragment;
    data;
    outlet;
    component;
    routeConfig;
    _resolve;
    _resolvedData;
    _routerState;
    _paramMap;
    _queryParamMap;
    get title() { return this.data?.[ze]; }
    constructor(n, e, r, i, o, s, a, u, c) { this.url = n, this.params = e, this.queryParams = r, this.fragment = i, this.data = o, this.outlet = s, this.component = a, this.routeConfig = u, this._resolve = c; }
    get root() { return this._routerState.root; }
    get parent() { return this._routerState.parent(this); }
    get firstChild() { return this._routerState.firstChild(this); }
    get children() { return this._routerState.children(this); }
    get pathFromRoot() { return this._routerState.pathFromRoot(this); }
    get paramMap() { return this._paramMap ??= ie(this.params), this._paramMap; }
    get queryParamMap() { return this._queryParamMap ??= ie(this.queryParams), this._queryParamMap; }
    toString() { let n = this.url.map(r => r.toString()).join("/"), e = this.routeConfig ? this.routeConfig.path : ""; return `Route(url:'${n}', path:'${e}')`; }
}, Le = class extends gt {
    url;
    constructor(n, e) { super(e), this.url = n, Jt(this, e); }
    toString() { return Hr(this._root); }
};
function Jt(t, n) { n.value._routerState = t, n.children.forEach(e => Jt(t, e)); }
function Hr(t) { let n = t.children.length > 0 ? ` { ${t.children.map(Hr).join(", ")} } ` : ""; return `${t.value}${n}`; }
function Ut(t) { if (t.snapshot) {
    let n = t.snapshot, e = t._futureSnapshot;
    t.snapshot = e, j(n.queryParams, e.queryParams) || t.queryParamsSubject.next(e.queryParams), n.fragment !== e.fragment && t.fragmentSubject.next(e.fragment), j(n.params, e.params) || t.paramsSubject.next(e.params), ti(n.url, e.url) || t.urlSubject.next(e.url), j(n.data, e.data) || t.dataSubject.next(e.data);
}
else
    t.snapshot = t._futureSnapshot, t.dataSubject.next(t._futureSnapshot.data); }
function qt(t, n) { let e = j(t.params, n.params) && oi(t.url, n.url), r = !t.parent != !n.parent; return e && !r && (!t.parent || qt(t.parent, n.parent)); }
function Vr(t) { return typeof t.title == "string" || t.title === null; }
var Gr = new oe(""), Xt = (() => { class t {
    activated = null;
    get activatedComponentRef() { return this.activated; }
    _activatedRoute = null;
    name = f;
    activateEvents = new Qe;
    deactivateEvents = new Qe;
    attachEvents = new Qe;
    detachEvents = new Qe;
    routerOutletData = Un();
    parentContexts = p(ae);
    location = p(Pn);
    changeDetector = p(_n);
    inputBinder = p(Fe, { optional: !0 });
    supportsBindingToComponentInputs = !0;
    ngOnChanges(e) { if (e.name) {
        let { firstChange: r, previousValue: i } = e.name;
        if (r)
            return;
        this.isTrackedInParentContexts(i) && (this.deactivate(), this.parentContexts.onChildOutletDestroyed(i)), this.initializeOutletWithName();
    } }
    ngOnDestroy() { this.isTrackedInParentContexts(this.name) && this.parentContexts.onChildOutletDestroyed(this.name), this.inputBinder?.unsubscribeFromRouteData(this); }
    isTrackedInParentContexts(e) { return this.parentContexts.getContext(e)?.outlet === this; }
    ngOnInit() { this.initializeOutletWithName(); }
    initializeOutletWithName() { if (this.parentContexts.onChildOutletCreated(this.name, this), this.activated)
        return; let e = this.parentContexts.getContext(this.name); e?.route && (e.attachRef ? this.attach(e.attachRef, e.route) : this.activateWith(e.route, e.injector)); }
    get isActivated() { return !!this.activated; }
    get component() { if (!this.activated)
        throw new I(4012, !1); return this.activated.instance; }
    get activatedRoute() { if (!this.activated)
        throw new I(4012, !1); return this._activatedRoute; }
    get activatedRouteData() { return this._activatedRoute ? this._activatedRoute.snapshot.data : {}; }
    detach() { if (!this.activated)
        throw new I(4012, !1); this.location.detach(); let e = this.activated; return this.activated = null, this._activatedRoute = null, this.detachEvents.emit(e.instance), e; }
    attach(e, r) { this.activated = e, this._activatedRoute = r, this.location.insert(e.hostView), this.inputBinder?.bindActivatedRouteToOutletComponent(this), this.attachEvents.emit(e.instance); }
    deactivate() { if (this.activated) {
        let e = this.component;
        this.activated.destroy(), this.activated = null, this._activatedRoute = null, this.deactivateEvents.emit(e);
    } }
    activateWith(e, r) { if (this.isActivated)
        throw new I(4013, !1); this._activatedRoute = e; let i = this.location, s = e.snapshot.component, a = this.parentContexts.getOrCreateContext(this.name).children, u = new Bt(e, a, i.injector, this.routerOutletData); this.activated = i.createComponent(s, { index: i.length, injector: u, environmentInjector: r }), this.changeDetector.markForCheck(), this.inputBinder?.bindActivatedRouteToOutletComponent(this), this.activateEvents.emit(this.activated.instance); }
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275dir = m.\u0275\u0275defineDirective({ type: t, selectors: [["router-outlet"]], inputs: { name: "name", routerOutletData: [1, "routerOutletData"] }, outputs: { activateEvents: "activate", deactivateEvents: "deactivate", attachEvents: "attach", detachEvents: "detach" }, exportAs: ["outlet"], features: [m.\u0275\u0275NgOnChangesFeature] });
} return t; })(), Bt = class {
    route;
    childContexts;
    parent;
    outletData;
    constructor(n, e, r, i) { this.route = n, this.childContexts = e, this.parent = r, this.outletData = i; }
    get(n, e) { return n === q ? this.route : n === ae ? this.childContexts : n === Gr ? this.outletData : this.parent.get(n, e); }
}, Fe = new oe(""), er = (() => { class t {
    outletDataSubscriptions = new Map;
    bindActivatedRouteToOutletComponent(e) { this.unsubscribeFromRouteData(e), this.subscribeToRouteData(e); }
    unsubscribeFromRouteData(e) { this.outletDataSubscriptions.get(e)?.unsubscribe(), this.outletDataSubscriptions.delete(e); }
    subscribeToRouteData(e) { let { activatedRoute: r } = e, i = Yt([r.queryParams, r.params, r.data]).pipe(T(([o, s, a], u) => (a = h(h(h({}, o), s), a), u === 0 ? d(a) : Promise.resolve(a)))).subscribe(o => { if (!e.isActivated || !e.activatedComponentRef || e.activatedRoute !== r || r.component === null) {
        this.unsubscribeFromRouteData(e);
        return;
    } let s = xn(r.component); if (!s) {
        this.unsubscribeFromRouteData(e);
        return;
    } for (let { templateName: a } of s.inputs)
        e.activatedComponentRef.setInput(a, o[a]); }); this.outletDataSubscriptions.set(e, i); }
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac });
} return t; })(), tr = (() => { class t {
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275cmp = m.\u0275\u0275defineComponent({ type: t, selectors: [["ng-component"]], exportAs: ["emptyRouterOutlet"], decls: 1, vars: 0, template: function (r, i) { r & 1 && m.\u0275\u0275element(0, "router-outlet"); }, dependencies: [Xt], encapsulation: 2 });
} return t; })();
function rr(t) { let n = t.children && t.children.map(rr), e = n ? N(h({}, t), { children: n }) : h({}, t); return !e.component && !e.loadComponent && (n || e.loadChildren) && e.outlet && e.outlet !== f && (e.component = tr), e; }
function Mi(t, n, e) { let r = je(t, n._root, e ? e._root : void 0); return new xe(r, n); }
function je(t, n, e) { if (e && t.shouldReuseRoute(n.value, e.value.snapshot)) {
    let r = e.value;
    r._futureSnapshot = n.value;
    let i = Di(t, n, e);
    return new w(r, i);
}
else {
    if (t.shouldAttach(n.value)) {
        let o = t.retrieve(n.value);
        if (o !== null) {
            let s = o.route;
            return s.value._futureSnapshot = n.value, s.children = n.children.map(a => je(t, a)), s;
        }
    }
    let r = Ni(n.value), i = n.children.map(o => je(t, o));
    return new w(r, i);
} }
function Di(t, n, e) { return n.children.map(r => { for (let i of e.children)
    if (t.shouldReuseRoute(r.value, i.value.snapshot))
        return je(t, r, i); return je(t, r); }); }
function Ni(t) { return new q(new U(t.url), new U(t.params), new U(t.queryParams), new U(t.fragment), new U(t.data), t.outlet, t.component, t); }
var ye = class {
    redirectTo;
    navigationBehaviorOptions;
    constructor(n, e) { this.redirectTo = n, this.navigationBehaviorOptions = e; }
}, Wr = "ngNavigationCancelingError";
function mt(t, n) { let { redirectTo: e, navigationBehaviorOptions: r } = Y(n) ? { redirectTo: n, navigationBehaviorOptions: void 0 } : n, i = Qr(!1, b.Redirect); return i.url = e, i.navigationBehaviorOptions = r, i; }
function Qr(t, n) { let e = new Error(`NavigationCancelingError: ${t || ""}`); return e[Wr] = !0, e.cancellationCode = n, e; }
function Ui(t) { return Kr(t) && Y(t.url); }
function Kr(t) { return !!t && t[Wr]; }
var Pi = (t, n, e, r) => R(i => (new Ht(n, i.targetRouterState, i.currentRouterState, e, r).activate(t), i)), Ht = class {
    routeReuseStrategy;
    futureState;
    currState;
    forwardEvent;
    inputBindingEnabled;
    constructor(n, e, r, i, o) { this.routeReuseStrategy = n, this.futureState = e, this.currState = r, this.forwardEvent = i, this.inputBindingEnabled = o; }
    activate(n) { let e = this.futureState._root, r = this.currState ? this.currState._root : null; this.deactivateChildRoutes(e, r, n), Ut(this.futureState.root), this.activateChildRoutes(e, r, n); }
    deactivateChildRoutes(n, e, r) { let i = le(e); n.children.forEach(o => { let s = o.value.outlet; this.deactivateRoutes(o, i[s], r), delete i[s]; }), Object.values(i).forEach(o => { this.deactivateRouteAndItsChildren(o, r); }); }
    deactivateRoutes(n, e, r) { let i = n.value, o = e ? e.value : null; if (i === o)
        if (i.component) {
            let s = r.getContext(i.outlet);
            s && this.deactivateChildRoutes(n, e, s.children);
        }
        else
            this.deactivateChildRoutes(n, e, r);
    else
        o && this.deactivateRouteAndItsChildren(e, r); }
    deactivateRouteAndItsChildren(n, e) { n.value.component && this.routeReuseStrategy.shouldDetach(n.value.snapshot) ? this.detachAndStoreRouteSubtree(n, e) : this.deactivateRouteAndOutlet(n, e); }
    detachAndStoreRouteSubtree(n, e) { let r = e.getContext(n.value.outlet), i = r && n.value.component ? r.children : e, o = le(n); for (let s of Object.values(o))
        this.deactivateRouteAndItsChildren(s, i); if (r && r.outlet) {
        let s = r.outlet.detach(), a = r.children.onOutletDeactivated();
        this.routeReuseStrategy.store(n.value.snapshot, { componentRef: s, route: n, contexts: a });
    } }
    deactivateRouteAndOutlet(n, e) { let r = e.getContext(n.value.outlet), i = r && n.value.component ? r.children : e, o = le(n); for (let s of Object.values(o))
        this.deactivateRouteAndItsChildren(s, i); r && (r.outlet && (r.outlet.deactivate(), r.children.onOutletDeactivated()), r.attachRef = null, r.route = null); }
    activateChildRoutes(n, e, r) { let i = le(e); n.children.forEach(o => { this.activateRoutes(o, i[o.value.outlet], r), this.forwardEvent(new ft(o.value.snapshot)); }), n.children.length && this.forwardEvent(new ht(n.value.snapshot)); }
    activateRoutes(n, e, r) { let i = n.value, o = e ? e.value : null; if (Ut(i), i === o)
        if (i.component) {
            let s = r.getOrCreateContext(i.outlet);
            this.activateChildRoutes(n, e, s.children);
        }
        else
            this.activateChildRoutes(n, e, r);
    else if (i.component) {
        let s = r.getOrCreateContext(i.outlet);
        if (this.routeReuseStrategy.shouldAttach(i.snapshot)) {
            let a = this.routeReuseStrategy.retrieve(i.snapshot);
            this.routeReuseStrategy.store(i.snapshot, null), s.children.onOutletReAttached(a.contexts), s.attachRef = a.componentRef, s.route = a.route.value, s.outlet && s.outlet.attach(a.componentRef, a.route.value), Ut(a.route.value), this.activateChildRoutes(n, null, s.children);
        }
        else
            s.attachRef = null, s.route = i, s.outlet && s.outlet.activateWith(i, s.injector), this.activateChildRoutes(n, null, s.children);
    }
    else
        this.activateChildRoutes(n, null, r); }
}, Rt = class {
    path;
    route;
    constructor(n) { this.path = n, this.route = this.path[this.path.length - 1]; }
}, pe = class {
    component;
    route;
    constructor(n, e) { this.component = n, this.route = e; }
};
function _i(t, n, e) { let r = t._root, i = n ? n._root : null; return Ae(r, i, e, [r.value]); }
function xi(t) { let n = t.routeConfig ? t.routeConfig.canActivateChild : null; return !n || n.length === 0 ? null : { node: t, guards: n }; }
function we(t, n) { let e = Symbol(), r = n.get(t, e); return r === e ? typeof t == "function" && !Ln(t) ? t : n.get(t) : r; }
function Ae(t, n, e, r, i = { canDeactivateChecks: [], canActivateChecks: [] }) { let o = le(n); return t.children.forEach(s => { Li(s, o[s.value.outlet], e, r.concat([s.value]), i), delete o[s.value.outlet]; }), Object.entries(o).forEach(([s, a]) => Me(a, e.getContext(s), i)), i; }
function Li(t, n, e, r, i = { canDeactivateChecks: [], canActivateChecks: [] }) { let o = t.value, s = n ? n.value : null, a = e ? e.getContext(t.value.outlet) : null; if (s && o.routeConfig === s.routeConfig) {
    let u = ji(s, o, o.routeConfig.runGuardsAndResolvers);
    u ? i.canActivateChecks.push(new Rt(r)) : (o.data = s.data, o._resolvedData = s._resolvedData), o.component ? Ae(t, n, a ? a.children : null, r, i) : Ae(t, n, e, r, i), u && a && a.outlet && a.outlet.isActivated && i.canDeactivateChecks.push(new pe(a.outlet.component, s));
}
else
    s && Me(n, a, i), i.canActivateChecks.push(new Rt(r)), o.component ? Ae(t, null, a ? a.children : null, r, i) : Ae(t, null, e, r, i); return i; }
function ji(t, n, e) { if (typeof e == "function")
    return e(t, n); switch (e) {
    case "pathParamsChange": return !re(t.url, n.url);
    case "pathParamsOrQueryParamsChange": return !re(t.url, n.url) || !j(t.queryParams, n.queryParams);
    case "always": return !0;
    case "paramsOrQueryParamsChange": return !qt(t, n) || !j(t.queryParams, n.queryParams);
    case "paramsChange":
    default: return !qt(t, n);
} }
function Me(t, n, e) { let r = le(t), i = t.value; Object.entries(r).forEach(([o, s]) => { i.component ? n ? Me(s, n.children.getContext(o), e) : Me(s, null, e) : Me(s, n, e); }), i.component ? n && n.outlet && n.outlet.isActivated ? e.canDeactivateChecks.push(new pe(n.outlet.component, i)) : e.canDeactivateChecks.push(new pe(null, i)) : e.canDeactivateChecks.push(new pe(null, i)); }
function qe(t) { return typeof t == "function"; }
function ki(t) { return typeof t == "boolean"; }
function $i(t) { return t && qe(t.canLoad); }
function zi(t) { return t && qe(t.canActivate); }
function Fi(t) { return t && qe(t.canActivateChild); }
function qi(t) { return t && qe(t.canDeactivate); }
function Bi(t) { return t && qe(t.canMatch); }
function Yr(t) { return t instanceof Wn || t?.name === "EmptyError"; }
var Ye = Symbol("INITIAL_VALUE");
function Se() { return T(t => Yt(t.map(n => n.pipe(Ne(1), Jn(Ye)))).pipe(R(n => { for (let e of n)
    if (e !== !0) {
        if (e === Ye)
            return Ye;
        if (e === !1 || Hi(e))
            return e;
    } return !0; }), he(n => n !== Ye), Ne(1))); }
function Hi(t) { return Y(t) || t instanceof ye; }
function Vi(t, n) { return _(e => { let { targetSnapshot: r, currentSnapshot: i, guards: { canActivateChecks: o, canDeactivateChecks: s } } = e; return s.length === 0 && o.length === 0 ? d(N(h({}, e), { guardsResult: !0 })) : Gi(s, r, i, t).pipe(_(a => a && ki(a) ? Wi(r, o, t, n) : d(a)), R(a => N(h({}, e), { guardsResult: a }))); }); }
function Gi(t, n, e, r) { return $(t).pipe(_(i => Ji(i.component, i.route, e, n, r)), se(i => i !== !0, !0)); }
function Wi(t, n, e, r) { return $(n).pipe(et(i => Qn(Ki(i.route.parent, r), Qi(i.route, r), Zi(t, i.path, e), Yi(t, i.route, e))), se(i => i !== !0, !0)); }
function Qi(t, n) { return t !== null && n && n(new dt(t)), d(!0); }
function Ki(t, n) { return t !== null && n && n(new lt(t)), d(!0); }
function Yi(t, n, e) { let r = n.routeConfig ? n.routeConfig.canActivate : null; if (!r || r.length === 0)
    return d(!0); let i = r.map(o => Zt(() => { let s = Ce(n) ?? e, a = we(o, s), u = zi(a) ? a.canActivate(n, t) : x(s, () => a(n, t)); return H(u).pipe(se()); })); return d(i).pipe(Se()); }
function Zi(t, n, e) { let r = n[n.length - 1], o = n.slice(0, n.length - 1).reverse().map(s => xi(s)).filter(s => s !== null).map(s => Zt(() => { let a = s.guards.map(u => { let c = Ce(s.node) ?? e, g = we(u, c), S = Fi(g) ? g.canActivateChild(r, t) : x(c, () => g(r, t)); return H(S).pipe(se()); }); return d(a).pipe(Se()); })); return d(o).pipe(Se()); }
function Ji(t, n, e, r, i) { let o = n && n.routeConfig ? n.routeConfig.canDeactivate : null; if (!o || o.length === 0)
    return d(!0); let s = o.map(a => { let u = Ce(n) ?? i, c = we(a, u), g = qi(c) ? c.canDeactivate(t, n, e, r) : x(u, () => c(t, n, e, r)); return H(g).pipe(se()); }); return d(s).pipe(Se()); }
function Xi(t, n, e, r) { let i = n.canLoad; if (i === void 0 || i.length === 0)
    return d(!0); let o = i.map(s => { let a = we(s, t), u = $i(a) ? a.canLoad(n, e) : x(t, () => a(n, e)); return H(u); }); return d(o).pipe(Se(), Zr(r)); }
function Zr(t) { return Kn(C(n => { if (typeof n != "boolean")
    throw mt(t, n); }), R(n => n === !0)); }
function eo(t, n, e, r) { let i = n.canMatch; if (!i || i.length === 0)
    return d(!0); let o = i.map(s => { let a = we(s, t), u = Bi(a) ? a.canMatch(n, e) : x(t, () => a(n, e)); return H(u); }); return d(o).pipe(Se(), Zr(r)); }
var ke = class {
    segmentGroup;
    constructor(n) { this.segmentGroup = n || null; }
}, $e = class extends Error {
    urlTree;
    constructor(n) { super(), this.urlTree = n; }
};
function te(t) { return St(new ke(t)); }
function to(t) { return St(new I(4e3, !1)); }
function ro(t) { return St(Qr(!1, b.GuardRejected)); }
var Vt = class {
    urlSerializer;
    urlTree;
    constructor(n, e) { this.urlSerializer = n, this.urlTree = e; }
    lineralizeSegments(n, e) { let r = [], i = e.root; for (;;) {
        if (r = r.concat(i.segments), i.numberOfChildren === 0)
            return d(r);
        if (i.numberOfChildren > 1 || !i.children[f])
            return to(`${n.redirectTo}`);
        i = i.children[f];
    } }
    applyRedirectCommands(n, e, r, i, o) { return no(e, i, o).pipe(R(s => { if (s instanceof z)
        throw new $e(s); let a = this.applyRedirectCreateUrlTree(s, this.urlSerializer.parse(s), n, r); if (s[0] === "/")
        throw new $e(a); return a; })); }
    applyRedirectCreateUrlTree(n, e, r, i) { let o = this.createSegmentGroup(n, e.root, r, i); return new z(o, this.createQueryParams(e.queryParams, this.urlTree.queryParams), e.fragment); }
    createQueryParams(n, e) { let r = {}; return Object.entries(n).forEach(([i, o]) => { if (typeof o == "string" && o[0] === ":") {
        let a = o.substring(1);
        r[i] = e[a];
    }
    else
        r[i] = o; }), r; }
    createSegmentGroup(n, e, r, i) { let o = this.createSegments(n, e.segments, r, i), s = {}; return Object.entries(e.children).forEach(([a, u]) => { s[a] = this.createSegmentGroup(n, u, r, i); }), new v(o, s); }
    createSegments(n, e, r, i) { return e.map(o => o.path[0] === ":" ? this.findPosParam(n, o, i) : this.findOrReturn(o, r)); }
    findPosParam(n, e, r) { let i = r[e.path.substring(1)]; if (!i)
        throw new I(4001, !1); return i; }
    findOrReturn(n, e) { let r = 0; for (let i of e) {
        if (i.path === n.path)
            return e.splice(r), i;
        r++;
    } return n; }
};
function no(t, n, e) { if (typeof t == "string")
    return d(t); let r = t, { queryParams: i, fragment: o, routeConfig: s, url: a, outlet: u, params: c, data: g, title: S } = n; return H(x(e, () => r({ params: c, data: g, queryParams: i, fragment: o, routeConfig: s, url: a, outlet: u, title: S }))); }
var Gt = { matched: !1, consumedSegments: [], remainingSegments: [], parameters: {}, positionalParamSegments: {} };
function io(t, n, e, r, i) { let o = Jr(t, n, e); return o.matched ? (r = Ti(n, r), eo(r, n, e, i).pipe(R(s => s === !0 ? o : h({}, Gt)))) : d(o); }
function Jr(t, n, e) { if (n.path === "**")
    return oo(e); if (n.path === "")
    return n.pathMatch === "full" && (t.hasChildren() || e.length > 0) ? h({}, Gt) : { matched: !0, consumedSegments: [], remainingSegments: e, parameters: {}, positionalParamSegments: {} }; let i = (n.matcher || Er)(e, t, n); if (!i)
    return h({}, Gt); let o = {}; Object.entries(i.posParams ?? {}).forEach(([a, u]) => { o[a] = u.path; }); let s = i.consumed.length > 0 ? h(h({}, o), i.consumed[i.consumed.length - 1].parameters) : o; return { matched: !0, consumedSegments: i.consumed, remainingSegments: e.slice(i.consumed.length), parameters: s, positionalParamSegments: i.posParams ?? {} }; }
function oo(t) { return { matched: !0, parameters: t.length > 0 ? Mr(t).parameters : {}, consumedSegments: t, remainingSegments: [], positionalParamSegments: {} }; }
function Sr(t, n, e, r) { return e.length > 0 && uo(t, e, r) ? { segmentGroup: new v(n, ao(r, new v(e, t.children))), slicedSegments: [] } : e.length === 0 && co(t, e, r) ? { segmentGroup: new v(t.segments, so(t, e, r, t.children)), slicedSegments: e } : { segmentGroup: new v(t.segments, t.children), slicedSegments: e }; }
function so(t, n, e, r) { let i = {}; for (let o of e)
    if (Ct(t, n, o) && !r[P(o)]) {
        let s = new v([], {});
        i[P(o)] = s;
    } return h(h({}, r), i); }
function ao(t, n) { let e = {}; e[f] = n; for (let r of t)
    if (r.path === "" && P(r) !== f) {
        let i = new v([], {});
        e[P(r)] = i;
    } return e; }
function uo(t, n, e) { return e.some(r => Ct(t, n, r) && P(r) !== f); }
function co(t, n, e) { return e.some(r => Ct(t, n, r)); }
function Ct(t, n, e) { return (t.hasChildren() || n.length > 0) && e.pathMatch === "full" ? !1 : e.path === ""; }
function lo(t, n, e) { return n.length === 0 && !t.hasChildren(); }
var Wt = class {
};
function ho(t, n, e, r, i, o, s = "emptyOnly") { return new Qt(t, n, e, r, i, s, o).recognize(); }
var fo = 31, Qt = class {
    injector;
    configLoader;
    rootComponentType;
    config;
    urlTree;
    paramsInheritanceStrategy;
    urlSerializer;
    applyRedirects;
    absoluteRedirectCount = 0;
    allowRedirects = !0;
    queryParams;
    constructor(n, e, r, i, o, s, a) { this.injector = n, this.configLoader = e, this.rootComponentType = r, this.config = i, this.urlTree = o, this.paramsInheritanceStrategy = s, this.urlSerializer = a, this.applyRedirects = new Vt(this.urlSerializer, this.urlTree), this.queryParams = Object.freeze(h({}, this.urlTree.queryParams)); }
    noMatchError(n) { return new I(4002, `'${n.segmentGroup}'`); }
    recognize() { let n = Sr(this.urlTree.root, [], [], this.config).segmentGroup; return this.match(n).pipe(R(({ children: e, rootSnapshot: r }) => { let i = new w(r, e), o = new Le("", i), s = kr(r, [], this.urlTree.queryParams, this.urlTree.fragment); return s.queryParams = this.urlTree.queryParams, o.url = this.urlSerializer.serialize(s), { state: o, tree: s }; })); }
    match(n) { let e = new ne([], Object.freeze({}), this.queryParams, this.urlTree.fragment, Object.freeze({}), f, this.rootComponentType, null, {}); return this.processSegmentGroup(this.injector, this.config, n, f, e).pipe(R(r => ({ children: r, rootSnapshot: e })), Ee(r => { if (r instanceof $e)
        return this.urlTree = r.urlTree, this.queryParams = Object.freeze(h({}, this.urlTree.queryParams)), this.match(r.urlTree.root); throw r instanceof ke ? this.noMatchError(r) : r; })); }
    processSegmentGroup(n, e, r, i, o) { return r.segments.length === 0 && r.hasChildren() ? this.processChildren(n, e, r, o) : this.processSegment(n, e, r, r.segments, i, !0, o).pipe(R(s => s instanceof w ? [s] : [])); }
    processChildren(n, e, r, i) { let o = []; for (let s of Object.keys(r.children))
        s === "primary" ? o.unshift(s) : o.push(s); return $(o).pipe(et(s => { let a = r.children[s], u = Ei(e, s); return this.processSegment(n, u, a, a.segments, s, !0, i); }), Xn((s, a) => (a instanceof w && s.push(a), s), []), Ir(null), ei(), _(s => { if (s === null)
        return te(r); let a = Xr(s); return po(a), d(a); })); }
    processSegment(n, e, r, i, o, s, a) { return $(e).pipe(et(u => this.processSegmentAgainstRoute(u._injector ?? n, e, u, r, i, o, s, a).pipe(Ee(c => { if (c instanceof ke)
        return d(null); throw c; }))), se(u => !!u), Ee(u => { if (Yr(u))
        return lo(r, i) ? d(new Wt) : te(r); throw u; })); }
    processSegmentAgainstRoute(n, e, r, i, o, s, a, u) { return P(r) !== s && (s === f || !Ct(i, o, r) || !r.children?.length && !r.loadChildren || o.length === 0 && !i.hasChildren()) ? te(i) : r.redirectTo === void 0 ? this.matchSegmentAgainstRoute(n, i, r, o, s, u) : this.allowRedirects && a ? this.expandSegmentAgainstRouteUsingRedirect(n, i, e, r, o, s, u) : te(i); }
    expandSegmentAgainstRouteUsingRedirect(n, e, r, i, o, s, a) { let { matched: u, parameters: c, consumedSegments: g, positionalParamSegments: S, remainingSegments: D } = Jr(e, i, o); if (!u)
        return te(e); typeof i.redirectTo == "string" && i.redirectTo[0] === "/" && (this.absoluteRedirectCount++, this.absoluteRedirectCount > fo && (this.allowRedirects = !1)); let G = new ne(o, c, this.queryParams, this.urlTree.fragment, Cr(i), P(i), i.component ?? i._loadedComponent ?? null, i, wr(i)), E = vt(G, a, this.paramsInheritanceStrategy); return G.params = E.params, G.data = E.data, this.applyRedirects.applyRedirectCommands(g, i.redirectTo, S, G, n).pipe(T(ee => this.applyRedirects.lineralizeSegments(i, ee)), _(ee => this.processSegment(n, r, e, ee.concat(D), s, !1, a))); }
    matchSegmentAgainstRoute(n, e, r, i, o, s) { let a = io(e, r, i, n, this.urlSerializer); return r.path === "**" && (e.children = {}), a.pipe(T(u => u.matched ? (n = r._injector ?? n, this.getChildConfig(n, r, i).pipe(T(({ routes: c }) => { let g = r._loadedInjector ?? n, { parameters: S, consumedSegments: D, remainingSegments: G } = u, E = new ne(D, S, this.queryParams, this.urlTree.fragment, Cr(r), P(r), r.component ?? r._loadedComponent ?? null, r, wr(r)), ce = vt(E, s, this.paramsInheritanceStrategy); E.params = ce.params, E.data = ce.data; let { segmentGroup: ee, slicedSegments: Ot } = Sr(e, D, G, c), We = P(r) === o; return We && Ot.length === 0 && ee.hasChildren() ? this.processChildren(g, c, ee, E).pipe(R(be => new w(E, be))) : We && c.length === 0 && Ot.length === 0 ? d(new w(E, [])) : this.processSegment(g, c, ee, Ot, We ? f : o, !0, E).pipe(T(be => !We && !(be instanceof w) ? te(e) : d(new w(E, be instanceof w ? [be] : [])))); }))) : te(e))); }
    getChildConfig(n, e, r) { return e.children ? d({ routes: e.children, injector: n }) : e.loadChildren ? e._loadedRoutes !== void 0 ? d({ routes: e._loadedRoutes, injector: e._loadedInjector }) : Xi(n, e, r, this.urlSerializer).pipe(_(i => i ? this.configLoader.loadChildren(n, e).pipe(C(o => { e._loadedRoutes = o.routes, e._loadedInjector = o.injector; })) : ro(e))) : d({ routes: [], injector: n }); }
};
function po(t) { t.sort((n, e) => n.value.outlet === f ? -1 : e.value.outlet === f ? 1 : n.value.outlet.localeCompare(e.value.outlet)); }
function go(t) { let n = t.value.routeConfig; return n && n.path === ""; }
function Xr(t) { let n = [], e = new Set; for (let i of t) {
    if (!go(i)) {
        n.push(i);
        continue;
    }
    let o = n.find(s => i.value.routeConfig === s.value.routeConfig);
    o !== void 0 ? (o.children.push(...i.children), e.add(o)) : n.push(i);
} for (let i of e) {
    let o = Xr(i.children);
    n.push(new w(i.value, o));
} let r = n.filter(i => !e.has(i)); return vo(r), r; }
function vo(t) { let n = Object.create(null); t.forEach(e => { let r = n[e.value.outlet]; if (r) {
    let i = r.url.map(s => s.toString()).join("/"), o = e.value.url.map(s => s.toString()).join("/");
    throw new I(4006, !1);
} n[e.value.outlet] = e.value; }); }
function Cr(t) { return t.data || {}; }
function wr(t) { return t.resolve || {}; }
function mo(t, n, e, r, i, o) { return _(s => ho(t, n, e, r, s.extractedUrl, i, o).pipe(R(({ state: a, tree: u }) => N(h({}, s), { targetSnapshot: a, urlAfterRedirects: u })))); }
function Ro(t, n) { return _(e => { let { targetSnapshot: r, guards: { canActivateChecks: i } } = e; if (!i.length)
    return d(e); let o = new Set(i.map(u => u.route)), s = new Set; for (let u of o)
    if (!s.has(u))
        for (let c of en(u))
            s.add(c); let a = 0; return $(s).pipe(et(u => o.has(u) ? yo(u, r, t, n) : (u.data = vt(u, u.parent, t).resolve, d(void 0))), C(() => a++), Ar(1), _(u => a === s.size ? d(e) : W)); }); }
function en(t) { let n = t.children.map(e => en(e)).flat(); return [t, ...n]; }
function yo(t, n, e, r) { let i = t.routeConfig, o = t._resolve; return i?.title !== void 0 && !Vr(i) && (o[ze] = i.title), Zt(() => (t.data = vt(t, t.parent, e).resolve, So(o, t, n, r).pipe(R(s => (t._resolvedData = s, t.data = h(h({}, t.data), s), null))))); }
function So(t, n, e, r) { let i = Lt(t); if (i.length === 0)
    return d({}); let o = {}; return $(i).pipe(_(s => Co(t[s], n, e, r).pipe(se(), C(a => { if (a instanceof ye)
    throw mt(new K, a); o[s] = a; }))), Ar(1), R(() => o), Ee(s => Yr(s) ? W : St(s))); }
function Co(t, n, e, r) { let i = Ce(n) ?? r, o = we(t, i), s = o.resolve ? o.resolve(n, e) : x(i, () => o(n, e)); return H(s); }
function Pt(t) { return T(n => { let e = t(n); return e ? $(e).pipe(R(() => n)) : d(n); }); }
var nr = (() => { class t {
    buildTitle(e) { let r, i = e.root; for (; i !== void 0;)
        r = this.getResolvedTitleForRoute(i) ?? r, i = i.children.find(o => o.outlet === f); return r; }
    getResolvedTitleForRoute(e) { return e.data[ze]; }
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: () => p(tn), providedIn: "root" });
} return t; })(), tn = (() => { class t extends nr {
    title;
    constructor(e) { super(), this.title = e; }
    updateTitle(e) { let r = this.buildTitle(e); r !== void 0 && this.title.setTitle(r); }
    static \u0275fac = function (r) { return new (r || t)(m.\u0275\u0275inject(Tr.Title)); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac, providedIn: "root" });
} return t; })(), V = new oe("", { providedIn: "root", factory: () => ({}) }), X = new oe(""), wt = (() => { class t {
    componentLoaders = new WeakMap;
    childrenLoaders = new WeakMap;
    onLoadStartListener;
    onLoadEndListener;
    compiler = p(jn);
    loadComponent(e, r) { if (this.componentLoaders.get(r))
        return this.componentLoaders.get(r); if (r._loadedComponent)
        return d(r._loadedComponent); this.onLoadStartListener && this.onLoadStartListener(r); let i = H(x(e, () => r.loadComponent())).pipe(R(nn), T(on), C(s => { this.onLoadEndListener && this.onLoadEndListener(r), r._loadedComponent = s; }), _t(() => { this.componentLoaders.delete(r); })), o = new fr(i, () => new De).pipe(pr()); return this.componentLoaders.set(r, o), o; }
    loadChildren(e, r) { if (this.childrenLoaders.get(r))
        return this.childrenLoaders.get(r); if (r._loadedRoutes)
        return d({ routes: r._loadedRoutes, injector: r._loadedInjector }); this.onLoadStartListener && this.onLoadStartListener(r); let o = rn(r, this.compiler, e, this.onLoadEndListener).pipe(_t(() => { this.childrenLoaders.delete(r); })), s = new fr(o, () => new De).pipe(pr()); return this.childrenLoaders.set(r, s), s; }
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac, providedIn: "root" });
} return t; })();
function rn(t, n, e, r) { return H(x(e, () => t.loadChildren())).pipe(R(nn), T(on), _(i => i instanceof kn || Array.isArray(i) ? d(i) : $(n.compileModuleAsync(i))), R(i => { r && r(t); let o, s, a = !1; return Array.isArray(i) ? (s = i, a = !0) : (o = i.create(e).injector, s = o.get(X, [], { optional: !0, self: !0 }).flat()), { routes: s.map(rr), injector: o }; })); }
function wo(t) { return t && typeof t == "object" && "default" in t; }
function nn(t) { return wo(t) ? t.default : t; }
function on(t) { return d(t); }
var bt = (() => { class t {
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: () => p(bo), providedIn: "root" });
} return t; })(), bo = (() => { class t {
    shouldProcessUrl(e) { return !0; }
    extract(e) { return e; }
    merge(e, r) { return e; }
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac, providedIn: "root" });
} return t; })(), ir = new oe(""), or = new oe("");
function sn(t, n, e) { let r = t.get(or), i = t.get(Mn); if (!i.startViewTransition || r.skipNextTransition)
    return r.skipNextTransition = !1, new Promise(c => setTimeout(c)); let o, s = new Promise(c => { o = c; }), a = i.startViewTransition(() => (o(), Io(t))); a.ready.catch(c => { }); let { onViewTransitionCreated: u } = r; return u && x(t, () => u({ transition: a, from: n, to: e })), s; }
function Io(t) { return new Promise(n => { $n({ read: () => setTimeout(n) }, { injector: t }); }); }
var It = new oe(""), Be = (() => { class t {
    currentNavigation = zn(null, { equal: () => !1 });
    currentTransition = null;
    lastSuccessfulNavigation = null;
    events = new De;
    transitionAbortWithErrorSubject = new De;
    configLoader = p(wt);
    environmentInjector = p(br);
    destroyRef = p(Fn);
    urlSerializer = p(J);
    rootContexts = p(ae);
    location = p(Kt);
    inputBindingEnabled = p(Fe, { optional: !0 }) !== null;
    titleStrategy = p(nr);
    options = p(V, { optional: !0 }) || {};
    paramsInheritanceStrategy = this.options.paramsInheritanceStrategy || "emptyOnly";
    urlHandlingStrategy = p(bt);
    createViewTransition = p(ir, { optional: !0 });
    navigationErrorHandler = p(It, { optional: !0 });
    navigationId = 0;
    get hasRequestedNavigation() { return this.navigationId !== 0; }
    transitions;
    afterPreactivation = () => d(void 0);
    rootComponentType = null;
    destroyed = !1;
    constructor() { let e = i => this.events.next(new ut(i)), r = i => this.events.next(new ct(i)); this.configLoader.onLoadEndListener = r, this.configLoader.onLoadStartListener = e, this.destroyRef.onDestroy(() => { this.destroyed = !0; }); }
    complete() { this.transitions?.complete(); }
    handleNavigationRequest(e) { let r = ++this.navigationId; Te(() => { this.transitions?.next(N(h({}, e), { extractedUrl: this.urlHandlingStrategy.extract(e.rawUrl), targetSnapshot: null, targetRouterState: null, guards: { canActivateChecks: [], canDeactivateChecks: [] }, guardsResult: null, abortController: new AbortController, id: r })); }); }
    setupNavigations(e) { return this.transitions = new U(null), this.transitions.pipe(he(r => r !== null), T(r => { let i = !1; return d(r).pipe(T(o => { if (this.navigationId > r.id)
        return this.cancelNavigationTransition(r, "", b.SupersededByNewNavigation), W; this.currentTransition = r, this.currentNavigation.set({ id: o.id, initialUrl: o.rawUrl, extractedUrl: o.extractedUrl, targetBrowserUrl: typeof o.extras.browserUrl == "string" ? this.urlSerializer.parse(o.extras.browserUrl) : o.extras.browserUrl, trigger: o.source, extras: o.extras, previousNavigation: this.lastSuccessfulNavigation ? N(h({}, this.lastSuccessfulNavigation), { previousNavigation: null }) : null, abort: () => o.abortController.abort() }); let s = !e.navigated || this.isUpdatingInternalState() || this.isUpdatedBrowserUrl(), a = o.extras.onSameUrlNavigation ?? e.onSameUrlNavigation; if (!s && a !== "reload")
        return this.events.next(new F(o.id, this.urlSerializer.serialize(o.rawUrl), "", ge.IgnoredSameUrlNavigation)), o.resolve(!1), W; if (this.urlHandlingStrategy.shouldProcessUrl(o.rawUrl))
        return d(o).pipe(T(u => (this.events.next(new Z(u.id, this.urlSerializer.serialize(u.extractedUrl), u.source, u.restoredState)), u.id !== this.navigationId ? W : Promise.resolve(u))), mo(this.environmentInjector, this.configLoader, this.rootComponentType, e.config, this.urlSerializer, this.paramsInheritanceStrategy), C(u => { r.targetSnapshot = u.targetSnapshot, r.urlAfterRedirects = u.urlAfterRedirects, this.currentNavigation.update(g => (g.finalUrl = u.urlAfterRedirects, g)); let c = new Pe(u.id, this.urlSerializer.serialize(u.extractedUrl), this.urlSerializer.serialize(u.urlAfterRedirects), u.targetSnapshot); this.events.next(c); })); if (s && this.urlHandlingStrategy.shouldProcessUrl(o.currentRawUrl)) {
        let { id: u, extractedUrl: c, source: g, restoredState: S, extras: D } = o, G = new Z(u, this.urlSerializer.serialize(c), g, S);
        this.events.next(G);
        let E = Br(this.rootComponentType).snapshot;
        return this.currentTransition = r = N(h({}, o), { targetSnapshot: E, urlAfterRedirects: c, extras: N(h({}, D), { skipLocationChange: !1, replaceUrl: !1 }) }), this.currentNavigation.update(ce => (ce.finalUrl = c, ce)), d(r);
    }
    else
        return this.events.next(new F(o.id, this.urlSerializer.serialize(o.extractedUrl), "", ge.IgnoredByUrlHandlingStrategy)), o.resolve(!1), W; }), C(o => { let s = new it(o.id, this.urlSerializer.serialize(o.extractedUrl), this.urlSerializer.serialize(o.urlAfterRedirects), o.targetSnapshot); this.events.next(s); }), R(o => (this.currentTransition = r = N(h({}, o), { guards: _i(o.targetSnapshot, o.currentSnapshot, this.rootContexts) }), r)), Vi(this.environmentInjector, o => this.events.next(o)), C(o => { if (r.guardsResult = o.guardsResult, o.guardsResult && typeof o.guardsResult != "boolean")
        throw mt(this.urlSerializer, o.guardsResult); let s = new ot(o.id, this.urlSerializer.serialize(o.extractedUrl), this.urlSerializer.serialize(o.urlAfterRedirects), o.targetSnapshot, !!o.guardsResult); this.events.next(s); }), he(o => o.guardsResult ? !0 : (this.cancelNavigationTransition(o, "", b.GuardRejected), !1)), Pt(o => { if (o.guards.canActivateChecks.length !== 0)
        return d(o).pipe(C(s => { let a = new st(s.id, this.urlSerializer.serialize(s.extractedUrl), this.urlSerializer.serialize(s.urlAfterRedirects), s.targetSnapshot); this.events.next(a); }), T(s => { let a = !1; return d(s).pipe(Ro(this.paramsInheritanceStrategy, this.environmentInjector), C({ next: () => a = !0, complete: () => { a || this.cancelNavigationTransition(s, "", b.NoDataFromResolver); } })); }), C(s => { let a = new at(s.id, this.urlSerializer.serialize(s.extractedUrl), this.urlSerializer.serialize(s.urlAfterRedirects), s.targetSnapshot); this.events.next(a); })); }), Pt(o => { let s = a => { let u = []; if (a.routeConfig?.loadComponent) {
        let c = Ce(a) ?? this.environmentInjector;
        u.push(this.configLoader.loadComponent(c, a.routeConfig).pipe(C(g => { a.component = g; }), R(() => { })));
    } for (let c of a.children)
        u.push(...s(c)); return u; }; return Yt(s(o.targetSnapshot.root)).pipe(Ir(null), Ne(1)); }), Pt(() => this.afterPreactivation()), T(() => { let { currentSnapshot: o, targetSnapshot: s } = r, a = this.createViewTransition?.(this.environmentInjector, o.root, s.root); return a ? $(a).pipe(R(() => r)) : d(r); }), R(o => { let s = Mi(e.routeReuseStrategy, o.targetSnapshot, o.currentRouterState); return this.currentTransition = r = N(h({}, o), { targetRouterState: s }), this.currentNavigation.update(a => (a.targetRouterState = s, a)), r; }), C(() => { this.events.next(new _e); }), Pi(this.rootContexts, e.routeReuseStrategy, o => this.events.next(o), this.inputBindingEnabled), Ne(1), gr(new Yn(o => { let s = r.abortController.signal, a = () => o.next(); return s.addEventListener("abort", a), () => s.removeEventListener("abort", a); }).pipe(he(() => !i && !r.targetRouterState), C(() => { this.cancelNavigationTransition(r, r.abortController.signal.reason + "", b.Aborted); }))), C({ next: o => { i = !0, this.lastSuccessfulNavigation = Te(this.currentNavigation), this.events.next(new M(o.id, this.urlSerializer.serialize(o.extractedUrl), this.urlSerializer.serialize(o.urlAfterRedirects))), this.titleStrategy?.updateTitle(o.targetRouterState.snapshot), o.resolve(!0); }, complete: () => { i = !0; } }), gr(this.transitionAbortWithErrorSubject.pipe(C(o => { throw o; }))), _t(() => { i || this.cancelNavigationTransition(r, "", b.SupersededByNewNavigation), this.currentTransition?.id === r.id && (this.currentNavigation.set(null), this.currentTransition = null); }), Ee(o => { if (this.destroyed)
        return r.resolve(!1), W; if (i = !0, Kr(o))
        this.events.next(new k(r.id, this.urlSerializer.serialize(r.extractedUrl), o.message, o.cancellationCode)), Ui(o) ? this.events.next(new Re(o.url, o.navigationBehaviorOptions)) : r.resolve(!1);
    else {
        let s = new ve(r.id, this.urlSerializer.serialize(r.extractedUrl), o, r.targetSnapshot ?? void 0);
        try {
            let a = x(this.environmentInjector, () => this.navigationErrorHandler?.(s));
            if (a instanceof ye) {
                let { message: u, cancellationCode: c } = mt(this.urlSerializer, a);
                this.events.next(new k(r.id, this.urlSerializer.serialize(r.extractedUrl), u, c)), this.events.next(new Re(a.redirectTo, a.navigationBehaviorOptions));
            }
            else
                throw this.events.next(s), o;
        }
        catch (a) {
            this.options.resolveNavigationPromiseOnError ? r.resolve(!1) : r.reject(a);
        }
    } return W; })); })); }
    cancelNavigationTransition(e, r, i) { let o = new k(e.id, this.urlSerializer.serialize(e.extractedUrl), r, i); this.events.next(o), e.resolve(!1); }
    isUpdatingInternalState() { return this.currentTransition?.extractedUrl.toString() !== this.currentTransition?.currentUrlTree.toString(); }
    isUpdatedBrowserUrl() { let e = this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))), r = Te(this.currentNavigation), i = r?.targetBrowserUrl ?? r?.extractedUrl; return e.toString() !== i?.toString() && !r?.extras.skipLocationChange; }
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac, providedIn: "root" });
} return t; })();
function Ao(t) { return t !== fe; }
var an = (() => { class t {
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: () => p(To), providedIn: "root" });
} return t; })(), yt = class {
    shouldDetach(n) { return !1; }
    store(n, e) { }
    shouldAttach(n) { return !1; }
    retrieve(n) { return null; }
    shouldReuseRoute(n, e) { return n.routeConfig === e.routeConfig; }
}, To = (() => { class t extends yt {
    static \u0275fac = (() => { let e; return function (i) { return (e || (e = m.\u0275\u0275getInheritedFactory(t)))(i || t); }; })();
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac, providedIn: "root" });
} return t; })(), un = (() => { class t {
    urlSerializer = p(J);
    options = p(V, { optional: !0 }) || {};
    canceledNavigationResolution = this.options.canceledNavigationResolution || "replace";
    location = p(Kt);
    urlHandlingStrategy = p(bt);
    urlUpdateStrategy = this.options.urlUpdateStrategy || "deferred";
    currentUrlTree = new z;
    getCurrentUrlTree() { return this.currentUrlTree; }
    rawUrlTree = this.currentUrlTree;
    getRawUrlTree() { return this.rawUrlTree; }
    createBrowserPath({ finalUrl: e, initialUrl: r, targetBrowserUrl: i }) { let o = e !== void 0 ? this.urlHandlingStrategy.merge(e, r) : r, s = i ?? o; return s instanceof z ? this.urlSerializer.serialize(s) : s; }
    commitTransition({ targetRouterState: e, finalUrl: r, initialUrl: i }) { r && e ? (this.currentUrlTree = r, this.rawUrlTree = this.urlHandlingStrategy.merge(r, i), this.routerState = e) : this.rawUrlTree = i; }
    routerState = Br(null);
    getRouterState() { return this.routerState; }
    stateMemento = this.createStateMemento();
    updateStateMemento() { this.stateMemento = this.createStateMemento(); }
    createStateMemento() { return { rawUrlTree: this.rawUrlTree, currentUrlTree: this.currentUrlTree, routerState: this.routerState }; }
    resetInternalState({ finalUrl: e }) { this.routerState = this.stateMemento.routerState, this.currentUrlTree = this.stateMemento.currentUrlTree, this.rawUrlTree = this.urlHandlingStrategy.merge(this.currentUrlTree, e ?? this.rawUrlTree); }
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: () => p(Eo), providedIn: "root" });
} return t; })(), Eo = (() => { class t extends un {
    currentPageId = 0;
    lastSuccessfulId = -1;
    restoredState() { return this.location.getState(); }
    get browserPageId() { return this.canceledNavigationResolution !== "computed" ? this.currentPageId : this.restoredState()?.\u0275routerPageId ?? this.currentPageId; }
    registerNonRouterCurrentEntryChangeListener(e) { return this.location.subscribe(r => { r.type === "popstate" && setTimeout(() => { e(r.url, r.state, "popstate"); }); }); }
    handleRouterEvent(e, r) { e instanceof Z ? this.updateStateMemento() : e instanceof F ? this.commitTransition(r) : e instanceof Pe ? this.urlUpdateStrategy === "eager" && (r.extras.skipLocationChange || this.setBrowserUrl(this.createBrowserPath(r), r)) : e instanceof _e ? (this.commitTransition(r), this.urlUpdateStrategy === "deferred" && !r.extras.skipLocationChange && this.setBrowserUrl(this.createBrowserPath(r), r)) : e instanceof k && e.code !== b.SupersededByNewNavigation && e.code !== b.Redirect ? this.restoreHistory(r) : e instanceof ve ? this.restoreHistory(r, !0) : e instanceof M && (this.lastSuccessfulId = e.id, this.currentPageId = this.browserPageId); }
    setBrowserUrl(e, { extras: r, id: i }) { let { replaceUrl: o, state: s } = r; if (this.location.isCurrentPathEqualTo(e) || o) {
        let a = this.browserPageId, u = h(h({}, s), this.generateNgRouterState(i, a));
        this.location.replaceState(e, "", u);
    }
    else {
        let a = h(h({}, s), this.generateNgRouterState(i, this.browserPageId + 1));
        this.location.go(e, "", a);
    } }
    restoreHistory(e, r = !1) { if (this.canceledNavigationResolution === "computed") {
        let i = this.browserPageId, o = this.currentPageId - i;
        o !== 0 ? this.location.historyGo(o) : this.getCurrentUrlTree() === e.finalUrl && o === 0 && (this.resetInternalState(e), this.resetUrlToCurrentUrlTree());
    }
    else
        this.canceledNavigationResolution === "replace" && (r && this.resetInternalState(e), this.resetUrlToCurrentUrlTree()); }
    resetUrlToCurrentUrlTree() { this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()), "", this.generateNgRouterState(this.lastSuccessfulId, this.currentPageId)); }
    generateNgRouterState(e, r) { return this.canceledNavigationResolution === "computed" ? { navigationId: e, \u0275routerPageId: r } : { navigationId: e }; }
    static \u0275fac = (() => { let e; return function (i) { return (e || (e = m.\u0275\u0275getInheritedFactory(t)))(i || t); }; })();
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac, providedIn: "root" });
} return t; })();
function At(t, n) { t.events.pipe(he(e => e instanceof M || e instanceof k || e instanceof ve || e instanceof F), R(e => e instanceof M || e instanceof F ? 0 : (e instanceof k ? e.code === b.Redirect || e.code === b.SupersededByNewNavigation : !1) ? 2 : 1), he(e => e !== 2), Ne(1)).subscribe(() => { n(); }); }
var Oo = { paths: "exact", fragment: "ignored", matrixParams: "ignored", queryParams: "exact" }, Mo = { paths: "subset", fragment: "ignored", matrixParams: "ignored", queryParams: "subset" }, L = (() => { class t {
    get currentUrlTree() { return this.stateManager.getCurrentUrlTree(); }
    get rawUrlTree() { return this.stateManager.getRawUrlTree(); }
    disposed = !1;
    nonRouterCurrentEntryChangeSubscription;
    console = p(qn);
    stateManager = p(un);
    options = p(V, { optional: !0 }) || {};
    pendingTasks = p(Bn);
    urlUpdateStrategy = this.options.urlUpdateStrategy || "deferred";
    navigationTransitions = p(Be);
    urlSerializer = p(J);
    location = p(Kt);
    urlHandlingStrategy = p(bt);
    injector = p(br);
    _events = new De;
    get events() { return this._events; }
    get routerState() { return this.stateManager.getRouterState(); }
    navigated = !1;
    routeReuseStrategy = p(an);
    onSameUrlNavigation = this.options.onSameUrlNavigation || "ignore";
    config = p(X, { optional: !0 })?.flat() ?? [];
    componentInputBindingEnabled = !!p(Fe, { optional: !0 });
    currentNavigation = this.navigationTransitions.currentNavigation.asReadonly();
    constructor() { this.resetConfig(this.config), this.navigationTransitions.setupNavigations(this).subscribe({ error: e => { this.console.warn(e); } }), this.subscribeToNavigationEvents(); }
    eventsSubscription = new Zn;
    subscribeToNavigationEvents() { let e = this.navigationTransitions.events.subscribe(r => { try {
        let i = this.navigationTransitions.currentTransition, o = Te(this.navigationTransitions.currentNavigation);
        if (i !== null && o !== null) {
            if (this.stateManager.handleRouterEvent(r, o), r instanceof k && r.code !== b.Redirect && r.code !== b.SupersededByNewNavigation)
                this.navigated = !0;
            else if (r instanceof M)
                this.navigated = !0;
            else if (r instanceof Re) {
                let s = r.navigationBehaviorOptions, a = this.urlHandlingStrategy.merge(r.url, i.currentRawUrl), u = h({ browserUrl: i.extras.browserUrl, info: i.extras.info, skipLocationChange: i.extras.skipLocationChange, replaceUrl: i.extras.replaceUrl || this.urlUpdateStrategy === "eager" || Ao(i.source) }, s);
                this.scheduleNavigation(a, fe, null, u, { resolve: i.resolve, reject: i.reject, promise: i.promise });
            }
        }
        Ai(r) && this._events.next(r);
    }
    catch (i) {
        this.navigationTransitions.transitionAbortWithErrorSubject.next(i);
    } }); this.eventsSubscription.add(e); }
    resetRootComponentType(e) { this.routerState.root.component = e, this.navigationTransitions.rootComponentType = e; }
    initialNavigation() { this.setUpLocationChangeListener(), this.navigationTransitions.hasRequestedNavigation || this.navigateToSyncWithBrowser(this.location.path(!0), fe, this.stateManager.restoredState()); }
    setUpLocationChangeListener() { this.nonRouterCurrentEntryChangeSubscription ??= this.stateManager.registerNonRouterCurrentEntryChangeListener((e, r, i) => { this.navigateToSyncWithBrowser(e, i, r); }); }
    navigateToSyncWithBrowser(e, r, i) { let o = { replaceUrl: !0 }, s = i?.navigationId ? i : null; if (i) {
        let u = h({}, i);
        delete u.navigationId, delete u.\u0275routerPageId, Object.keys(u).length !== 0 && (o.state = u);
    } let a = this.parseUrl(e); this.scheduleNavigation(a, r, s, o).catch(u => { this.disposed || this.injector.get(Hn)(u); }); }
    get url() { return this.serializeUrl(this.currentUrlTree); }
    getCurrentNavigation() { return Te(this.navigationTransitions.currentNavigation); }
    get lastSuccessfulNavigation() { return this.navigationTransitions.lastSuccessfulNavigation; }
    resetConfig(e) { this.config = e.map(rr), this.navigated = !1; }
    ngOnDestroy() { this.dispose(); }
    dispose() { this._events.unsubscribe(), this.navigationTransitions.complete(), this.nonRouterCurrentEntryChangeSubscription && (this.nonRouterCurrentEntryChangeSubscription.unsubscribe(), this.nonRouterCurrentEntryChangeSubscription = void 0), this.disposed = !0, this.eventsSubscription.unsubscribe(); }
    createUrlTree(e, r = {}) { let { relativeTo: i, queryParams: o, fragment: s, queryParamsHandling: a, preserveFragment: u } = r, c = u ? this.currentUrlTree.fragment : s, g = null; switch (a ?? this.options.defaultQueryParamsHandling) {
        case "merge":
            g = h(h({}, this.currentUrlTree.queryParams), o);
            break;
        case "preserve":
            g = this.currentUrlTree.queryParams;
            break;
        default: g = o || null;
    } g !== null && (g = this.removeEmptyProps(g)); let S; try {
        let D = i ? i.snapshot : this.routerState.snapshot.root;
        S = $r(D);
    }
    catch {
        (typeof e[0] != "string" || e[0][0] !== "/") && (e = []), S = this.currentUrlTree.root;
    } return zr(S, e, g, c ?? null); }
    navigateByUrl(e, r = { skipLocationChange: !1 }) { let i = Y(e) ? e : this.parseUrl(e), o = this.urlHandlingStrategy.merge(i, this.rawUrlTree); return this.scheduleNavigation(o, fe, null, r); }
    navigate(e, r = { skipLocationChange: !1 }) { return Do(e), this.navigateByUrl(this.createUrlTree(e, r), r); }
    serializeUrl(e) { return this.urlSerializer.serialize(e); }
    parseUrl(e) { try {
        return this.urlSerializer.parse(e);
    }
    catch {
        return this.console.warn(Vn(4018, !1)), this.urlSerializer.parse("/");
    } }
    isActive(e, r) { let i; if (r === !0 ? i = h({}, Oo) : r === !1 ? i = h({}, Mo) : i = r, Y(e))
        return vr(this.currentUrlTree, e, i); let o = this.parseUrl(e); return vr(this.currentUrlTree, o, i); }
    removeEmptyProps(e) { return Object.entries(e).reduce((r, [i, o]) => (o != null && (r[i] = o), r), {}); }
    scheduleNavigation(e, r, i, o, s) { if (this.disposed)
        return Promise.resolve(!1); let a, u, c; s ? (a = s.resolve, u = s.reject, c = s.promise) : c = new Promise((S, D) => { a = S, u = D; }); let g = this.pendingTasks.add(); return At(this, () => { queueMicrotask(() => this.pendingTasks.remove(g)); }), this.navigationTransitions.handleNavigationRequest({ source: r, restoredState: i, currentUrlTree: this.currentUrlTree, currentRawUrl: this.currentUrlTree, rawUrl: e, extras: o, resolve: a, reject: u, promise: c, currentSnapshot: this.routerState.snapshot, currentRouterState: this.routerState }), c.catch(S => Promise.reject(S)); }
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac, providedIn: "root" });
} return t; })();
function Do(t) { for (let n = 0; n < t.length; n++)
    if (t[n] == null)
        throw new I(4008, !1); }
import * as cn from "@angular/common";
import { LOCATION_INITIALIZED as No, ViewportScroller as ln, LocationStrategy as cr, HashLocationStrategy as hn, Location as Uo, PathLocationStrategy as Po } from "@angular/common";
import * as l from "@angular/core";
import { signal as _o, untracked as xo, inject as A, \u0275INTERNAL_APPLICATION_ERROR_HANDLER as Lo, HostAttributeToken as jo, \u0275RuntimeError as Os, booleanAttribute as sr, EventEmitter as ko, createEnvironmentInjector as $o, InjectionToken as Ve, makeEnvironmentProviders as zo, APP_BOOTSTRAP_LISTENER as dn, Injector as fn, ApplicationRef as Fo, \u0275IS_ENABLED_BLOCKING_INITIAL_NAVIGATION as qo, provideAppInitializer as pn, \u0275performanceMarkFeature as Bo, ENVIRONMENT_INITIALIZER as $s, NgZone as gn } from "@angular/core";
import { Subject as vn, of as ue, from as ar } from "rxjs";
import { mergeAll as Tt, catchError as Ho, filter as Vo, concatMap as Go, mergeMap as Wo } from "rxjs/operators";
var Et = (() => { class t {
    router;
    route;
    tabIndexAttribute;
    renderer;
    el;
    locationStrategy;
    reactiveHref = _o(null);
    get href() { return xo(this.reactiveHref); }
    set href(e) { this.reactiveHref.set(e); }
    target;
    queryParams;
    fragment;
    queryParamsHandling;
    state;
    info;
    relativeTo;
    isAnchorElement;
    subscription;
    onChanges = new vn;
    applicationErrorHandler = A(Lo);
    options = A(V, { optional: !0 });
    constructor(e, r, i, o, s, a) { this.router = e, this.route = r, this.tabIndexAttribute = i, this.renderer = o, this.el = s, this.locationStrategy = a, this.reactiveHref.set(A(new jo("href"), { optional: !0 })); let u = s.nativeElement.tagName?.toLowerCase(); this.isAnchorElement = u === "a" || u === "area" || !!(typeof customElements == "object" && customElements.get(u)?.observedAttributes?.includes?.("href")), this.isAnchorElement ? this.setTabIndexIfNotOnNativeEl("0") : this.subscribeToNavigationEventsIfNecessary(); }
    subscribeToNavigationEventsIfNecessary() { if (this.subscription !== void 0 || !this.isAnchorElement)
        return; let e = this.preserveFragment, r = i => i === "merge" || i === "preserve"; e ||= r(this.queryParamsHandling), e ||= !this.queryParamsHandling && !r(this.options?.defaultQueryParamsHandling), e && (this.subscription = this.router.events.subscribe(i => { i instanceof M && this.updateHref(); })); }
    preserveFragment = !1;
    skipLocationChange = !1;
    replaceUrl = !1;
    setTabIndexIfNotOnNativeEl(e) { this.tabIndexAttribute != null || this.isAnchorElement || this.applyAttributeValue("tabindex", e); }
    ngOnChanges(e) { this.isAnchorElement && (this.updateHref(), this.subscribeToNavigationEventsIfNecessary()), this.onChanges.next(this); }
    routerLinkInput = null;
    set routerLink(e) { e == null ? (this.routerLinkInput = null, this.setTabIndexIfNotOnNativeEl(null)) : (Y(e) ? this.routerLinkInput = e : this.routerLinkInput = Array.isArray(e) ? e : [e], this.setTabIndexIfNotOnNativeEl("0")); }
    onClick(e, r, i, o, s) { let a = this.urlTree; if (a === null || this.isAnchorElement && (e !== 0 || r || i || o || s || typeof this.target == "string" && this.target != "_self"))
        return !0; let u = { skipLocationChange: this.skipLocationChange, replaceUrl: this.replaceUrl, state: this.state, info: this.info }; return this.router.navigateByUrl(a, u)?.catch(c => { this.applicationErrorHandler(c); }), !this.isAnchorElement; }
    ngOnDestroy() { this.subscription?.unsubscribe(); }
    updateHref() { let e = this.urlTree; this.reactiveHref.set(e !== null && this.locationStrategy ? this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e)) ?? "" : null); }
    applyAttributeValue(e, r) { let i = this.renderer, o = this.el.nativeElement; r !== null ? i.setAttribute(o, e, r) : i.removeAttribute(o, e); }
    get urlTree() { return this.routerLinkInput === null ? null : Y(this.routerLinkInput) ? this.routerLinkInput : this.router.createUrlTree(this.routerLinkInput, { relativeTo: this.relativeTo !== void 0 ? this.relativeTo : this.route, queryParams: this.queryParams, fragment: this.fragment, queryParamsHandling: this.queryParamsHandling, preserveFragment: this.preserveFragment }); }
    static \u0275fac = function (r) { return new (r || t)(l.\u0275\u0275directiveInject(L), l.\u0275\u0275directiveInject(q), l.\u0275\u0275injectAttribute("tabindex"), l.\u0275\u0275directiveInject(l.Renderer2), l.\u0275\u0275directiveInject(l.ElementRef), l.\u0275\u0275directiveInject(cn.LocationStrategy)); };
    static \u0275dir = l.\u0275\u0275defineDirective({ type: t, selectors: [["", "routerLink", ""]], hostVars: 2, hostBindings: function (r, i) { r & 1 && l.\u0275\u0275listener("click", function (s) { return i.onClick(s.button, s.ctrlKey, s.shiftKey, s.altKey, s.metaKey); }), r & 2 && l.\u0275\u0275attribute("href", i.reactiveHref(), l.\u0275\u0275sanitizeUrlOrResourceUrl)("target", i.target); }, inputs: { target: "target", queryParams: "queryParams", fragment: "fragment", queryParamsHandling: "queryParamsHandling", state: "state", info: "info", relativeTo: "relativeTo", preserveFragment: [2, "preserveFragment", "preserveFragment", sr], skipLocationChange: [2, "skipLocationChange", "skipLocationChange", sr], replaceUrl: [2, "replaceUrl", "replaceUrl", sr], routerLink: "routerLink" }, features: [l.\u0275\u0275NgOnChangesFeature] });
} return t; })(), Qo = (() => { class t {
    router;
    element;
    renderer;
    cdr;
    link;
    links;
    classes = [];
    routerEventsSubscription;
    linkInputChangesSubscription;
    _isActive = !1;
    get isActive() { return this._isActive; }
    routerLinkActiveOptions = { exact: !1 };
    ariaCurrentWhenActive;
    isActiveChange = new ko;
    constructor(e, r, i, o, s) { this.router = e, this.element = r, this.renderer = i, this.cdr = o, this.link = s, this.routerEventsSubscription = e.events.subscribe(a => { a instanceof M && this.update(); }); }
    ngAfterContentInit() { ue(this.links.changes, ue(null)).pipe(Tt()).subscribe(e => { this.update(), this.subscribeToEachLinkOnChanges(); }); }
    subscribeToEachLinkOnChanges() { this.linkInputChangesSubscription?.unsubscribe(); let e = [...this.links.toArray(), this.link].filter(r => !!r).map(r => r.onChanges); this.linkInputChangesSubscription = ar(e).pipe(Tt()).subscribe(r => { this._isActive !== this.isLinkActive(this.router)(r) && this.update(); }); }
    set routerLinkActive(e) { let r = Array.isArray(e) ? e : e.split(" "); this.classes = r.filter(i => !!i); }
    ngOnChanges(e) { this.update(); }
    ngOnDestroy() { this.routerEventsSubscription.unsubscribe(), this.linkInputChangesSubscription?.unsubscribe(); }
    update() { !this.links || !this.router.navigated || queueMicrotask(() => { let e = this.hasActiveLinks(); this.classes.forEach(r => { e ? this.renderer.addClass(this.element.nativeElement, r) : this.renderer.removeClass(this.element.nativeElement, r); }), e && this.ariaCurrentWhenActive !== void 0 ? this.renderer.setAttribute(this.element.nativeElement, "aria-current", this.ariaCurrentWhenActive.toString()) : this.renderer.removeAttribute(this.element.nativeElement, "aria-current"), this._isActive !== e && (this._isActive = e, this.cdr.markForCheck(), this.isActiveChange.emit(e)); }); }
    isLinkActive(e) { let r = Ko(this.routerLinkActiveOptions) ? this.routerLinkActiveOptions : this.routerLinkActiveOptions.exact || !1; return i => { let o = i.urlTree; return o ? e.isActive(o, r) : !1; }; }
    hasActiveLinks() { let e = this.isLinkActive(this.router); return this.link && e(this.link) || this.links.some(e); }
    static \u0275fac = function (r) { return new (r || t)(l.\u0275\u0275directiveInject(L), l.\u0275\u0275directiveInject(l.ElementRef), l.\u0275\u0275directiveInject(l.Renderer2), l.\u0275\u0275directiveInject(l.ChangeDetectorRef), l.\u0275\u0275directiveInject(Et, 8)); };
    static \u0275dir = l.\u0275\u0275defineDirective({ type: t, selectors: [["", "routerLinkActive", ""]], contentQueries: function (r, i, o) { if (r & 1 && l.\u0275\u0275contentQuery(o, Et, 5), r & 2) {
            let s;
            l.\u0275\u0275queryRefresh(s = l.\u0275\u0275loadQuery()) && (i.links = s);
        } }, inputs: { routerLinkActiveOptions: "routerLinkActiveOptions", ariaCurrentWhenActive: "ariaCurrentWhenActive", routerLinkActive: "routerLinkActive" }, outputs: { isActiveChange: "isActiveChange" }, exportAs: ["routerLinkActive"], features: [l.\u0275\u0275NgOnChangesFeature] });
} return t; })();
function Ko(t) { return !!t.paths; }
var He = class {
}, Yo = (() => { class t {
    preload(e, r) { return r().pipe(Ho(() => ue(null))); }
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275prov = l.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac, providedIn: "root" });
} return t; })(), Zo = (() => { class t {
    preload(e, r) { return ue(null); }
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275prov = l.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac, providedIn: "root" });
} return t; })(), mn = (() => { class t {
    router;
    injector;
    preloadingStrategy;
    loader;
    subscription;
    constructor(e, r, i, o) { this.router = e, this.injector = r, this.preloadingStrategy = i, this.loader = o; }
    setUpPreloading() { this.subscription = this.router.events.pipe(Vo(e => e instanceof M), Go(() => this.preload())).subscribe(() => { }); }
    preload() { return this.processRoutes(this.injector, this.router.config); }
    ngOnDestroy() { this.subscription && this.subscription.unsubscribe(); }
    processRoutes(e, r) { let i = []; for (let o of r) {
        o.providers && !o._injector && (o._injector = $o(o.providers, e, `Route: ${o.path}`));
        let s = o._injector ?? e, a = o._loadedInjector ?? s;
        (o.loadChildren && !o._loadedRoutes && o.canLoad === void 0 || o.loadComponent && !o._loadedComponent) && i.push(this.preloadConfig(s, o)), (o.children || o._loadedRoutes) && i.push(this.processRoutes(a, o.children ?? o._loadedRoutes));
    } return ar(i).pipe(Tt()); }
    preloadConfig(e, r) { return this.preloadingStrategy.preload(r, () => { let i; r.loadChildren && r.canLoad === void 0 ? i = this.loader.loadChildren(e, r) : i = ue(null); let o = i.pipe(Wo(s => s === null ? ue(void 0) : (r._loadedRoutes = s.routes, r._loadedInjector = s.injector, this.processRoutes(s.injector ?? e, s.routes)))); if (r.loadComponent && !r._loadedComponent) {
        let s = this.loader.loadComponent(e, r);
        return ar([o, s]).pipe(Tt());
    }
    else
        return o; }); }
    static \u0275fac = function (r) { return new (r || t)(l.\u0275\u0275inject(L), l.\u0275\u0275inject(l.EnvironmentInjector), l.\u0275\u0275inject(He), l.\u0275\u0275inject(wt)); };
    static \u0275prov = l.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac, providedIn: "root" });
} return t; })(), lr = new Ve(""), Rn = (() => { class t {
    urlSerializer;
    transitions;
    viewportScroller;
    zone;
    options;
    routerEventsSubscription;
    scrollEventsSubscription;
    lastId = 0;
    lastSource = fe;
    restoredId = 0;
    store = {};
    constructor(e, r, i, o, s = {}) { this.urlSerializer = e, this.transitions = r, this.viewportScroller = i, this.zone = o, this.options = s, s.scrollPositionRestoration ||= "disabled", s.anchorScrolling ||= "disabled"; }
    init() { this.options.scrollPositionRestoration !== "disabled" && this.viewportScroller.setHistoryScrollRestoration("manual"), this.routerEventsSubscription = this.createScrollEvents(), this.scrollEventsSubscription = this.consumeScrollEvents(); }
    createScrollEvents() { return this.transitions.events.subscribe(e => { e instanceof Z ? (this.store[this.lastId] = this.viewportScroller.getScrollPosition(), this.lastSource = e.navigationTrigger, this.restoredId = e.restoredState ? e.restoredState.navigationId : 0) : e instanceof M ? (this.lastId = e.id, this.scheduleScrollEvent(e, this.urlSerializer.parse(e.urlAfterRedirects).fragment)) : e instanceof F && e.code === ge.IgnoredSameUrlNavigation && (this.lastSource = void 0, this.restoredId = 0, this.scheduleScrollEvent(e, this.urlSerializer.parse(e.url).fragment)); }); }
    consumeScrollEvents() { return this.transitions.events.subscribe(e => { if (!(e instanceof me))
        return; let r = { behavior: "instant" }; e.position ? this.options.scrollPositionRestoration === "top" ? this.viewportScroller.scrollToPosition([0, 0], r) : this.options.scrollPositionRestoration === "enabled" && this.viewportScroller.scrollToPosition(e.position, r) : e.anchor && this.options.anchorScrolling === "enabled" ? this.viewportScroller.scrollToAnchor(e.anchor) : this.options.scrollPositionRestoration !== "disabled" && this.viewportScroller.scrollToPosition([0, 0]); }); }
    scheduleScrollEvent(e, r) { this.zone.runOutsideAngular(() => dr(this, null, function* () { yield new Promise(i => { setTimeout(i), typeof requestAnimationFrame < "u" && requestAnimationFrame(i); }), this.zone.run(() => { this.transitions.events.next(new me(e, this.lastSource === "popstate" ? this.store[this.restoredId] : null, r)); }); })); }
    ngOnDestroy() { this.routerEventsSubscription?.unsubscribe(), this.scrollEventsSubscription?.unsubscribe(); }
    static \u0275fac = function (r) { l.\u0275\u0275invalidFactory(); };
    static \u0275prov = l.\u0275\u0275defineInjectable({ token: t, factory: t.\u0275fac });
} return t; })();
function Jo(t, ...n) { return zo([{ provide: X, multi: !0, useValue: t }, [], { provide: q, useFactory: yn, deps: [L] }, { provide: dn, multi: !0, useFactory: Sn }, n.map(e => e.\u0275providers)]); }
function yn(t) { return t.routerState.root; }
function B(t, n) { return { \u0275kind: t, \u0275providers: n }; }
function Xo(t) { return [{ provide: X, multi: !0, useValue: t }, []]; }
function es(t = {}) { return B(4, [{ provide: lr, useFactory: () => { let e = A(ln), r = A(gn), i = A(Be), o = A(J); return new Rn(o, i, e, r, t); } }]); }
function Sn() { let t = A(fn); return n => { let e = t.get(Fo); if (n !== e.components[0])
    return; let r = t.get(L), i = t.get(Cn); t.get(hr) === 1 && r.initialNavigation(), t.get(In, null, { optional: !0 })?.setUpPreloading(), t.get(lr, null, { optional: !0 })?.init(), r.resetRootComponentType(e.componentTypes[0]), i.closed || (i.next(), i.complete(), i.unsubscribe()); }; }
var Cn = new Ve("", { factory: () => new vn }), hr = new Ve("", { providedIn: "root", factory: () => 1 });
function wn() { let t = [{ provide: qo, useValue: !0 }, { provide: hr, useValue: 0 }, pn(() => { let n = A(fn); return n.get(No, Promise.resolve()).then(() => new Promise(r => { let i = n.get(L), o = n.get(Cn); At(i, () => { r(!0); }), n.get(Be).afterPreactivation = () => (r(!0), o.closed ? ue(void 0) : o), i.initialNavigation(); })); })]; return B(2, t); }
function bn() { let t = [pn(() => { A(L).setUpLocationChangeListener(); }), { provide: hr, useValue: 2 }]; return B(3, t); }
function ts() { let t = []; return t = [], B(1, t); }
var In = new Ve("");
function An(t) { return B(0, [{ provide: In, useExisting: mn }, { provide: He, useExisting: t }]); }
function rs(t) { return B(5, [{ provide: V, useValue: t }]); }
function ns() { return B(6, [{ provide: cr, useClass: hn }]); }
function is(t) { return B(7, [{ provide: It, useValue: t }]); }
function Tn() { return B(8, [er, { provide: Fe, useExisting: er }]); }
function En(t) { Bo("NgRouterViewTransitions"); let n = [{ provide: ir, useValue: sn }, { provide: or, useValue: h({ skipNextTransition: !!t?.skipInitialTransition }, t) }]; return B(9, n); }
var On = [Uo, { provide: J, useClass: K }, L, ae, { provide: q, useFactory: yn, deps: [L] }, wt, []], os = (() => { class t {
    constructor() { }
    static forRoot(e, r) { return { ngModule: t, providers: [On, [], { provide: X, multi: !0, useValue: e }, [], r?.errorHandler ? { provide: It, useValue: r.errorHandler } : [], { provide: V, useValue: r || {} }, r?.useHash ? as() : us(), ss(), r?.preloadingStrategy ? An(r.preloadingStrategy).\u0275providers : [], r?.initialNavigation ? cs(r) : [], r?.bindToComponentInputs ? Tn().\u0275providers : [], r?.enableViewTransitions ? En().\u0275providers : [], ls()] }; }
    static forChild(e) { return { ngModule: t, providers: [{ provide: X, multi: !0, useValue: e }] }; }
    static \u0275fac = function (r) { return new (r || t); };
    static \u0275mod = l.\u0275\u0275defineNgModule({ type: t });
    static \u0275inj = l.\u0275\u0275defineInjector({});
} return t; })();
function ss() { return { provide: lr, useFactory: () => { let t = A(ln), n = A(gn), e = A(V), r = A(Be), i = A(J); return e.scrollOffset && t.setOffset(e.scrollOffset), new Rn(i, r, t, n, e); } }; }
function as() { return { provide: cr, useClass: hn }; }
function us() { return { provide: cr, useClass: Po }; }
function cs(t) { return [t.initialNavigation === "disabled" ? bn().\u0275providers : [], t.initialNavigation === "enabledBlocking" ? wn().\u0275providers : []]; }
var ur = new Ve("");
function ls() { return [{ provide: ur, useFactory: Sn }, { provide: dn, multi: !0, useExisting: ur }]; }
import { inject as Ge, Version as hs } from "@angular/core";
import "@angular/common";
import "rxjs";
import "rxjs/operators";
import "@angular/platform-browser";
function Xs(t) { return t.map(n => (...e) => Ge(n).canMatch(...e)); }
function ea(t) { return t.map(n => (...e) => Ge(n).canActivate(...e)); }
function ta(t) { return t.map(n => (...e) => Ge(n).canActivateChild(...e)); }
function ra(t) { return t.map(n => (...e) => Ge(n).canDeactivate(...e)); }
function na(t) { return (...n) => Ge(t).resolve(...n); }
var ia = new hs("20.3.34");
export { q as ActivatedRoute, ne as ActivatedRouteSnapshot, ft as ActivationEnd, dt as ActivationStart, yt as BaseRouteReuseStrategy, ht as ChildActivationEnd, lt as ChildActivationStart, ae as ChildrenOutletContexts, tn as DefaultTitleStrategy, K as DefaultUrlSerializer, y as EventType, ot as GuardsCheckEnd, it as GuardsCheckStart, k as NavigationCancel, b as NavigationCancellationCode, M as NavigationEnd, ve as NavigationError, F as NavigationSkipped, ge as NavigationSkippedCode, Z as NavigationStart, Zo as NoPreloading, pt as OutletContext, f as PRIMARY_OUTLET, Yo as PreloadAllModules, He as PreloadingStrategy, V as ROUTER_CONFIGURATION, ur as ROUTER_INITIALIZER, Gr as ROUTER_OUTLET_DATA, X as ROUTES, ye as RedirectCommand, at as ResolveEnd, st as ResolveStart, ct as RouteConfigLoadEnd, ut as RouteConfigLoadStart, an as RouteReuseStrategy, L as Router, O as RouterEvent, Et as RouterLink, Qo as RouterLinkActive, Et as RouterLinkWithHref, os as RouterModule, Xt as RouterOutlet, mn as RouterPreloader, xe as RouterState, Le as RouterStateSnapshot, Pe as RoutesRecognized, me as Scroll, nr as TitleStrategy, bt as UrlHandlingStrategy, Q as UrlSegment, v as UrlSegmentGroup, J as UrlSerializer, z as UrlTree, ia as VERSION, ie as convertToParamMap, kr as createUrlTreeFromSnapshot, Er as defaultUrlMatcher, ea as mapToCanActivate, ta as mapToCanActivateChild, ra as mapToCanDeactivate, Xs as mapToCanMatch, na as mapToResolve, Jo as provideRouter, Xo as provideRoutes, Tn as withComponentInputBinding, ts as withDebugTracing, bn as withDisabledInitialNavigation, wn as withEnabledBlockingInitialNavigation, ns as withHashLocation, es as withInMemoryScrolling, is as withNavigationErrorHandler, An as withPreloading, rs as withRouterConfig, En as withViewTransitions, tr as \u0275EmptyOutletComponent, On as \u0275ROUTER_PROVIDERS, At as \u0275afterNextNavigation, rn as \u0275loadChildren };
/*! Bundled license information:

@angular/router/fesm2022/router2.mjs:
@angular/router/fesm2022/router_module.mjs:
@angular/router/fesm2022/router.mjs:
  (**
   * @license Angular v20.3.34
   * (c) 2010-2025 Google LLC. https://angular.dev/
   * License: MIT
   *)
*/
