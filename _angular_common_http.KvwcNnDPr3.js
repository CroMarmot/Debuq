import { d as Oe, g as Ae, h as _e } from "@nf-internal/chunk-WQPJ4L6M";
import { a as Y, c as Me, e as ce } from "@nf-internal/chunk-JKOY2XUY";
import * as h from "@angular/core";
import { \u0275RuntimeError as _, InjectionToken as D, inject as x, NgZone as wt, DestroyRef as bt, \u0275formatRuntimeError as xr, PendingTasks as Se, runInInjectionContext as me, DOCUMENT as Be, makeEnvironmentProviders as Et } from "@angular/core";
import { concatMap as Rt, filter as vt, map as Z, finalize as ze, switchMap as xt } from "rxjs/operators";
import { of as Je, Observable as ye, from as Pt } from "rxjs";
var C = class {
}, B = class {
}, M = class e {
    headers;
    normalizedNames = new Map;
    lazyInit;
    lazyUpdate = null;
    constructor(r) {
        r ? typeof r == "string" ? this.lazyInit = () => {
            this.headers = new Map, r.split(`
`).forEach(t => { let n = t.indexOf(":"); if (n > 0) {
                let s = t.slice(0, n), o = t.slice(n + 1).trim();
                this.addHeaderEntry(s, o);
            } });
        } : typeof Headers < "u" && r instanceof Headers ? (this.headers = new Map, r.forEach((t, n) => { this.addHeaderEntry(n, t); })) : this.lazyInit = () => { this.headers = new Map, Object.entries(r).forEach(([t, n]) => { this.setHeaderEntries(t, n); }); } : this.headers = new Map;
    }
    has(r) { return this.init(), this.headers.has(r.toLowerCase()); }
    get(r) { this.init(); let t = this.headers.get(r.toLowerCase()); return t && t.length > 0 ? t[0] : null; }
    keys() { return this.init(), Array.from(this.normalizedNames.values()); }
    getAll(r) { return this.init(), this.headers.get(r.toLowerCase()) || null; }
    append(r, t) { return this.clone({ name: r, value: t, op: "a" }); }
    set(r, t) { return this.clone({ name: r, value: t, op: "s" }); }
    delete(r, t) { return this.clone({ name: r, value: t, op: "d" }); }
    maybeSetNormalizedName(r, t) { this.normalizedNames.has(t) || this.normalizedNames.set(t, r); }
    init() { this.lazyInit && (this.lazyInit instanceof e ? this.copyFrom(this.lazyInit) : this.lazyInit(), this.lazyInit = null, this.lazyUpdate && (this.lazyUpdate.forEach(r => this.applyUpdate(r)), this.lazyUpdate = null)); }
    copyFrom(r) { r.init(); for (let [t, n] of r.headers.entries())
        this.headers.set(t, n), this.normalizedNames.set(t, r.normalizedNames.get(t)); }
    clone(r) { let t = new e; return t.lazyInit = this.lazyInit && this.lazyInit instanceof e ? this.lazyInit : this, t.lazyUpdate = (this.lazyUpdate || []).concat([r]), t; }
    applyUpdate(r) { let t = r.name.toLowerCase(); switch (r.op) {
        case "a":
        case "s":
            let n = r.value;
            if (typeof n == "string" && (n = [n]), n.length === 0)
                return;
            this.maybeSetNormalizedName(r.name, t);
            let s = r.op === "a" ? (this.headers.get(t) || []).slice() : [];
            s.push(...n), this.headers.set(t, s);
            break;
        case "d":
            let o = r.value;
            if (o === void 0)
                this.headers.delete(t), this.normalizedNames.delete(t);
            else {
                let i = Array.isArray(o) ? o : [o], c = this.headers.get(t);
                if (!c)
                    return;
                c = c.filter(a => i.indexOf(a) === -1), c.length === 0 ? (this.headers.delete(t), this.normalizedNames.delete(t)) : this.headers.set(t, c);
            }
            break;
    } }
    addHeaderEntry(r, t) { let n = r.toLowerCase(); this.maybeSetNormalizedName(r, n), this.headers.has(n) ? this.headers.get(n).push(t) : this.headers.set(n, [t]); }
    setHeaderEntries(r, t) { let n = (Array.isArray(t) ? t : [t]).map(o => o.toString()), s = r.toLowerCase(); this.headers.set(s, n), this.maybeSetNormalizedName(r, s); }
    forEach(r) { this.init(), Array.from(this.normalizedNames.keys()).forEach(t => r(this.normalizedNames.get(t), this.headers.get(t))); }
};
var H = class {
    encodeKey(r) { return ke(r); }
    encodeValue(r) { return ke(r); }
    decodeKey(r) { return decodeURIComponent(r); }
    decodeValue(r) { return decodeURIComponent(r); }
};
function Nt(e, r) { let t = new Map; return e.length > 0 && e.replace(/^\?/, "").split("&").forEach(s => { let o = s.indexOf("="), [i, c] = o == -1 ? [r.decodeKey(s), ""] : [r.decodeKey(s.slice(0, o)), r.decodeValue(s.slice(o + 1))], a = t.get(i) || []; a.push(c), t.set(i, a); }), t; }
var Mt = /%(\d[a-f0-9])/gi, Ot = { 40: "@", "3A": ":", 24: "$", "2C": ",", "3B": ";", "3D": "=", "3F": "?", "2F": "/" };
function ke(e) { return encodeURIComponent(e).replace(Mt, (r, t) => Ot[t] ?? r); }
function Q(e) { return `${e}`; }
var k = class e {
    map;
    encoder;
    updates = null;
    cloneFrom = null;
    constructor(r = {}) { if (this.encoder = r.encoder || new H, r.fromString) {
        if (r.fromObject)
            throw new _(2805, !1);
        this.map = Nt(r.fromString, this.encoder);
    }
    else
        r.fromObject ? (this.map = new Map, Object.keys(r.fromObject).forEach(t => { let n = r.fromObject[t], s = Array.isArray(n) ? n.map(Q) : [Q(n)]; this.map.set(t, s); })) : this.map = null; }
    has(r) { return this.init(), this.map.has(r); }
    get(r) { this.init(); let t = this.map.get(r); return t ? t[0] : null; }
    getAll(r) { return this.init(), this.map.get(r) || null; }
    keys() { return this.init(), Array.from(this.map.keys()); }
    append(r, t) { return this.clone({ param: r, value: t, op: "a" }); }
    appendAll(r) { let t = []; return Object.keys(r).forEach(n => { let s = r[n]; Array.isArray(s) ? s.forEach(o => { t.push({ param: n, value: o, op: "a" }); }) : t.push({ param: n, value: s, op: "a" }); }), this.clone(t); }
    set(r, t) { return this.clone({ param: r, value: t, op: "s" }); }
    delete(r, t) { return this.clone({ param: r, value: t, op: "d" }); }
    toString() { return this.init(), this.keys().map(r => { let t = this.encoder.encodeKey(r); return this.map.get(r).map(n => t + "=" + this.encoder.encodeValue(n)).join("&"); }).filter(r => r !== "").join("&"); }
    clone(r) { let t = new e({ encoder: this.encoder }); return t.cloneFrom = this.cloneFrom || this, t.updates = (this.updates || []).concat(r), t; }
    init() { if (this.map === null && (this.map = new Map), this.cloneFrom !== null) {
        this.cloneFrom.init();
        for (let [r, t] of this.cloneFrom.map.entries())
            this.map.set(r, t);
        this.updates.forEach(r => { switch (r.op) {
            case "a":
            case "s":
                let t = r.op === "a" ? (this.map.get(r.param) || []).slice() : [];
                t.push(Q(r.value)), this.map.set(r.param, t);
                break;
            case "d": if (r.value !== void 0) {
                let n = (this.map.get(r.param) || []).slice(), s = n.indexOf(Q(r.value));
                s !== -1 && n.splice(s, 1), n.length > 0 ? this.map.set(r.param, n) : this.map.delete(r.param);
            }
            else {
                this.map.delete(r.param);
                break;
            }
        } }), this.cloneFrom = this.updates = null;
    } }
}, le = class {
    defaultValue;
    constructor(r) { this.defaultValue = r; }
}, ee = class {
    map = new Map;
    set(r, t) { return this.map.set(r, t), this; }
    get(r) { return this.map.has(r) || this.map.set(r, r.defaultValue()), this.map.get(r); }
    delete(r) { return this.map.delete(r), this; }
    has(r) { return this.map.has(r); }
    keys() { return this.map.keys(); }
};
function At(e) { switch (e) {
    case "DELETE":
    case "GET":
    case "HEAD":
    case "OPTIONS":
    case "JSONP": return !1;
    default: return !0;
} }
function Ie(e) { return typeof ArrayBuffer < "u" && e instanceof ArrayBuffer; }
function De(e) { return typeof Blob < "u" && e instanceof Blob; }
function Fe(e) { return typeof FormData < "u" && e instanceof FormData; }
function _t(e) { return typeof URLSearchParams < "u" && e instanceof URLSearchParams; }
var G = "Content-Type", te = "Accept", ge = "X-Request-URL", Xe = "text/plain", Ve = "application/json", $e = `${Ve}, ${Xe}, */*`, S = class e {
    url;
    body = null;
    headers;
    context;
    reportProgress = !1;
    withCredentials = !1;
    credentials;
    keepalive = !1;
    cache;
    priority;
    mode;
    redirect;
    referrer;
    integrity;
    responseType = "json";
    method;
    params;
    urlWithParams;
    transferCache;
    timeout;
    constructor(r, t, n, s) { this.url = t, this.method = r.toUpperCase(); let o; if (At(this.method) || s ? (this.body = n !== void 0 ? n : null, o = s) : o = n, o) {
        if (this.reportProgress = !!o.reportProgress, this.withCredentials = !!o.withCredentials, this.keepalive = !!o.keepalive, o.responseType && (this.responseType = o.responseType), o.headers && (this.headers = o.headers), o.context && (this.context = o.context), o.params && (this.params = o.params), o.priority && (this.priority = o.priority), o.cache && (this.cache = o.cache), o.credentials && (this.credentials = o.credentials), typeof o.timeout == "number") {
            if (o.timeout < 1 || !Number.isInteger(o.timeout))
                throw new _(2822, "");
            this.timeout = o.timeout;
        }
        o.mode && (this.mode = o.mode), o.redirect && (this.redirect = o.redirect), o.integrity && (this.integrity = o.integrity), o.referrer !== void 0 && (this.referrer = o.referrer), this.transferCache = o.transferCache;
    } if (this.headers ??= new M, this.context ??= new ee, !this.params)
        this.params = new k, this.urlWithParams = t;
    else {
        let i = this.params.toString();
        if (i.length === 0)
            this.urlWithParams = t;
        else {
            let c = t.indexOf("?"), a = c === -1 ? "?" : c < t.length - 1 ? "&" : "";
            this.urlWithParams = t + a + i;
        }
    } }
    serializeBody() { return this.body === null ? null : typeof this.body == "string" || Ie(this.body) || De(this.body) || Fe(this.body) || _t(this.body) ? this.body : this.body instanceof k ? this.body.toString() : typeof this.body == "object" || typeof this.body == "boolean" || Array.isArray(this.body) ? JSON.stringify(this.body) : this.body.toString(); }
    detectContentTypeHeader() { return this.body === null || Fe(this.body) ? null : De(this.body) ? this.body.type || null : Ie(this.body) ? null : typeof this.body == "string" ? Xe : this.body instanceof k ? "application/x-www-form-urlencoded;charset=UTF-8" : typeof this.body == "object" || typeof this.body == "number" || typeof this.body == "boolean" ? Ve : null; }
    clone(r = {}) { let t = r.method || this.method, n = r.url || this.url, s = r.responseType || this.responseType, o = r.keepalive ?? this.keepalive, i = r.priority || this.priority, c = r.cache || this.cache, a = r.mode || this.mode, f = r.redirect || this.redirect, g = r.credentials || this.credentials, m = r.referrer ?? this.referrer, w = r.integrity || this.integrity, b = r.transferCache ?? this.transferCache, d = r.timeout ?? this.timeout, P = r.body !== void 0 ? r.body : this.body, l = r.withCredentials ?? this.withCredentials, u = r.reportProgress ?? this.reportProgress, y = r.headers || this.headers, E = r.params || this.params, p = r.context ?? this.context; return r.setHeaders !== void 0 && (y = Object.keys(r.setHeaders).reduce((v, T) => v.set(T, r.setHeaders[T]), y)), r.setParams && (E = Object.keys(r.setParams).reduce((v, T) => v.set(T, r.setParams[T]), E)), new e(t, n, P, { params: E, headers: y, context: p, reportProgress: u, responseType: s, withCredentials: l, transferCache: b, keepalive: o, cache: c, priority: i, timeout: d, mode: a, redirect: f, credentials: g, referrer: m, integrity: w }); }
}, A = (function (e) { return e[e.Sent = 0] = "Sent", e[e.UploadProgress = 1] = "UploadProgress", e[e.ResponseHeader = 2] = "ResponseHeader", e[e.DownloadProgress = 3] = "DownloadProgress", e[e.Response = 4] = "Response", e[e.User = 5] = "User", e; })(A || {}), X = class {
    headers;
    status;
    statusText;
    url;
    ok;
    type;
    redirected;
    constructor(r, t = 200, n = "OK") { this.headers = r.headers || new M, this.status = r.status !== void 0 ? r.status : t, this.statusText = r.statusText || n, this.url = r.url || null, this.redirected = r.redirected, this.ok = this.status >= 200 && this.status < 300; }
}, W = class e extends X {
    constructor(r = {}) { super(r); }
    type = A.ResponseHeader;
    clone(r = {}) { return new e({ headers: r.headers || this.headers, status: r.status !== void 0 ? r.status : this.status, statusText: r.statusText || this.statusText, url: r.url || this.url || void 0 }); }
}, I = class e extends X {
    body;
    constructor(r = {}) { super(r), this.body = r.body !== void 0 ? r.body : null; }
    type = A.Response;
    clone(r = {}) { return new e({ body: r.body !== void 0 ? r.body : this.body, headers: r.headers || this.headers, status: r.status !== void 0 ? r.status : this.status, statusText: r.statusText || this.statusText, url: r.url || this.url || void 0, redirected: r.redirected ?? this.redirected }); }
}, N = class extends X {
    name = "HttpErrorResponse";
    message;
    error;
    ok = !1;
    constructor(r) { super(r, 0, "Unknown Error"), this.status >= 200 && this.status < 300 ? this.message = `Http failure during parsing for ${r.url || "(unknown url)"}` : this.message = `Http failure response for ${r.url || "(unknown url)"}: ${r.status} ${r.statusText}`, this.error = r.error || null; }
}, Te = 200, kt = 204, Ge = (function (e) { return e[e.Continue = 100] = "Continue", e[e.SwitchingProtocols = 101] = "SwitchingProtocols", e[e.Processing = 102] = "Processing", e[e.EarlyHints = 103] = "EarlyHints", e[e.Ok = 200] = "Ok", e[e.Created = 201] = "Created", e[e.Accepted = 202] = "Accepted", e[e.NonAuthoritativeInformation = 203] = "NonAuthoritativeInformation", e[e.NoContent = 204] = "NoContent", e[e.ResetContent = 205] = "ResetContent", e[e.PartialContent = 206] = "PartialContent", e[e.MultiStatus = 207] = "MultiStatus", e[e.AlreadyReported = 208] = "AlreadyReported", e[e.ImUsed = 226] = "ImUsed", e[e.MultipleChoices = 300] = "MultipleChoices", e[e.MovedPermanently = 301] = "MovedPermanently", e[e.Found = 302] = "Found", e[e.SeeOther = 303] = "SeeOther", e[e.NotModified = 304] = "NotModified", e[e.UseProxy = 305] = "UseProxy", e[e.Unused = 306] = "Unused", e[e.TemporaryRedirect = 307] = "TemporaryRedirect", e[e.PermanentRedirect = 308] = "PermanentRedirect", e[e.BadRequest = 400] = "BadRequest", e[e.Unauthorized = 401] = "Unauthorized", e[e.PaymentRequired = 402] = "PaymentRequired", e[e.Forbidden = 403] = "Forbidden", e[e.NotFound = 404] = "NotFound", e[e.MethodNotAllowed = 405] = "MethodNotAllowed", e[e.NotAcceptable = 406] = "NotAcceptable", e[e.ProxyAuthenticationRequired = 407] = "ProxyAuthenticationRequired", e[e.RequestTimeout = 408] = "RequestTimeout", e[e.Conflict = 409] = "Conflict", e[e.Gone = 410] = "Gone", e[e.LengthRequired = 411] = "LengthRequired", e[e.PreconditionFailed = 412] = "PreconditionFailed", e[e.PayloadTooLarge = 413] = "PayloadTooLarge", e[e.UriTooLong = 414] = "UriTooLong", e[e.UnsupportedMediaType = 415] = "UnsupportedMediaType", e[e.RangeNotSatisfiable = 416] = "RangeNotSatisfiable", e[e.ExpectationFailed = 417] = "ExpectationFailed", e[e.ImATeapot = 418] = "ImATeapot", e[e.MisdirectedRequest = 421] = "MisdirectedRequest", e[e.UnprocessableEntity = 422] = "UnprocessableEntity", e[e.Locked = 423] = "Locked", e[e.FailedDependency = 424] = "FailedDependency", e[e.TooEarly = 425] = "TooEarly", e[e.UpgradeRequired = 426] = "UpgradeRequired", e[e.PreconditionRequired = 428] = "PreconditionRequired", e[e.TooManyRequests = 429] = "TooManyRequests", e[e.RequestHeaderFieldsTooLarge = 431] = "RequestHeaderFieldsTooLarge", e[e.UnavailableForLegalReasons = 451] = "UnavailableForLegalReasons", e[e.InternalServerError = 500] = "InternalServerError", e[e.NotImplemented = 501] = "NotImplemented", e[e.BadGateway = 502] = "BadGateway", e[e.ServiceUnavailable = 503] = "ServiceUnavailable", e[e.GatewayTimeout = 504] = "GatewayTimeout", e[e.HttpVersionNotSupported = 505] = "HttpVersionNotSupported", e[e.VariantAlsoNegotiates = 506] = "VariantAlsoNegotiates", e[e.InsufficientStorage = 507] = "InsufficientStorage", e[e.LoopDetected = 508] = "LoopDetected", e[e.NotExtended = 510] = "NotExtended", e[e.NetworkAuthenticationRequired = 511] = "NetworkAuthenticationRequired", e; })(Ge || {});
function de(e, r) { return { body: r, headers: e.headers, context: e.context, observe: e.observe, params: e.params, reportProgress: e.reportProgress, responseType: e.responseType, withCredentials: e.withCredentials, credentials: e.credentials, transferCache: e.transferCache, timeout: e.timeout, keepalive: e.keepalive, priority: e.priority, cache: e.cache, mode: e.mode, redirect: e.redirect, integrity: e.integrity, referrer: e.referrer }; }
var we = (() => { class e {
    handler;
    constructor(t) { this.handler = t; }
    request(t, n, s = {}) { let o; if (t instanceof S)
        o = t;
    else {
        let a;
        s.headers instanceof M ? a = s.headers : a = new M(s.headers);
        let f;
        s.params && (s.params instanceof k ? f = s.params : f = new k({ fromObject: s.params })), o = new S(t, n, s.body !== void 0 ? s.body : null, { headers: a, context: s.context, params: f, reportProgress: s.reportProgress, responseType: s.responseType || "json", withCredentials: s.withCredentials, transferCache: s.transferCache, keepalive: s.keepalive, priority: s.priority, cache: s.cache, mode: s.mode, redirect: s.redirect, credentials: s.credentials, referrer: s.referrer, integrity: s.integrity, timeout: s.timeout });
    } let i = Je(o).pipe(Rt(a => this.handler.handle(a))); if (t instanceof S || s.observe === "events")
        return i; let c = i.pipe(vt(a => a instanceof I)); switch (s.observe || "body") {
        case "body": switch (o.responseType) {
            case "arraybuffer": return c.pipe(Z(a => { if (a.body !== null && !(a.body instanceof ArrayBuffer))
                throw new _(2806, !1); return a.body; }));
            case "blob": return c.pipe(Z(a => { if (a.body !== null && !(a.body instanceof Blob))
                throw new _(2807, !1); return a.body; }));
            case "text": return c.pipe(Z(a => { if (a.body !== null && typeof a.body != "string")
                throw new _(2808, !1); return a.body; }));
            case "json":
            default: return c.pipe(Z(a => a.body));
        }
        case "response": return c;
        default: throw new _(2809, !1);
    } }
    delete(t, n = {}) { return this.request("DELETE", t, n); }
    get(t, n = {}) { return this.request("GET", t, n); }
    head(t, n = {}) { return this.request("HEAD", t, n); }
    jsonp(t, n) { return this.request("JSONP", t, { params: new k().append(n, "JSONP_CALLBACK"), observe: "body", responseType: "json" }); }
    options(t, n = {}) { return this.request("OPTIONS", t, n); }
    patch(t, n, s = {}) { return this.request("PATCH", t, de(s, n)); }
    post(t, n, s = {}) { return this.request("POST", t, de(s, n)); }
    put(t, n, s = {}) { return this.request("PUT", t, de(s, n)); }
    static \u0275fac = function (n) { return new (n || e)(h.\u0275\u0275inject(C)); };
    static \u0275prov = h.\u0275\u0275defineInjectable({ token: e, factory: e.\u0275fac });
} return e; })(), It = /^\)\]\}',?\n/;
function Ue(e) { if (e.url)
    return e.url; let r = ge.toLocaleLowerCase(); return e.headers.get(r); }
