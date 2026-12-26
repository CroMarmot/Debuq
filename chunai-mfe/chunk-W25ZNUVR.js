import { e as R } from "@nf-internal/chunk-5KSFOI5Q";
import { a } from "@nf-internal/chunk-EL2NI3EA";
import { normalizePassiveListenerOptions as M, _getEventTarget as x, Platform as U } from "@angular/cdk/platform";
import * as p from "@angular/core";
import { InjectionToken as k, inject as u, ElementRef as H, NgZone as G, Injector as B } from "@angular/core";
import { isFakeMousedownFromScreenReader as z, isFakeTouchstartFromScreenReader as V } from "@angular/cdk/a11y";
import { coerceElement as I } from "@angular/cdk/coercion";
import { _CdkPrivateStyleLoader as Z } from "@angular/cdk/private";
var l = (function (s) { return s[s.FADING_IN = 0] = "FADING_IN", s[s.VISIBLE = 1] = "VISIBLE", s[s.FADING_OUT = 2] = "FADING_OUT", s[s.HIDDEN = 3] = "HIDDEN", s; })(l || {}), _ = class {
    _renderer;
    element;
    config;
    _animationForciblyDisabledThroughCss;
    state = l.HIDDEN;
    constructor(t, e, i, n = !1) { this._renderer = t, this.element = e, this.config = i, this._animationForciblyDisabledThroughCss = n; }
    fadeOut() { this._renderer.fadeOutRipple(this); }
}, w = M({ passive: !0, capture: !0 }), v = class {
    _events = new Map;
    addHandler(t, e, i, n) { let r = this._events.get(e); if (r) {
        let c = r.get(i);
        c ? c.add(n) : r.set(i, new Set([n]));
    }
    else
        this._events.set(e, new Map([[i, new Set([n])]])), t.runOutsideAngular(() => { document.addEventListener(e, this._delegateEventHandler, w); }); }
    removeHandler(t, e, i) { let n = this._events.get(t); if (!n)
        return; let r = n.get(e); r && (r.delete(i), r.size === 0 && n.delete(e), n.size === 0 && (this._events.delete(t), document.removeEventListener(t, this._delegateEventHandler, w))); }
    _delegateEventHandler = t => { let e = x(t); e && this._events.get(t.type)?.forEach((i, n) => { (n === e || n.contains(e)) && i.forEach(r => r.handleEvent(t)); }); };
}, O = { enterDuration: 225, exitDuration: 150 }, $ = 800, A = M({ passive: !0, capture: !0 }), C = ["mousedown", "touchstart"], F = ["mouseup", "mouseleave", "touchend", "touchcancel"], Y = (() => {
    class s {
        static \u0275fac = function (i) { return new (i || s); };
        static \u0275cmp = p.\u0275\u0275defineComponent({ type: s, selectors: [["ng-component"]], hostAttrs: ["mat-ripple-style-loader", ""], decls: 0, vars: 0, template: function (i, n) { }, styles: [`.mat-ripple{overflow:hidden;position:relative}.mat-ripple:not(:empty){transform:translateZ(0)}.mat-ripple.mat-ripple-unbounded{overflow:visible}.mat-ripple-element{position:absolute;border-radius:50%;pointer-events:none;transition:opacity,transform 0ms cubic-bezier(0, 0, 0.2, 1);transform:scale3d(0, 0, 0);background-color:var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent))}@media(forced-colors: active){.mat-ripple-element{display:none}}.cdk-drag-preview .mat-ripple-element,.cdk-drag-placeholder .mat-ripple-element{display:none}
`], encapsulation: 2, changeDetection: 0 });
    }
    return s;
})(), E = class s {
    _target;
    _ngZone;
    _platform;
    _containerElement;
    _triggerElement;
    _isPointerDown = !1;
    _activeRipples = new Map;
    _mostRecentTransientRipple;
    _lastTouchStartEvent;
    _pointerUpEventsRegistered = !1;
    _containerRect;
    static _eventManager = new v;
    constructor(t, e, i, n, r) { this._target = t, this._ngZone = e, this._platform = n, n.isBrowser && (this._containerElement = I(i)), r && r.get(Z).load(Y); }
    fadeInRipple(t, e, i = {}) { let n = this._containerRect = this._containerRect || this._containerElement.getBoundingClientRect(), r = a(a({}, O), i.animation); i.centered && (t = n.left + n.width / 2, e = n.top + n.height / 2); let c = i.radius || j(t, e, n), L = t - n.left, P = e - n.top, h = r.enterDuration, o = document.createElement("div"); o.classList.add("mat-ripple-element"), o.style.left = `${L - c}px`, o.style.top = `${P - c}px`, o.style.height = `${c * 2}px`, o.style.width = `${c * 2}px`, i.color != null && (o.style.backgroundColor = i.color), o.style.transitionDuration = `${h}ms`, this._containerElement.appendChild(o); let b = window.getComputedStyle(o), S = b.transitionProperty, D = b.transitionDuration, f = S === "none" || D === "0s" || D === "0s, 0s" || n.width === 0 && n.height === 0, d = new _(this, o, i, f); o.style.transform = "scale3d(1, 1, 1)", d.state = l.FADING_IN, i.persistent || (this._mostRecentTransientRipple = d); let m = null; return !f && (h || r.exitDuration) && this._ngZone.runOutsideAngular(() => { let T = () => { m && (m.fallbackTimer = null), clearTimeout(y), this._finishRippleTransition(d); }, g = () => this._destroyRipple(d), y = setTimeout(g, h + 100); o.addEventListener("transitionend", T), o.addEventListener("transitioncancel", g), m = { onTransitionEnd: T, onTransitionCancel: g, fallbackTimer: y }; }), this._activeRipples.set(d, m), (f || !h) && this._finishRippleTransition(d), d; }
    fadeOutRipple(t) { if (t.state === l.FADING_OUT || t.state === l.HIDDEN)
        return; let e = t.element, i = a(a({}, O), t.config.animation); e.style.transitionDuration = `${i.exitDuration}ms`, e.style.opacity = "0", t.state = l.FADING_OUT, (t._animationForciblyDisabledThroughCss || !i.exitDuration) && this._finishRippleTransition(t); }
    fadeOutAll() { this._getActiveRipples().forEach(t => t.fadeOut()); }
    fadeOutAllNonPersistent() { this._getActiveRipples().forEach(t => { t.config.persistent || t.fadeOut(); }); }
    setupTriggerEvents(t) { let e = I(t); !this._platform.isBrowser || !e || e === this._triggerElement || (this._removeTriggerEvents(), this._triggerElement = e, C.forEach(i => { s._eventManager.addHandler(this._ngZone, i, e, this); })); }
    handleEvent(t) { t.type === "mousedown" ? this._onMousedown(t) : t.type === "touchstart" ? this._onTouchStart(t) : this._onPointerUp(), this._pointerUpEventsRegistered || (this._ngZone.runOutsideAngular(() => { F.forEach(e => { this._triggerElement.addEventListener(e, this, A); }); }), this._pointerUpEventsRegistered = !0); }
    _finishRippleTransition(t) { t.state === l.FADING_IN ? this._startFadeOutTransition(t) : t.state === l.FADING_OUT && this._destroyRipple(t); }
    _startFadeOutTransition(t) { let e = t === this._mostRecentTransientRipple, { persistent: i } = t.config; t.state = l.VISIBLE, !i && (!e || !this._isPointerDown) && t.fadeOut(); }
    _destroyRipple(t) { let e = this._activeRipples.get(t) ?? null; this._activeRipples.delete(t), this._activeRipples.size || (this._containerRect = null), t === this._mostRecentTransientRipple && (this._mostRecentTransientRipple = null), t.state = l.HIDDEN, e !== null && (t.element.removeEventListener("transitionend", e.onTransitionEnd), t.element.removeEventListener("transitioncancel", e.onTransitionCancel), e.fallbackTimer !== null && clearTimeout(e.fallbackTimer)), t.element.remove(); }
    _onMousedown(t) { let e = z(t), i = this._lastTouchStartEvent && Date.now() < this._lastTouchStartEvent + $; !this._target.rippleDisabled && !e && !i && (this._isPointerDown = !0, this.fadeInRipple(t.clientX, t.clientY, this._target.rippleConfig)); }
    _onTouchStart(t) { if (!this._target.rippleDisabled && !V(t)) {
        this._lastTouchStartEvent = Date.now(), this._isPointerDown = !0;
        let e = t.changedTouches;
        if (e)
            for (let i = 0; i < e.length; i++)
                this.fadeInRipple(e[i].clientX, e[i].clientY, this._target.rippleConfig);
    } }
    _onPointerUp() { this._isPointerDown && (this._isPointerDown = !1, this._getActiveRipples().forEach(t => { let e = t.state === l.VISIBLE || t.config.terminateOnPointerUp && t.state === l.FADING_IN; !t.config.persistent && e && t.fadeOut(); })); }
    _getActiveRipples() { return Array.from(this._activeRipples.keys()); }
    _removeTriggerEvents() { let t = this._triggerElement; t && (C.forEach(e => s._eventManager.removeHandler(e, t, this)), this._pointerUpEventsRegistered && (F.forEach(e => t.removeEventListener(e, this, A)), this._pointerUpEventsRegistered = !1)); }
};
function j(s, t, e) { let i = Math.max(Math.abs(s - e.left), Math.abs(s - e.right)), n = Math.max(Math.abs(t - e.top), Math.abs(t - e.bottom)); return Math.sqrt(i * i + n * n); }
var X = new k("mat-ripple-global-options"), ot = (() => { class s {
    _elementRef = u(H);
    _animationsDisabled = R();
    color;
    unbounded;
    centered;
    radius = 0;
    animation;
    get disabled() { return this._disabled; }
    set disabled(e) { e && this.fadeOutAllNonPersistent(), this._disabled = e, this._setupTriggerEventsIfEnabled(); }
    _disabled = !1;
    get trigger() { return this._trigger || this._elementRef.nativeElement; }
    set trigger(e) { this._trigger = e, this._setupTriggerEventsIfEnabled(); }
    _trigger;
    _rippleRenderer;
    _globalOptions;
    _isInitialized = !1;
    constructor() { let e = u(G), i = u(U), n = u(X, { optional: !0 }), r = u(B); this._globalOptions = n || {}, this._rippleRenderer = new E(this, e, this._elementRef, i, r); }
    ngOnInit() { this._isInitialized = !0, this._setupTriggerEventsIfEnabled(); }
    ngOnDestroy() { this._rippleRenderer._removeTriggerEvents(); }
    fadeOutAll() { this._rippleRenderer.fadeOutAll(); }
    fadeOutAllNonPersistent() { this._rippleRenderer.fadeOutAllNonPersistent(); }
    get rippleConfig() { return { centered: this.centered, radius: this.radius, color: this.color, animation: a(a(a({}, this._globalOptions.animation), this._animationsDisabled ? { enterDuration: 0, exitDuration: 0 } : {}), this.animation), terminateOnPointerUp: this._globalOptions.terminateOnPointerUp }; }
    get rippleDisabled() { return this.disabled || !!this._globalOptions.disabled; }
    _setupTriggerEventsIfEnabled() { !this.disabled && this._isInitialized && this._rippleRenderer.setupTriggerEvents(this.trigger); }
    launch(e, i = 0, n) { return typeof e == "number" ? this._rippleRenderer.fadeInRipple(e, i, a(a({}, this.rippleConfig), n)) : this._rippleRenderer.fadeInRipple(0, 0, a(a({}, this.rippleConfig), e)); }
    static \u0275fac = function (i) { return new (i || s); };
    static \u0275dir = p.\u0275\u0275defineDirective({ type: s, selectors: [["", "mat-ripple", ""], ["", "matRipple", ""]], hostAttrs: [1, "mat-ripple"], hostVars: 2, hostBindings: function (i, n) { i & 2 && p.\u0275\u0275classProp("mat-ripple-unbounded", n.unbounded); }, inputs: { color: [0, "matRippleColor", "color"], unbounded: [0, "matRippleUnbounded", "unbounded"], centered: [0, "matRippleCentered", "centered"], radius: [0, "matRippleRadius", "radius"], animation: [0, "matRippleAnimation", "animation"], disabled: [0, "matRippleDisabled", "disabled"], trigger: [0, "matRippleTrigger", "trigger"] }, exportAs: ["matRipple"] });
} return s; })();
import * as N from "@angular/core";
import "@angular/core";
var ht = (() => {
    class s {
        static \u0275fac = function (i) { return new (i || s); };
        static \u0275cmp = N.\u0275\u0275defineComponent({ type: s, selectors: [["structural-styles"]], decls: 0, vars: 0, template: function (i, n) { }, styles: [`.mat-focus-indicator{position:relative}.mat-focus-indicator::before{top:0;left:0;right:0;bottom:0;position:absolute;box-sizing:border-box;pointer-events:none;display:var(--mat-focus-indicator-display, none);border-width:var(--mat-focus-indicator-border-width, 3px);border-style:var(--mat-focus-indicator-border-style, solid);border-color:var(--mat-focus-indicator-border-color, transparent);border-radius:var(--mat-focus-indicator-border-radius, 4px)}.mat-focus-indicator:focus::before{content:""}@media(forced-colors: active){html{--mat-focus-indicator-display: block}}
`], encapsulation: 2, changeDetection: 0 });
    }
    return s;
})();
export { l as a, _ as b, O as c, E as d, X as e, ot as f, ht as g };