var We = new D(""), q = (() => { class e {
    fetchImpl = x(ue, { optional: !0 })?.fetch ?? ((...t) => globalThis.fetch(...t));
    ngZone = x(wt);
    destroyRef = x(bt);
    handle(t) { return new ye(n => { let s = new AbortController; this.doRequest(t, s.signal, n).then(he, i => n.error(new N({ error: i }))); let o; return t.timeout && (o = this.ngZone.runOutsideAngular(() => setTimeout(() => { s.signal.aborted || s.abort(new DOMException("signal timed out", "TimeoutError")); }, t.timeout))), () => { o !== void 0 && clearTimeout(o), s.abort(); }; }); }
    doRequest(t, n, s) { return ce(this, null, function* () { let o = this.createRequestInit(t), i; try {
        let d = this.ngZone.runOutsideAngular(() => this.fetchImpl(t.urlWithParams, Y({ signal: n }, o)));
        Dt(d), s.next({ type: A.Sent }), i = yield d;
    }
    catch (d) {
        s.error(new N({ error: d, status: d.status ?? 0, statusText: d.statusText, url: t.urlWithParams, headers: d.headers }));
        return;
    } let c = new M(i.headers), a = i.statusText, f = Ue(i) ?? t.urlWithParams, g = i.status, m = null; if (t.reportProgress && s.next(new W({ headers: c, status: g, statusText: a, url: f })), i.body) {
        let d = i.headers.get("content-length"), P = [], l = i.body.getReader(), u = 0, y, E, p = typeof Zone < "u" && Zone.current, v = !1;
        if (yield this.ngZone.runOutsideAngular(() => ce(this, null, function* () { for (;;) {
            if (this.destroyRef.destroyed) {
                yield l.cancel(), v = !0;
                break;
            }
            let { done: O, value: U } = yield l.read();
            if (O)
                break;
            if (P.push(U), u += U.length, t.reportProgress) {
                E = t.responseType === "text" ? (E ?? "") + (y ??= new TextDecoder).decode(U, { stream: !0 }) : void 0;
                let J = () => s.next({ type: A.DownloadProgress, total: d ? +d : void 0, loaded: u, partialText: E });
                p ? p.run(J) : J();
            }
        } })), v) {
            s.complete();
            return;
        }
        let T = this.concatChunks(P, u);
        try {
            let O = i.headers.get(G) ?? "";
            m = this.parseBody(t, T, O, g);
        }
        catch (O) {
            s.error(new N({ error: O, headers: new M(i.headers), status: i.status, statusText: i.statusText, url: Ue(i) ?? t.urlWithParams }));
            return;
        }
    } g === 0 && (g = m ? Te : 0); let w = g >= 200 && g < 300, b = i.redirected; w ? (s.next(new I({ body: m, headers: c, status: g, statusText: a, url: f, redirected: b })), s.complete()) : s.error(new N({ error: m, headers: c, status: g, statusText: a, url: f, redirected: b })); }); }
    parseBody(t, n, s, o) { switch (t.responseType) {
        case "json":
            let i = new TextDecoder().decode(n).replace(It, "");
            if (i === "")
                return null;
            try {
                return JSON.parse(i);
            }
            catch (c) {
                if (o < 200 || o >= 300)
                    return i;
                throw c;
            }
        case "text": return new TextDecoder().decode(n);
        case "blob": return new Blob([n], { type: s });
        case "arraybuffer": return n.buffer;
    } }
    createRequestInit(t) { let n = {}, s; if (s = t.credentials, t.withCredentials && (s = "include"), t.headers.forEach((o, i) => n[o] = i.join(",")), t.headers.has(te) || (n[te] = $e), !t.headers.has(G)) {
        let o = t.detectContentTypeHeader();
        o !== null && (n[G] = o);
    } return { body: t.serializeBody(), method: t.method, headers: n, credentials: s, keepalive: t.keepalive, cache: t.cache, priority: t.priority, mode: t.mode, redirect: t.redirect, referrer: t.referrer, integrity: t.integrity }; }
    concatChunks(t, n) { let s = new Uint8Array(n), o = 0; for (let i of t)
        s.set(i, o), o += i.length; return s; }
    static \u0275fac = function (n) { return new (n || e); };
    static \u0275prov = h.\u0275\u0275defineInjectable({ token: e, factory: e.\u0275fac });
} return e; })(), ue = class {
};
function he() { }
function Dt(e) { e.then(he, he); }
function Ke(e, r) { return r(e); }
function Ft(e, r) { return (t, n) => r.intercept(t, { handle: s => e(s, n) }); }
function Ut(e, r, t) { return (n, s) => me(t, () => r(n, o => e(o, s))); }
var be = new D(""), K = new D(""), Ee = new D(""), Re = new D("", { providedIn: "root", factory: () => !0 });
function Lt() { let e = null; return (r, t) => { e === null && (e = (x(be, { optional: !0 }) ?? []).reduceRight(Ft, Ke)); let n = x(Se); if (x(Re)) {
    let o = n.add();
    return e(r, t).pipe(ze(o));
}
else
    return e(r, t); }; }
var re = (() => { class e extends C {
    backend;
    injector;
    chain = null;
    pendingTasks = x(Se);
    contributeToStability = x(Re);
    constructor(t, n) { super(), this.backend = t, this.injector = n; }
    handle(t) { if (this.chain === null) {
        let n = this.injector.get(C, null, { skipSelf: !0 }), s = n !== null && this.backend === n, o = this.injector.get(Ee, [], s ? { self: !0 } : void 0), i = Array.from(new Set([...this.injector.get(K), ...o]));
        this.chain = i.reduceRight((c, a) => Ut(c, a, this.injector), Ke);
    } if (this.contributeToStability) {
        let n = this.pendingTasks.add();
        return this.chain(t, s => this.backend.handle(s)).pipe(ze(n));
    }
    else
        return this.chain(t, n => this.backend.handle(n)); }
    static \u0275fac = function (n) { return new (n || e)(h.\u0275\u0275inject(B), h.\u0275\u0275inject(h.EnvironmentInjector)); };
    static \u0275prov = h.\u0275\u0275defineInjectable({ token: e, factory: e.\u0275fac });
} return e; })(), Ct = 0, Le, jt = "JSONP injected script did not invoke callback.";
var ne = class {
};
function St() { return typeof window == "object" ? window : {}; }
var ve = (() => { class e {
    callbackMap;
    document;
    resolvedPromise = Promise.resolve();
    constructor(t, n) { this.callbackMap = t, this.document = n; }
    nextCallback() { return `ng_jsonp_callback_${Ct++}`; }
    handle(t) { if (t.method !== "JSONP")
        throw new _(2810, !1); if (t.responseType !== "json")
        throw new _(2811, !1); if (t.headers.keys().length > 0)
        throw new _(2812, !1); if (!this.isAllowedJsonpUrl(t.urlWithParams))
        throw new _(2826, !1); return new ye(n => { let s = this.nextCallback(), o = t.urlWithParams.replace(/=JSONP_CALLBACK(&|$)/, `=${s}$1`), i = this.document.createElement("script"); i.src = o; let c = null, a = !1; this.callbackMap[s] = w => { delete this.callbackMap[s], c = w, a = !0; }; let f = () => { i.removeEventListener("load", g), i.removeEventListener("error", m), i.remove(), delete this.callbackMap[s]; }, g = () => { this.resolvedPromise.then(() => { if (f(), !a) {
        n.error(new N({ url: o, status: 0, statusText: "JSONP Error", error: new Error(jt) }));
        return;
    } n.next(new I({ body: c, status: Te, statusText: "OK", url: o })), n.complete(); }); }, m = w => { f(), n.error(new N({ error: w, status: 0, statusText: "JSONP Error", url: o })); }; return i.addEventListener("load", g), i.addEventListener("error", m), this.document.body.appendChild(i), n.next({ type: A.Sent }), () => { a || this.removeListeners(i), f(); }; }); }
    removeListeners(t) { Le ??= this.document.implementation.createHTMLDocument(), Le.adoptNode(t); }
    isAllowedJsonpUrl(t) { return /^https?:\/\//i.test(t); }
    static \u0275fac = function (n) { return new (n || e)(h.\u0275\u0275inject(ne), h.\u0275\u0275inject(Be)); };
    static \u0275prov = h.\u0275\u0275defineInjectable({ token: e, factory: e.\u0275fac });
} return e; })();
function Ye(e, r) { return e.method === "JSONP" ? x(ve).handle(e) : r(e); }
var Bt = (() => { class e {
    injector;
    constructor(t) { this.injector = t; }
    intercept(t, n) { return me(this.injector, () => Ye(t, s => n.handle(s))); }
    static \u0275fac = function (n) { return new (n || e)(h.\u0275\u0275inject(h.EnvironmentInjector)); };
    static \u0275prov = h.\u0275\u0275defineInjectable({ token: e, factory: e.\u0275fac });
} return e; })(), zt = /^\)\]\}',?\n/, Jt = RegExp(`^${ge}:`, "m");
function Xt(e) { return "responseURL" in e && e.responseURL ? e.responseURL : Jt.test(e.getAllResponseHeaders()) ? e.getResponseHeader(ge) : null; }
var fe = (() => { class e {
    xhrFactory;
    constructor(t) { this.xhrFactory = t; }
    handle(t) { if (t.method === "JSONP")
        throw new _(-2800, !1); let n = this.xhrFactory; return (typeof ngServerMode < "u" && ngServerMode && n.\u0275loadImpl ? Pt(n.\u0275loadImpl()) : Je(null)).pipe(xt(() => new ye(o => { let i = n.build(); if (i.open(t.method, t.urlWithParams), t.withCredentials && (i.withCredentials = !0), t.headers.forEach((l, u) => i.setRequestHeader(l, u.join(","))), t.headers.has(te) || i.setRequestHeader(te, $e), !t.headers.has(G)) {
        let l = t.detectContentTypeHeader();
        l !== null && i.setRequestHeader(G, l);
    } if (t.timeout && (i.timeout = t.timeout), t.responseType) {
        let l = t.responseType.toLowerCase();
        i.responseType = l !== "json" ? l : "text";
    } let c = t.serializeBody(), a = null, f = () => { if (a !== null)
        return a; let l = i.statusText || "OK", u = new M(i.getAllResponseHeaders()), y = Xt(i) || t.url; return a = new W({ headers: u, status: i.status, statusText: l, url: y }), a; }, g = () => { let { headers: l, status: u, statusText: y, url: E } = f(), p = null; u !== kt && (p = typeof i.response > "u" ? i.responseText : i.response), u === 0 && (u = p ? Te : 0); let v = u >= 200 && u < 300; if (t.responseType === "json" && typeof p == "string") {
        let T = p;
        p = p.replace(zt, "");
        try {
            p = p !== "" ? JSON.parse(p) : null;
        }
        catch (O) {
            p = T, v && (v = !1, p = { error: O, text: p });
        }
    } v ? (o.next(new I({ body: p, headers: l, status: u, statusText: y, url: E || void 0 })), o.complete()) : o.error(new N({ error: p, headers: l, status: u, statusText: y, url: E || void 0 })); }, m = l => { let { url: u } = f(), y = new N({ error: l, status: i.status || 0, statusText: i.statusText || "Unknown Error", url: u || void 0 }); o.error(y); }, w = m; t.timeout && (w = l => { let { url: u } = f(), y = new N({ error: new DOMException("Request timed out", "TimeoutError"), status: i.status || 0, statusText: i.statusText || "Request timeout", url: u || void 0 }); o.error(y); }); let b = !1, d = l => { b || (o.next(f()), b = !0); let u = { type: A.DownloadProgress, loaded: l.loaded }; l.lengthComputable && (u.total = l.total), t.responseType === "text" && i.responseText && (u.partialText = i.responseText), o.next(u); }, P = l => { let u = { type: A.UploadProgress, loaded: l.loaded }; l.lengthComputable && (u.total = l.total), o.next(u); }; return i.addEventListener("load", g), i.addEventListener("error", m), i.addEventListener("timeout", w), i.addEventListener("abort", m), t.reportProgress && (i.addEventListener("progress", d), c !== null && i.upload && i.upload.addEventListener("progress", P)), i.send(c), o.next({ type: A.Sent }), () => { i.removeEventListener("error", m), i.removeEventListener("abort", m), i.removeEventListener("load", g), i.removeEventListener("timeout", w), t.reportProgress && (i.removeEventListener("progress", d), c !== null && i.upload && i.upload.removeEventListener("progress", P)), i.readyState !== i.DONE && i.abort(); }; }))); }
    static \u0275fac = function (n) { return new (n || e)(h.\u0275\u0275inject(_e)); };
    static \u0275prov = h.\u0275\u0275defineInjectable({ token: e, factory: e.\u0275fac });
} return e; })(), se = new D(""), Ze = "XSRF-TOKEN", Qe = new D("", { providedIn: "root", factory: () => Ze }), qe = "X-XSRF-TOKEN", He = new D("", { providedIn: "root", factory: () => qe }), V = class {
}, et = (() => { class e {
    doc;
    cookieName;
    lastCookieString = "";
    lastToken = null;
    parseCount = 0;
    constructor(t, n) { this.doc = t, this.cookieName = n; }
    getToken() { if (typeof ngServerMode < "u" && ngServerMode)
        return null; let t = this.doc.cookie || ""; return t !== this.lastCookieString && (this.parseCount++, this.lastToken = Ae(t, this.cookieName), this.lastCookieString = t), this.lastToken; }
    static \u0275fac = function (n) { return new (n || e)(h.\u0275\u0275inject(Be), h.\u0275\u0275inject(Qe)); };
    static \u0275prov = h.\u0275\u0275defineInjectable({ token: e, factory: e.\u0275fac });
} return e; })();
function tt(e, r) { if (!x(se) || e.method === "GET" || e.method === "HEAD")
    return r(e); try {
    let s = x(Oe).href, { origin: o } = new URL(s), { origin: i } = new URL(e.url, o);
    if (o !== i)
        return r(e);
}
catch {
    return r(e);
} let t = x(V).getToken(), n = x(He); return t != null && !e.headers.has(n) && (e = e.clone({ headers: e.headers.set(n, t) })), r(e); }
var Ce = (() => { class e {
    injector;
    constructor(t) { this.injector = t; }
    intercept(t, n) { return me(this.injector, () => tt(t, s => n.handle(s))); }
    static \u0275fac = function (n) { return new (n || e)(h.\u0275\u0275inject(h.EnvironmentInjector)); };
    static \u0275prov = h.\u0275\u0275defineInjectable({ token: e, factory: e.\u0275fac });
} return e; })(), F = (function (e) { return e[e.Interceptors = 0] = "Interceptors", e[e.LegacyInterceptors = 1] = "LegacyInterceptors", e[e.CustomXsrfConfiguration = 2] = "CustomXsrfConfiguration", e[e.NoXsrfProtection = 3] = "NoXsrfProtection", e[e.JsonpSupport = 4] = "JsonpSupport", e[e.RequestsMadeViaParent = 5] = "RequestsMadeViaParent", e[e.Fetch = 6] = "Fetch", e; })(F || {});
function z(e, r) { return { \u0275kind: e, \u0275providers: r }; }
function rt(...e) { let r = [we, fe, re, { provide: C, useExisting: re }, { provide: B, useFactory: () => x(We, { optional: !0 }) ?? x(fe) }, { provide: K, useValue: tt, multi: !0 }, { provide: se, useValue: !0 }, { provide: V, useClass: et }]; for (let t of e)
    r.push(...t.\u0275providers); return Et(r); }
function Vt(e) { return z(F.Interceptors, e.map(r => ({ provide: K, useValue: r, multi: !0 }))); }
var je = new D("");
function nt() { return z(F.LegacyInterceptors, [{ provide: je, useFactory: Lt }, { provide: K, useExisting: je, multi: !0 }]); }
function pe({ cookieName: e, headerName: r }) { let t = []; return e !== void 0 && t.push({ provide: Qe, useValue: e }), r !== void 0 && t.push({ provide: He, useValue: r }), z(F.CustomXsrfConfiguration, t); }
function st() { return z(F.NoXsrfProtection, [{ provide: se, useValue: !1 }]); }
function ot() { return z(F.JsonpSupport, [ve, { provide: ne, useFactory: St }, { provide: K, useValue: Ye, multi: !0 }]); }
function $t() { return z(F.RequestsMadeViaParent, [{ provide: B, useFactory: () => x(C, { skipSelf: !0, optional: !0 }) }]); }
function Gt() { return z(F.Fetch, [q, { provide: We, useExisting: q }, { provide: B, useExisting: q }]); }
var Wt = (() => { class e {
    static disable() { return { ngModule: e, providers: [st().\u0275providers] }; }
    static withOptions(t = {}) { return { ngModule: e, providers: pe(t).\u0275providers }; }
    static \u0275fac = function (n) { return new (n || e); };
    static \u0275mod = h.\u0275\u0275defineNgModule({ type: e });
    static \u0275inj = h.\u0275\u0275defineInjector({ providers: [Ce, { provide: be, useExisting: Ce, multi: !0 }, { provide: V, useClass: et }, pe({ cookieName: Ze, headerName: qe }).\u0275providers, { provide: se, useValue: !0 }] });
} return e; })(), Kt = (() => { class e {
    static \u0275fac = function (n) { return new (n || e); };
    static \u0275mod = h.\u0275\u0275defineNgModule({ type: e });
    static \u0275inj = h.\u0275\u0275defineInjector({ providers: [rt(nt())] });
} return e; })(), Yt = (() => { class e {
    static \u0275fac = function (n) { return new (n || e); };
    static \u0275mod = h.\u0275\u0275defineNgModule({ type: e });
    static \u0275inj = h.\u0275\u0275defineInjector({ providers: [ot().\u0275providers] });
} return e; })();
import { inject as $, Injector as Zt, \u0275ResourceImpl as Qt, linkedSignal as xe, computed as qt, signal as Ht, \u0275encapsulateResourceError as er, \u0275RuntimeError as mt, InjectionToken as yt, \u0275performanceMarkFeature as tr, APP_BOOTSTRAP_LISTENER as rr, ApplicationRef as nr, TransferState as sr, makeStateKey as or, \u0275truncateMiddle as Cr, \u0275formatRuntimeError as jr } from "@angular/core";
import { of as ir } from "rxjs";
import { tap as ar } from "rxjs/operators";
var zr = (() => { let e = oe("json"); return e.arrayBuffer = oe("arraybuffer"), e.blob = oe("blob"), e.text = oe("text"), e; })();
function oe(e) { return function (t, n) { let s = n?.injector ?? $(Zt); return new Pe(s, () => cr(t, e), n?.defaultValue, n?.parse, n?.equal); }; }
function cr(e, r) { let t = typeof e == "function" ? e() : e; if (t === void 0)
    return; typeof t == "string" && (t = { url: t }); let n = t.headers instanceof M ? t.headers : new M(t.headers), s = t.params instanceof k ? t.params : new k({ fromObject: t.params }); return new S(t.method ?? "GET", t.url, t.body ?? null, { headers: n, params: s, reportProgress: t.reportProgress, withCredentials: t.withCredentials, keepalive: t.keepalive, cache: t.cache, priority: t.priority, mode: t.mode, redirect: t.redirect, responseType: r, context: t.context, transferCache: t.transferCache, credentials: t.credentials, referrer: t.referrer, integrity: t.integrity, timeout: t.timeout }); }
var Pe = class extends Qt {
    client;
    _headers = xe({ source: this.extRequest, computation: () => { } });
    _progress = xe({ source: this.extRequest, computation: () => { } });
    _statusCode = xe({ source: this.extRequest, computation: () => { } });
    headers = qt(() => this.status() === "resolved" || this.status() === "error" ? this._headers() : void 0);
    progress = this._progress.asReadonly();
    statusCode = this._statusCode.asReadonly();
    constructor(r, t, n, s, o) { super(t, ({ params: i, abortSignal: c }) => { let a, f = () => a.unsubscribe(); c.addEventListener("abort", f); let g = Ht({ value: void 0 }), m, w = new Promise(d => m = d), b = d => { g.set(d), m?.(g), m = void 0; }; return a = this.client.request(i).subscribe({ next: d => { switch (d.type) {
            case A.Response:
                this._headers.set(d.headers), this._statusCode.set(d.status);
                try {
                    b({ value: s ? s(d.body) : d.body });
                }
                catch (P) {
                    b({ error: er(P) });
                }
                break;
            case A.DownloadProgress:
                this._progress.set(d);
                break;
        } }, error: d => { d instanceof N && (this._headers.set(d.headers), this._statusCode.set(d.status)), b({ error: d }), c.removeEventListener("abort", f); }, complete: () => { m && b({ error: new mt(991, !1) }), c.removeEventListener("abort", f); } }), w; }, n, o, r), this.client = r.get(we); }
    set(r) { super.set(r), this._headers.set(void 0), this._progress.set(void 0), this._statusCode.set(void 0); }
}, dr = new yt(""), it = "b", at = "h", ct = "s", dt = "st", lt = "u", ut = "rt", Ne = new yt(""), lr = ["GET", "HEAD"];
function ur(e, r) { let b = $(Ne), { isCacheActive: t } = b, n = Me(b, ["isCacheActive"]), { transferCache: s, method: o } = e; if (!t || s === !1 || yr(e) || o === "POST" && !n.includePostRequests && !s || o !== "POST" && !lr.includes(o) || !n.includeRequestsWithAuthHeaders && hr(e) || ht(e.headers) || mr(e.cache) || n.filter?.(e) === !1)
    return r(e); let i = $(sr), c = $(dr, { optional: !0 }); if (typeof ngServerMode < "u" && !ngServerMode && c)
    throw new mt(2803, !1); let a = typeof ngServerMode < "u" && ngServerMode && c ? Er(e.url, c) : e.url, f = Tr(e, a), g = i.get(f, null), m = n.includeHeaders; if (typeof s == "object" && s.includeHeaders && (m = s.includeHeaders), g) {
    let { [it]: d, [ut]: P, [at]: l, [ct]: u, [dt]: y, [lt]: E } = g, p = d;
    switch (P) {
        case "arraybuffer":
            p = new TextEncoder().encode(d).buffer;
            break;
        case "blob":
            p = new Blob([d]);
            break;
    }
    let v = new M(l);
    return ir(new I({ body: p, headers: v, status: u, statusText: y, url: E }));
} let w = r(e); return typeof ngServerMode < "u" && ngServerMode ? w.pipe(ar(d => { d instanceof I && !ht(d.headers) && !pr(d.headers) && i.set(f, { [it]: d.body, [at]: gr(d.headers, m), [ct]: d.status, [dt]: d.statusText, [lt]: a, [ut]: e.responseType }); })) : w; }
function hr(e) { return e.headers.has("authorization") || e.headers.has("proxy-authorization") || e.headers.has("cookie"); }
var fr = new Set(["no-store", "private", "no-cache"]);
function ht(e) { let r = e.get("cache-control"); return r ? r.split(",").some(t => { let n = t.split("=", 1)[0].trim().toLowerCase(); return fr.has(n); }) : !1; }
function pr(e) { return e.has("set-cookie"); }
function mr(e) { return e === "no-cache" || e === "no-store"; }
function yr(e) { return e.withCredentials || e.credentials === "include" || e.credentials === "same-origin"; }
function gr(e, r) { if (!r)
    return {}; let t = {}; for (let n of r) {
    let s = e.getAll(n);
    s !== null && (t[n] = s);
} return t; }
function ft(e) { let r = new URLSearchParams(e instanceof URLSearchParams ? e : e.toString()); return r.sort(), r.toString(); }
function Tr(e, r) { let { params: t, method: n, responseType: s } = e, o = ft(t), i = e.serializeBody(); i instanceof URLSearchParams ? i = ft(i) : typeof i != "string" && (i = ""); let c = [n, s, r, i, o].join("|"), a = br(c); return or(a); }
var wr = new Uint32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]), pt;
function br(e) { pt ??= new TextEncoder; let r = pt.encode(e), t = 1779033703, n = 3144134277, s = 1013904242, o = 2773480762, i = 1359893119, c = 2600822924, a = 528734635, f = 1541459225, g = r.length * 8, m = (r.length + 8 >> 6) + 1 << 6, w = new Uint8Array(m); w.set(r), w[r.length] = 128; let b = new DataView(w.buffer), d = g >>> 0, P = g / 4294967296 >>> 0; b.setUint32(m - 8, P, !1), b.setUint32(m - 4, d, !1); let l = new Uint32Array(64); for (let u = 0; u < m; u += 64) {
    for (let R = 0; R < 16; R++)
        l[R] = b.getUint32(u + R * 4, !1);
    for (let R = 16; R < 64; R++) {
        let j = l[R - 15], ie = ((j >>> 7 | j << 25) ^ (j >>> 18 | j << 14) ^ j >>> 3) >>> 0, L = l[R - 2], ae = ((L >>> 17 | L << 15) ^ (L >>> 19 | L << 13) ^ L >>> 10) >>> 0;
        l[R] = l[R - 16] + ie + l[R - 7] + ae >>> 0;
    }
    let y = t, E = n, p = s, v = o, T = i, O = c, U = a, J = f;
    for (let R = 0; R < 64; R++) {
        let j = ((T >>> 6 | T << 26) ^ (T >>> 11 | T << 21) ^ (T >>> 25 | T << 7)) >>> 0, ie = (T & O ^ ~T & U) >>> 0, L = J + j + ie + wr[R] + l[R] >>> 0, ae = ((y >>> 2 | y << 30) ^ (y >>> 13 | y << 19) ^ (y >>> 22 | y << 10)) >>> 0, gt = (y & E ^ y & p ^ E & p) >>> 0, Tt = ae + gt >>> 0;
        J = U, U = O, O = T, T = v + L >>> 0, v = p, p = E, E = y, y = L + Tt >>> 0;
    }
    t = t + y >>> 0, n = n + E >>> 0, s = s + p >>> 0, o = o + v >>> 0, i = i + T >>> 0, c = c + O >>> 0, a = a + U >>> 0, f = f + J >>> 0;
} return [t, n, s, o, i, c, a, f].map(u => u.toString(16).padStart(8, "0")).join(""); }
function Jr(e) { return [{ provide: Ne, useFactory: () => (tr("NgHttpTransferCache"), Y({ isCacheActive: !0 }, e)) }, { provide: Ee, useValue: ur, multi: !0 }, { provide: rr, multi: !0, useFactory: () => { let r = $(nr), t = $(Ne); return () => { r.whenStable().then(() => { t.isCacheActive = !1; }); }; } }]; }
function Er(e, r) { let t = new URL(e, "resolve://").origin, n = r[t]; return n ? e.replace(t, n) : e; }
export { q as FetchBackend, be as HTTP_INTERCEPTORS, dr as HTTP_TRANSFER_CACHE_ORIGIN_MAP, B as HttpBackend, we as HttpClient, Yt as HttpClientJsonpModule, Kt as HttpClientModule, Wt as HttpClientXsrfModule, ee as HttpContext, le as HttpContextToken, N as HttpErrorResponse, A as HttpEventType, F as HttpFeatureKind, C as HttpHandler, W as HttpHeaderResponse, M as HttpHeaders, k as HttpParams, S as HttpRequest, I as HttpResponse, X as HttpResponseBase, Ge as HttpStatusCode, H as HttpUrlEncodingCodec, fe as HttpXhrBackend, V as HttpXsrfTokenExtractor, ve as JsonpClientBackend, Bt as JsonpInterceptor, zr as httpResource, rt as provideHttpClient, Gt as withFetch, Vt as withInterceptors, nt as withInterceptorsFromDi, ot as withJsonpSupport, st as withNoXsrfProtection, $t as withRequestsMadeViaParent, pe as withXsrfConfiguration, Ee as \u0275HTTP_ROOT_INTERCEPTOR_FNS, re as \u0275HttpInterceptingHandler, re as \u0275HttpInterceptorHandler, Re as \u0275REQUESTS_CONTRIBUTE_TO_STABILITY, Jr as \u0275withHttpTransferCache };
/*! Bundled license information:

@angular/common/fesm2022/module.mjs:
@angular/common/fesm2022/http.mjs:
  (**
   * @license Angular v20.3.34
   * (c) 2010-2025 Google LLC. https://angular.dev/
   * License: MIT
   *)
*/
