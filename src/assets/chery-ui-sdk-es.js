import { Fragment as Ue, isVNode as Gn, Comment as _d, Text as $s, computed as _, inject as xe, provide as be, ref as ne, defineComponent as F, shallowRef as z, getCurrentInstance as Xn, watch as J, unref as Le, watchEffect as ct, onBeforeUnmount as Ie, triggerRef as Td, createVNode as g, h as Wt, Transition as $t, withDirectives as _n, resolveDirective as Ed, onMounted as Ne, cloneVNode as Md, nextTick as Me, onUpdated as Bo, onUnmounted as jo, toRef as Ad, withModifiers as pa, vShow as zr, onBeforeMount as Id, Teleport as Os, reactive as Je, render as Tn, TransitionGroup as Ps, toRaw as Nd, onActivated as Dd, openBlock as ye, createElementBlock as Ce, normalizeStyle as et, resolveComponent as Bt, createElementVNode as q, vModelText as Rd, toDisplayString as Lr, normalizeClass as _s, createCommentVNode as Zn, renderList as Hd, withCtx as pn, createTextVNode as Bd, createApp as jd } from "vue";
function En(e) {
  "@babel/helpers - typeof";
  return En = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, En(e);
}
function kd(e, t) {
  if (En(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t || "default");
    if (En(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function zd(e) {
  var t = kd(e, "string");
  return En(t) == "symbol" ? t : t + "";
}
function Ld(e, t, n) {
  return (t = zd(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function ha(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function D(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ha(Object(n), !0).forEach(function(o) {
      Ld(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ha(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function f() {
  return f = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var o in n) ({}).hasOwnProperty.call(n, o) && (e[o] = n[o]);
    }
    return e;
  }, f.apply(null, arguments);
}
const Fd = (e) => typeof e == "function", Vd = Array.isArray, Wd = (e) => typeof e == "string", Ud = (e) => e !== null && typeof e == "object", Gd = /^on[^a-z]/, Xd = (e) => Gd.test(e), Ts = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, Kd = /-(\w)/g, Es = Ts((e) => e.replace(Kd, (t, n) => n ? n.toUpperCase() : "")), Yd = /\B([A-Z])/g, qd = Ts((e) => e.replace(Yd, "-$1").toLowerCase()), Qd = Object.prototype.hasOwnProperty, ga = (e, t) => Qd.call(e, t);
function Zd(e, t, n, o) {
  const r = e[n];
  if (r != null) {
    const i = ga(r, "default");
    if (i && o === void 0) {
      const a = r.default;
      o = r.type !== Function && Fd(a) ? a() : a;
    }
    r.type === Boolean && (!ga(t, n) && !i ? o = !1 : o === "" && (o = !0));
  }
  return o;
}
function kt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = arguments.length > 2 ? arguments[2] : void 0;
  return typeof e == "function" ? e(t) : e ?? n;
}
function Jd(e) {
  let t;
  const n = new Promise((r) => {
    t = e(() => {
      r(!0);
    });
  }), o = () => {
    t == null || t();
  };
  return o.then = (r, i) => n.then(r, i), o.promise = n, o;
}
function K() {
  const e = [];
  for (let t = 0; t < arguments.length; t++) {
    const n = t < 0 || arguments.length <= t ? void 0 : arguments[t];
    if (n) {
      if (Wd(n))
        e.push(n);
      else if (Vd(n))
        for (let o = 0; o < n.length; o++) {
          const r = K(n[o]);
          r && e.push(r);
        }
      else if (Ud(n))
        for (const o in n)
          n[o] && e.push(o);
    }
  }
  return e.join(" ");
}
var Ms = function() {
  if (typeof Map < "u")
    return Map;
  function e(t, n) {
    var o = -1;
    return t.some(function(r, i) {
      return r[0] === n ? (o = i, !0) : !1;
    }), o;
  }
  return (
    /** @class */
    function() {
      function t() {
        this.__entries__ = [];
      }
      return Object.defineProperty(t.prototype, "size", {
        /**
         * @returns {boolean}
         */
        get: function() {
          return this.__entries__.length;
        },
        enumerable: !0,
        configurable: !0
      }), t.prototype.get = function(n) {
        var o = e(this.__entries__, n), r = this.__entries__[o];
        return r && r[1];
      }, t.prototype.set = function(n, o) {
        var r = e(this.__entries__, n);
        ~r ? this.__entries__[r][1] = o : this.__entries__.push([n, o]);
      }, t.prototype.delete = function(n) {
        var o = this.__entries__, r = e(o, n);
        ~r && o.splice(r, 1);
      }, t.prototype.has = function(n) {
        return !!~e(this.__entries__, n);
      }, t.prototype.clear = function() {
        this.__entries__.splice(0);
      }, t.prototype.forEach = function(n, o) {
        o === void 0 && (o = null);
        for (var r = 0, i = this.__entries__; r < i.length; r++) {
          var a = i[r];
          n.call(o, a[1], a[0]);
        }
      }, t;
    }()
  );
}(), Fr = typeof window < "u" && typeof document < "u" && window.document === document, So = function() {
  return typeof global < "u" && global.Math === Math ? global : typeof self < "u" && self.Math === Math ? self : typeof window < "u" && window.Math === Math ? window : Function("return this")();
}(), ef = function() {
  return typeof requestAnimationFrame == "function" ? requestAnimationFrame.bind(So) : function(e) {
    return setTimeout(function() {
      return e(Date.now());
    }, 1e3 / 60);
  };
}(), tf = 2;
function nf(e, t) {
  var n = !1, o = !1, r = 0;
  function i() {
    n && (n = !1, e()), o && l();
  }
  function a() {
    ef(i);
  }
  function l() {
    var s = Date.now();
    if (n) {
      if (s - r < tf)
        return;
      o = !0;
    } else
      n = !0, o = !1, setTimeout(a, t);
    r = s;
  }
  return l;
}
var of = 20, rf = ["top", "right", "bottom", "left", "width", "height", "size", "weight"], af = typeof MutationObserver < "u", lf = (
  /** @class */
  function() {
    function e() {
      this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = nf(this.refresh.bind(this), of);
    }
    return e.prototype.addObserver = function(t) {
      ~this.observers_.indexOf(t) || this.observers_.push(t), this.connected_ || this.connect_();
    }, e.prototype.removeObserver = function(t) {
      var n = this.observers_, o = n.indexOf(t);
      ~o && n.splice(o, 1), !n.length && this.connected_ && this.disconnect_();
    }, e.prototype.refresh = function() {
      var t = this.updateObservers_();
      t && this.refresh();
    }, e.prototype.updateObservers_ = function() {
      var t = this.observers_.filter(function(n) {
        return n.gatherActive(), n.hasActive();
      });
      return t.forEach(function(n) {
        return n.broadcastActive();
      }), t.length > 0;
    }, e.prototype.connect_ = function() {
      !Fr || this.connected_ || (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), af ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
        attributes: !0,
        childList: !0,
        characterData: !0,
        subtree: !0
      })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0);
    }, e.prototype.disconnect_ = function() {
      !Fr || !this.connected_ || (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1);
    }, e.prototype.onTransitionEnd_ = function(t) {
      var n = t.propertyName, o = n === void 0 ? "" : n, r = rf.some(function(i) {
        return !!~o.indexOf(i);
      });
      r && this.refresh();
    }, e.getInstance = function() {
      return this.instance_ || (this.instance_ = new e()), this.instance_;
    }, e.instance_ = null, e;
  }()
), As = function(e, t) {
  for (var n = 0, o = Object.keys(t); n < o.length; n++) {
    var r = o[n];
    Object.defineProperty(e, r, {
      value: t[r],
      enumerable: !1,
      writable: !1,
      configurable: !0
    });
  }
  return e;
}, Ut = function(e) {
  var t = e && e.ownerDocument && e.ownerDocument.defaultView;
  return t || So;
}, Is = ko(0, 0, 0, 0);
function wo(e) {
  return parseFloat(e) || 0;
}
function va(e) {
  for (var t = [], n = 1; n < arguments.length; n++)
    t[n - 1] = arguments[n];
  return t.reduce(function(o, r) {
    var i = e["border-" + r + "-width"];
    return o + wo(i);
  }, 0);
}
function sf(e) {
  for (var t = ["top", "right", "bottom", "left"], n = {}, o = 0, r = t; o < r.length; o++) {
    var i = r[o], a = e["padding-" + i];
    n[i] = wo(a);
  }
  return n;
}
function cf(e) {
  var t = e.getBBox();
  return ko(0, 0, t.width, t.height);
}
function uf(e) {
  var t = e.clientWidth, n = e.clientHeight;
  if (!t && !n)
    return Is;
  var o = Ut(e).getComputedStyle(e), r = sf(o), i = r.left + r.right, a = r.top + r.bottom, l = wo(o.width), s = wo(o.height);
  if (o.boxSizing === "border-box" && (Math.round(l + i) !== t && (l -= va(o, "left", "right") + i), Math.round(s + a) !== n && (s -= va(o, "top", "bottom") + a)), !ff(e)) {
    var c = Math.round(l + i) - t, u = Math.round(s + a) - n;
    Math.abs(c) !== 1 && (l -= c), Math.abs(u) !== 1 && (s -= u);
  }
  return ko(r.left, r.top, l, s);
}
var df = /* @__PURE__ */ function() {
  return typeof SVGGraphicsElement < "u" ? function(e) {
    return e instanceof Ut(e).SVGGraphicsElement;
  } : function(e) {
    return e instanceof Ut(e).SVGElement && typeof e.getBBox == "function";
  };
}();
function ff(e) {
  return e === Ut(e).document.documentElement;
}
function pf(e) {
  return Fr ? df(e) ? cf(e) : uf(e) : Is;
}
function hf(e) {
  var t = e.x, n = e.y, o = e.width, r = e.height, i = typeof DOMRectReadOnly < "u" ? DOMRectReadOnly : Object, a = Object.create(i.prototype);
  return As(a, {
    x: t,
    y: n,
    width: o,
    height: r,
    top: n,
    right: t + o,
    bottom: r + n,
    left: t
  }), a;
}
function ko(e, t, n, o) {
  return { x: e, y: t, width: n, height: o };
}
var gf = (
  /** @class */
  function() {
    function e(t) {
      this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = ko(0, 0, 0, 0), this.target = t;
    }
    return e.prototype.isActive = function() {
      var t = pf(this.target);
      return this.contentRect_ = t, t.width !== this.broadcastWidth || t.height !== this.broadcastHeight;
    }, e.prototype.broadcastRect = function() {
      var t = this.contentRect_;
      return this.broadcastWidth = t.width, this.broadcastHeight = t.height, t;
    }, e;
  }()
), vf = (
  /** @class */
  /* @__PURE__ */ function() {
    function e(t, n) {
      var o = hf(n);
      As(this, { target: t, contentRect: o });
    }
    return e;
  }()
), mf = (
  /** @class */
  function() {
    function e(t, n, o) {
      if (this.activeObservations_ = [], this.observations_ = new Ms(), typeof t != "function")
        throw new TypeError("The callback provided as parameter 1 is not a function.");
      this.callback_ = t, this.controller_ = n, this.callbackCtx_ = o;
    }
    return e.prototype.observe = function(t) {
      if (!arguments.length)
        throw new TypeError("1 argument required, but only 0 present.");
      if (!(typeof Element > "u" || !(Element instanceof Object))) {
        if (!(t instanceof Ut(t).Element))
          throw new TypeError('parameter 1 is not of type "Element".');
        var n = this.observations_;
        n.has(t) || (n.set(t, new gf(t)), this.controller_.addObserver(this), this.controller_.refresh());
      }
    }, e.prototype.unobserve = function(t) {
      if (!arguments.length)
        throw new TypeError("1 argument required, but only 0 present.");
      if (!(typeof Element > "u" || !(Element instanceof Object))) {
        if (!(t instanceof Ut(t).Element))
          throw new TypeError('parameter 1 is not of type "Element".');
        var n = this.observations_;
        n.has(t) && (n.delete(t), n.size || this.controller_.removeObserver(this));
      }
    }, e.prototype.disconnect = function() {
      this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this);
    }, e.prototype.gatherActive = function() {
      var t = this;
      this.clearActive(), this.observations_.forEach(function(n) {
        n.isActive() && t.activeObservations_.push(n);
      });
    }, e.prototype.broadcastActive = function() {
      if (this.hasActive()) {
        var t = this.callbackCtx_, n = this.activeObservations_.map(function(o) {
          return new vf(o.target, o.broadcastRect());
        });
        this.callback_.call(t, n, t), this.clearActive();
      }
    }, e.prototype.clearActive = function() {
      this.activeObservations_.splice(0);
    }, e.prototype.hasActive = function() {
      return this.activeObservations_.length > 0;
    }, e;
  }()
), Ns = typeof WeakMap < "u" ? /* @__PURE__ */ new WeakMap() : new Ms(), Ds = (
  /** @class */
  /* @__PURE__ */ function() {
    function e(t) {
      if (!(this instanceof e))
        throw new TypeError("Cannot call a class as a function.");
      if (!arguments.length)
        throw new TypeError("1 argument required, but only 0 present.");
      var n = lf.getInstance(), o = new mf(t, n, this);
      Ns.set(this, o);
    }
    return e;
  }()
);
[
  "observe",
  "unobserve",
  "disconnect"
].forEach(function(e) {
  Ds.prototype[e] = function() {
    var t;
    return (t = Ns.get(this))[e].apply(t, arguments);
  };
});
var bf = function() {
  return typeof So.ResizeObserver < "u" ? So.ResizeObserver : Ds;
}();
const yf = (e) => e != null && e !== "", At = (e, t) => {
  const n = f({}, e);
  return Object.keys(t).forEach((o) => {
    const r = n[o];
    if (r)
      r.type || r.default ? r.default = t[o] : r.def ? r.def(t[o]) : n[o] = {
        type: r,
        default: t[o]
      };
    else
      throw new Error(`not have ${o} prop`);
  }), n;
}, Cf = (e) => {
  const t = Object.keys(e), n = {}, o = {}, r = {};
  for (let i = 0, a = t.length; i < a; i++) {
    const l = t[i];
    Xd(l) ? (n[l[2].toLowerCase() + l.slice(3)] = e[l], o[l] = e[l]) : r[l] = e[l];
  }
  return {
    onEvents: o,
    events: n,
    extraAttrs: r
  };
}, xf = function() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  const n = {}, o = /;(?![^(]*\))/g, r = /:(.+)/;
  return typeof e == "object" ? e : (e.split(o).forEach(function(i) {
    if (i) {
      const a = i.split(r);
      if (a.length > 1) {
        const l = t ? Es(a[0].trim()) : a[0].trim();
        n[l] = a[1].trim();
      }
    }
  }), n);
}, $o = (e, t) => e[t] !== void 0, Sf = Symbol("skipFlatten"), Re = function() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  const n = Array.isArray(e) ? e : [e], o = [];
  return n.forEach((r) => {
    Array.isArray(r) ? o.push(...Re(r, t)) : r && r.type === Ue ? r.key === Sf ? o.push(r) : o.push(...Re(r.children, t)) : r && Gn(r) ? t && !Hs(r) ? o.push(r) : t || o.push(r) : yf(r) && o.push(r);
  }), o;
}, Rs = function(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "default", n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  if (Gn(e))
    return e.type === Ue ? t === "default" ? Re(e.children) : [] : e.children && e.children[t] ? Re(e.children[t](n)) : [];
  {
    const o = e.$slots[t] && e.$slots[t](n);
    return Re(o);
  }
}, Ct = (e) => {
  var t;
  let n = ((t = e == null ? void 0 : e.vnode) === null || t === void 0 ? void 0 : t.el) || e && (e.$el || e);
  for (; n && !n.tagName; )
    n = n.nextSibling;
  return n;
}, wf = (e) => {
  const t = {};
  if (e.$ && e.$.vnode) {
    const n = e.$.vnode.props || {};
    Object.keys(e.$props).forEach((o) => {
      const r = e.$props[o], i = qd(o);
      (r !== void 0 || i in n) && (t[o] = r);
    });
  } else if (Gn(e) && typeof e.type == "object") {
    const n = e.props || {}, o = {};
    Object.keys(n).forEach((i) => {
      o[Es(i)] = n[i];
    });
    const r = e.type.props || {};
    Object.keys(r).forEach((i) => {
      const a = Zd(r, o, i, o[i]);
      (a !== void 0 || i in o) && (t[i] = a);
    });
  }
  return t;
}, $f = function(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "default", n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : e, o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !0, r;
  if (e.$) {
    const i = e[t];
    if (i !== void 0)
      return typeof i == "function" && o ? i(n) : i;
    r = e.$slots[t], r = o && r ? r(n) : r;
  } else if (Gn(e)) {
    const i = e.props && e.props[t];
    if (i !== void 0 && e.props !== null)
      return typeof i == "function" && o ? i(n) : i;
    e.type === Ue ? r = e.children : e.children && e.children[t] && (r = e.children[t], r = o && r ? r(n) : r);
  }
  return Array.isArray(r) && (r = Re(r), r = r.length === 1 ? r[0] : r, r = r.length === 0 ? void 0 : r), r;
};
function ma() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0, n = {};
  return e.$ ? n = f(f({}, n), e.$attrs) : n = f(f({}, n), e.props), Cf(n)[t ? "onEvents" : "events"];
}
function Of(e, t) {
  let o = ((Gn(e) ? e.props : e.$attrs) || {}).style || {};
  return typeof o == "string" && (o = xf(o, t)), o;
}
function Pf(e) {
  return e.length === 1 && e[0].type === Ue;
}
function Hs(e) {
  return e && (e.type === _d || e.type === Ue && e.children.length === 0 || e.type === $s && e.children.trim() === "");
}
function Ot() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
  const t = [];
  return e.forEach((n) => {
    Array.isArray(n) ? t.push(...n) : (n == null ? void 0 : n.type) === Ue ? t.push(...Ot(n.children)) : t.push(n);
  }), t.filter((n) => !Hs(n));
}
function Bs(e) {
  return Array.isArray(e) && e.length === 1 && (e = e[0]), e && e.__v_isVNode && typeof e.type != "symbol";
}
function po(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "default";
  var o, r;
  return (o = t[n]) !== null && o !== void 0 ? o : (r = e[n]) === null || r === void 0 ? void 0 : r.call(e);
}
let js = (e) => setTimeout(e, 16), ks = (e) => clearTimeout(e);
typeof window < "u" && "requestAnimationFrame" in window && (js = (e) => window.requestAnimationFrame(e), ks = (e) => window.cancelAnimationFrame(e));
let ba = 0;
const Pi = /* @__PURE__ */ new Map();
function zs(e) {
  Pi.delete(e);
}
function ce(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  ba += 1;
  const n = ba;
  function o(r) {
    if (r === 0)
      zs(n), e();
    else {
      const i = js(() => {
        o(r - 1);
      });
      Pi.set(n, i);
    }
  }
  return o(t), n;
}
ce.cancel = (e) => {
  const t = Pi.get(e);
  return zs(t), ks(t);
};
const Oo = function() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return t;
}, It = (e) => {
  const t = e;
  return t.install = function(n) {
    n.component(t.displayName || t.name, e);
  }, e;
};
function ya() {
  return {
    type: [Function, Array]
  };
}
function te(e) {
  return {
    type: Object,
    default: e
  };
}
function re(e) {
  return {
    type: Boolean,
    default: e
  };
}
function he(e) {
  return {
    type: Function,
    default: e
  };
}
function Mn(e, t) {
  const n = {
    validator: () => !0,
    default: e
  };
  return n;
}
function Vr(e) {
  return {
    type: Array,
    default: e
  };
}
function Gt(e) {
  return {
    type: String,
    default: e
  };
}
function Oe(e, t) {
  return e ? {
    type: e,
    default: t
  } : Mn(t);
}
let Ze = !1;
try {
  const e = Object.defineProperty({}, "passive", {
    get() {
      Ze = !0;
    }
  });
  window.addEventListener("testPassive", null, e), window.removeEventListener("testPassive", null, e);
} catch {
}
function Ve(e, t, n, o) {
  if (e && e.addEventListener) {
    let r = o;
    r === void 0 && Ze && (t === "touchstart" || t === "touchmove" || t === "wheel") && (r = {
      passive: !1
    }), e.addEventListener(t, n, r);
  }
  return {
    remove: () => {
      e && e.removeEventListener && e.removeEventListener(t, n);
    }
  };
}
const _i = "anticon", _f = Symbol("GlobalFormContextKey"), Tf = (e) => {
  be(_f, e);
}, Ef = () => ({
  iconPrefixCls: String,
  getTargetContainer: {
    type: Function
  },
  getPopupContainer: {
    type: Function
  },
  prefixCls: String,
  getPrefixCls: {
    type: Function
  },
  renderEmpty: {
    type: Function
  },
  transformCellText: {
    type: Function
  },
  csp: te(),
  input: te(),
  autoInsertSpaceInButton: {
    type: Boolean,
    default: void 0
  },
  locale: te(),
  pageHeader: te(),
  componentSize: {
    type: String
  },
  componentDisabled: {
    type: Boolean,
    default: void 0
  },
  direction: {
    type: String,
    default: "ltr"
  },
  space: te(),
  virtual: {
    type: Boolean,
    default: void 0
  },
  dropdownMatchSelectWidth: {
    type: [Number, Boolean],
    default: !0
  },
  form: te(),
  pagination: te(),
  theme: te(),
  select: te(),
  wave: te()
}), Ti = Symbol("configProvider"), Ls = {
  getPrefixCls: (e, t) => t || (e ? `ant-${e}` : "ant"),
  iconPrefixCls: _(() => _i),
  getPopupContainer: _(() => () => document.body),
  direction: _(() => "ltr")
}, Ei = () => xe(Ti, Ls), Mf = (e) => be(Ti, e), Fs = Symbol("DisabledContextKey"), zo = () => xe(Fs, ne(void 0)), Af = (e) => {
  const t = zo();
  return be(Fs, _(() => {
    var n;
    return (n = e.value) !== null && n !== void 0 ? n : t.value;
  })), e;
}, If = {
  // Options.jsx
  items_per_page: "/ page",
  jump_to: "Go to",
  jump_to_confirm: "confirm",
  page: "",
  // Pagination.jsx
  prev_page: "Previous Page",
  next_page: "Next Page",
  prev_5: "Previous 5 Pages",
  next_5: "Next 5 Pages",
  prev_3: "Previous 3 Pages",
  next_3: "Next 3 Pages"
}, Nf = {
  locale: "en_US",
  today: "Today",
  now: "Now",
  backToToday: "Back to today",
  ok: "Ok",
  clear: "Clear",
  month: "Month",
  year: "Year",
  timeSelect: "select time",
  dateSelect: "select date",
  weekSelect: "Choose a week",
  monthSelect: "Choose a month",
  yearSelect: "Choose a year",
  decadeSelect: "Choose a decade",
  yearFormat: "YYYY",
  dateFormat: "M/D/YYYY",
  dayFormat: "D",
  dateTimeFormat: "M/D/YYYY HH:mm:ss",
  monthBeforeYear: !0,
  previousMonth: "Previous month (PageUp)",
  nextMonth: "Next month (PageDown)",
  previousYear: "Last year (Control + left)",
  nextYear: "Next year (Control + right)",
  previousDecade: "Last decade",
  nextDecade: "Next decade",
  previousCentury: "Last century",
  nextCentury: "Next century"
}, Vs = {
  placeholder: "Select time",
  rangePlaceholder: ["Start time", "End time"]
}, Ca = {
  lang: f({
    placeholder: "Select date",
    yearPlaceholder: "Select year",
    quarterPlaceholder: "Select quarter",
    monthPlaceholder: "Select month",
    weekPlaceholder: "Select week",
    rangePlaceholder: ["Start date", "End date"],
    rangeYearPlaceholder: ["Start year", "End year"],
    rangeQuarterPlaceholder: ["Start quarter", "End quarter"],
    rangeMonthPlaceholder: ["Start month", "End month"],
    rangeWeekPlaceholder: ["Start week", "End week"]
  }, Nf),
  timePickerLocale: f({}, Vs)
}, we = "${label} is not a valid ${type}", An = {
  locale: "en",
  Pagination: If,
  DatePicker: Ca,
  TimePicker: Vs,
  Calendar: Ca,
  global: {
    placeholder: "Please select"
  },
  Table: {
    filterTitle: "Filter menu",
    filterConfirm: "OK",
    filterReset: "Reset",
    filterEmptyText: "No filters",
    filterCheckall: "Select all items",
    filterSearchPlaceholder: "Search in filters",
    emptyText: "No data",
    selectAll: "Select current page",
    selectInvert: "Invert current page",
    selectNone: "Clear all data",
    selectionAll: "Select all data",
    sortTitle: "Sort",
    expand: "Expand row",
    collapse: "Collapse row",
    triggerDesc: "Click to sort descending",
    triggerAsc: "Click to sort ascending",
    cancelSort: "Click to cancel sorting"
  },
  Tour: {
    Next: "Next",
    Previous: "Previous",
    Finish: "Finish"
  },
  Modal: {
    okText: "OK",
    cancelText: "Cancel",
    justOkText: "OK"
  },
  Popconfirm: {
    okText: "OK",
    cancelText: "Cancel"
  },
  Transfer: {
    titles: ["", ""],
    searchPlaceholder: "Search here",
    itemUnit: "item",
    itemsUnit: "items",
    remove: "Remove",
    selectCurrent: "Select current page",
    removeCurrent: "Remove current page",
    selectAll: "Select all data",
    removeAll: "Remove all data",
    selectInvert: "Invert current page"
  },
  Upload: {
    uploading: "Uploading...",
    removeFile: "Remove file",
    uploadError: "Upload error",
    previewFile: "Preview file",
    downloadFile: "Download file"
  },
  Empty: {
    description: "No data"
  },
  Icon: {
    icon: "icon"
  },
  Text: {
    edit: "Edit",
    copy: "Copy",
    copied: "Copied",
    expand: "Expand"
  },
  PageHeader: {
    back: "Back"
  },
  Form: {
    optional: "(optional)",
    defaultValidateMessages: {
      default: "Field validation error for ${label}",
      required: "Please enter ${label}",
      enum: "${label} must be one of [${enum}]",
      whitespace: "${label} cannot be a blank character",
      date: {
        format: "${label} date format is invalid",
        parse: "${label} cannot be converted to a date",
        invalid: "${label} is an invalid date"
      },
      types: {
        string: we,
        method: we,
        array: we,
        object: we,
        number: we,
        date: we,
        boolean: we,
        integer: we,
        float: we,
        regexp: we,
        email: we,
        url: we,
        hex: we
      },
      string: {
        len: "${label} must be ${len} characters",
        min: "${label} must be at least ${min} characters",
        max: "${label} must be up to ${max} characters",
        range: "${label} must be between ${min}-${max} characters"
      },
      number: {
        len: "${label} must be equal to ${len}",
        min: "${label} must be minimum ${min}",
        max: "${label} must be maximum ${max}",
        range: "${label} must be between ${min}-${max}"
      },
      array: {
        len: "Must be ${len} ${label}",
        min: "At least ${min} ${label}",
        max: "At most ${max} ${label}",
        range: "The amount of ${label} must be between ${min}-${max}"
      },
      pattern: {
        mismatch: "${label} does not match the pattern ${pattern}"
      }
    }
  },
  Image: {
    preview: "Preview"
  },
  QRCode: {
    expired: "QR code expired",
    refresh: "Refresh",
    scanned: "Scanned"
  }
}, Ws = F({
  compatConfig: {
    MODE: 3
  },
  name: "LocaleReceiver",
  props: {
    componentName: String,
    defaultLocale: {
      type: [Object, Function]
    },
    children: {
      type: Function
    }
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const o = xe("localeData", {}), r = _(() => {
      const {
        componentName: a = "global",
        defaultLocale: l
      } = e, s = l || An[a || "global"], {
        antLocale: c
      } = o, u = a && c ? c[a] : {};
      return f(f({}, typeof s == "function" ? s() : s), u || {});
    }), i = _(() => {
      const {
        antLocale: a
      } = o, l = a && a.locale;
      return a && a.exist && !l ? An.locale : l;
    });
    return () => {
      const a = e.children || n.default, {
        antLocale: l
      } = o;
      return a == null ? void 0 : a(r.value, i.value, l);
    };
  }
});
function Mi(e) {
  for (var t = 0, n, o = 0, r = e.length; r >= 4; ++o, r -= 4)
    n = e.charCodeAt(o) & 255 | (e.charCodeAt(++o) & 255) << 8 | (e.charCodeAt(++o) & 255) << 16 | (e.charCodeAt(++o) & 255) << 24, n = /* Math.imul(k, m): */
    (n & 65535) * 1540483477 + ((n >>> 16) * 59797 << 16), n ^= /* k >>> r: */
    n >>> 24, t = /* Math.imul(k, m): */
    (n & 65535) * 1540483477 + ((n >>> 16) * 59797 << 16) ^ /* Math.imul(h, m): */
    (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16);
  switch (r) {
    case 3:
      t ^= (e.charCodeAt(o + 2) & 255) << 16;
    case 2:
      t ^= (e.charCodeAt(o + 1) & 255) << 8;
    case 1:
      t ^= e.charCodeAt(o) & 255, t = /* Math.imul(h, m): */
      (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16);
  }
  return t ^= t >>> 13, t = /* Math.imul(h, m): */
  (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16), ((t ^ t >>> 15) >>> 0).toString(36);
}
const xa = "%";
class Df {
  constructor(t) {
    this.cache = /* @__PURE__ */ new Map(), this.instanceId = t;
  }
  get(t) {
    return this.cache.get(Array.isArray(t) ? t.join(xa) : t) || null;
  }
  update(t, n) {
    const o = Array.isArray(t) ? t.join(xa) : t, r = this.cache.get(o), i = n(r);
    i === null ? this.cache.delete(o) : this.cache.set(o, i);
  }
}
const Us = "data-token-hash", St = "data-css-hash", Rf = "data-cache-path", zt = "__cssinjs_instance__";
function In() {
  const e = Math.random().toString(12).slice(2);
  if (typeof document < "u" && document.head && document.body) {
    const t = document.body.querySelectorAll(`style[${St}]`) || [], {
      firstChild: n
    } = document.head;
    Array.from(t).forEach((r) => {
      r[zt] = r[zt] || e, r[zt] === e && document.head.insertBefore(r, n);
    });
    const o = {};
    Array.from(document.querySelectorAll(`style[${St}]`)).forEach((r) => {
      var i;
      const a = r.getAttribute(St);
      o[a] ? r[zt] === e && ((i = r.parentNode) === null || i === void 0 || i.removeChild(r)) : o[a] = !0;
    });
  }
  return new Df(e);
}
const Gs = Symbol("StyleContextKey"), Hf = () => {
  var e, t, n;
  const o = Xn();
  let r;
  if (o && o.appContext) {
    const i = (n = (t = (e = o.appContext) === null || e === void 0 ? void 0 : e.config) === null || t === void 0 ? void 0 : t.globalProperties) === null || n === void 0 ? void 0 : n.__ANTDV_CSSINJS_CACHE__;
    i ? r = i : (r = In(), o.appContext.config.globalProperties && (o.appContext.config.globalProperties.__ANTDV_CSSINJS_CACHE__ = r));
  } else
    r = In();
  return r;
}, Xs = {
  cache: In(),
  defaultCache: !0,
  hashPriority: "low"
}, Lo = () => {
  const e = Hf();
  return xe(Gs, z(f(f({}, Xs), {
    cache: e
  })));
}, Bf = (e) => {
  const t = Lo(), n = z(f(f({}, Xs), {
    cache: In()
  }));
  return J([() => Le(e), t], () => {
    const o = f({}, t.value), r = Le(e);
    Object.keys(r).forEach((a) => {
      const l = r[a];
      r[a] !== void 0 && (o[a] = l);
    });
    const {
      cache: i
    } = r;
    o.cache = o.cache || In(), o.defaultCache = !i && t.value.defaultCache, n.value = o;
  }, {
    immediate: !0
  }), be(Gs, n), n;
}, jf = () => ({
  autoClear: re(),
  /** @private Test only. Not work in production. */
  mock: Gt(),
  /**
   * Only set when you need ssr to extract style on you own.
   * If not provided, it will auto create <style /> on the end of Provider in server side.
   */
  cache: te(),
  /** Tell children that this context is default generated context */
  defaultCache: re(),
  /** Use `:where` selector to reduce hashId css selector priority */
  hashPriority: Gt(),
  /** Tell cssinjs where to inject style in */
  container: Oe(),
  /** Component wil render inline  `<style />` for fallback in SSR. Not recommend. */
  ssrInline: re(),
  /** Transform css before inject in document. Please note that `transformers` do not support dynamic update */
  transformers: Vr(),
  /**
   * Linters to lint css before inject in document.
   * Styles will be linted after transforming.
   * Please note that `linters` do not support dynamic update.
   */
  linters: Vr()
});
It(F({
  name: "AStyleProvider",
  inheritAttrs: !1,
  props: jf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Bf(e), () => {
      var o;
      return (o = n.default) === null || o === void 0 ? void 0 : o.call(n);
    };
  }
}));
function kf() {
  return !1;
}
let Wr = !1;
function zf() {
  return Wr;
}
const Lf = process.env.NODE_ENV === "production" ? kf : zf;
if (process.env.NODE_ENV !== "production" && typeof module < "u" && module && module.hot && typeof window < "u") {
  const e = window;
  if (typeof e.webpackHotUpdate == "function") {
    const t = e.webpackHotUpdate;
    e.webpackHotUpdate = function() {
      return Wr = !0, setTimeout(() => {
        Wr = !1;
      }, 0), t(...arguments);
    };
  }
}
function Ks(e, t, n, o) {
  const r = Lo(), i = z(""), a = z();
  ct(() => {
    i.value = [e, ...t.value].join("%");
  });
  const l = Lf(), s = (c) => {
    r.value.cache.update(c, (u) => {
      const [d = 0, p] = u || [];
      return d - 1 === 0 ? (o == null || o(p, !1), null) : [d - 1, p];
    });
  };
  return J(i, (c, u) => {
    u && s(u), r.value.cache.update(c, (d) => {
      const [p = 0, h] = d || [];
      let v = h;
      process.env.NODE_ENV !== "production" && h && l && (o == null || o(v, l), v = null);
      const y = v || n();
      return [p + 1, y];
    }), a.value = r.value.cache.get(i.value)[1];
  }, {
    immediate: !0
  }), Ie(() => {
    s(i.value);
  }), a;
}
function Ge() {
  return !!(typeof window < "u" && window.document && window.document.createElement);
}
function vt(e, t) {
  return e && e.contains ? e.contains(t) : !1;
}
const Sa = "data-vc-order", Ff = "vc-util-key", Ur = /* @__PURE__ */ new Map();
function Ys() {
  let {
    mark: e
  } = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  return e ? e.startsWith("data-") ? e : `data-${e}` : Ff;
}
function Fo(e) {
  return e.attachTo ? e.attachTo : document.querySelector("head") || document.body;
}
function Vf(e) {
  return e === "queue" ? "prependQueue" : e ? "prepend" : "append";
}
function qs(e) {
  return Array.from((Ur.get(e) || e).children).filter((t) => t.tagName === "STYLE");
}
function Qs(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (!Ge())
    return null;
  const {
    csp: n,
    prepend: o
  } = t, r = document.createElement("style");
  r.setAttribute(Sa, Vf(o)), n != null && n.nonce && (r.nonce = n == null ? void 0 : n.nonce), r.innerHTML = e;
  const i = Fo(t), {
    firstChild: a
  } = i;
  if (o) {
    if (o === "queue") {
      const l = qs(i).filter((s) => ["prepend", "prependQueue"].includes(s.getAttribute(Sa)));
      if (l.length)
        return i.insertBefore(r, l[l.length - 1].nextSibling), r;
    }
    i.insertBefore(r, a);
  } else
    i.appendChild(r);
  return r;
}
function Zs(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const n = Fo(t);
  return qs(n).find((o) => o.getAttribute(Ys(t)) === e);
}
function Po(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const n = Zs(e, t);
  n && Fo(t).removeChild(n);
}
function Wf(e, t) {
  const n = Ur.get(e);
  if (!n || !vt(document, n)) {
    const o = Qs("", t), {
      parentNode: r
    } = o;
    Ur.set(e, r), e.removeChild(o);
  }
}
function Nn(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  var o, r, i;
  const a = Fo(n);
  Wf(a, n);
  const l = Zs(t, n);
  if (l)
    return !((o = n.csp) === null || o === void 0) && o.nonce && l.nonce !== ((r = n.csp) === null || r === void 0 ? void 0 : r.nonce) && (l.nonce = (i = n.csp) === null || i === void 0 ? void 0 : i.nonce), l.innerHTML !== e && (l.innerHTML = e), l;
  const s = Qs(e, n);
  return s.setAttribute(Ys(n), t), s;
}
function Uf(e, t) {
  if (e.length !== t.length)
    return !1;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t[n])
      return !1;
  return !0;
}
class Xt {
  constructor() {
    this.cache = /* @__PURE__ */ new Map(), this.keys = [], this.cacheCallTimes = 0;
  }
  size() {
    return this.keys.length;
  }
  internalGet(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = {
      map: this.cache
    };
    return t.forEach((r) => {
      var i;
      o ? o = (i = o == null ? void 0 : o.map) === null || i === void 0 ? void 0 : i.get(r) : o = void 0;
    }), o != null && o.value && n && (o.value[1] = this.cacheCallTimes++), o == null ? void 0 : o.value;
  }
  get(t) {
    var n;
    return (n = this.internalGet(t, !0)) === null || n === void 0 ? void 0 : n[0];
  }
  has(t) {
    return !!this.internalGet(t);
  }
  set(t, n) {
    if (!this.has(t)) {
      if (this.size() + 1 > Xt.MAX_CACHE_SIZE + Xt.MAX_CACHE_OFFSET) {
        const [r] = this.keys.reduce((i, a) => {
          const [, l] = i;
          return this.internalGet(a)[1] < l ? [a, this.internalGet(a)[1]] : i;
        }, [this.keys[0], this.cacheCallTimes]);
        this.delete(r);
      }
      this.keys.push(t);
    }
    let o = this.cache;
    t.forEach((r, i) => {
      if (i === t.length - 1)
        o.set(r, {
          value: [n, this.cacheCallTimes++]
        });
      else {
        const a = o.get(r);
        a ? a.map || (a.map = /* @__PURE__ */ new Map()) : o.set(r, {
          map: /* @__PURE__ */ new Map()
        }), o = o.get(r).map;
      }
    });
  }
  deleteByPath(t, n) {
    var o;
    const r = t.get(n[0]);
    if (n.length === 1)
      return r.map ? t.set(n[0], {
        map: r.map
      }) : t.delete(n[0]), (o = r.value) === null || o === void 0 ? void 0 : o[0];
    const i = this.deleteByPath(r.map, n.slice(1));
    return (!r.map || r.map.size === 0) && !r.value && t.delete(n[0]), i;
  }
  delete(t) {
    if (this.has(t))
      return this.keys = this.keys.filter((n) => !Uf(n, t)), this.deleteByPath(this.cache, t);
  }
}
Xt.MAX_CACHE_SIZE = 20;
Xt.MAX_CACHE_OFFSET = 5;
let Gr = {};
function Js(e, t) {
  process.env.NODE_ENV !== "production" && !e && console !== void 0 && console.error(`Warning: ${t}`);
}
function Gf() {
  Gr = {};
}
function Xf(e, t, n) {
  !t && !Gr[n] && (e(!1, n), Gr[n] = !0);
}
function Ai(e, t) {
  Xf(Js, e, t);
}
function Kf() {
}
let nt = Kf;
process.env.NODE_ENV !== "production" && (nt = (e, t, n) => {
  Ai(e, `[ant-design-vue: ${t}] ${n}`), process.env.NODE_ENV === "test" && Gf();
});
let wa = 0;
class ec {
  constructor(t) {
    this.derivatives = Array.isArray(t) ? t : [t], this.id = wa, t.length === 0 && nt(t.length > 0, "[Ant Design Vue CSS-in-JS] Theme should have at least one derivative function."), wa += 1;
  }
  getDerivativeToken(t) {
    return this.derivatives.reduce((n, o) => o(t, n), void 0);
  }
}
const fr = new Xt();
function tc(e) {
  const t = Array.isArray(e) ? e : [e];
  return fr.has(t) || fr.set(t, new ec(t)), fr.get(t);
}
const $a = /* @__PURE__ */ new WeakMap();
function _o(e) {
  let t = $a.get(e) || "";
  return t || (Object.keys(e).forEach((n) => {
    const o = e[n];
    t += n, o instanceof ec ? t += o.id : o && typeof o == "object" ? t += _o(o) : t += o;
  }), $a.set(e, t)), t;
}
function Yf(e, t) {
  return Mi(`${t}_${_o(e)}`);
}
const xn = `random-${Date.now()}-${Math.random()}`.replace(/\./g, ""), nc = "_bAmBoO_";
function qf(e, t, n) {
  var o, r;
  if (Ge()) {
    Nn(e, xn);
    const i = document.createElement("div");
    i.style.position = "fixed", i.style.left = "0", i.style.top = "0", t == null || t(i), document.body.appendChild(i), process.env.NODE_ENV !== "production" && (i.innerHTML = "Test", i.style.zIndex = "9999999");
    const a = n ? n(i) : (o = getComputedStyle(i).content) === null || o === void 0 ? void 0 : o.includes(nc);
    return (r = i.parentNode) === null || r === void 0 || r.removeChild(i), Po(xn), a;
  }
  return !1;
}
let pr;
function Qf() {
  return pr === void 0 && (pr = qf(`@layer ${xn} { .${xn} { content: "${nc}"!important; } }`, (e) => {
    e.className = xn;
  })), pr;
}
const Oa = {}, Zf = process.env.NODE_ENV === "production", Jf = process.env.NODE_ENV === "prerender", ep = !Zf && !Jf ? "css-dev-only-do-not-override" : "css", mt = /* @__PURE__ */ new Map();
function tp(e) {
  mt.set(e, (mt.get(e) || 0) + 1);
}
function np(e, t) {
  typeof document < "u" && document.querySelectorAll(`style[${Us}="${e}"]`).forEach((o) => {
    var r;
    o[zt] === t && ((r = o.parentNode) === null || r === void 0 || r.removeChild(o));
  });
}
const op = 0;
function rp(e, t) {
  mt.set(e, (mt.get(e) || 0) - 1);
  const n = Array.from(mt.keys()), o = n.filter((r) => (mt.get(r) || 0) <= 0);
  n.length - o.length > op && o.forEach((r) => {
    np(r, t), mt.delete(r);
  });
}
const ip = (e, t, n, o) => {
  const r = n.getDerivativeToken(e);
  let i = f(f({}, r), t);
  return o && (i = o(i)), i;
};
function ap(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : ne({});
  const o = Lo(), r = _(() => f({}, ...t.value)), i = _(() => _o(r.value)), a = _(() => _o(n.value.override || Oa));
  return Ks("token", _(() => [n.value.salt || "", e.value.id, i.value, a.value]), () => {
    const {
      salt: s = "",
      override: c = Oa,
      formatToken: u,
      getComputedToken: d
    } = n.value, p = d ? d(r.value, c, e.value) : ip(r.value, c, e.value, u), h = Yf(p, s);
    p._tokenKey = h, tp(h);
    const v = `${ep}-${Mi(h)}`;
    return p._hashId = v, [p, v];
  }, (s) => {
    var c;
    rp(s[0]._tokenKey, (c = o.value) === null || c === void 0 ? void 0 : c.cache.instanceId);
  });
}
var lp = {
  animationIterationCount: 1,
  aspectRatio: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  // SVG-related properties
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
}, oc = "comm", rc = "rule", ic = "decl", sp = "@import", cp = "@keyframes", up = "@layer", ac = Math.abs, Ii = String.fromCharCode;
function lc(e) {
  return e.trim();
}
function ho(e, t, n) {
  return e.replace(t, n);
}
function dp(e, t, n) {
  return e.indexOf(t, n);
}
function Dn(e, t) {
  return e.charCodeAt(t) | 0;
}
function Kt(e, t, n) {
  return e.slice(t, n);
}
function Fe(e) {
  return e.length;
}
function fp(e) {
  return e.length;
}
function Jn(e, t) {
  return t.push(e), e;
}
var Vo = 1, Yt = 1, sc = 0, Ae = 0, ie = 0, nn = "";
function Ni(e, t, n, o, r, i, a, l) {
  return { value: e, root: t, parent: n, type: o, props: r, children: i, line: Vo, column: Yt, length: a, return: "", siblings: l };
}
function pp() {
  return ie;
}
function hp() {
  return ie = Ae > 0 ? Dn(nn, --Ae) : 0, Yt--, ie === 10 && (Yt = 1, Vo--), ie;
}
function He() {
  return ie = Ae < sc ? Dn(nn, Ae++) : 0, Yt++, ie === 10 && (Yt = 1, Vo++), ie;
}
function at() {
  return Dn(nn, Ae);
}
function go() {
  return Ae;
}
function Wo(e, t) {
  return Kt(nn, e, t);
}
function Rn(e) {
  switch (e) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4;
    case 58:
      return 3;
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function gp(e) {
  return Vo = Yt = 1, sc = Fe(nn = e), Ae = 0, [];
}
function vp(e) {
  return nn = "", e;
}
function hr(e) {
  return lc(Wo(Ae - 1, Xr(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function mp(e) {
  for (; (ie = at()) && ie < 33; )
    He();
  return Rn(e) > 2 || Rn(ie) > 3 ? "" : " ";
}
function bp(e, t) {
  for (; --t && He() && !(ie < 48 || ie > 102 || ie > 57 && ie < 65 || ie > 70 && ie < 97); )
    ;
  return Wo(e, go() + (t < 6 && at() == 32 && He() == 32));
}
function Xr(e) {
  for (; He(); )
    switch (ie) {
      case e:
        return Ae;
      case 34:
      case 39:
        e !== 34 && e !== 39 && Xr(ie);
        break;
      case 40:
        e === 41 && Xr(e);
        break;
      case 92:
        He();
        break;
    }
  return Ae;
}
function yp(e, t) {
  for (; He() && e + ie !== 57; )
    if (e + ie === 84 && at() === 47)
      break;
  return "/*" + Wo(t, Ae - 1) + "*" + Ii(e === 47 ? e : He());
}
function Cp(e) {
  for (; !Rn(at()); )
    He();
  return Wo(e, Ae);
}
function xp(e) {
  return vp(vo("", null, null, null, [""], e = gp(e), 0, [0], e));
}
function vo(e, t, n, o, r, i, a, l, s) {
  for (var c = 0, u = 0, d = a, p = 0, h = 0, v = 0, y = 1, x = 1, m = 1, C = 0, w = "", O = r, $ = i, P = o, b = w; x; )
    switch (v = C, C = He()) {
      case 40:
        if (v != 108 && Dn(b, d - 1) == 58) {
          dp(b += ho(hr(C), "&", "&\f"), "&\f", ac(c ? l[c - 1] : 0)) != -1 && (m = -1);
          break;
        }
      case 34:
      case 39:
      case 91:
        b += hr(C);
        break;
      case 9:
      case 10:
      case 13:
      case 32:
        b += mp(v);
        break;
      case 92:
        b += bp(go() - 1, 7);
        continue;
      case 47:
        switch (at()) {
          case 42:
          case 47:
            Jn(Sp(yp(He(), go()), t, n, s), s), (Rn(v || 1) == 5 || Rn(at() || 1) == 5) && Fe(b) && Kt(b, -1, void 0) !== " " && (b += " ");
            break;
          default:
            b += "/";
        }
        break;
      case 123 * y:
        l[c++] = Fe(b) * m;
      case 125 * y:
      case 59:
      case 0:
        switch (C) {
          case 0:
          case 125:
            x = 0;
          case 59 + u:
            m == -1 && (b = ho(b, /\f/g, "")), h > 0 && (Fe(b) - d || y === 0 && v === 47) && Jn(h > 32 ? _a(b + ";", o, n, d - 1, s) : _a(ho(b, " ", "") + ";", o, n, d - 2, s), s);
            break;
          case 59:
            b += ";";
          default:
            if (Jn(P = Pa(b, t, n, c, u, r, l, w, O = [], $ = [], d, i), i), C === 123)
              if (u === 0)
                vo(b, t, P, P, O, i, d, l, $);
              else
                switch (p === 99 && Dn(b, 3) === 110 ? 100 : p) {
                  case 100:
                  case 108:
                  case 109:
                  case 115:
                    vo(e, P, P, o && Jn(Pa(e, P, P, 0, 0, r, l, w, r, O = [], d, $), $), r, $, d, l, o ? O : $);
                    break;
                  default:
                    vo(b, P, P, P, [""], $, 0, l, $);
                }
        }
        c = u = h = 0, y = m = 1, w = b = "", d = a;
        break;
      case 58:
        d = 1 + Fe(b), h = v;
      default:
        if (y < 1) {
          if (C == 123)
            --y;
          else if (C == 125 && y++ == 0 && hp() == 125)
            continue;
        }
        switch (b += Ii(C), C * y) {
          case 38:
            m = u > 0 ? 1 : (b += "\f", -1);
            break;
          case 44:
            l[c++] = (Fe(b) - 1) * m, m = 1;
            break;
          case 64:
            at() === 45 && (b += hr(He())), p = at(), u = d = Fe(w = b += Cp(go())), C++;
            break;
          case 45:
            v === 45 && Fe(b) == 2 && (y = 0);
        }
    }
  return i;
}
function Pa(e, t, n, o, r, i, a, l, s, c, u, d) {
  for (var p = r - 1, h = r === 0 ? i : [""], v = fp(h), y = 0, x = 0, m = 0; y < o; ++y)
    for (var C = 0, w = Kt(e, p + 1, p = ac(x = a[y])), O = e; C < v; ++C)
      (O = lc(x > 0 ? h[C] + " " + w : ho(w, /&\f/g, h[C]))) && (s[m++] = O);
  return Ni(e, t, n, r === 0 ? rc : l, s, c, u, d);
}
function Sp(e, t, n, o) {
  return Ni(e, t, n, oc, Ii(pp()), Kt(e, 2, -2), 0, o);
}
function _a(e, t, n, o, r) {
  return Ni(e, t, n, ic, Kt(e, 0, o), Kt(e, o + 1, -1), o, r);
}
function Kr(e, t) {
  for (var n = "", o = 0; o < e.length; o++)
    n += t(e[o], o, e, t) || "";
  return n;
}
function wp(e, t, n, o) {
  switch (e.type) {
    case up:
      if (e.children.length) break;
    case sp:
    case ic:
      return e.return = e.return || e.value;
    case oc:
      return "";
    case cp:
      return e.return = e.value + "{" + Kr(e.children, o) + "}";
    case rc:
      if (!Fe(e.value = e.props.join(","))) return "";
  }
  return Fe(n = Kr(e.children, o)) ? e.return = e.value + "{" + n + "}" : "";
}
function cc(e, t) {
  const {
    path: n,
    parentSelectors: o
  } = t;
  Ai(!1, `[Ant Design Vue CSS-in-JS] ${n ? `Error in '${n}': ` : ""}${e}${o.length ? ` Selector info: ${o.join(" -> ")}` : ""}`);
}
const $p = (e, t, n) => {
  if (e === "content") {
    const o = /(attr|counters?|url|(((repeating-)?(linear|radial))|conic)-gradient)\(|(no-)?(open|close)-quote/;
    (typeof t != "string" || ["normal", "none", "initial", "inherit", "unset"].indexOf(t) === -1 && !o.test(t) && (t.charAt(0) !== t.charAt(t.length - 1) || t.charAt(0) !== '"' && t.charAt(0) !== "'")) && cc(`You seem to be using a value for 'content' without quotes, try replacing it with \`content: '"${t}"'\`.`, n);
  }
}, Op = (e, t, n) => {
  e === "animation" && n.hashId && t !== "none" && cc(`You seem to be using hashed animation '${t}', in which case 'animationName' with Keyframe as value is recommended.`, n);
}, Ta = "data-ant-cssinjs-cache-path", Pp = "_FILE_STYLE__";
let wt, uc = !0;
function _p() {
  var e;
  if (!wt && (wt = {}, Ge())) {
    const t = document.createElement("div");
    t.className = Ta, t.style.position = "fixed", t.style.visibility = "hidden", t.style.top = "-9999px", document.body.appendChild(t);
    let n = getComputedStyle(t).content || "";
    n = n.replace(/^"/, "").replace(/"$/, ""), n.split(";").forEach((r) => {
      const [i, a] = r.split(":");
      wt[i] = a;
    });
    const o = document.querySelector(`style[${Ta}]`);
    o && (uc = !1, (e = o.parentNode) === null || e === void 0 || e.removeChild(o)), document.body.removeChild(t);
  }
}
function Tp(e) {
  return _p(), !!wt[e];
}
function Ep(e) {
  const t = wt[e];
  let n = null;
  if (t && Ge())
    if (uc)
      n = Pp;
    else {
      const o = document.querySelector(`style[${St}="${wt[e]}"]`);
      o ? n = o.innerHTML : delete wt[e];
    }
  return [n, t];
}
const Ea = Ge(), dc = "_skip_check_", fc = "_multi_value_";
function Ma(e) {
  return Kr(xp(e), wp).replace(/\{%%%\:[^;];}/g, ";");
}
function Mp(e) {
  return typeof e == "object" && e && (dc in e || fc in e);
}
function Ap(e, t, n) {
  if (!t)
    return e;
  const o = `.${t}`, r = n === "low" ? `:where(${o})` : o;
  return e.split(",").map((a) => {
    var l;
    const s = a.trim().split(/\s+/);
    let c = s[0] || "";
    const u = ((l = c.match(/^\w+/)) === null || l === void 0 ? void 0 : l[0]) || "";
    return c = `${u}${r}${c.slice(u.length)}`, [c, ...s.slice(1)].join(" ");
  }).join(",");
}
const Yr = /* @__PURE__ */ new Set();
process.env.NODE_ENV;
const qr = function(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, {
    root: n,
    injectHash: o,
    parentSelectors: r
  } = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
    root: !0,
    parentSelectors: []
  };
  const {
    hashId: i,
    layer: a,
    path: l,
    hashPriority: s,
    transformers: c = [],
    linters: u = []
  } = t;
  let d = "", p = {};
  function h(x) {
    const m = x.getName(i);
    if (!p[m]) {
      const [C] = qr(x.style, t, {
        root: !1,
        parentSelectors: r
      });
      p[m] = `@keyframes ${x.getName(i)}${C}`;
    }
  }
  function v(x) {
    let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
    return x.forEach((C) => {
      Array.isArray(C) ? v(C, m) : C && m.push(C);
    }), m;
  }
  if (v(Array.isArray(e) ? e : [e]).forEach((x) => {
    const m = typeof x == "string" && !n ? {} : x;
    if (typeof m == "string")
      d += `${m}
`;
    else if (m._keyframe)
      h(m);
    else {
      const C = c.reduce((w, O) => {
        var $;
        return (($ = O == null ? void 0 : O.visit) === null || $ === void 0 ? void 0 : $.call(O, w)) || w;
      }, m);
      Object.keys(C).forEach((w) => {
        var O;
        const $ = C[w];
        if (typeof $ == "object" && $ && (w !== "animationName" || !$._keyframe) && !Mp($)) {
          let P = !1, b = w.trim(), T = !1;
          (n || o) && i ? b.startsWith("@") ? P = !0 : b = Ap(w, i, s) : n && !i && (b === "&" || b === "") && (b = "", T = !0);
          const [N, E] = qr($, t, {
            root: T,
            injectHash: P,
            parentSelectors: [...r, b]
          });
          p = f(f({}, p), E), d += `${b}${N}`;
        } else {
          let P = function(T, N) {
            process.env.NODE_ENV !== "production" && (typeof $ != "object" || !($ != null && $[dc])) && [$p, Op, ...u].forEach((V) => V(T, N, {
              path: l,
              hashId: i,
              parentSelectors: r
            }));
            const E = T.replace(/[A-Z]/g, (V) => `-${V.toLowerCase()}`);
            let R = N;
            !lp[T] && typeof R == "number" && R !== 0 && (R = `${R}px`), T === "animationName" && (N != null && N._keyframe) && (h(N), R = N.getName(i)), d += `${E}:${R};`;
          };
          const b = (O = $ == null ? void 0 : $.value) !== null && O !== void 0 ? O : $;
          typeof $ == "object" && ($ != null && $[fc]) && Array.isArray(b) ? b.forEach((T) => {
            P(w, T);
          }) : P(w, b);
        }
      });
    }
  }), !n)
    d = `{${d}}`;
  else if (a && Qf()) {
    const x = a.split(",");
    d = `@layer ${x[x.length - 1].trim()} {${d}}`, x.length > 1 && (d = `@layer ${a}{%%%:%}${d}`);
  }
  return [d, p];
};
function Ip(e, t) {
  return Mi(`${e.join("%")}${t}`);
}
function Qr(e, t) {
  const n = Lo(), o = _(() => e.value.token._tokenKey), r = _(() => [o.value, ...e.value.path]);
  let i = Ea;
  return process.env.NODE_ENV !== "production" && n.value.mock !== void 0 && (i = n.value.mock === "client"), Ks(
    "style",
    r,
    // Create cache if needed
    () => {
      const {
        path: a,
        hashId: l,
        layer: s,
        nonce: c,
        clientOnly: u,
        order: d = 0
      } = e.value, p = r.value.join("|");
      if (Tp(p)) {
        const [b, T] = Ep(p);
        if (b)
          return [b, o.value, T, {}, u, d];
      }
      const h = t(), {
        hashPriority: v,
        container: y,
        transformers: x,
        linters: m,
        cache: C
      } = n.value, [w, O] = qr(h, {
        hashId: l,
        hashPriority: v,
        layer: s,
        path: a.join("-"),
        transformers: x,
        linters: m
      }), $ = Ma(w), P = Ip(r.value, $);
      if (i) {
        const b = {
          mark: St,
          prepend: "queue",
          attachTo: y,
          priority: d
        }, T = typeof c == "function" ? c() : c;
        T && (b.csp = {
          nonce: T
        });
        const N = Nn($, P, b);
        N[zt] = C.instanceId, N.setAttribute(Us, o.value), process.env.NODE_ENV !== "production" && N.setAttribute(Rf, r.value.join("|")), Object.keys(O).forEach((E) => {
          Yr.has(E) || (Yr.add(E), Nn(Ma(O[E]), `_effect-${E}`, {
            mark: St,
            prepend: "queue",
            attachTo: y
          }));
        });
      }
      return [$, o.value, P, O, u, d];
    },
    // Remove cache if no need
    (a, l) => {
      let [, , s] = a;
      (l || n.value.autoClear) && Ea && Po(s, {
        mark: St
      });
    }
  ), (a) => a;
}
class le {
  constructor(t, n) {
    this._keyframe = !0, this.name = t, this.style = n;
  }
  getName() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
    return t ? `${t}-${this.name}` : this.name;
  }
}
const Np = "4.2.6", Hn = ["blue", "purple", "cyan", "green", "magenta", "pink", "red", "orange", "yellow", "volcano", "geekblue", "lime", "gold"];
function ue(e, t) {
  Dp(e) && (e = "100%");
  var n = Rp(e);
  return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), n && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : (t === 360 ? e = (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e = e % t / parseFloat(String(t)), e);
}
function eo(e) {
  return Math.min(1, Math.max(0, e));
}
function Dp(e) {
  return typeof e == "string" && e.indexOf(".") !== -1 && parseFloat(e) === 1;
}
function Rp(e) {
  return typeof e == "string" && e.indexOf("%") !== -1;
}
function pc(e) {
  return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function to(e) {
  return e <= 1 ? "".concat(Number(e) * 100, "%") : e;
}
function xt(e) {
  return e.length === 1 ? "0" + e : String(e);
}
function Hp(e, t, n) {
  return {
    r: ue(e, 255) * 255,
    g: ue(t, 255) * 255,
    b: ue(n, 255) * 255
  };
}
function Aa(e, t, n) {
  e = ue(e, 255), t = ue(t, 255), n = ue(n, 255);
  var o = Math.max(e, t, n), r = Math.min(e, t, n), i = 0, a = 0, l = (o + r) / 2;
  if (o === r)
    a = 0, i = 0;
  else {
    var s = o - r;
    switch (a = l > 0.5 ? s / (2 - o - r) : s / (o + r), o) {
      case e:
        i = (t - n) / s + (t < n ? 6 : 0);
        break;
      case t:
        i = (n - e) / s + 2;
        break;
      case n:
        i = (e - t) / s + 4;
        break;
    }
    i /= 6;
  }
  return { h: i, s: a, l };
}
function gr(e, t, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * (6 * n) : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function Bp(e, t, n) {
  var o, r, i;
  if (e = ue(e, 360), t = ue(t, 100), n = ue(n, 100), t === 0)
    r = n, i = n, o = n;
  else {
    var a = n < 0.5 ? n * (1 + t) : n + t - n * t, l = 2 * n - a;
    o = gr(l, a, e + 1 / 3), r = gr(l, a, e), i = gr(l, a, e - 1 / 3);
  }
  return { r: o * 255, g: r * 255, b: i * 255 };
}
function Zr(e, t, n) {
  e = ue(e, 255), t = ue(t, 255), n = ue(n, 255);
  var o = Math.max(e, t, n), r = Math.min(e, t, n), i = 0, a = o, l = o - r, s = o === 0 ? 0 : l / o;
  if (o === r)
    i = 0;
  else {
    switch (o) {
      case e:
        i = (t - n) / l + (t < n ? 6 : 0);
        break;
      case t:
        i = (n - e) / l + 2;
        break;
      case n:
        i = (e - t) / l + 4;
        break;
    }
    i /= 6;
  }
  return { h: i, s, v: a };
}
function jp(e, t, n) {
  e = ue(e, 360) * 6, t = ue(t, 100), n = ue(n, 100);
  var o = Math.floor(e), r = e - o, i = n * (1 - t), a = n * (1 - r * t), l = n * (1 - (1 - r) * t), s = o % 6, c = [n, a, i, i, l, n][s], u = [l, n, n, a, i, i][s], d = [i, i, l, n, n, a][s];
  return { r: c * 255, g: u * 255, b: d * 255 };
}
function Jr(e, t, n, o) {
  var r = [
    xt(Math.round(e).toString(16)),
    xt(Math.round(t).toString(16)),
    xt(Math.round(n).toString(16))
  ];
  return o && r[0].startsWith(r[0].charAt(1)) && r[1].startsWith(r[1].charAt(1)) && r[2].startsWith(r[2].charAt(1)) ? r[0].charAt(0) + r[1].charAt(0) + r[2].charAt(0) : r.join("");
}
function kp(e, t, n, o, r) {
  var i = [
    xt(Math.round(e).toString(16)),
    xt(Math.round(t).toString(16)),
    xt(Math.round(n).toString(16)),
    xt(zp(o))
  ];
  return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) && i[3].startsWith(i[3].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) + i[3].charAt(0) : i.join("");
}
function zp(e) {
  return Math.round(parseFloat(e) * 255).toString(16);
}
function Ia(e) {
  return $e(e) / 255;
}
function $e(e) {
  return parseInt(e, 16);
}
function Lp(e) {
  return {
    r: e >> 16,
    g: (e & 65280) >> 8,
    b: e & 255
  };
}
var ei = {
  aliceblue: "#f0f8ff",
  antiquewhite: "#faebd7",
  aqua: "#00ffff",
  aquamarine: "#7fffd4",
  azure: "#f0ffff",
  beige: "#f5f5dc",
  bisque: "#ffe4c4",
  black: "#000000",
  blanchedalmond: "#ffebcd",
  blue: "#0000ff",
  blueviolet: "#8a2be2",
  brown: "#a52a2a",
  burlywood: "#deb887",
  cadetblue: "#5f9ea0",
  chartreuse: "#7fff00",
  chocolate: "#d2691e",
  coral: "#ff7f50",
  cornflowerblue: "#6495ed",
  cornsilk: "#fff8dc",
  crimson: "#dc143c",
  cyan: "#00ffff",
  darkblue: "#00008b",
  darkcyan: "#008b8b",
  darkgoldenrod: "#b8860b",
  darkgray: "#a9a9a9",
  darkgreen: "#006400",
  darkgrey: "#a9a9a9",
  darkkhaki: "#bdb76b",
  darkmagenta: "#8b008b",
  darkolivegreen: "#556b2f",
  darkorange: "#ff8c00",
  darkorchid: "#9932cc",
  darkred: "#8b0000",
  darksalmon: "#e9967a",
  darkseagreen: "#8fbc8f",
  darkslateblue: "#483d8b",
  darkslategray: "#2f4f4f",
  darkslategrey: "#2f4f4f",
  darkturquoise: "#00ced1",
  darkviolet: "#9400d3",
  deeppink: "#ff1493",
  deepskyblue: "#00bfff",
  dimgray: "#696969",
  dimgrey: "#696969",
  dodgerblue: "#1e90ff",
  firebrick: "#b22222",
  floralwhite: "#fffaf0",
  forestgreen: "#228b22",
  fuchsia: "#ff00ff",
  gainsboro: "#dcdcdc",
  ghostwhite: "#f8f8ff",
  goldenrod: "#daa520",
  gold: "#ffd700",
  gray: "#808080",
  green: "#008000",
  greenyellow: "#adff2f",
  grey: "#808080",
  honeydew: "#f0fff0",
  hotpink: "#ff69b4",
  indianred: "#cd5c5c",
  indigo: "#4b0082",
  ivory: "#fffff0",
  khaki: "#f0e68c",
  lavenderblush: "#fff0f5",
  lavender: "#e6e6fa",
  lawngreen: "#7cfc00",
  lemonchiffon: "#fffacd",
  lightblue: "#add8e6",
  lightcoral: "#f08080",
  lightcyan: "#e0ffff",
  lightgoldenrodyellow: "#fafad2",
  lightgray: "#d3d3d3",
  lightgreen: "#90ee90",
  lightgrey: "#d3d3d3",
  lightpink: "#ffb6c1",
  lightsalmon: "#ffa07a",
  lightseagreen: "#20b2aa",
  lightskyblue: "#87cefa",
  lightslategray: "#778899",
  lightslategrey: "#778899",
  lightsteelblue: "#b0c4de",
  lightyellow: "#ffffe0",
  lime: "#00ff00",
  limegreen: "#32cd32",
  linen: "#faf0e6",
  magenta: "#ff00ff",
  maroon: "#800000",
  mediumaquamarine: "#66cdaa",
  mediumblue: "#0000cd",
  mediumorchid: "#ba55d3",
  mediumpurple: "#9370db",
  mediumseagreen: "#3cb371",
  mediumslateblue: "#7b68ee",
  mediumspringgreen: "#00fa9a",
  mediumturquoise: "#48d1cc",
  mediumvioletred: "#c71585",
  midnightblue: "#191970",
  mintcream: "#f5fffa",
  mistyrose: "#ffe4e1",
  moccasin: "#ffe4b5",
  navajowhite: "#ffdead",
  navy: "#000080",
  oldlace: "#fdf5e6",
  olive: "#808000",
  olivedrab: "#6b8e23",
  orange: "#ffa500",
  orangered: "#ff4500",
  orchid: "#da70d6",
  palegoldenrod: "#eee8aa",
  palegreen: "#98fb98",
  paleturquoise: "#afeeee",
  palevioletred: "#db7093",
  papayawhip: "#ffefd5",
  peachpuff: "#ffdab9",
  peru: "#cd853f",
  pink: "#ffc0cb",
  plum: "#dda0dd",
  powderblue: "#b0e0e6",
  purple: "#800080",
  rebeccapurple: "#663399",
  red: "#ff0000",
  rosybrown: "#bc8f8f",
  royalblue: "#4169e1",
  saddlebrown: "#8b4513",
  salmon: "#fa8072",
  sandybrown: "#f4a460",
  seagreen: "#2e8b57",
  seashell: "#fff5ee",
  sienna: "#a0522d",
  silver: "#c0c0c0",
  skyblue: "#87ceeb",
  slateblue: "#6a5acd",
  slategray: "#708090",
  slategrey: "#708090",
  snow: "#fffafa",
  springgreen: "#00ff7f",
  steelblue: "#4682b4",
  tan: "#d2b48c",
  teal: "#008080",
  thistle: "#d8bfd8",
  tomato: "#ff6347",
  turquoise: "#40e0d0",
  violet: "#ee82ee",
  wheat: "#f5deb3",
  white: "#ffffff",
  whitesmoke: "#f5f5f5",
  yellow: "#ffff00",
  yellowgreen: "#9acd32"
};
function jt(e) {
  var t = { r: 0, g: 0, b: 0 }, n = 1, o = null, r = null, i = null, a = !1, l = !1;
  return typeof e == "string" && (e = Wp(e)), typeof e == "object" && (Ye(e.r) && Ye(e.g) && Ye(e.b) ? (t = Hp(e.r, e.g, e.b), a = !0, l = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : Ye(e.h) && Ye(e.s) && Ye(e.v) ? (o = to(e.s), r = to(e.v), t = jp(e.h, o, r), a = !0, l = "hsv") : Ye(e.h) && Ye(e.s) && Ye(e.l) && (o = to(e.s), i = to(e.l), t = Bp(e.h, o, i), a = !0, l = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = pc(n), {
    ok: a,
    format: e.format || l,
    r: Math.min(255, Math.max(t.r, 0)),
    g: Math.min(255, Math.max(t.g, 0)),
    b: Math.min(255, Math.max(t.b, 0)),
    a: n
  };
}
var Fp = "[-\\+]?\\d+%?", Vp = "[-\\+]?\\d*\\.\\d+%?", lt = "(?:".concat(Vp, ")|(?:").concat(Fp, ")"), vr = "[\\s|\\(]+(".concat(lt, ")[,|\\s]+(").concat(lt, ")[,|\\s]+(").concat(lt, ")\\s*\\)?"), mr = "[\\s|\\(]+(".concat(lt, ")[,|\\s]+(").concat(lt, ")[,|\\s]+(").concat(lt, ")[,|\\s]+(").concat(lt, ")\\s*\\)?"), De = {
  CSS_UNIT: new RegExp(lt),
  rgb: new RegExp("rgb" + vr),
  rgba: new RegExp("rgba" + mr),
  hsl: new RegExp("hsl" + vr),
  hsla: new RegExp("hsla" + mr),
  hsv: new RegExp("hsv" + vr),
  hsva: new RegExp("hsva" + mr),
  hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
  hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
  hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
  hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function Wp(e) {
  if (e = e.trim().toLowerCase(), e.length === 0)
    return !1;
  var t = !1;
  if (ei[e])
    e = ei[e], t = !0;
  else if (e === "transparent")
    return { r: 0, g: 0, b: 0, a: 0, format: "name" };
  var n = De.rgb.exec(e);
  return n ? { r: n[1], g: n[2], b: n[3] } : (n = De.rgba.exec(e), n ? { r: n[1], g: n[2], b: n[3], a: n[4] } : (n = De.hsl.exec(e), n ? { h: n[1], s: n[2], l: n[3] } : (n = De.hsla.exec(e), n ? { h: n[1], s: n[2], l: n[3], a: n[4] } : (n = De.hsv.exec(e), n ? { h: n[1], s: n[2], v: n[3] } : (n = De.hsva.exec(e), n ? { h: n[1], s: n[2], v: n[3], a: n[4] } : (n = De.hex8.exec(e), n ? {
    r: $e(n[1]),
    g: $e(n[2]),
    b: $e(n[3]),
    a: Ia(n[4]),
    format: t ? "name" : "hex8"
  } : (n = De.hex6.exec(e), n ? {
    r: $e(n[1]),
    g: $e(n[2]),
    b: $e(n[3]),
    format: t ? "name" : "hex"
  } : (n = De.hex4.exec(e), n ? {
    r: $e(n[1] + n[1]),
    g: $e(n[2] + n[2]),
    b: $e(n[3] + n[3]),
    a: Ia(n[4] + n[4]),
    format: t ? "name" : "hex8"
  } : (n = De.hex3.exec(e), n ? {
    r: $e(n[1] + n[1]),
    g: $e(n[2] + n[2]),
    b: $e(n[3] + n[3]),
    format: t ? "name" : "hex"
  } : !1)))))))));
}
function Ye(e) {
  return !!De.CSS_UNIT.exec(String(e));
}
var ae = (
  /** @class */
  function() {
    function e(t, n) {
      t === void 0 && (t = ""), n === void 0 && (n = {});
      var o;
      if (t instanceof e)
        return t;
      typeof t == "number" && (t = Lp(t)), this.originalInput = t;
      var r = jt(t);
      this.originalInput = t, this.r = r.r, this.g = r.g, this.b = r.b, this.a = r.a, this.roundA = Math.round(100 * this.a) / 100, this.format = (o = n.format) !== null && o !== void 0 ? o : r.format, this.gradientType = n.gradientType, this.r < 1 && (this.r = Math.round(this.r)), this.g < 1 && (this.g = Math.round(this.g)), this.b < 1 && (this.b = Math.round(this.b)), this.isValid = r.ok;
    }
    return e.prototype.isDark = function() {
      return this.getBrightness() < 128;
    }, e.prototype.isLight = function() {
      return !this.isDark();
    }, e.prototype.getBrightness = function() {
      var t = this.toRgb();
      return (t.r * 299 + t.g * 587 + t.b * 114) / 1e3;
    }, e.prototype.getLuminance = function() {
      var t = this.toRgb(), n, o, r, i = t.r / 255, a = t.g / 255, l = t.b / 255;
      return i <= 0.03928 ? n = i / 12.92 : n = Math.pow((i + 0.055) / 1.055, 2.4), a <= 0.03928 ? o = a / 12.92 : o = Math.pow((a + 0.055) / 1.055, 2.4), l <= 0.03928 ? r = l / 12.92 : r = Math.pow((l + 0.055) / 1.055, 2.4), 0.2126 * n + 0.7152 * o + 0.0722 * r;
    }, e.prototype.getAlpha = function() {
      return this.a;
    }, e.prototype.setAlpha = function(t) {
      return this.a = pc(t), this.roundA = Math.round(100 * this.a) / 100, this;
    }, e.prototype.isMonochrome = function() {
      var t = this.toHsl().s;
      return t === 0;
    }, e.prototype.toHsv = function() {
      var t = Zr(this.r, this.g, this.b);
      return { h: t.h * 360, s: t.s, v: t.v, a: this.a };
    }, e.prototype.toHsvString = function() {
      var t = Zr(this.r, this.g, this.b), n = Math.round(t.h * 360), o = Math.round(t.s * 100), r = Math.round(t.v * 100);
      return this.a === 1 ? "hsv(".concat(n, ", ").concat(o, "%, ").concat(r, "%)") : "hsva(".concat(n, ", ").concat(o, "%, ").concat(r, "%, ").concat(this.roundA, ")");
    }, e.prototype.toHsl = function() {
      var t = Aa(this.r, this.g, this.b);
      return { h: t.h * 360, s: t.s, l: t.l, a: this.a };
    }, e.prototype.toHslString = function() {
      var t = Aa(this.r, this.g, this.b), n = Math.round(t.h * 360), o = Math.round(t.s * 100), r = Math.round(t.l * 100);
      return this.a === 1 ? "hsl(".concat(n, ", ").concat(o, "%, ").concat(r, "%)") : "hsla(".concat(n, ", ").concat(o, "%, ").concat(r, "%, ").concat(this.roundA, ")");
    }, e.prototype.toHex = function(t) {
      return t === void 0 && (t = !1), Jr(this.r, this.g, this.b, t);
    }, e.prototype.toHexString = function(t) {
      return t === void 0 && (t = !1), "#" + this.toHex(t);
    }, e.prototype.toHex8 = function(t) {
      return t === void 0 && (t = !1), kp(this.r, this.g, this.b, this.a, t);
    }, e.prototype.toHex8String = function(t) {
      return t === void 0 && (t = !1), "#" + this.toHex8(t);
    }, e.prototype.toHexShortString = function(t) {
      return t === void 0 && (t = !1), this.a === 1 ? this.toHexString(t) : this.toHex8String(t);
    }, e.prototype.toRgb = function() {
      return {
        r: Math.round(this.r),
        g: Math.round(this.g),
        b: Math.round(this.b),
        a: this.a
      };
    }, e.prototype.toRgbString = function() {
      var t = Math.round(this.r), n = Math.round(this.g), o = Math.round(this.b);
      return this.a === 1 ? "rgb(".concat(t, ", ").concat(n, ", ").concat(o, ")") : "rgba(".concat(t, ", ").concat(n, ", ").concat(o, ", ").concat(this.roundA, ")");
    }, e.prototype.toPercentageRgb = function() {
      var t = function(n) {
        return "".concat(Math.round(ue(n, 255) * 100), "%");
      };
      return {
        r: t(this.r),
        g: t(this.g),
        b: t(this.b),
        a: this.a
      };
    }, e.prototype.toPercentageRgbString = function() {
      var t = function(n) {
        return Math.round(ue(n, 255) * 100);
      };
      return this.a === 1 ? "rgb(".concat(t(this.r), "%, ").concat(t(this.g), "%, ").concat(t(this.b), "%)") : "rgba(".concat(t(this.r), "%, ").concat(t(this.g), "%, ").concat(t(this.b), "%, ").concat(this.roundA, ")");
    }, e.prototype.toName = function() {
      if (this.a === 0)
        return "transparent";
      if (this.a < 1)
        return !1;
      for (var t = "#" + Jr(this.r, this.g, this.b, !1), n = 0, o = Object.entries(ei); n < o.length; n++) {
        var r = o[n], i = r[0], a = r[1];
        if (t === a)
          return i;
      }
      return !1;
    }, e.prototype.toString = function(t) {
      var n = !!t;
      t = t ?? this.format;
      var o = !1, r = this.a < 1 && this.a >= 0, i = !n && r && (t.startsWith("hex") || t === "name");
      return i ? t === "name" && this.a === 0 ? this.toName() : this.toRgbString() : (t === "rgb" && (o = this.toRgbString()), t === "prgb" && (o = this.toPercentageRgbString()), (t === "hex" || t === "hex6") && (o = this.toHexString()), t === "hex3" && (o = this.toHexString(!0)), t === "hex4" && (o = this.toHex8String(!0)), t === "hex8" && (o = this.toHex8String()), t === "name" && (o = this.toName()), t === "hsl" && (o = this.toHslString()), t === "hsv" && (o = this.toHsvString()), o || this.toHexString());
    }, e.prototype.toNumber = function() {
      return (Math.round(this.r) << 16) + (Math.round(this.g) << 8) + Math.round(this.b);
    }, e.prototype.clone = function() {
      return new e(this.toString());
    }, e.prototype.lighten = function(t) {
      t === void 0 && (t = 10);
      var n = this.toHsl();
      return n.l += t / 100, n.l = eo(n.l), new e(n);
    }, e.prototype.brighten = function(t) {
      t === void 0 && (t = 10);
      var n = this.toRgb();
      return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
    }, e.prototype.darken = function(t) {
      t === void 0 && (t = 10);
      var n = this.toHsl();
      return n.l -= t / 100, n.l = eo(n.l), new e(n);
    }, e.prototype.tint = function(t) {
      return t === void 0 && (t = 10), this.mix("white", t);
    }, e.prototype.shade = function(t) {
      return t === void 0 && (t = 10), this.mix("black", t);
    }, e.prototype.desaturate = function(t) {
      t === void 0 && (t = 10);
      var n = this.toHsl();
      return n.s -= t / 100, n.s = eo(n.s), new e(n);
    }, e.prototype.saturate = function(t) {
      t === void 0 && (t = 10);
      var n = this.toHsl();
      return n.s += t / 100, n.s = eo(n.s), new e(n);
    }, e.prototype.greyscale = function() {
      return this.desaturate(100);
    }, e.prototype.spin = function(t) {
      var n = this.toHsl(), o = (n.h + t) % 360;
      return n.h = o < 0 ? 360 + o : o, new e(n);
    }, e.prototype.mix = function(t, n) {
      n === void 0 && (n = 50);
      var o = this.toRgb(), r = new e(t).toRgb(), i = n / 100, a = {
        r: (r.r - o.r) * i + o.r,
        g: (r.g - o.g) * i + o.g,
        b: (r.b - o.b) * i + o.b,
        a: (r.a - o.a) * i + o.a
      };
      return new e(a);
    }, e.prototype.analogous = function(t, n) {
      t === void 0 && (t = 6), n === void 0 && (n = 30);
      var o = this.toHsl(), r = 360 / n, i = [this];
      for (o.h = (o.h - (r * t >> 1) + 720) % 360; --t; )
        o.h = (o.h + r) % 360, i.push(new e(o));
      return i;
    }, e.prototype.complement = function() {
      var t = this.toHsl();
      return t.h = (t.h + 180) % 360, new e(t);
    }, e.prototype.monochromatic = function(t) {
      t === void 0 && (t = 6);
      for (var n = this.toHsv(), o = n.h, r = n.s, i = n.v, a = [], l = 1 / t; t--; )
        a.push(new e({ h: o, s: r, v: i })), i = (i + l) % 1;
      return a;
    }, e.prototype.splitcomplement = function() {
      var t = this.toHsl(), n = t.h;
      return [
        this,
        new e({ h: (n + 72) % 360, s: t.s, l: t.l }),
        new e({ h: (n + 216) % 360, s: t.s, l: t.l })
      ];
    }, e.prototype.onBackground = function(t) {
      var n = this.toRgb(), o = new e(t).toRgb(), r = n.a + o.a * (1 - n.a);
      return new e({
        r: (n.r * n.a + o.r * o.a * (1 - n.a)) / r,
        g: (n.g * n.a + o.g * o.a * (1 - n.a)) / r,
        b: (n.b * n.a + o.b * o.a * (1 - n.a)) / r,
        a: r
      });
    }, e.prototype.triad = function() {
      return this.polyad(3);
    }, e.prototype.tetrad = function() {
      return this.polyad(4);
    }, e.prototype.polyad = function(t) {
      for (var n = this.toHsl(), o = n.h, r = [this], i = 360 / t, a = 1; a < t; a++)
        r.push(new e({ h: (o + a * i) % 360, s: n.s, l: n.l }));
      return r;
    }, e.prototype.equals = function(t) {
      return this.toRgbString() === new e(t).toRgbString();
    }, e;
  }()
), no = 2, Na = 0.16, Up = 0.05, Gp = 0.05, Xp = 0.15, hc = 5, gc = 4, Kp = [{
  index: 7,
  opacity: 0.15
}, {
  index: 6,
  opacity: 0.25
}, {
  index: 5,
  opacity: 0.3
}, {
  index: 5,
  opacity: 0.45
}, {
  index: 5,
  opacity: 0.65
}, {
  index: 5,
  opacity: 0.85
}, {
  index: 4,
  opacity: 0.9
}, {
  index: 3,
  opacity: 0.95
}, {
  index: 2,
  opacity: 0.97
}, {
  index: 1,
  opacity: 0.98
}];
function Da(e) {
  var t = e.r, n = e.g, o = e.b, r = Zr(t, n, o);
  return {
    h: r.h * 360,
    s: r.s,
    v: r.v
  };
}
function oo(e) {
  var t = e.r, n = e.g, o = e.b;
  return "#".concat(Jr(t, n, o, !1));
}
function Yp(e, t, n) {
  var o = n / 100, r = {
    r: (t.r - e.r) * o + e.r,
    g: (t.g - e.g) * o + e.g,
    b: (t.b - e.b) * o + e.b
  };
  return r;
}
function Ra(e, t, n) {
  var o;
  return Math.round(e.h) >= 60 && Math.round(e.h) <= 240 ? o = n ? Math.round(e.h) - no * t : Math.round(e.h) + no * t : o = n ? Math.round(e.h) + no * t : Math.round(e.h) - no * t, o < 0 ? o += 360 : o >= 360 && (o -= 360), o;
}
function Ha(e, t, n) {
  if (e.h === 0 && e.s === 0)
    return e.s;
  var o;
  return n ? o = e.s - Na * t : t === gc ? o = e.s + Na : o = e.s + Up * t, o > 1 && (o = 1), n && t === hc && o > 0.1 && (o = 0.1), o < 0.06 && (o = 0.06), Number(o.toFixed(2));
}
function Ba(e, t, n) {
  var o;
  return n ? o = e.v + Gp * t : o = e.v - Xp * t, o > 1 && (o = 1), Number(o.toFixed(2));
}
function Pt(e) {
  for (var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = [], o = jt(e), r = hc; r > 0; r -= 1) {
    var i = Da(o), a = oo(jt({
      h: Ra(i, r, !0),
      s: Ha(i, r, !0),
      v: Ba(i, r, !0)
    }));
    n.push(a);
  }
  n.push(oo(o));
  for (var l = 1; l <= gc; l += 1) {
    var s = Da(o), c = oo(jt({
      h: Ra(s, l),
      s: Ha(s, l),
      v: Ba(s, l)
    }));
    n.push(c);
  }
  return t.theme === "dark" ? Kp.map(function(u) {
    var d = u.index, p = u.opacity, h = oo(Yp(jt(t.backgroundColor || "#141414"), jt(n[d]), p * 100));
    return h;
  }) : n;
}
var br = {
  red: "#F5222D",
  volcano: "#FA541C",
  orange: "#FA8C16",
  gold: "#FAAD14",
  yellow: "#FADB14",
  lime: "#A0D911",
  green: "#52C41A",
  cyan: "#13C2C2",
  blue: "#1890FF",
  geekblue: "#2F54EB",
  purple: "#722ED1",
  magenta: "#EB2F96",
  grey: "#666666"
}, mo = {}, yr = {};
Object.keys(br).forEach(function(e) {
  mo[e] = Pt(br[e]), mo[e].primary = mo[e][5], yr[e] = Pt(br[e], {
    theme: "dark",
    backgroundColor: "#141414"
  }), yr[e].primary = yr[e][5];
});
var qp = mo.blue;
const Qp = (e) => {
  const {
    controlHeight: t
  } = e;
  return {
    controlHeightSM: t * 0.75,
    controlHeightXS: t * 0.5,
    controlHeightLG: t * 1.25
  };
};
function Zp(e) {
  const {
    sizeUnit: t,
    sizeStep: n
  } = e;
  return {
    sizeXXL: t * (n + 8),
    sizeXL: t * (n + 4),
    sizeLG: t * (n + 2),
    sizeMD: t * (n + 1),
    sizeMS: t * n,
    size: t * n,
    sizeSM: t * (n - 1),
    sizeXS: t * (n - 2),
    sizeXXS: t * (n - 3)
    // 4
  };
}
const vc = {
  blue: "#1677ff",
  purple: "#722ED1",
  cyan: "#13C2C2",
  green: "#52C41A",
  magenta: "#EB2F96",
  pink: "#eb2f96",
  red: "#F5222D",
  orange: "#FA8C16",
  yellow: "#FADB14",
  volcano: "#FA541C",
  geekblue: "#2F54EB",
  gold: "#FAAD14",
  lime: "#A0D911"
}, Uo = f(f({}, vc), {
  // Color
  colorPrimary: "#1677ff",
  colorSuccess: "#52c41a",
  colorWarning: "#faad14",
  colorError: "#ff4d4f",
  colorInfo: "#1677ff",
  colorTextBase: "",
  colorBgBase: "",
  // Font
  fontFamily: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',
'Noto Color Emoji'`,
  fontSize: 14,
  // Line
  lineWidth: 1,
  lineType: "solid",
  // Motion
  motionUnit: 0.1,
  motionBase: 0,
  motionEaseOutCirc: "cubic-bezier(0.08, 0.82, 0.17, 1)",
  motionEaseInOutCirc: "cubic-bezier(0.78, 0.14, 0.15, 0.86)",
  motionEaseOut: "cubic-bezier(0.215, 0.61, 0.355, 1)",
  motionEaseInOut: "cubic-bezier(0.645, 0.045, 0.355, 1)",
  motionEaseOutBack: "cubic-bezier(0.12, 0.4, 0.29, 1.46)",
  motionEaseInBack: "cubic-bezier(0.71, -0.46, 0.88, 0.6)",
  motionEaseInQuint: "cubic-bezier(0.755, 0.05, 0.855, 0.06)",
  motionEaseOutQuint: "cubic-bezier(0.23, 1, 0.32, 1)",
  // Radius
  borderRadius: 6,
  // Size
  sizeUnit: 4,
  sizeStep: 4,
  sizePopupArrow: 16,
  // Control Base
  controlHeight: 32,
  // zIndex
  zIndexBase: 0,
  zIndexPopupBase: 1e3,
  // Image
  opacityImage: 1,
  // Wireframe
  wireframe: !1
});
function Jp(e, t) {
  let {
    generateColorPalettes: n,
    generateNeutralColorPalettes: o
  } = t;
  const {
    colorSuccess: r,
    colorWarning: i,
    colorError: a,
    colorInfo: l,
    colorPrimary: s,
    colorBgBase: c,
    colorTextBase: u
  } = e, d = n(s), p = n(r), h = n(i), v = n(a), y = n(l), x = o(c, u);
  return f(f({}, x), {
    colorPrimaryBg: d[1],
    colorPrimaryBgHover: d[2],
    colorPrimaryBorder: d[3],
    colorPrimaryBorderHover: d[4],
    colorPrimaryHover: d[5],
    colorPrimary: d[6],
    colorPrimaryActive: d[7],
    colorPrimaryTextHover: d[8],
    colorPrimaryText: d[9],
    colorPrimaryTextActive: d[10],
    colorSuccessBg: p[1],
    colorSuccessBgHover: p[2],
    colorSuccessBorder: p[3],
    colorSuccessBorderHover: p[4],
    colorSuccessHover: p[4],
    colorSuccess: p[6],
    colorSuccessActive: p[7],
    colorSuccessTextHover: p[8],
    colorSuccessText: p[9],
    colorSuccessTextActive: p[10],
    colorErrorBg: v[1],
    colorErrorBgHover: v[2],
    colorErrorBorder: v[3],
    colorErrorBorderHover: v[4],
    colorErrorHover: v[5],
    colorError: v[6],
    colorErrorActive: v[7],
    colorErrorTextHover: v[8],
    colorErrorText: v[9],
    colorErrorTextActive: v[10],
    colorWarningBg: h[1],
    colorWarningBgHover: h[2],
    colorWarningBorder: h[3],
    colorWarningBorderHover: h[4],
    colorWarningHover: h[4],
    colorWarning: h[6],
    colorWarningActive: h[7],
    colorWarningTextHover: h[8],
    colorWarningText: h[9],
    colorWarningTextActive: h[10],
    colorInfoBg: y[1],
    colorInfoBgHover: y[2],
    colorInfoBorder: y[3],
    colorInfoBorderHover: y[4],
    colorInfoHover: y[4],
    colorInfo: y[6],
    colorInfoActive: y[7],
    colorInfoTextHover: y[8],
    colorInfoText: y[9],
    colorInfoTextActive: y[10],
    colorBgMask: new ae("#000").setAlpha(0.45).toRgbString(),
    colorWhite: "#fff"
  });
}
const eh = (e) => {
  let t = e, n = e, o = e, r = e;
  return e < 6 && e >= 5 ? t = e + 1 : e < 16 && e >= 6 ? t = e + 2 : e >= 16 && (t = 16), e < 7 && e >= 5 ? n = 4 : e < 8 && e >= 7 ? n = 5 : e < 14 && e >= 8 ? n = 6 : e < 16 && e >= 14 ? n = 7 : e >= 16 && (n = 8), e < 6 && e >= 2 ? o = 1 : e >= 6 && (o = 2), e > 4 && e < 8 ? r = 4 : e >= 8 && (r = 6), {
    borderRadius: e > 16 ? 16 : e,
    borderRadiusXS: o,
    borderRadiusSM: n,
    borderRadiusLG: t,
    borderRadiusOuter: r
  };
};
function th(e) {
  const {
    motionUnit: t,
    motionBase: n,
    borderRadius: o,
    lineWidth: r
  } = e;
  return f({
    // motion
    motionDurationFast: `${(n + t).toFixed(1)}s`,
    motionDurationMid: `${(n + t * 2).toFixed(1)}s`,
    motionDurationSlow: `${(n + t * 3).toFixed(1)}s`,
    // line
    lineWidthBold: r + 1
  }, eh(o));
}
const qe = (e, t) => new ae(e).setAlpha(t).toRgbString(), hn = (e, t) => new ae(e).darken(t).toHexString(), nh = (e) => {
  const t = Pt(e);
  return {
    1: t[0],
    2: t[1],
    3: t[2],
    4: t[3],
    5: t[4],
    6: t[5],
    7: t[6],
    8: t[4],
    9: t[5],
    10: t[6]
    // 8: colors[7],
    // 9: colors[8],
    // 10: colors[9],
  };
}, oh = (e, t) => {
  const n = e || "#fff", o = t || "#000";
  return {
    colorBgBase: n,
    colorTextBase: o,
    colorText: qe(o, 0.88),
    colorTextSecondary: qe(o, 0.65),
    colorTextTertiary: qe(o, 0.45),
    colorTextQuaternary: qe(o, 0.25),
    colorFill: qe(o, 0.15),
    colorFillSecondary: qe(o, 0.06),
    colorFillTertiary: qe(o, 0.04),
    colorFillQuaternary: qe(o, 0.02),
    colorBgLayout: hn(n, 4),
    colorBgContainer: hn(n, 0),
    colorBgElevated: hn(n, 0),
    colorBgSpotlight: qe(o, 0.85),
    colorBorder: hn(n, 15),
    colorBorderSecondary: hn(n, 6)
  };
};
function rh(e) {
  const t = new Array(10).fill(null).map((n, o) => {
    const r = o - 1, i = e * Math.pow(2.71828, r / 5), a = o > 1 ? Math.floor(i) : Math.ceil(i);
    return Math.floor(a / 2) * 2;
  });
  return t[1] = e, t.map((n) => {
    const o = n + 8;
    return {
      size: n,
      lineHeight: o / n
    };
  });
}
const ih = (e) => {
  const t = rh(e), n = t.map((r) => r.size), o = t.map((r) => r.lineHeight);
  return {
    fontSizeSM: n[0],
    fontSize: n[1],
    fontSizeLG: n[2],
    fontSizeXL: n[3],
    fontSizeHeading1: n[6],
    fontSizeHeading2: n[5],
    fontSizeHeading3: n[4],
    fontSizeHeading4: n[3],
    fontSizeHeading5: n[2],
    lineHeight: o[1],
    lineHeightLG: o[2],
    lineHeightSM: o[0],
    lineHeightHeading1: o[6],
    lineHeightHeading2: o[5],
    lineHeightHeading3: o[4],
    lineHeightHeading4: o[3],
    lineHeightHeading5: o[2]
  };
};
function ah(e) {
  const t = Object.keys(vc).map((n) => {
    const o = Pt(e[n]);
    return new Array(10).fill(1).reduce((r, i, a) => (r[`${n}-${a + 1}`] = o[a], r), {});
  }).reduce((n, o) => (n = f(f({}, n), o), n), {});
  return f(f(f(f(f(f(f({}, e), t), Jp(e, {
    generateColorPalettes: nh,
    generateNeutralColorPalettes: oh
  })), ih(e.fontSize)), Zp(e)), Qp(e)), th(e));
}
function Cr(e) {
  return e >= 0 && e <= 255;
}
function ro(e, t) {
  const {
    r: n,
    g: o,
    b: r,
    a: i
  } = new ae(e).toRgb();
  if (i < 1)
    return e;
  const {
    r: a,
    g: l,
    b: s
  } = new ae(t).toRgb();
  for (let c = 0.01; c <= 1; c += 0.01) {
    const u = Math.round((n - a * (1 - c)) / c), d = Math.round((o - l * (1 - c)) / c), p = Math.round((r - s * (1 - c)) / c);
    if (Cr(u) && Cr(d) && Cr(p))
      return new ae({
        r: u,
        g: d,
        b: p,
        a: Math.round(c * 100) / 100
      }).toRgbString();
  }
  return new ae({
    r: n,
    g: o,
    b: r,
    a: 1
  }).toRgbString();
}
var lh = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
function sh(e) {
  const {
    override: t
  } = e, n = lh(e, ["override"]), o = f({}, t);
  Object.keys(Uo).forEach((h) => {
    delete o[h];
  });
  const r = f(f({}, n), o), i = 480, a = 576, l = 768, s = 992, c = 1200, u = 1600, d = 2e3;
  return f(f(f({}, r), {
    colorLink: r.colorInfoText,
    colorLinkHover: r.colorInfoHover,
    colorLinkActive: r.colorInfoActive,
    // ============== Background ============== //
    colorFillContent: r.colorFillSecondary,
    colorFillContentHover: r.colorFill,
    colorFillAlter: r.colorFillQuaternary,
    colorBgContainerDisabled: r.colorFillTertiary,
    // ============== Split ============== //
    colorBorderBg: r.colorBgContainer,
    colorSplit: ro(r.colorBorderSecondary, r.colorBgContainer),
    // ============== Text ============== //
    colorTextPlaceholder: r.colorTextQuaternary,
    colorTextDisabled: r.colorTextQuaternary,
    colorTextHeading: r.colorText,
    colorTextLabel: r.colorTextSecondary,
    colorTextDescription: r.colorTextTertiary,
    colorTextLightSolid: r.colorWhite,
    colorHighlight: r.colorError,
    colorBgTextHover: r.colorFillSecondary,
    colorBgTextActive: r.colorFill,
    colorIcon: r.colorTextTertiary,
    colorIconHover: r.colorText,
    colorErrorOutline: ro(r.colorErrorBg, r.colorBgContainer),
    colorWarningOutline: ro(r.colorWarningBg, r.colorBgContainer),
    // Font
    fontSizeIcon: r.fontSizeSM,
    // Control
    lineWidth: r.lineWidth,
    controlOutlineWidth: r.lineWidth * 2,
    // Checkbox size and expand icon size
    controlInteractiveSize: r.controlHeight / 2,
    controlItemBgHover: r.colorFillTertiary,
    controlItemBgActive: r.colorPrimaryBg,
    controlItemBgActiveHover: r.colorPrimaryBgHover,
    controlItemBgActiveDisabled: r.colorFill,
    controlTmpOutline: r.colorFillQuaternary,
    controlOutline: ro(r.colorPrimaryBg, r.colorBgContainer),
    lineType: r.lineType,
    borderRadius: r.borderRadius,
    borderRadiusXS: r.borderRadiusXS,
    borderRadiusSM: r.borderRadiusSM,
    borderRadiusLG: r.borderRadiusLG,
    fontWeightStrong: 600,
    opacityLoading: 0.65,
    linkDecoration: "none",
    linkHoverDecoration: "none",
    linkFocusDecoration: "none",
    controlPaddingHorizontal: 12,
    controlPaddingHorizontalSM: 8,
    paddingXXS: r.sizeXXS,
    paddingXS: r.sizeXS,
    paddingSM: r.sizeSM,
    padding: r.size,
    paddingMD: r.sizeMD,
    paddingLG: r.sizeLG,
    paddingXL: r.sizeXL,
    paddingContentHorizontalLG: r.sizeLG,
    paddingContentVerticalLG: r.sizeMS,
    paddingContentHorizontal: r.sizeMS,
    paddingContentVertical: r.sizeSM,
    paddingContentHorizontalSM: r.size,
    paddingContentVerticalSM: r.sizeXS,
    marginXXS: r.sizeXXS,
    marginXS: r.sizeXS,
    marginSM: r.sizeSM,
    margin: r.size,
    marginMD: r.sizeMD,
    marginLG: r.sizeLG,
    marginXL: r.sizeXL,
    marginXXL: r.sizeXXL,
    boxShadow: `
      0 1px 2px 0 rgba(0, 0, 0, 0.03),
      0 1px 6px -1px rgba(0, 0, 0, 0.02),
      0 2px 4px 0 rgba(0, 0, 0, 0.02)
    `,
    boxShadowSecondary: `
      0 6px 16px 0 rgba(0, 0, 0, 0.08),
      0 3px 6px -4px rgba(0, 0, 0, 0.12),
      0 9px 28px 8px rgba(0, 0, 0, 0.05)
    `,
    boxShadowTertiary: `
      0 1px 2px 0 rgba(0, 0, 0, 0.03),
      0 1px 6px -1px rgba(0, 0, 0, 0.02),
      0 2px 4px 0 rgba(0, 0, 0, 0.02)
    `,
    screenXS: i,
    screenXSMin: i,
    screenXSMax: a - 1,
    screenSM: a,
    screenSMMin: a,
    screenSMMax: l - 1,
    screenMD: l,
    screenMDMin: l,
    screenMDMax: s - 1,
    screenLG: s,
    screenLGMin: s,
    screenLGMax: c - 1,
    screenXL: c,
    screenXLMin: c,
    screenXLMax: u - 1,
    screenXXL: u,
    screenXXLMin: u,
    screenXXLMax: d - 1,
    screenXXXL: d,
    screenXXXLMin: d,
    // FIXME: component box-shadow, should be removed
    boxShadowPopoverArrow: "3px 3px 7px rgba(0, 0, 0, 0.1)",
    boxShadowCard: `
      0 1px 2px -2px ${new ae("rgba(0, 0, 0, 0.16)").toRgbString()},
      0 3px 6px 0 ${new ae("rgba(0, 0, 0, 0.12)").toRgbString()},
      0 5px 12px 4px ${new ae("rgba(0, 0, 0, 0.09)").toRgbString()}
    `,
    boxShadowDrawerRight: `
      -6px 0 16px 0 rgba(0, 0, 0, 0.08),
      -3px 0 6px -4px rgba(0, 0, 0, 0.12),
      -9px 0 28px 8px rgba(0, 0, 0, 0.05)
    `,
    boxShadowDrawerLeft: `
      6px 0 16px 0 rgba(0, 0, 0, 0.08),
      3px 0 6px -4px rgba(0, 0, 0, 0.12),
      9px 0 28px 8px rgba(0, 0, 0, 0.05)
    `,
    boxShadowDrawerUp: `
      0 6px 16px 0 rgba(0, 0, 0, 0.08),
      0 3px 6px -4px rgba(0, 0, 0, 0.12),
      0 9px 28px 8px rgba(0, 0, 0, 0.05)
    `,
    boxShadowDrawerDown: `
      0 -6px 16px 0 rgba(0, 0, 0, 0.08),
      0 -3px 6px -4px rgba(0, 0, 0, 0.12),
      0 -9px 28px 8px rgba(0, 0, 0, 0.05)
    `,
    boxShadowTabsOverflowLeft: "inset 10px 0 8px -8px rgba(0, 0, 0, 0.08)",
    boxShadowTabsOverflowRight: "inset -10px 0 8px -8px rgba(0, 0, 0, 0.08)",
    boxShadowTabsOverflowTop: "inset 0 10px 8px -8px rgba(0, 0, 0, 0.08)",
    boxShadowTabsOverflowBottom: "inset 0 -10px 8px -8px rgba(0, 0, 0, 0.08)"
  }), o);
}
const ch = (e, t, n, o, r) => {
  const i = e / 2, a = 0, l = i, s = n * 1 / Math.sqrt(2), c = i - n * (1 - 1 / Math.sqrt(2)), u = i - t * (1 / Math.sqrt(2)), d = n * (Math.sqrt(2) - 1) + t * (1 / Math.sqrt(2)), p = 2 * i - u, h = d, v = 2 * i - s, y = c, x = 2 * i - a, m = l, C = i * Math.sqrt(2) + n * (Math.sqrt(2) - 2), w = n * (Math.sqrt(2) - 1);
  return {
    pointerEvents: "none",
    width: e,
    height: e,
    overflow: "hidden",
    "&::after": {
      content: '""',
      position: "absolute",
      width: C,
      height: C,
      bottom: 0,
      insetInline: 0,
      margin: "auto",
      borderRadius: {
        _skip_check_: !0,
        value: `0 0 ${t}px 0`
      },
      transform: "translateY(50%) rotate(-135deg)",
      boxShadow: r,
      zIndex: 0,
      background: "transparent"
    },
    "&::before": {
      position: "absolute",
      bottom: 0,
      insetInlineStart: 0,
      width: e,
      height: e / 2,
      background: o,
      clipPath: {
        _multi_value_: !0,
        value: [`polygon(${w}px 100%, 50% ${w}px, ${2 * i - w}px 100%, ${w}px 100%)`, `path('M ${a} ${l} A ${n} ${n} 0 0 0 ${s} ${c} L ${u} ${d} A ${t} ${t} 0 0 1 ${p} ${h} L ${v} ${y} A ${n} ${n} 0 0 0 ${x} ${m} Z')`]
      },
      content: '""'
    }
  };
};
function uh(e, t) {
  return Hn.reduce((n, o) => {
    const r = e[`${o}-1`], i = e[`${o}-3`], a = e[`${o}-6`], l = e[`${o}-7`];
    return f(f({}, n), t(o, {
      lightColor: r,
      lightBorderColor: i,
      darkColor: a,
      textColor: l
    }));
  }, {});
}
const _t = (e) => ({
  boxSizing: "border-box",
  margin: 0,
  padding: 0,
  color: e.colorText,
  fontSize: e.fontSize,
  // font-variant: @font-variant-base;
  lineHeight: e.lineHeight,
  listStyle: "none",
  // font-feature-settings: @font-feature-settings-base;
  fontFamily: e.fontFamily
}), mc = () => ({
  display: "inline-flex",
  alignItems: "center",
  color: "inherit",
  fontStyle: "normal",
  lineHeight: 0,
  textAlign: "center",
  textTransform: "none",
  // for SVG icon, see https://blog.prototypr.io/align-svg-icons-to-text-and-say-goodbye-to-font-icons-d44b3d7b26b4
  verticalAlign: "-0.125em",
  textRendering: "optimizeLegibility",
  "-webkit-font-smoothing": "antialiased",
  "-moz-osx-font-smoothing": "grayscale",
  "> *": {
    lineHeight: 1
  },
  svg: {
    display: "inline-block"
  }
}), dh = () => ({
  // https://github.com/ant-design/ant-design/issues/21301#issuecomment-583955229
  "&::before": {
    display: "table",
    content: '""'
  },
  "&::after": {
    // https://github.com/ant-design/ant-design/issues/21864
    display: "table",
    clear: "both",
    content: '""'
  }
}), fh = (e) => ({
  a: {
    color: e.colorLink,
    textDecoration: e.linkDecoration,
    backgroundColor: "transparent",
    outline: "none",
    cursor: "pointer",
    transition: `color ${e.motionDurationSlow}`,
    "-webkit-text-decoration-skip": "objects",
    "&:hover": {
      color: e.colorLinkHover
    },
    "&:active": {
      color: e.colorLinkActive
    },
    "&:active,\n  &:hover": {
      textDecoration: e.linkHoverDecoration,
      outline: 0
    },
    // https://github.com/ant-design/ant-design/issues/22503
    "&:focus": {
      textDecoration: e.linkFocusDecoration,
      outline: 0
    },
    "&[disabled]": {
      color: e.colorTextDisabled,
      cursor: "not-allowed"
    }
  }
}), ph = (e, t) => {
  const {
    fontFamily: n,
    fontSize: o
  } = e, r = `[class^="${t}"], [class*=" ${t}"]`;
  return {
    [r]: {
      fontFamily: n,
      fontSize: o,
      boxSizing: "border-box",
      "&::before, &::after": {
        boxSizing: "border-box"
      },
      [r]: {
        boxSizing: "border-box",
        "&::before, &::after": {
          boxSizing: "border-box"
        }
      }
    }
  };
}, hh = (e) => ({
  outline: `${e.lineWidthBold}px solid ${e.colorPrimaryBorder}`,
  outlineOffset: 1,
  transition: "outline-offset 0s, outline 0s"
}), gh = (e) => ({
  "&:focus-visible": f({}, hh(e))
});
function Be(e, t, n) {
  return (o) => {
    const r = _(() => o == null ? void 0 : o.value), [i, a, l] = Kn(), {
      getPrefixCls: s,
      iconPrefixCls: c
    } = Ei(), u = _(() => s()), d = _(() => ({
      theme: i.value,
      token: a.value,
      hashId: l.value,
      path: ["Shared", u.value]
    }));
    Qr(d, () => [{
      // Link
      "&": fh(a.value)
    }]);
    const p = _(() => ({
      theme: i.value,
      token: a.value,
      hashId: l.value,
      path: [e, r.value, c.value]
    }));
    return [Qr(p, () => {
      const {
        token: h,
        flush: v
      } = mh(a.value), y = typeof n == "function" ? n(h) : n, x = f(f({}, y), a.value[e]), m = `.${r.value}`, C = ve(h, {
        componentCls: m,
        prefixCls: r.value,
        iconCls: `.${c.value}`,
        antCls: `.${u.value}`
      }, x), w = t(C, {
        hashId: l.value,
        prefixCls: r.value,
        rootPrefixCls: u.value,
        iconPrefixCls: c.value,
        overrideComponentToken: a.value[e]
      });
      return v(e, x), [ph(a.value, r.value), w];
    }), l];
  };
}
const bc = process.env.NODE_ENV !== "production" || typeof CSSINJS_STATISTIC < "u";
let ti = !0;
function ve() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  if (!bc)
    return f({}, ...t);
  ti = !1;
  const o = {};
  return t.forEach((r) => {
    Object.keys(r).forEach((a) => {
      Object.defineProperty(o, a, {
        configurable: !0,
        enumerable: !0,
        get: () => r[a]
      });
    });
  }), ti = !0, o;
}
function vh() {
}
function mh(e) {
  let t, n = e, o = vh;
  return bc && (t = /* @__PURE__ */ new Set(), n = new Proxy(e, {
    get(r, i) {
      return ti && t.add(i), r[i];
    }
  }), o = (r, i) => {
    Array.from(t);
  }), {
    token: n,
    keys: t,
    flush: o
  };
}
const bh = tc(ah), yc = {
  token: Uo,
  hashed: !0
}, Cc = Symbol("DesignTokenContext"), ni = z(), yh = (e) => {
  be(Cc, e), J(e, () => {
    ni.value = Le(e), Td(ni);
  }, {
    immediate: !0,
    deep: !0
  });
}, Ch = F({
  props: {
    value: te()
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    return yh(_(() => e.value)), () => {
      var o;
      return (o = n.default) === null || o === void 0 ? void 0 : o.call(n);
    };
  }
});
function Kn() {
  const e = xe(Cc, _(() => ni.value || yc)), t = _(() => `${Np}-${e.value.hashed || ""}`), n = _(() => e.value.theme || bh), o = ap(n, _(() => [Uo, e.value.token]), _(() => ({
    salt: t.value,
    override: f({
      override: e.value.token
    }, e.value.components),
    formatToken: sh
  })));
  return [n, _(() => o.value[0]), _(() => e.value.hashed ? o.value[1] : "")];
}
const Di = F({
  compatConfig: {
    MODE: 3
  },
  setup() {
    const [, e] = Kn(), t = _(() => new ae(e.value.colorBgBase).toHsl().l < 0.5 ? {
      opacity: 0.65
    } : {});
    return () => g("svg", {
      style: t.value,
      width: "184",
      height: "152",
      viewBox: "0 0 184 152",
      xmlns: "http://www.w3.org/2000/svg"
    }, [g("g", {
      fill: "none",
      "fill-rule": "evenodd"
    }, [g("g", {
      transform: "translate(24 31.67)"
    }, [g("ellipse", {
      "fill-opacity": ".8",
      fill: "#F5F5F7",
      cx: "67.797",
      cy: "106.89",
      rx: "67.797",
      ry: "12.668"
    }, null), g("path", {
      d: "M122.034 69.674L98.109 40.229c-1.148-1.386-2.826-2.225-4.593-2.225h-51.44c-1.766 0-3.444.839-4.592 2.225L13.56 69.674v15.383h108.475V69.674z",
      fill: "#AEB8C2"
    }, null), g("path", {
      d: "M101.537 86.214L80.63 61.102c-1.001-1.207-2.507-1.867-4.048-1.867H31.724c-1.54 0-3.047.66-4.048 1.867L6.769 86.214v13.792h94.768V86.214z",
      fill: "url(#linearGradient-1)",
      transform: "translate(13.56)"
    }, null), g("path", {
      d: "M33.83 0h67.933a4 4 0 0 1 4 4v93.344a4 4 0 0 1-4 4H33.83a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z",
      fill: "#F5F5F7"
    }, null), g("path", {
      d: "M42.678 9.953h50.237a2 2 0 0 1 2 2V36.91a2 2 0 0 1-2 2H42.678a2 2 0 0 1-2-2V11.953a2 2 0 0 1 2-2zM42.94 49.767h49.713a2.262 2.262 0 1 1 0 4.524H42.94a2.262 2.262 0 0 1 0-4.524zM42.94 61.53h49.713a2.262 2.262 0 1 1 0 4.525H42.94a2.262 2.262 0 0 1 0-4.525zM121.813 105.032c-.775 3.071-3.497 5.36-6.735 5.36H20.515c-3.238 0-5.96-2.29-6.734-5.36a7.309 7.309 0 0 1-.222-1.79V69.675h26.318c2.907 0 5.25 2.448 5.25 5.42v.04c0 2.971 2.37 5.37 5.277 5.37h34.785c2.907 0 5.277-2.421 5.277-5.393V75.1c0-2.972 2.343-5.426 5.25-5.426h26.318v33.569c0 .617-.077 1.216-.221 1.789z",
      fill: "#DCE0E6"
    }, null)]), g("path", {
      d: "M149.121 33.292l-6.83 2.65a1 1 0 0 1-1.317-1.23l1.937-6.207c-2.589-2.944-4.109-6.534-4.109-10.408C138.802 8.102 148.92 0 161.402 0 173.881 0 184 8.102 184 18.097c0 9.995-10.118 18.097-22.599 18.097-4.528 0-8.744-1.066-12.28-2.902z",
      fill: "#DCE0E6"
    }, null), g("g", {
      transform: "translate(149.65 15.383)",
      fill: "#FFF"
    }, [g("ellipse", {
      cx: "20.654",
      cy: "3.167",
      rx: "2.849",
      ry: "2.815"
    }, null), g("path", {
      d: "M5.698 5.63H0L2.898.704zM9.259.704h4.985V5.63H9.259z"
    }, null)])])]);
  }
});
Di.PRESENTED_IMAGE_DEFAULT = !0;
const xc = F({
  compatConfig: {
    MODE: 3
  },
  setup() {
    const [, e] = Kn(), t = _(() => {
      const {
        colorFill: n,
        colorFillTertiary: o,
        colorFillQuaternary: r,
        colorBgContainer: i
      } = e.value;
      return {
        borderColor: new ae(n).onBackground(i).toHexString(),
        shadowColor: new ae(o).onBackground(i).toHexString(),
        contentColor: new ae(r).onBackground(i).toHexString()
      };
    });
    return () => g("svg", {
      width: "64",
      height: "41",
      viewBox: "0 0 64 41",
      xmlns: "http://www.w3.org/2000/svg"
    }, [g("g", {
      transform: "translate(0 1)",
      fill: "none",
      "fill-rule": "evenodd"
    }, [g("ellipse", {
      fill: t.value.shadowColor,
      cx: "32",
      cy: "33",
      rx: "32",
      ry: "7"
    }, null), g("g", {
      "fill-rule": "nonzero",
      stroke: t.value.borderColor
    }, [g("path", {
      d: "M55 12.76L44.854 1.258C44.367.474 43.656 0 42.907 0H21.093c-.749 0-1.46.474-1.947 1.257L9 12.761V22h46v-9.24z"
    }, null), g("path", {
      d: "M41.613 15.931c0-1.605.994-2.93 2.227-2.931H55v18.137C55 33.26 53.68 35 52.05 35h-40.1C10.32 35 9 33.259 9 31.137V13h11.16c1.233 0 2.227 1.323 2.227 2.928v.022c0 1.605 1.005 2.901 2.237 2.901h14.752c1.232 0 2.237-1.308 2.237-2.913v-.007z",
      fill: t.value.contentColor
    }, null)])])]);
  }
});
xc.PRESENTED_IMAGE_SIMPLE = !0;
const xh = (e) => {
  const {
    componentCls: t,
    margin: n,
    marginXS: o,
    marginXL: r,
    fontSize: i,
    lineHeight: a
  } = e;
  return {
    [t]: {
      marginInline: o,
      fontSize: i,
      lineHeight: a,
      textAlign: "center",
      // 原来 &-image 没有父子结构，现在为了外层承担我们的hashId，改成父子结果
      [`${t}-image`]: {
        height: e.emptyImgHeight,
        marginBottom: o,
        opacity: e.opacityImage,
        img: {
          height: "100%"
        },
        svg: {
          height: "100%",
          margin: "auto"
        }
      },
      // 原来 &-footer 没有父子结构，现在为了外层承担我们的hashId，改成父子结果
      [`${t}-footer`]: {
        marginTop: n
      },
      "&-normal": {
        marginBlock: r,
        color: e.colorTextDisabled,
        [`${t}-image`]: {
          height: e.emptyImgHeightMD
        }
      },
      "&-small": {
        marginBlock: o,
        color: e.colorTextDisabled,
        [`${t}-image`]: {
          height: e.emptyImgHeightSM
        }
      }
    }
  };
}, Sh = Be("Empty", (e) => {
  const {
    componentCls: t,
    controlHeightLG: n
  } = e, o = ve(e, {
    emptyImgCls: `${t}-img`,
    emptyImgHeight: n * 2.5,
    emptyImgHeightMD: n,
    emptyImgHeightSM: n * 0.875
  });
  return [xh(o)];
});
var wh = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const $h = () => ({
  prefixCls: String,
  imageStyle: te(),
  image: Mn(),
  description: Mn()
}), Ri = F({
  name: "AEmpty",
  compatConfig: {
    MODE: 3
  },
  inheritAttrs: !1,
  props: $h(),
  setup(e, t) {
    let {
      slots: n = {},
      attrs: o
    } = t;
    const {
      direction: r,
      prefixCls: i
    } = Se("empty", e), [a, l] = Sh(i);
    return () => {
      var s, c;
      const u = i.value, d = f(f({}, e), o), {
        image: p = ((s = n.image) === null || s === void 0 ? void 0 : s.call(n)) || Wt(Di),
        description: h = ((c = n.description) === null || c === void 0 ? void 0 : c.call(n)) || void 0,
        imageStyle: v,
        class: y = ""
      } = d, x = wh(d, ["image", "description", "imageStyle", "class"]), m = typeof p == "function" ? p() : p, C = typeof m == "object" && "type" in m && m.type.PRESENTED_IMAGE_SIMPLE;
      return a(g(Ws, {
        componentName: "Empty",
        children: (w) => {
          const O = typeof h < "u" ? h : w.description, $ = typeof O == "string" ? O : "empty";
          let P = null;
          return typeof m == "string" ? P = g("img", {
            alt: $,
            src: m
          }, null) : P = m, g("div", D({
            class: K(u, y, l.value, {
              [`${u}-normal`]: C,
              [`${u}-rtl`]: r.value === "rtl"
            })
          }, x), [g("div", {
            class: `${u}-image`,
            style: v
          }, [P]), O && g("p", {
            class: `${u}-description`
          }, [O]), n.default && g("div", {
            class: `${u}-footer`
          }, [Ot(n.default())])]);
        }
      }, null));
    };
  }
});
Ri.PRESENTED_IMAGE_DEFAULT = () => Wt(Di);
Ri.PRESENTED_IMAGE_SIMPLE = () => Wt(xc);
const gn = It(Ri), Sc = (e) => {
  const {
    prefixCls: t
  } = Se("empty", e);
  return ((o) => {
    switch (o) {
      case "Table":
      case "List":
        return g(gn, {
          image: gn.PRESENTED_IMAGE_SIMPLE
        }, null);
      case "Select":
      case "TreeSelect":
      case "Cascader":
      case "Transfer":
      case "Mentions":
        return g(gn, {
          image: gn.PRESENTED_IMAGE_SIMPLE,
          class: `${t.value}-small`
        }, null);
      default:
        return g(gn, null, null);
    }
  })(e.componentName);
};
function Oh(e) {
  return g(Sc, {
    componentName: e
  }, null);
}
const wc = Symbol("SizeContextKey"), $c = () => xe(wc, ne(void 0)), Ph = (e) => {
  const t = $c();
  return be(wc, _(() => e.value || t.value)), e;
}, Se = (e, t) => {
  const n = $c(), o = zo(), r = xe(Ti, f(f({}, Ls), {
    renderEmpty: (b) => Wt(Sc, {
      componentName: b
    })
  })), i = _(() => r.getPrefixCls(e, t.prefixCls)), a = _(() => {
    var b, T;
    return (b = t.direction) !== null && b !== void 0 ? b : (T = r.direction) === null || T === void 0 ? void 0 : T.value;
  }), l = _(() => {
    var b;
    return (b = t.iconPrefixCls) !== null && b !== void 0 ? b : r.iconPrefixCls.value;
  }), s = _(() => r.getPrefixCls()), c = _(() => {
    var b;
    return (b = r.autoInsertSpaceInButton) === null || b === void 0 ? void 0 : b.value;
  }), u = r.renderEmpty, d = r.space, p = r.pageHeader, h = r.form, v = _(() => {
    var b, T;
    return (b = t.getTargetContainer) !== null && b !== void 0 ? b : (T = r.getTargetContainer) === null || T === void 0 ? void 0 : T.value;
  }), y = _(() => {
    var b, T, N;
    return (T = (b = t.getContainer) !== null && b !== void 0 ? b : t.getPopupContainer) !== null && T !== void 0 ? T : (N = r.getPopupContainer) === null || N === void 0 ? void 0 : N.value;
  }), x = _(() => {
    var b, T;
    return (b = t.dropdownMatchSelectWidth) !== null && b !== void 0 ? b : (T = r.dropdownMatchSelectWidth) === null || T === void 0 ? void 0 : T.value;
  }), m = _(() => {
    var b;
    return (t.virtual === void 0 ? ((b = r.virtual) === null || b === void 0 ? void 0 : b.value) !== !1 : t.virtual !== !1) && x.value !== !1;
  }), C = _(() => t.size || n.value), w = _(() => {
    var b, T, N;
    return (b = t.autocomplete) !== null && b !== void 0 ? b : (N = (T = r.input) === null || T === void 0 ? void 0 : T.value) === null || N === void 0 ? void 0 : N.autocomplete;
  }), O = _(() => {
    var b;
    return (b = t.disabled) !== null && b !== void 0 ? b : o.value;
  }), $ = _(() => {
    var b;
    return (b = t.csp) !== null && b !== void 0 ? b : r.csp;
  }), P = _(() => {
    var b, T;
    return (b = t.wave) !== null && b !== void 0 ? b : (T = r.wave) === null || T === void 0 ? void 0 : T.value;
  });
  return {
    configProvider: r,
    prefixCls: i,
    direction: a,
    size: C,
    getTargetContainer: v,
    getPopupContainer: y,
    space: d,
    pageHeader: p,
    form: h,
    autoInsertSpaceInButton: c,
    renderEmpty: u,
    virtual: m,
    dropdownMatchSelectWidth: x,
    rootPrefixCls: s,
    getPrefixCls: r.getPrefixCls,
    autocomplete: w,
    csp: $,
    iconPrefixCls: l,
    disabled: O,
    select: r.select,
    wave: P
  };
};
function Go(e, t) {
  const n = f({}, e);
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    delete n[r];
  }
  return n;
}
function _h(e, t) {
  for (var n = 0; n < t.length; n++) {
    var o = t[n];
    o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, o.key, o);
  }
}
function Oc(e, t, n) {
  return n && _h(e, n), e;
}
function bo() {
  return (bo = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var o in n) Object.prototype.hasOwnProperty.call(n, o) && (e[o] = n[o]);
    }
    return e;
  }).apply(this, arguments);
}
function Pc(e, t) {
  e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e.__proto__ = t;
}
function _c(e, t) {
  if (e == null) return {};
  var n, o, r = {}, i = Object.keys(e);
  for (o = 0; o < i.length; o++) t.indexOf(n = i[o]) >= 0 || (r[n] = e[n]);
  return r;
}
function ja(e) {
  return ((t = e) != null && typeof t == "object" && Array.isArray(t) === !1) == 1 && Object.prototype.toString.call(e) === "[object Object]";
  var t;
}
var Tc = Object.prototype, Ec = Tc.toString, Th = Tc.hasOwnProperty, Mc = /^\s*function (\w+)/;
function ka(e) {
  var t, n = (t = e == null ? void 0 : e.type) !== null && t !== void 0 ? t : e;
  if (n) {
    var o = n.toString().match(Mc);
    return o ? o[1] : "";
  }
  return "";
}
var Tt = function(e) {
  var t, n;
  return ja(e) !== !1 && typeof (t = e.constructor) == "function" && ja(n = t.prototype) !== !1 && n.hasOwnProperty("isPrototypeOf") !== !1;
}, Ac = function(e) {
  return e;
}, ge = Ac;
if (process.env.NODE_ENV !== "production") {
  var Eh = typeof console < "u";
  ge = Eh ? function(e) {
    console.warn("[VueTypes warn]: " + e);
  } : Ac;
}
var Bn = function(e, t) {
  return Th.call(e, t);
}, Mh = Number.isInteger || function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e;
}, qt = Array.isArray || function(e) {
  return Ec.call(e) === "[object Array]";
}, Qt = function(e) {
  return Ec.call(e) === "[object Function]";
}, To = function(e) {
  return Tt(e) && Bn(e, "_vueTypes_name");
}, Ic = function(e) {
  return Tt(e) && (Bn(e, "type") || ["_vueTypes_name", "validator", "default", "required"].some(function(t) {
    return Bn(e, t);
  }));
};
function Hi(e, t) {
  return Object.defineProperty(e.bind(t), "__original", { value: e });
}
function Nt(e, t, n) {
  var o;
  n === void 0 && (n = !1);
  var r = !0, i = "";
  o = Tt(e) ? e : { type: e };
  var a = To(o) ? o._vueTypes_name + " - " : "";
  if (Ic(o) && o.type !== null) {
    if (o.type === void 0 || o.type === !0 || !o.required && t === void 0) return r;
    qt(o.type) ? (r = o.type.some(function(d) {
      return Nt(d, t, !0) === !0;
    }), i = o.type.map(function(d) {
      return ka(d);
    }).join(" or ")) : r = (i = ka(o)) === "Array" ? qt(t) : i === "Object" ? Tt(t) : i === "String" || i === "Number" || i === "Boolean" || i === "Function" ? function(d) {
      if (d == null) return "";
      var p = d.constructor.toString().match(Mc);
      return p ? p[1] : "";
    }(t) === i : t instanceof o.type;
  }
  if (!r) {
    var l = a + 'value "' + t + '" should be of type "' + i + '"';
    return n === !1 ? (ge(l), !1) : l;
  }
  if (Bn(o, "validator") && Qt(o.validator)) {
    var s = ge, c = [];
    if (ge = function(d) {
      c.push(d);
    }, r = o.validator(t), ge = s, !r) {
      var u = (c.length > 1 ? "* " : "") + c.join(`
* `);
      return c.length = 0, n === !1 ? (ge(u), r) : u;
    }
  }
  return r;
}
function Pe(e, t) {
  var n = Object.defineProperties(t, { _vueTypes_name: { value: e, writable: !0 }, isRequired: { get: function() {
    return this.required = !0, this;
  } }, def: { value: function(r) {
    return r !== void 0 || this.default ? Qt(r) || Nt(this, r, !0) === !0 ? (this.default = qt(r) ? function() {
      return [].concat(r);
    } : Tt(r) ? function() {
      return Object.assign({}, r);
    } : r, this) : (ge(this._vueTypes_name + ' - invalid default value: "' + r + '"'), this) : this;
  } } }), o = n.validator;
  return Qt(o) && (n.validator = Hi(o, n)), n;
}
function Xe(e, t) {
  var n = Pe(e, t);
  return Object.defineProperty(n, "validate", { value: function(o) {
    return Qt(this.validator) && ge(this._vueTypes_name + ` - calling .validate() will overwrite the current custom validator function. Validator info:
` + JSON.stringify(this)), this.validator = Hi(o, this), this;
  } });
}
function za(e, t, n) {
  var o, r, i = (o = t, r = {}, Object.getOwnPropertyNames(o).forEach(function(d) {
    r[d] = Object.getOwnPropertyDescriptor(o, d);
  }), Object.defineProperties({}, r));
  if (i._vueTypes_name = e, !Tt(n)) return i;
  var a, l, s = n.validator, c = _c(n, ["validator"]);
  if (Qt(s)) {
    var u = i.validator;
    u && (u = (l = (a = u).__original) !== null && l !== void 0 ? l : a), i.validator = Hi(u ? function(d) {
      return u.call(this, d) && s.call(this, d);
    } : s, i);
  }
  return Object.assign(i, c);
}
function Xo(e) {
  return e.replace(/^(?!\s*$)/gm, "  ");
}
var Ah = function() {
  return Xe("any", {});
}, Ih = function() {
  return Xe("function", { type: Function });
}, Nh = function() {
  return Xe("boolean", { type: Boolean });
}, Dh = function() {
  return Xe("string", { type: String });
}, Rh = function() {
  return Xe("number", { type: Number });
}, Hh = function() {
  return Xe("array", { type: Array });
}, Bh = function() {
  return Xe("object", { type: Object });
}, jh = function() {
  return Pe("integer", { type: Number, validator: function(e) {
    return Mh(e);
  } });
}, kh = function() {
  return Pe("symbol", { validator: function(e) {
    return typeof e == "symbol";
  } });
};
function zh(e, t) {
  if (t === void 0 && (t = "custom validation failed"), typeof e != "function") throw new TypeError("[VueTypes error]: You must provide a function as argument");
  return Pe(e.name || "<<anonymous function>>", { validator: function(n) {
    var o = e(n);
    return o || ge(this._vueTypes_name + " - " + t), o;
  } });
}
function Lh(e) {
  if (!qt(e)) throw new TypeError("[VueTypes error]: You must provide an array as argument.");
  var t = 'oneOf - value should be one of "' + e.join('", "') + '".', n = e.reduce(function(o, r) {
    if (r != null) {
      var i = r.constructor;
      o.indexOf(i) === -1 && o.push(i);
    }
    return o;
  }, []);
  return Pe("oneOf", { type: n.length > 0 ? n : void 0, validator: function(o) {
    var r = e.indexOf(o) !== -1;
    return r || ge(t), r;
  } });
}
function Fh(e) {
  if (!qt(e)) throw new TypeError("[VueTypes error]: You must provide an array as argument");
  for (var t = !1, n = [], o = 0; o < e.length; o += 1) {
    var r = e[o];
    if (Ic(r)) {
      if (To(r) && r._vueTypes_name === "oneOf") {
        n = n.concat(r.type);
        continue;
      }
      if (Qt(r.validator) && (t = !0), r.type !== !0 && r.type) {
        n = n.concat(r.type);
        continue;
      }
    }
    n.push(r);
  }
  return n = n.filter(function(i, a) {
    return n.indexOf(i) === a;
  }), Pe("oneOfType", t ? { type: n, validator: function(i) {
    var a = [], l = e.some(function(s) {
      var c = Nt(To(s) && s._vueTypes_name === "oneOf" ? s.type || null : s, i, !0);
      return typeof c == "string" && a.push(c), c === !0;
    });
    return l || ge("oneOfType - provided value does not match any of the " + a.length + ` passed-in validators:
` + Xo(a.join(`
`))), l;
  } } : { type: n });
}
function Vh(e) {
  return Pe("arrayOf", { type: Array, validator: function(t) {
    var n, o = t.every(function(r) {
      return (n = Nt(e, r, !0)) === !0;
    });
    return o || ge(`arrayOf - value validation error:
` + Xo(n)), o;
  } });
}
function Wh(e) {
  return Pe("instanceOf", { type: e });
}
function Uh(e) {
  return Pe("objectOf", { type: Object, validator: function(t) {
    var n, o = Object.keys(t).every(function(r) {
      return (n = Nt(e, t[r], !0)) === !0;
    });
    return o || ge(`objectOf - value validation error:
` + Xo(n)), o;
  } });
}
function Gh(e) {
  var t = Object.keys(e), n = t.filter(function(r) {
    var i;
    return !!(!((i = e[r]) === null || i === void 0) && i.required);
  }), o = Pe("shape", { type: Object, validator: function(r) {
    var i = this;
    if (!Tt(r)) return !1;
    var a = Object.keys(r);
    if (n.length > 0 && n.some(function(s) {
      return a.indexOf(s) === -1;
    })) {
      var l = n.filter(function(s) {
        return a.indexOf(s) === -1;
      });
      return ge(l.length === 1 ? 'shape - required property "' + l[0] + '" is not defined.' : 'shape - required properties "' + l.join('", "') + '" are not defined.'), !1;
    }
    return a.every(function(s) {
      if (t.indexOf(s) === -1) return i._vueTypes_isLoose === !0 || (ge('shape - shape definition does not include a "' + s + '" property. Allowed keys: "' + t.join('", "') + '".'), !1);
      var c = Nt(e[s], r[s], !0);
      return typeof c == "string" && ge('shape - "' + s + `" property validation error:
 ` + Xo(c)), c === !0;
    });
  } });
  return Object.defineProperty(o, "_vueTypes_isLoose", { writable: !0, value: !1 }), Object.defineProperty(o, "loose", { get: function() {
    return this._vueTypes_isLoose = !0, this;
  } }), o;
}
var ke = function() {
  function e() {
  }
  return e.extend = function(t) {
    var n = this;
    if (qt(t)) return t.forEach(function(d) {
      return n.extend(d);
    }), this;
    var o = t.name, r = t.validate, i = r !== void 0 && r, a = t.getter, l = a !== void 0 && a, s = _c(t, ["name", "validate", "getter"]);
    if (Bn(this, o)) throw new TypeError('[VueTypes error]: Type "' + o + '" already defined');
    var c, u = s.type;
    return To(u) ? (delete s.type, Object.defineProperty(this, o, l ? { get: function() {
      return za(o, u, s);
    } } : { value: function() {
      var d, p = za(o, u, s);
      return p.validator && (p.validator = (d = p.validator).bind.apply(d, [p].concat([].slice.call(arguments)))), p;
    } })) : (c = l ? { get: function() {
      var d = Object.assign({}, s);
      return i ? Xe(o, d) : Pe(o, d);
    }, enumerable: !0 } : { value: function() {
      var d, p, h = Object.assign({}, s);
      return d = i ? Xe(o, h) : Pe(o, h), h.validator && (d.validator = (p = h.validator).bind.apply(p, [d].concat([].slice.call(arguments)))), d;
    }, enumerable: !0 }, Object.defineProperty(this, o, c));
  }, Oc(e, null, [{ key: "any", get: function() {
    return Ah();
  } }, { key: "func", get: function() {
    return Ih().def(this.defaults.func);
  } }, { key: "bool", get: function() {
    return Nh().def(this.defaults.bool);
  } }, { key: "string", get: function() {
    return Dh().def(this.defaults.string);
  } }, { key: "number", get: function() {
    return Rh().def(this.defaults.number);
  } }, { key: "array", get: function() {
    return Hh().def(this.defaults.array);
  } }, { key: "object", get: function() {
    return Bh().def(this.defaults.object);
  } }, { key: "integer", get: function() {
    return jh().def(this.defaults.integer);
  } }, { key: "symbol", get: function() {
    return kh();
  } }]), e;
}();
function Nc(e) {
  var t;
  return e === void 0 && (e = { func: function() {
  }, bool: !0, string: "", number: 0, array: function() {
    return [];
  }, object: function() {
    return {};
  }, integer: 0 }), (t = function(n) {
    function o() {
      return n.apply(this, arguments) || this;
    }
    return Pc(o, n), Oc(o, null, [{ key: "sensibleDefaults", get: function() {
      return bo({}, this.defaults);
    }, set: function(r) {
      this.defaults = r !== !1 ? bo({}, r !== !0 ? r : e) : {};
    } }]), o;
  }(ke)).defaults = bo({}, e), t;
}
ke.defaults = {}, ke.custom = zh, ke.oneOf = Lh, ke.instanceOf = Wh, ke.oneOfType = Fh, ke.arrayOf = Vh, ke.objectOf = Uh, ke.shape = Gh, ke.utils = { validate: function(e, t) {
  return Nt(t, e, !0) === !0;
}, toType: function(e, t, n) {
  return n === void 0 && (n = !1), n ? Xe(e, t) : Pe(e, t);
} };
(function(e) {
  function t() {
    return e.apply(this, arguments) || this;
  }
  return Pc(t, e), t;
})(Nc());
const M = Nc({
  func: void 0,
  bool: void 0,
  string: void 0,
  number: void 0,
  array: void 0,
  object: void 0,
  integer: void 0
});
M.extend([{
  name: "looseBool",
  getter: !0,
  type: Boolean,
  default: void 0
}, {
  name: "style",
  getter: !0,
  type: [String, Object],
  default: void 0
}, {
  name: "VueNode",
  getter: !0,
  type: null
}]);
function Xh(e) {
  return e.default = void 0, e;
}
const jn = (e, t, n) => {
  Ai(e, `[ant-design-vue: ${t}] ${n}`);
};
function Kh() {
  return "";
}
function Yh(e) {
  return e ? e.ownerDocument : window.document;
}
function Dc() {
}
const qh = () => ({
  action: M.oneOfType([M.string, M.arrayOf(M.string)]).def([]),
  showAction: M.any.def([]),
  hideAction: M.any.def([]),
  getPopupClassNameFromAlign: M.any.def(Kh),
  onPopupVisibleChange: Function,
  afterPopupVisibleChange: M.func.def(Dc),
  popup: M.any,
  arrow: M.bool.def(!0),
  popupStyle: {
    type: Object,
    default: void 0
  },
  prefixCls: M.string.def("rc-trigger-popup"),
  popupClassName: M.string.def(""),
  popupPlacement: String,
  builtinPlacements: M.object,
  popupTransitionName: String,
  popupAnimation: M.any,
  mouseEnterDelay: M.number.def(0),
  mouseLeaveDelay: M.number.def(0.1),
  zIndex: Number,
  focusDelay: M.number.def(0),
  blurDelay: M.number.def(0.15),
  getPopupContainer: Function,
  getDocument: M.func.def(Yh),
  forceRender: {
    type: Boolean,
    default: void 0
  },
  destroyPopupOnHide: {
    type: Boolean,
    default: !1
  },
  mask: {
    type: Boolean,
    default: !1
  },
  maskClosable: {
    type: Boolean,
    default: !0
  },
  // onPopupAlign: PropTypes.func.def(noop),
  popupAlign: M.object.def(() => ({})),
  popupVisible: {
    type: Boolean,
    default: void 0
  },
  defaultPopupVisible: {
    type: Boolean,
    default: !1
  },
  maskTransitionName: String,
  maskAnimation: String,
  stretch: String,
  alignPoint: {
    type: Boolean,
    default: void 0
  },
  autoDestroy: {
    type: Boolean,
    default: !1
  },
  mobile: Object,
  getTriggerDOMNode: Function
}), Bi = {
  visible: Boolean,
  prefixCls: String,
  zIndex: Number,
  destroyPopupOnHide: Boolean,
  forceRender: Boolean,
  arrow: {
    type: Boolean,
    default: !0
  },
  // Legacy Motion
  animation: [String, Object],
  transitionName: String,
  // Measure
  stretch: {
    type: String
  },
  // Align
  align: {
    type: Object
  },
  point: {
    type: Object
  },
  getRootDomNode: {
    type: Function
  },
  getClassNameFromAlign: {
    type: Function
  },
  onAlign: {
    type: Function
  },
  onMouseenter: {
    type: Function
  },
  onMouseleave: {
    type: Function
  },
  onMousedown: {
    type: Function
  },
  onTouchstart: {
    type: Function
  }
}, Qh = f(f({}, Bi), {
  mobile: {
    type: Object
  }
}), Zh = f(f({}, Bi), {
  mask: Boolean,
  mobile: {
    type: Object
  },
  maskAnimation: String,
  maskTransitionName: String
});
function ji(e) {
  let {
    prefixCls: t,
    animation: n,
    transitionName: o
  } = e;
  return n ? {
    name: `${t}-${n}`
  } : o ? {
    name: o
  } : {};
}
function Rc(e) {
  const {
    prefixCls: t,
    visible: n,
    zIndex: o,
    mask: r,
    maskAnimation: i,
    maskTransitionName: a
  } = e;
  if (!r)
    return null;
  let l = {};
  return (a || i) && (l = ji({
    prefixCls: t,
    transitionName: a,
    animation: i
  })), g($t, D({
    appear: !0
  }, l), {
    default: () => [_n(g("div", {
      style: {
        zIndex: o
      },
      class: `${t}-mask`
    }, null), [[Ed("if"), n]])]
  });
}
Rc.displayName = "Mask";
const Jh = F({
  compatConfig: {
    MODE: 3
  },
  name: "MobilePopupInner",
  inheritAttrs: !1,
  props: Qh,
  emits: ["mouseenter", "mouseleave", "mousedown", "touchstart", "align"],
  setup(e, t) {
    let {
      expose: n,
      slots: o
    } = t;
    const r = ne();
    return n({
      forceAlign: () => {
      },
      getElement: () => r.value
    }), () => {
      var i;
      const {
        zIndex: a,
        visible: l,
        prefixCls: s,
        mobile: {
          popupClassName: c,
          popupStyle: u,
          popupMotion: d = {},
          popupRender: p
        } = {}
      } = e, h = f({
        zIndex: a
      }, u);
      let v = Re((i = o.default) === null || i === void 0 ? void 0 : i.call(o));
      v.length > 1 && (v = g("div", {
        class: `${s}-content`
      }, [v])), p && (v = p(v));
      const y = K(s, c);
      return g($t, D({
        ref: r
      }, d), {
        default: () => [l ? g("div", {
          class: y,
          style: h
        }, [v]) : null]
      });
    };
  }
});
var eg = function(e, t, n, o) {
  function r(i) {
    return i instanceof n ? i : new n(function(a) {
      a(i);
    });
  }
  return new (n || (n = Promise))(function(i, a) {
    function l(u) {
      try {
        c(o.next(u));
      } catch (d) {
        a(d);
      }
    }
    function s(u) {
      try {
        c(o.throw(u));
      } catch (d) {
        a(d);
      }
    }
    function c(u) {
      u.done ? i(u.value) : r(u.value).then(l, s);
    }
    c((o = o.apply(e, t || [])).next());
  });
};
const La = ["measure", "align", null, "motion"], tg = (e, t) => {
  const n = z(null), o = z(), r = z(!1);
  function i(s) {
    r.value || (n.value = s);
  }
  function a() {
    ce.cancel(o.value);
  }
  function l(s) {
    a(), o.value = ce(() => {
      let c = n.value;
      switch (n.value) {
        case "align":
          c = "motion";
          break;
        case "motion":
          c = "stable";
          break;
      }
      i(c), s == null || s();
    });
  }
  return J(e, () => {
    i("measure");
  }, {
    immediate: !0,
    flush: "post"
  }), Ne(() => {
    J(n, () => {
      switch (n.value) {
        case "measure":
          t();
          break;
      }
      n.value && (o.value = ce(() => eg(void 0, void 0, void 0, function* () {
        const s = La.indexOf(n.value), c = La[s + 1];
        c && s !== -1 && i(c);
      })));
    }, {
      immediate: !0,
      flush: "post"
    });
  }), Ie(() => {
    r.value = !0, a();
  }), [n, l];
}, ng = (e) => {
  const t = z({
    width: 0,
    height: 0
  });
  function n(r) {
    t.value = {
      width: r.offsetWidth,
      height: r.offsetHeight
    };
  }
  return [_(() => {
    const r = {};
    if (e.value) {
      const {
        width: i,
        height: a
      } = t.value;
      e.value.indexOf("height") !== -1 && a ? r.height = `${a}px` : e.value.indexOf("minHeight") !== -1 && a && (r.minHeight = `${a}px`), e.value.indexOf("width") !== -1 && i ? r.width = `${i}px` : e.value.indexOf("minWidth") !== -1 && i && (r.minWidth = `${i}px`);
    }
    return r;
  }), n];
};
function Fa(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Va(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Fa(Object(n), !0).forEach(function(o) {
      og(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Fa(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function oi(e) {
  "@babel/helpers - typeof";
  return oi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, oi(e);
}
function og(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var vn, rg = {
  Webkit: "-webkit-",
  Moz: "-moz-",
  // IE did it wrong again ...
  ms: "-ms-",
  O: "-o-"
};
function Eo() {
  if (vn !== void 0)
    return vn;
  vn = "";
  var e = document.createElement("p").style, t = "Transform";
  for (var n in rg)
    n + t in e && (vn = n);
  return vn;
}
function Hc() {
  return Eo() ? "".concat(Eo(), "TransitionProperty") : "transitionProperty";
}
function Ko() {
  return Eo() ? "".concat(Eo(), "Transform") : "transform";
}
function Wa(e, t) {
  var n = Hc();
  n && (e.style[n] = t, n !== "transitionProperty" && (e.style.transitionProperty = t));
}
function xr(e, t) {
  var n = Ko();
  n && (e.style[n] = t, n !== "transform" && (e.style.transform = t));
}
function ig(e) {
  return e.style.transitionProperty || e.style[Hc()];
}
function ag(e) {
  var t = window.getComputedStyle(e, null), n = t.getPropertyValue("transform") || t.getPropertyValue(Ko());
  if (n && n !== "none") {
    var o = n.replace(/[^0-9\-.,]/g, "").split(",");
    return {
      x: parseFloat(o[12] || o[4], 0),
      y: parseFloat(o[13] || o[5], 0)
    };
  }
  return {
    x: 0,
    y: 0
  };
}
var lg = /matrix\((.*)\)/, sg = /matrix3d\((.*)\)/;
function cg(e, t) {
  var n = window.getComputedStyle(e, null), o = n.getPropertyValue("transform") || n.getPropertyValue(Ko());
  if (o && o !== "none") {
    var r, i = o.match(lg);
    if (i)
      i = i[1], r = i.split(",").map(function(l) {
        return parseFloat(l, 10);
      }), r[4] = t.x, r[5] = t.y, xr(e, "matrix(".concat(r.join(","), ")"));
    else {
      var a = o.match(sg)[1];
      r = a.split(",").map(function(l) {
        return parseFloat(l, 10);
      }), r[12] = t.x, r[13] = t.y, xr(e, "matrix3d(".concat(r.join(","), ")"));
    }
  } else
    xr(e, "translateX(".concat(t.x, "px) translateY(").concat(t.y, "px) translateZ(0)"));
}
var ug = /[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source, Yn;
function Ua(e) {
  var t = e.style.display;
  e.style.display = "none", e.offsetHeight, e.style.display = t;
}
function Ft(e, t, n) {
  var o = n;
  if (oi(t) === "object") {
    for (var r in t)
      t.hasOwnProperty(r) && Ft(e, r, t[r]);
    return;
  }
  if (typeof o < "u") {
    typeof o == "number" && (o = "".concat(o, "px")), e.style[t] = o;
    return;
  }
  return Yn(e, t);
}
function dg(e) {
  var t, n, o, r = e.ownerDocument, i = r.body, a = r && r.documentElement;
  return t = e.getBoundingClientRect(), n = Math.floor(t.left), o = Math.floor(t.top), n -= a.clientLeft || i.clientLeft || 0, o -= a.clientTop || i.clientTop || 0, {
    left: n,
    top: o
  };
}
function Bc(e, t) {
  var n = e["page".concat(t ? "Y" : "X", "Offset")], o = "scroll".concat(t ? "Top" : "Left");
  if (typeof n != "number") {
    var r = e.document;
    n = r.documentElement[o], typeof n != "number" && (n = r.body[o]);
  }
  return n;
}
function jc(e) {
  return Bc(e);
}
function kc(e) {
  return Bc(e, !0);
}
function kn(e) {
  var t = dg(e), n = e.ownerDocument, o = n.defaultView || n.parentWindow;
  return t.left += jc(o), t.top += kc(o), t;
}
function ki(e) {
  return e != null && e == e.window;
}
function zc(e) {
  return ki(e) ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
}
function fg(e, t, n) {
  var o = n, r = "", i = zc(e);
  return o = o || i.defaultView.getComputedStyle(e, null), o && (r = o.getPropertyValue(t) || o[t]), r;
}
var pg = new RegExp("^(".concat(ug, ")(?!px)[a-z%]+$"), "i"), hg = /^(top|right|bottom|left)$/, Sr = "currentStyle", wr = "runtimeStyle", ft = "left", gg = "px";
function vg(e, t) {
  var n = e[Sr] && e[Sr][t];
  if (pg.test(n) && !hg.test(t)) {
    var o = e.style, r = o[ft], i = e[wr][ft];
    e[wr][ft] = e[Sr][ft], o[ft] = t === "fontSize" ? "1em" : n || 0, n = o.pixelLeft + gg, o[ft] = r, e[wr][ft] = i;
  }
  return n === "" ? "auto" : n;
}
typeof window < "u" && (Yn = window.getComputedStyle ? fg : vg);
function io(e, t) {
  return e === "left" ? t.useCssRight ? "right" : e : t.useCssBottom ? "bottom" : e;
}
function Ga(e) {
  if (e === "left")
    return "right";
  if (e === "right")
    return "left";
  if (e === "top")
    return "bottom";
  if (e === "bottom")
    return "top";
}
function Xa(e, t, n) {
  Ft(e, "position") === "static" && (e.style.position = "relative");
  var o = -999, r = -999, i = io("left", n), a = io("top", n), l = Ga(i), s = Ga(a);
  i !== "left" && (o = 999), a !== "top" && (r = 999);
  var c = "", u = kn(e);
  ("left" in t || "top" in t) && (c = ig(e) || "", Wa(e, "none")), "left" in t && (e.style[l] = "", e.style[i] = "".concat(o, "px")), "top" in t && (e.style[s] = "", e.style[a] = "".concat(r, "px")), Ua(e);
  var d = kn(e), p = {};
  for (var h in t)
    if (t.hasOwnProperty(h)) {
      var v = io(h, n), y = h === "left" ? o : r, x = u[h] - d[h];
      v === h ? p[v] = y + x : p[v] = y - x;
    }
  Ft(e, p), Ua(e), ("left" in t || "top" in t) && Wa(e, c);
  var m = {};
  for (var C in t)
    if (t.hasOwnProperty(C)) {
      var w = io(C, n), O = t[C] - u[C];
      C === w ? m[w] = p[w] + O : m[w] = p[w] - O;
    }
  Ft(e, m);
}
function mg(e, t) {
  var n = kn(e), o = ag(e), r = {
    x: o.x,
    y: o.y
  };
  "left" in t && (r.x = o.x + t.left - n.left), "top" in t && (r.y = o.y + t.top - n.top), cg(e, r);
}
function bg(e, t, n) {
  if (n.ignoreShake) {
    var o = kn(e), r = o.left.toFixed(0), i = o.top.toFixed(0), a = t.left.toFixed(0), l = t.top.toFixed(0);
    if (r === a && i === l)
      return;
  }
  n.useCssRight || n.useCssBottom ? Xa(e, t, n) : n.useCssTransform && Ko() in document.body.style ? mg(e, t) : Xa(e, t, n);
}
function zi(e, t) {
  for (var n = 0; n < e.length; n++)
    t(e[n]);
}
function Lc(e) {
  return Yn(e, "boxSizing") === "border-box";
}
var yg = ["margin", "border", "padding"], ri = -1, Cg = 2, ii = 1, xg = 0;
function Sg(e, t, n) {
  var o = {}, r = e.style, i;
  for (i in t)
    t.hasOwnProperty(i) && (o[i] = r[i], r[i] = t[i]);
  n.call(e);
  for (i in t)
    t.hasOwnProperty(i) && (r[i] = o[i]);
}
function yn(e, t, n) {
  var o = 0, r, i, a;
  for (i = 0; i < t.length; i++)
    if (r = t[i], r)
      for (a = 0; a < n.length; a++) {
        var l = void 0;
        r === "border" ? l = "".concat(r).concat(n[a], "Width") : l = r + n[a], o += parseFloat(Yn(e, l)) || 0;
      }
  return o;
}
var We = {
  getParent: function(t) {
    var n = t;
    do
      n.nodeType === 11 && n.host ? n = n.host : n = n.parentNode;
    while (n && n.nodeType !== 1 && n.nodeType !== 9);
    return n;
  }
};
zi(["Width", "Height"], function(e) {
  We["doc".concat(e)] = function(t) {
    var n = t.document;
    return Math.max(
      // firefox chrome documentElement.scrollHeight< body.scrollHeight
      // ie standard mode : documentElement.scrollHeight> body.scrollHeight
      n.documentElement["scroll".concat(e)],
      // quirks : documentElement.scrollHeight 最大等于可视窗口多一点？
      n.body["scroll".concat(e)],
      We["viewport".concat(e)](n)
    );
  }, We["viewport".concat(e)] = function(t) {
    var n = "client".concat(e), o = t.document, r = o.body, i = o.documentElement, a = i[n];
    return o.compatMode === "CSS1Compat" && a || r && r[n] || a;
  };
});
function Ka(e, t, n) {
  var o = n;
  if (ki(e))
    return t === "width" ? We.viewportWidth(e) : We.viewportHeight(e);
  if (e.nodeType === 9)
    return t === "width" ? We.docWidth(e) : We.docHeight(e);
  var r = t === "width" ? ["Left", "Right"] : ["Top", "Bottom"], i = Math.floor(t === "width" ? e.getBoundingClientRect().width : e.getBoundingClientRect().height), a = Lc(e), l = 0;
  (i == null || i <= 0) && (i = void 0, l = Yn(e, t), (l == null || Number(l) < 0) && (l = e.style[t] || 0), l = Math.floor(parseFloat(l)) || 0), o === void 0 && (o = a ? ii : ri);
  var s = i !== void 0 || a, c = i || l;
  return o === ri ? s ? c - yn(e, ["border", "padding"], r) : l : s ? o === ii ? c : c + (o === Cg ? -yn(e, ["border"], r) : yn(e, ["margin"], r)) : l + yn(e, yg.slice(o), r);
}
var wg = {
  position: "absolute",
  visibility: "hidden",
  display: "block"
};
function Ya() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  var o, r = t[0];
  return r.offsetWidth !== 0 ? o = Ka.apply(void 0, t) : Sg(r, wg, function() {
    o = Ka.apply(void 0, t);
  }), o;
}
zi(["width", "height"], function(e) {
  var t = e.charAt(0).toUpperCase() + e.slice(1);
  We["outer".concat(t)] = function(o, r) {
    return o && Ya(o, e, r ? xg : ii);
  };
  var n = e === "width" ? ["Left", "Right"] : ["Top", "Bottom"];
  We[e] = function(o, r) {
    var i = r;
    if (i !== void 0) {
      if (o) {
        var a = Lc(o);
        return a && (i += yn(o, ["padding", "border"], n)), Ft(o, e, i);
      }
      return;
    }
    return o && Ya(o, e, ri);
  };
});
function Fc(e, t) {
  for (var n in t)
    t.hasOwnProperty(n) && (e[n] = t[n]);
  return e;
}
var G = {
  getWindow: function(t) {
    if (t && t.document && t.setTimeout)
      return t;
    var n = t.ownerDocument || t;
    return n.defaultView || n.parentWindow;
  },
  getDocument: zc,
  offset: function(t, n, o) {
    if (typeof n < "u")
      bg(t, n, o || {});
    else
      return kn(t);
  },
  isWindow: ki,
  each: zi,
  css: Ft,
  clone: function(t) {
    var n, o = {};
    for (n in t)
      t.hasOwnProperty(n) && (o[n] = t[n]);
    var r = t.overflow;
    if (r)
      for (n in t)
        t.hasOwnProperty(n) && (o.overflow[n] = t.overflow[n]);
    return o;
  },
  mix: Fc,
  getWindowScrollLeft: function(t) {
    return jc(t);
  },
  getWindowScrollTop: function(t) {
    return kc(t);
  },
  merge: function() {
    for (var t = {}, n = 0; n < arguments.length; n++)
      G.mix(t, n < 0 || arguments.length <= n ? void 0 : arguments[n]);
    return t;
  },
  viewportWidth: 0,
  viewportHeight: 0
};
Fc(G, We);
var $r = G.getParent;
function ai(e) {
  if (G.isWindow(e) || e.nodeType === 9)
    return null;
  var t = G.getDocument(e), n = t.body, o, r = G.css(e, "position"), i = r === "fixed" || r === "absolute";
  if (!i)
    return e.nodeName.toLowerCase() === "html" ? null : $r(e);
  for (o = $r(e); o && o !== n && o.nodeType !== 9; o = $r(o))
    if (r = G.css(o, "position"), r !== "static")
      return o;
  return null;
}
var qa = G.getParent;
function $g(e) {
  if (G.isWindow(e) || e.nodeType === 9)
    return !1;
  var t = G.getDocument(e), n = t.body, o = null;
  for (
    o = qa(e);
    // 修复元素位于 document.documentElement 下导致崩溃问题
    o && o !== n && o !== t;
    o = qa(o)
  ) {
    var r = G.css(o, "position");
    if (r === "fixed")
      return !0;
  }
  return !1;
}
function Li(e, t) {
  for (var n = {
    left: 0,
    right: 1 / 0,
    top: 0,
    bottom: 1 / 0
  }, o = ai(e), r = G.getDocument(e), i = r.defaultView || r.parentWindow, a = r.body, l = r.documentElement; o; ) {
    if ((navigator.userAgent.indexOf("MSIE") === -1 || o.clientWidth !== 0) && // body may have overflow set on it, yet we still get the entire
    // viewport. In some browsers, el.offsetParent may be
    // document.documentElement, so check for that too.
    o !== a && o !== l && G.css(o, "overflow") !== "visible") {
      var s = G.offset(o);
      s.left += o.clientLeft, s.top += o.clientTop, n.top = Math.max(n.top, s.top), n.right = Math.min(
        n.right,
        // consider area without scrollBar
        s.left + o.clientWidth
      ), n.bottom = Math.min(n.bottom, s.top + o.clientHeight), n.left = Math.max(n.left, s.left);
    } else if (o === a || o === l)
      break;
    o = ai(o);
  }
  var c = null;
  if (!G.isWindow(e) && e.nodeType !== 9) {
    c = e.style.position;
    var u = G.css(e, "position");
    u === "absolute" && (e.style.position = "fixed");
  }
  var d = G.getWindowScrollLeft(i), p = G.getWindowScrollTop(i), h = G.viewportWidth(i), v = G.viewportHeight(i), y = l.scrollWidth, x = l.scrollHeight, m = window.getComputedStyle(a);
  if (m.overflowX === "hidden" && (y = i.innerWidth), m.overflowY === "hidden" && (x = i.innerHeight), e.style && (e.style.position = c), t || $g(e))
    n.left = Math.max(n.left, d), n.top = Math.max(n.top, p), n.right = Math.min(n.right, d + h), n.bottom = Math.min(n.bottom, p + v);
  else {
    var C = Math.max(y, d + h);
    n.right = Math.min(n.right, C);
    var w = Math.max(x, p + v);
    n.bottom = Math.min(n.bottom, w);
  }
  return n.top >= 0 && n.left >= 0 && n.bottom > n.top && n.right > n.left ? n : null;
}
function Og(e, t, n, o) {
  var r = G.clone(e), i = {
    width: t.width,
    height: t.height
  };
  return o.adjustX && r.left < n.left && (r.left = n.left), o.resizeWidth && r.left >= n.left && r.left + i.width > n.right && (i.width -= r.left + i.width - n.right), o.adjustX && r.left + i.width > n.right && (r.left = Math.max(n.right - i.width, n.left)), o.adjustY && r.top < n.top && (r.top = n.top), o.resizeHeight && r.top >= n.top && r.top + i.height > n.bottom && (i.height -= r.top + i.height - n.bottom), o.adjustY && r.top + i.height > n.bottom && (r.top = Math.max(n.bottom - i.height, n.top)), G.mix(r, i);
}
function Fi(e) {
  var t, n, o;
  if (!G.isWindow(e) && e.nodeType !== 9)
    t = G.offset(e), n = G.outerWidth(e), o = G.outerHeight(e);
  else {
    var r = G.getWindow(e);
    t = {
      left: G.getWindowScrollLeft(r),
      top: G.getWindowScrollTop(r)
    }, n = G.viewportWidth(r), o = G.viewportHeight(r);
  }
  return t.width = n, t.height = o, t;
}
function Qa(e, t) {
  var n = t.charAt(0), o = t.charAt(1), r = e.width, i = e.height, a = e.left, l = e.top;
  return n === "c" ? l += i / 2 : n === "b" && (l += i), o === "c" ? a += r / 2 : o === "r" && (a += r), {
    left: a,
    top: l
  };
}
function ao(e, t, n, o, r) {
  var i = Qa(t, n[1]), a = Qa(e, n[0]), l = [a.left - i.left, a.top - i.top];
  return {
    left: Math.round(e.left - l[0] + o[0] - r[0]),
    top: Math.round(e.top - l[1] + o[1] - r[1])
  };
}
function Za(e, t, n) {
  return e.left < n.left || e.left + t.width > n.right;
}
function Ja(e, t, n) {
  return e.top < n.top || e.top + t.height > n.bottom;
}
function Pg(e, t, n) {
  return e.left > n.right || e.left + t.width < n.left;
}
function _g(e, t, n) {
  return e.top > n.bottom || e.top + t.height < n.top;
}
function lo(e, t, n) {
  var o = [];
  return G.each(e, function(r) {
    o.push(r.replace(t, function(i) {
      return n[i];
    }));
  }), o;
}
function so(e, t) {
  return e[t] = -e[t], e;
}
function el(e, t) {
  var n;
  return /%$/.test(e) ? n = parseInt(e.substring(0, e.length - 1), 10) / 100 * t : n = parseInt(e, 10), n || 0;
}
function tl(e, t) {
  e[0] = el(e[0], t.width), e[1] = el(e[1], t.height);
}
function Vc(e, t, n, o) {
  var r = n.points, i = n.offset || [0, 0], a = n.targetOffset || [0, 0], l = n.overflow, s = n.source || e;
  i = [].concat(i), a = [].concat(a), l = l || {};
  var c = {}, u = 0, d = !!(l && l.alwaysByViewport), p = Li(s, d), h = Fi(s);
  tl(i, h), tl(a, t);
  var v = ao(h, t, r, i, a), y = G.merge(h, v);
  if (p && (l.adjustX || l.adjustY) && o) {
    if (l.adjustX && Za(v, h, p)) {
      var x = lo(r, /[lr]/gi, {
        l: "r",
        r: "l"
      }), m = so(i, 0), C = so(a, 0), w = ao(h, t, x, m, C);
      Pg(w, h, p) || (u = 1, r = x, i = m, a = C);
    }
    if (l.adjustY && Ja(v, h, p)) {
      var O = lo(r, /[tb]/gi, {
        t: "b",
        b: "t"
      }), $ = so(i, 1), P = so(a, 1), b = ao(h, t, O, $, P);
      _g(b, h, p) || (u = 1, r = O, i = $, a = P);
    }
    u && (v = ao(h, t, r, i, a), G.mix(y, v));
    var T = Za(v, h, p), N = Ja(v, h, p);
    if (T || N) {
      var E = r;
      T && (E = lo(r, /[lr]/gi, {
        l: "r",
        r: "l"
      })), N && (E = lo(r, /[tb]/gi, {
        t: "b",
        b: "t"
      })), r = E, i = n.offset || [0, 0], a = n.targetOffset || [0, 0];
    }
    c.adjustX = l.adjustX && T, c.adjustY = l.adjustY && N, (c.adjustX || c.adjustY) && (y = Og(v, h, p, c));
  }
  return y.width !== h.width && G.css(s, "width", G.width(s) + y.width - h.width), y.height !== h.height && G.css(s, "height", G.height(s) + y.height - h.height), G.offset(s, {
    left: y.left,
    top: y.top
  }, {
    useCssRight: n.useCssRight,
    useCssBottom: n.useCssBottom,
    useCssTransform: n.useCssTransform,
    ignoreShake: n.ignoreShake
  }), {
    points: r,
    offset: i,
    targetOffset: a,
    overflow: c
  };
}
function Tg(e, t) {
  var n = Li(e, t), o = Fi(e);
  return !n || o.left + o.width <= n.left || o.top + o.height <= n.top || o.left >= n.right || o.top >= n.bottom;
}
function Vi(e, t, n) {
  var o = n.target || t, r = Fi(o), i = !Tg(o, n.overflow && n.overflow.alwaysByViewport);
  return Vc(e, r, n, i);
}
Vi.__getOffsetParent = ai;
Vi.__getVisibleRectForElement = Li;
function Eg(e, t, n) {
  var o, r, i = G.getDocument(e), a = i.defaultView || i.parentWindow, l = G.getWindowScrollLeft(a), s = G.getWindowScrollTop(a), c = G.viewportWidth(a), u = G.viewportHeight(a);
  "pageX" in t ? o = t.pageX : o = l + t.clientX, "pageY" in t ? r = t.pageY : r = s + t.clientY;
  var d = {
    left: o,
    top: r,
    width: 0,
    height: 0
  }, p = o >= 0 && o <= l + c && r >= 0 && r <= s + u, h = [n.points[0], "cc"];
  return Vc(e, d, Va(Va({}, n), {}, {
    points: h
  }), p);
}
function zn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1, r = e;
  if (Array.isArray(e) && (r = Ot(e)[0]), !r)
    return null;
  const i = Md(r, t, o);
  return i.props = n ? f(f({}, i.props), t) : i.props, nt(typeof i.props.class != "object", "class must be string"), i;
}
const Wc = (e) => {
  if (!e)
    return !1;
  if (e.offsetParent)
    return !0;
  if (e.getBBox) {
    const t = e.getBBox();
    if (t.width || t.height)
      return !0;
  }
  if (e.getBoundingClientRect) {
    const t = e.getBoundingClientRect();
    if (t.width || t.height)
      return !0;
  }
  return !1;
};
function Mg(e, t) {
  return e === t ? !0 : !e || !t ? !1 : "pageX" in t && "pageY" in t ? e.pageX === t.pageX && e.pageY === t.pageY : "clientX" in t && "clientY" in t ? e.clientX === t.clientX && e.clientY === t.clientY : !1;
}
function Ag(e, t) {
  e !== document.activeElement && vt(t, e) && typeof e.focus == "function" && e.focus();
}
function nl(e, t) {
  let n = null, o = null;
  function r(a) {
    let [{
      target: l
    }] = a;
    if (!document.documentElement.contains(l)) return;
    const {
      width: s,
      height: c
    } = l.getBoundingClientRect(), u = Math.floor(s), d = Math.floor(c);
    (n !== u || o !== d) && Promise.resolve().then(() => {
      t({
        width: u,
        height: d
      });
    }), n = u, o = d;
  }
  const i = new bf(r);
  return e && i.observe(e), () => {
    i.disconnect();
  };
}
const Ig = (e, t) => {
  let n = !1, o = null;
  function r() {
    clearTimeout(o);
  }
  function i(a) {
    if (!n || a === !0) {
      if (e() === !1)
        return;
      n = !0, r(), o = setTimeout(() => {
        n = !1;
      }, t.value);
    } else
      r(), o = setTimeout(() => {
        n = !1, i();
      }, t.value);
  }
  return [i, () => {
    n = !1, r();
  }];
};
function Ng() {
  this.__data__ = [], this.size = 0;
}
function Uc(e, t) {
  return e === t || e !== e && t !== t;
}
function Yo(e, t) {
  for (var n = e.length; n--; )
    if (Uc(e[n][0], t))
      return n;
  return -1;
}
var Dg = Array.prototype, Rg = Dg.splice;
function Hg(e) {
  var t = this.__data__, n = Yo(t, e);
  if (n < 0)
    return !1;
  var o = t.length - 1;
  return n == o ? t.pop() : Rg.call(t, n, 1), --this.size, !0;
}
function Bg(e) {
  var t = this.__data__, n = Yo(t, e);
  return n < 0 ? void 0 : t[n][1];
}
function jg(e) {
  return Yo(this.__data__, e) > -1;
}
function kg(e, t) {
  var n = this.__data__, o = Yo(n, e);
  return o < 0 ? (++this.size, n.push([e, t])) : n[o][1] = t, this;
}
function ot(e) {
  var t = -1, n = e == null ? 0 : e.length;
  for (this.clear(); ++t < n; ) {
    var o = e[t];
    this.set(o[0], o[1]);
  }
}
ot.prototype.clear = Ng;
ot.prototype.delete = Hg;
ot.prototype.get = Bg;
ot.prototype.has = jg;
ot.prototype.set = kg;
function zg() {
  this.__data__ = new ot(), this.size = 0;
}
function Lg(e) {
  var t = this.__data__, n = t.delete(e);
  return this.size = t.size, n;
}
function Fg(e) {
  return this.__data__.get(e);
}
function Vg(e) {
  return this.__data__.has(e);
}
var Gc = typeof global == "object" && global && global.Object === Object && global, Wg = typeof self == "object" && self && self.Object === Object && self, rt = Gc || Wg || Function("return this")(), Zt = rt.Symbol, Xc = Object.prototype, Ug = Xc.hasOwnProperty, Gg = Xc.toString, mn = Zt ? Zt.toStringTag : void 0;
function Xg(e) {
  var t = Ug.call(e, mn), n = e[mn];
  try {
    e[mn] = void 0;
    var o = !0;
  } catch {
  }
  var r = Gg.call(e);
  return o && (t ? e[mn] = n : delete e[mn]), r;
}
var Kg = Object.prototype, Yg = Kg.toString;
function qg(e) {
  return Yg.call(e);
}
var Qg = "[object Null]", Zg = "[object Undefined]", ol = Zt ? Zt.toStringTag : void 0;
function qn(e) {
  return e == null ? e === void 0 ? Zg : Qg : ol && ol in Object(e) ? Xg(e) : qg(e);
}
function Kc(e) {
  var t = typeof e;
  return e != null && (t == "object" || t == "function");
}
var Jg = "[object AsyncFunction]", ev = "[object Function]", tv = "[object GeneratorFunction]", nv = "[object Proxy]";
function Yc(e) {
  if (!Kc(e))
    return !1;
  var t = qn(e);
  return t == ev || t == tv || t == Jg || t == nv;
}
var Or = rt["__core-js_shared__"], rl = function() {
  var e = /[^.]+$/.exec(Or && Or.keys && Or.keys.IE_PROTO || "");
  return e ? "Symbol(src)_1." + e : "";
}();
function ov(e) {
  return !!rl && rl in e;
}
var rv = Function.prototype, iv = rv.toString;
function Dt(e) {
  if (e != null) {
    try {
      return iv.call(e);
    } catch {
    }
    try {
      return e + "";
    } catch {
    }
  }
  return "";
}
var av = /[\\^$.*+?()[\]{}|]/g, lv = /^\[object .+?Constructor\]$/, sv = Function.prototype, cv = Object.prototype, uv = sv.toString, dv = cv.hasOwnProperty, fv = RegExp(
  "^" + uv.call(dv).replace(av, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function pv(e) {
  if (!Kc(e) || ov(e))
    return !1;
  var t = Yc(e) ? fv : lv;
  return t.test(Dt(e));
}
function hv(e, t) {
  return e == null ? void 0 : e[t];
}
function on(e, t) {
  var n = hv(e, t);
  return pv(n) ? n : void 0;
}
var Ln = on(rt, "Map"), Fn = on(Object, "create");
function gv() {
  this.__data__ = Fn ? Fn(null) : {}, this.size = 0;
}
function vv(e) {
  var t = this.has(e) && delete this.__data__[e];
  return this.size -= t ? 1 : 0, t;
}
var mv = "__lodash_hash_undefined__", bv = Object.prototype, yv = bv.hasOwnProperty;
function Cv(e) {
  var t = this.__data__;
  if (Fn) {
    var n = t[e];
    return n === mv ? void 0 : n;
  }
  return yv.call(t, e) ? t[e] : void 0;
}
var xv = Object.prototype, Sv = xv.hasOwnProperty;
function wv(e) {
  var t = this.__data__;
  return Fn ? t[e] !== void 0 : Sv.call(t, e);
}
var $v = "__lodash_hash_undefined__";
function Ov(e, t) {
  var n = this.__data__;
  return this.size += this.has(e) ? 0 : 1, n[e] = Fn && t === void 0 ? $v : t, this;
}
function Et(e) {
  var t = -1, n = e == null ? 0 : e.length;
  for (this.clear(); ++t < n; ) {
    var o = e[t];
    this.set(o[0], o[1]);
  }
}
Et.prototype.clear = gv;
Et.prototype.delete = vv;
Et.prototype.get = Cv;
Et.prototype.has = wv;
Et.prototype.set = Ov;
function Pv() {
  this.size = 0, this.__data__ = {
    hash: new Et(),
    map: new (Ln || ot)(),
    string: new Et()
  };
}
function _v(e) {
  var t = typeof e;
  return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function qo(e, t) {
  var n = e.__data__;
  return _v(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
function Tv(e) {
  var t = qo(this, e).delete(e);
  return this.size -= t ? 1 : 0, t;
}
function Ev(e) {
  return qo(this, e).get(e);
}
function Mv(e) {
  return qo(this, e).has(e);
}
function Av(e, t) {
  var n = qo(this, e), o = n.size;
  return n.set(e, t), this.size += n.size == o ? 0 : 1, this;
}
function Rt(e) {
  var t = -1, n = e == null ? 0 : e.length;
  for (this.clear(); ++t < n; ) {
    var o = e[t];
    this.set(o[0], o[1]);
  }
}
Rt.prototype.clear = Pv;
Rt.prototype.delete = Tv;
Rt.prototype.get = Ev;
Rt.prototype.has = Mv;
Rt.prototype.set = Av;
var Iv = 200;
function Nv(e, t) {
  var n = this.__data__;
  if (n instanceof ot) {
    var o = n.__data__;
    if (!Ln || o.length < Iv - 1)
      return o.push([e, t]), this.size = ++n.size, this;
    n = this.__data__ = new Rt(o);
  }
  return n.set(e, t), this.size = n.size, this;
}
function st(e) {
  var t = this.__data__ = new ot(e);
  this.size = t.size;
}
st.prototype.clear = zg;
st.prototype.delete = Lg;
st.prototype.get = Fg;
st.prototype.has = Vg;
st.prototype.set = Nv;
var Dv = "__lodash_hash_undefined__";
function Rv(e) {
  return this.__data__.set(e, Dv), this;
}
function Hv(e) {
  return this.__data__.has(e);
}
function Mo(e) {
  var t = -1, n = e == null ? 0 : e.length;
  for (this.__data__ = new Rt(); ++t < n; )
    this.add(e[t]);
}
Mo.prototype.add = Mo.prototype.push = Rv;
Mo.prototype.has = Hv;
function Bv(e, t) {
  for (var n = -1, o = e == null ? 0 : e.length; ++n < o; )
    if (t(e[n], n, e))
      return !0;
  return !1;
}
function jv(e, t) {
  return e.has(t);
}
var kv = 1, zv = 2;
function qc(e, t, n, o, r, i) {
  var a = n & kv, l = e.length, s = t.length;
  if (l != s && !(a && s > l))
    return !1;
  var c = i.get(e), u = i.get(t);
  if (c && u)
    return c == t && u == e;
  var d = -1, p = !0, h = n & zv ? new Mo() : void 0;
  for (i.set(e, t), i.set(t, e); ++d < l; ) {
    var v = e[d], y = t[d];
    if (o)
      var x = a ? o(y, v, d, t, e, i) : o(v, y, d, e, t, i);
    if (x !== void 0) {
      if (x)
        continue;
      p = !1;
      break;
    }
    if (h) {
      if (!Bv(t, function(m, C) {
        if (!jv(h, C) && (v === m || r(v, m, n, o, i)))
          return h.push(C);
      })) {
        p = !1;
        break;
      }
    } else if (!(v === y || r(v, y, n, o, i))) {
      p = !1;
      break;
    }
  }
  return i.delete(e), i.delete(t), p;
}
var il = rt.Uint8Array;
function Lv(e) {
  var t = -1, n = Array(e.size);
  return e.forEach(function(o, r) {
    n[++t] = [r, o];
  }), n;
}
function Fv(e) {
  var t = -1, n = Array(e.size);
  return e.forEach(function(o) {
    n[++t] = o;
  }), n;
}
var Vv = 1, Wv = 2, Uv = "[object Boolean]", Gv = "[object Date]", Xv = "[object Error]", Kv = "[object Map]", Yv = "[object Number]", qv = "[object RegExp]", Qv = "[object Set]", Zv = "[object String]", Jv = "[object Symbol]", em = "[object ArrayBuffer]", tm = "[object DataView]", al = Zt ? Zt.prototype : void 0, Pr = al ? al.valueOf : void 0;
function nm(e, t, n, o, r, i, a) {
  switch (n) {
    case tm:
      if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset)
        return !1;
      e = e.buffer, t = t.buffer;
    case em:
      return !(e.byteLength != t.byteLength || !i(new il(e), new il(t)));
    case Uv:
    case Gv:
    case Yv:
      return Uc(+e, +t);
    case Xv:
      return e.name == t.name && e.message == t.message;
    case qv:
    case Zv:
      return e == t + "";
    case Kv:
      var l = Lv;
    case Qv:
      var s = o & Vv;
      if (l || (l = Fv), e.size != t.size && !s)
        return !1;
      var c = a.get(e);
      if (c)
        return c == t;
      o |= Wv, a.set(e, t);
      var u = qc(l(e), l(t), o, r, i, a);
      return a.delete(e), u;
    case Jv:
      if (Pr)
        return Pr.call(e) == Pr.call(t);
  }
  return !1;
}
function om(e, t) {
  for (var n = -1, o = t.length, r = e.length; ++n < o; )
    e[r + n] = t[n];
  return e;
}
var Vn = Array.isArray;
function rm(e, t, n) {
  var o = t(e);
  return Vn(e) ? o : om(o, n(e));
}
function im(e, t) {
  for (var n = -1, o = e == null ? 0 : e.length, r = 0, i = []; ++n < o; ) {
    var a = e[n];
    t(a, n, e) && (i[r++] = a);
  }
  return i;
}
function am() {
  return [];
}
var lm = Object.prototype, sm = lm.propertyIsEnumerable, ll = Object.getOwnPropertySymbols, cm = ll ? function(e) {
  return e == null ? [] : (e = Object(e), im(ll(e), function(t) {
    return sm.call(e, t);
  }));
} : am;
function um(e, t) {
  for (var n = -1, o = Array(e); ++n < e; )
    o[n] = t(n);
  return o;
}
function Wn(e) {
  return e != null && typeof e == "object";
}
var dm = "[object Arguments]";
function sl(e) {
  return Wn(e) && qn(e) == dm;
}
var Qc = Object.prototype, fm = Qc.hasOwnProperty, pm = Qc.propertyIsEnumerable, Zc = sl(/* @__PURE__ */ function() {
  return arguments;
}()) ? sl : function(e) {
  return Wn(e) && fm.call(e, "callee") && !pm.call(e, "callee");
};
function hm() {
  return !1;
}
var Jc = typeof exports == "object" && exports && !exports.nodeType && exports, cl = Jc && typeof module == "object" && module && !module.nodeType && module, gm = cl && cl.exports === Jc, ul = gm ? rt.Buffer : void 0, vm = ul ? ul.isBuffer : void 0, Ao = vm || hm, mm = 9007199254740991, bm = /^(?:0|[1-9]\d*)$/;
function ym(e, t) {
  var n = typeof e;
  return t = t ?? mm, !!t && (n == "number" || n != "symbol" && bm.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
var Cm = 9007199254740991;
function eu(e) {
  return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Cm;
}
var xm = "[object Arguments]", Sm = "[object Array]", wm = "[object Boolean]", $m = "[object Date]", Om = "[object Error]", Pm = "[object Function]", _m = "[object Map]", Tm = "[object Number]", Em = "[object Object]", Mm = "[object RegExp]", Am = "[object Set]", Im = "[object String]", Nm = "[object WeakMap]", Dm = "[object ArrayBuffer]", Rm = "[object DataView]", Hm = "[object Float32Array]", Bm = "[object Float64Array]", jm = "[object Int8Array]", km = "[object Int16Array]", zm = "[object Int32Array]", Lm = "[object Uint8Array]", Fm = "[object Uint8ClampedArray]", Vm = "[object Uint16Array]", Wm = "[object Uint32Array]", oe = {};
oe[Hm] = oe[Bm] = oe[jm] = oe[km] = oe[zm] = oe[Lm] = oe[Fm] = oe[Vm] = oe[Wm] = !0;
oe[xm] = oe[Sm] = oe[Dm] = oe[wm] = oe[Rm] = oe[$m] = oe[Om] = oe[Pm] = oe[_m] = oe[Tm] = oe[Em] = oe[Mm] = oe[Am] = oe[Im] = oe[Nm] = !1;
function Um(e) {
  return Wn(e) && eu(e.length) && !!oe[qn(e)];
}
function Gm(e) {
  return function(t) {
    return e(t);
  };
}
var tu = typeof exports == "object" && exports && !exports.nodeType && exports, Sn = tu && typeof module == "object" && module && !module.nodeType && module, Xm = Sn && Sn.exports === tu, _r = Xm && Gc.process, dl = function() {
  try {
    var e = Sn && Sn.require && Sn.require("util").types;
    return e || _r && _r.binding && _r.binding("util");
  } catch {
  }
}(), fl = dl && dl.isTypedArray, Wi = fl ? Gm(fl) : Um, Km = Object.prototype, Ym = Km.hasOwnProperty;
function qm(e, t) {
  var n = Vn(e), o = !n && Zc(e), r = !n && !o && Ao(e), i = !n && !o && !r && Wi(e), a = n || o || r || i, l = a ? um(e.length, String) : [], s = l.length;
  for (var c in e)
    Ym.call(e, c) && !(a && // Safari 9 has enumerable `arguments.length` in strict mode.
    (c == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    r && (c == "offset" || c == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    i && (c == "buffer" || c == "byteLength" || c == "byteOffset") || // Skip index properties.
    ym(c, s))) && l.push(c);
  return l;
}
var Qm = Object.prototype;
function nu(e) {
  var t = e && e.constructor, n = typeof t == "function" && t.prototype || Qm;
  return e === n;
}
function Zm(e, t) {
  return function(n) {
    return e(t(n));
  };
}
var Jm = Zm(Object.keys, Object), e0 = Object.prototype, t0 = e0.hasOwnProperty;
function ou(e) {
  if (!nu(e))
    return Jm(e);
  var t = [];
  for (var n in Object(e))
    t0.call(e, n) && n != "constructor" && t.push(n);
  return t;
}
function ru(e) {
  return e != null && eu(e.length) && !Yc(e);
}
function n0(e) {
  return ru(e) ? qm(e) : ou(e);
}
function pl(e) {
  return rm(e, n0, cm);
}
var o0 = 1, r0 = Object.prototype, i0 = r0.hasOwnProperty;
function a0(e, t, n, o, r, i) {
  var a = n & o0, l = pl(e), s = l.length, c = pl(t), u = c.length;
  if (s != u && !a)
    return !1;
  for (var d = s; d--; ) {
    var p = l[d];
    if (!(a ? p in t : i0.call(t, p)))
      return !1;
  }
  var h = i.get(e), v = i.get(t);
  if (h && v)
    return h == t && v == e;
  var y = !0;
  i.set(e, t), i.set(t, e);
  for (var x = a; ++d < s; ) {
    p = l[d];
    var m = e[p], C = t[p];
    if (o)
      var w = a ? o(C, m, p, t, e, i) : o(m, C, p, e, t, i);
    if (!(w === void 0 ? m === C || r(m, C, n, o, i) : w)) {
      y = !1;
      break;
    }
    x || (x = p == "constructor");
  }
  if (y && !x) {
    var O = e.constructor, $ = t.constructor;
    O != $ && "constructor" in e && "constructor" in t && !(typeof O == "function" && O instanceof O && typeof $ == "function" && $ instanceof $) && (y = !1);
  }
  return i.delete(e), i.delete(t), y;
}
var li = on(rt, "DataView"), si = on(rt, "Promise"), ci = on(rt, "Set"), ui = on(rt, "WeakMap"), hl = "[object Map]", l0 = "[object Object]", gl = "[object Promise]", vl = "[object Set]", ml = "[object WeakMap]", bl = "[object DataView]", s0 = Dt(li), c0 = Dt(Ln), u0 = Dt(si), d0 = Dt(ci), f0 = Dt(ui), Qe = qn;
(li && Qe(new li(new ArrayBuffer(1))) != bl || Ln && Qe(new Ln()) != hl || si && Qe(si.resolve()) != gl || ci && Qe(new ci()) != vl || ui && Qe(new ui()) != ml) && (Qe = function(e) {
  var t = qn(e), n = t == l0 ? e.constructor : void 0, o = n ? Dt(n) : "";
  if (o)
    switch (o) {
      case s0:
        return bl;
      case c0:
        return hl;
      case u0:
        return gl;
      case d0:
        return vl;
      case f0:
        return ml;
    }
  return t;
});
var p0 = 1, yl = "[object Arguments]", Cl = "[object Array]", co = "[object Object]", h0 = Object.prototype, xl = h0.hasOwnProperty;
function g0(e, t, n, o, r, i) {
  var a = Vn(e), l = Vn(t), s = a ? Cl : Qe(e), c = l ? Cl : Qe(t);
  s = s == yl ? co : s, c = c == yl ? co : c;
  var u = s == co, d = c == co, p = s == c;
  if (p && Ao(e)) {
    if (!Ao(t))
      return !1;
    a = !0, u = !1;
  }
  if (p && !u)
    return i || (i = new st()), a || Wi(e) ? qc(e, t, n, o, r, i) : nm(e, t, s, n, o, r, i);
  if (!(n & p0)) {
    var h = u && xl.call(e, "__wrapped__"), v = d && xl.call(t, "__wrapped__");
    if (h || v) {
      var y = h ? e.value() : e, x = v ? t.value() : t;
      return i || (i = new st()), r(y, x, n, o, i);
    }
  }
  return p ? (i || (i = new st()), a0(e, t, n, o, r, i)) : !1;
}
function iu(e, t, n, o, r) {
  return e === t ? !0 : e == null || t == null || !Wn(e) && !Wn(t) ? e !== e && t !== t : g0(e, t, n, o, iu, r);
}
function v0(e, t) {
  return iu(e, t);
}
const m0 = {
  align: Object,
  target: [Object, Function],
  onAlign: Function,
  monitorBufferTime: Number,
  monitorWindowResize: Boolean,
  disabled: Boolean
};
function Sl(e) {
  return typeof e != "function" ? null : e();
}
function wl(e) {
  return typeof e != "object" || !e ? null : e;
}
const b0 = F({
  compatConfig: {
    MODE: 3
  },
  name: "Align",
  props: m0,
  emits: ["align"],
  setup(e, t) {
    let {
      expose: n,
      slots: o
    } = t;
    const r = ne({}), i = ne(), [a, l] = Ig(() => {
      const {
        disabled: p,
        target: h,
        align: v,
        onAlign: y
      } = e;
      if (!p && h && i.value) {
        const x = i.value;
        let m;
        const C = Sl(h), w = wl(h);
        r.value.element = C, r.value.point = w, r.value.align = v;
        const {
          activeElement: O
        } = document;
        return C && Wc(C) ? m = Vi(x, C, v) : w && (m = Eg(x, w, v)), Ag(O, x), y && m && y(x, m), !0;
      }
      return !1;
    }, _(() => e.monitorBufferTime)), s = ne({
      cancel: () => {
      }
    }), c = ne({
      cancel: () => {
      }
    }), u = () => {
      const p = e.target, h = Sl(p), v = wl(p);
      i.value !== c.value.element && (c.value.cancel(), c.value.element = i.value, c.value.cancel = nl(i.value, a)), (r.value.element !== h || !Mg(r.value.point, v) || !v0(r.value.align, e.align)) && (a(), s.value.element !== h && (s.value.cancel(), s.value.element = h, s.value.cancel = nl(h, a)));
    };
    Ne(() => {
      Me(() => {
        u();
      });
    }), Bo(() => {
      Me(() => {
        u();
      });
    }), J(() => e.disabled, (p) => {
      p ? l() : a();
    }, {
      immediate: !0,
      flush: "post"
    });
    const d = ne(null);
    return J(() => e.monitorWindowResize, (p) => {
      p ? d.value || (d.value = Ve(window, "resize", a)) : d.value && (d.value.remove(), d.value = null);
    }, {
      flush: "post"
    }), jo(() => {
      s.value.cancel(), c.value.cancel(), d.value && d.value.remove(), l();
    }), n({
      forceAlign: () => a(!0)
    }), () => {
      const p = o == null ? void 0 : o.default();
      return p ? zn(p[0], {
        ref: i
      }, !0, !0) : null;
    };
  }
});
Oo("bottomLeft", "bottomRight", "topLeft", "topRight");
const di = function(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  return f(e ? {
    name: e,
    appear: !0,
    // type: 'animation',
    // appearFromClass: `${transitionName}-appear ${transitionName}-appear-prepare`,
    // appearActiveClass: `antdv-base-transtion`,
    // appearToClass: `${transitionName}-appear ${transitionName}-appear-active`,
    enterFromClass: `${e}-enter ${e}-enter-prepare ${e}-enter-start`,
    enterActiveClass: `${e}-enter ${e}-enter-prepare`,
    enterToClass: `${e}-enter ${e}-enter-active`,
    leaveFromClass: ` ${e}-leave`,
    leaveActiveClass: `${e}-leave ${e}-leave-active`,
    leaveToClass: `${e}-leave ${e}-leave-active`
  } : {
    css: !1
  }, t);
}, au = function(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  return f(e ? {
    name: e,
    appear: !0,
    // appearFromClass: `${transitionName}-appear ${transitionName}-appear-prepare`,
    appearActiveClass: `${e}`,
    appearToClass: `${e}-appear ${e}-appear-active`,
    enterFromClass: `${e}-appear ${e}-enter ${e}-appear-prepare ${e}-enter-prepare`,
    enterActiveClass: `${e}`,
    enterToClass: `${e}-enter ${e}-appear ${e}-appear-active ${e}-enter-active`,
    leaveActiveClass: `${e} ${e}-leave`,
    leaveToClass: `${e}-leave-active`
  } : {
    css: !1
  }, t);
}, Io = (e, t, n) => n !== void 0 ? n : `${e}-${t}`, y0 = F({
  compatConfig: {
    MODE: 3
  },
  name: "PopupInner",
  inheritAttrs: !1,
  props: Bi,
  emits: ["mouseenter", "mouseleave", "mousedown", "touchstart", "align"],
  setup(e, t) {
    let {
      expose: n,
      attrs: o,
      slots: r
    } = t;
    const i = z(), a = z(), l = z(), [s, c] = ng(Ad(e, "stretch")), u = () => {
      e.stretch && c(e.getRootDomNode());
    }, d = z(!1);
    let p;
    J(() => e.visible, (P) => {
      clearTimeout(p), P ? p = setTimeout(() => {
        d.value = e.visible;
      }) : d.value = !1;
    }, {
      immediate: !0
    });
    const [h, v] = tg(d, u), y = z(), x = () => e.point ? e.point : e.getRootDomNode, m = () => {
      var P;
      (P = i.value) === null || P === void 0 || P.forceAlign();
    }, C = (P, b) => {
      var T;
      const N = e.getClassNameFromAlign(b), E = l.value;
      l.value !== N && (l.value = N), h.value === "align" && (E !== N ? Promise.resolve().then(() => {
        m();
      }) : v(() => {
        var R;
        (R = y.value) === null || R === void 0 || R.call(y);
      }), (T = e.onAlign) === null || T === void 0 || T.call(e, P, b));
    }, w = _(() => {
      const P = typeof e.animation == "object" ? e.animation : ji(e);
      return ["onAfterEnter", "onAfterLeave"].forEach((b) => {
        const T = P[b];
        P[b] = (N) => {
          v(), h.value = "stable", T == null || T(N);
        };
      }), P;
    }), O = () => new Promise((P) => {
      y.value = P;
    });
    J([w, h], () => {
      !w.value && h.value === "motion" && v();
    }, {
      immediate: !0
    }), n({
      forceAlign: m,
      getElement: () => a.value.$el || a.value
    });
    const $ = _(() => {
      var P;
      return !(!((P = e.align) === null || P === void 0) && P.points && (h.value === "align" || h.value === "stable"));
    });
    return () => {
      var P;
      const {
        zIndex: b,
        align: T,
        prefixCls: N,
        destroyPopupOnHide: E,
        onMouseenter: R,
        onMouseleave: V,
        onTouchstart: B = () => {
        },
        onMousedown: X
      } = e, S = h.value, A = [f(f({}, s.value), {
        zIndex: b,
        opacity: S === "motion" || S === "stable" || !d.value ? null : 0,
        // pointerEvents: statusValue === 'stable' ? null : 'none',
        pointerEvents: !d.value && S !== "stable" ? "none" : null
      }), o.style];
      let W = Re((P = r.default) === null || P === void 0 ? void 0 : P.call(r, {
        visible: e.visible
      }));
      W.length > 1 && (W = g("div", {
        class: `${N}-content`
      }, [W]));
      const Q = K(N, o.class, l.value, !e.arrow && `${N}-arrow-hidden`), L = d.value || !e.visible ? di(w.value.name, w.value) : {};
      return g($t, D(D({
        ref: a
      }, L), {}, {
        onBeforeEnter: O
      }), {
        default: () => !E || e.visible ? _n(g(b0, {
          target: x(),
          key: "popup",
          ref: i,
          monitorWindowResize: !0,
          disabled: $.value,
          align: T,
          onAlign: C
        }, {
          default: () => g("div", {
            class: Q,
            onMouseenter: R,
            onMouseleave: V,
            onMousedown: pa(X, ["capture"]),
            [Ze ? "onTouchstartPassive" : "onTouchstart"]: pa(B, ["capture"]),
            style: A
          }, [W])
        }), [[zr, d.value]]) : null
      });
    };
  }
}), C0 = F({
  compatConfig: {
    MODE: 3
  },
  name: "Popup",
  inheritAttrs: !1,
  props: Zh,
  setup(e, t) {
    let {
      attrs: n,
      slots: o,
      expose: r
    } = t;
    const i = z(!1), a = z(!1), l = z(), s = z();
    return J([() => e.visible, () => e.mobile], () => {
      i.value = e.visible, e.visible && e.mobile && (a.value = !0);
    }, {
      immediate: !0,
      flush: "post"
    }), r({
      forceAlign: () => {
        var c;
        (c = l.value) === null || c === void 0 || c.forceAlign();
      },
      getElement: () => {
        var c;
        return (c = l.value) === null || c === void 0 ? void 0 : c.getElement();
      }
    }), () => {
      const c = f(f(f({}, e), n), {
        visible: i.value
      }), u = a.value ? g(Jh, D(D({}, c), {}, {
        mobile: e.mobile,
        ref: l
      }), {
        default: o.default
      }) : g(y0, D(D({}, c), {}, {
        ref: l
      }), {
        default: o.default
      });
      return g("div", {
        ref: s
      }, [g(Rc, c, null), u]);
    };
  }
});
function x0(e, t, n) {
  return n ? e[0] === t[0] : e[0] === t[0] && e[1] === t[1];
}
function $l(e, t, n) {
  const o = e[t] || {};
  return f(f({}, o), n);
}
function S0(e, t, n, o) {
  const {
    points: r
  } = n, i = Object.keys(e);
  for (let a = 0; a < i.length; a += 1) {
    const l = i[a];
    if (x0(e[l].points, r, o))
      return `${t}-placement-${l}`;
  }
  return "";
}
const Qo = {
  methods: {
    setState() {
      let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = typeof e == "function" ? e(this.$data, this.$props) : e;
      if (this.getDerivedStateFromProps) {
        const o = this.getDerivedStateFromProps(wf(this), f(f({}, this.$data), n));
        if (o === null)
          return;
        n = f(f({}, n), o || {});
      }
      f(this.$data, n), this._.isMounted && this.$forceUpdate(), Me(() => {
        t && t();
      });
    },
    __emit() {
      const e = [].slice.call(arguments, 0);
      let t = e[0];
      t = `on${t[0].toUpperCase()}${t.substring(1)}`;
      const n = this.$props[t] || this.$attrs[t];
      if (e.length && n)
        if (Array.isArray(n))
          for (let o = 0, r = n.length; o < r; o++)
            n[o](...e.slice(1));
        else
          n(...e.slice(1));
    }
  }
}, lu = Symbol("PortalContextKey"), su = function(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
    inTriggerContext: !0
  };
  be(lu, {
    inTriggerContext: t.inTriggerContext,
    shouldRender: _(() => {
      const {
        sPopupVisible: n,
        popupRef: o,
        forceRender: r,
        autoDestroy: i
      } = e || {};
      let a = !1;
      return (n || o || r) && (a = !0), !n && i && (a = !1), a;
    })
  });
}, w0 = () => {
  su({}, {
    inTriggerContext: !1
  });
  const e = xe(lu, {
    shouldRender: _(() => !1),
    inTriggerContext: !1
  });
  return {
    shouldRender: _(() => e.shouldRender.value || e.inTriggerContext === !1)
  };
}, cu = F({
  compatConfig: {
    MODE: 3
  },
  name: "Portal",
  inheritAttrs: !1,
  props: {
    getContainer: M.func.isRequired,
    didUpdate: Function
  },
  setup(e, t) {
    let {
      slots: n
    } = t, o = !0, r;
    const {
      shouldRender: i
    } = w0();
    function a() {
      i.value && (r = e.getContainer());
    }
    Id(() => {
      o = !1, a();
    }), Ne(() => {
      r || a();
    });
    const l = J(i, () => {
      i.value && !r && (r = e.getContainer()), r && l();
    });
    return Bo(() => {
      Me(() => {
        var s;
        i.value && ((s = e.didUpdate) === null || s === void 0 || s.call(e, e));
      });
    }), () => {
      var s;
      return i.value ? o ? (s = n.default) === null || s === void 0 ? void 0 : s.call(n) : r ? g(Os, {
        to: r
      }, n) : null : null;
    };
  }
});
let Tr;
function $0(e) {
  if (typeof document > "u")
    return 0;
  if (Tr === void 0) {
    const t = document.createElement("div");
    t.style.width = "100%", t.style.height = "200px";
    const n = document.createElement("div"), o = n.style;
    o.position = "absolute", o.top = "0", o.left = "0", o.pointerEvents = "none", o.visibility = "hidden", o.width = "200px", o.height = "150px", o.overflow = "hidden", n.appendChild(t), document.body.appendChild(n);
    const r = t.offsetWidth;
    n.style.overflow = "scroll";
    let i = t.offsetWidth;
    r === i && (i = n.clientWidth), document.body.removeChild(n), Tr = r - i;
  }
  return Tr;
}
const O0 = `vc-util-locker-${Date.now()}`;
let Ol = 0;
function P0() {
  return document.body.scrollHeight > (window.innerHeight || document.documentElement.clientHeight) && window.innerWidth > document.body.offsetWidth;
}
function _0(e) {
  const t = _(() => !!e && !!e.value);
  Ol += 1;
  const n = `${O0}_${Ol}`;
  ct((o) => {
    if (Ge()) {
      if (t.value) {
        const r = $0(), i = P0();
        Nn(`
html body {
  overflow-y: hidden;
  ${i ? `width: calc(100% - ${r}px);` : ""}
}`, n);
      } else
        Po(n);
      o(() => {
        Po(n);
      });
    }
  }, {
    flush: "post"
  });
}
let pt = 0;
const yo = Ge(), Pl = (e) => {
  if (!yo)
    return null;
  if (e) {
    if (typeof e == "string")
      return document.querySelectorAll(e)[0];
    if (typeof e == "function")
      return e();
    if (typeof e == "object" && e instanceof window.HTMLElement)
      return e;
  }
  return document.body;
}, uu = F({
  compatConfig: {
    MODE: 3
  },
  name: "PortalWrapper",
  inheritAttrs: !1,
  props: {
    wrapperClassName: String,
    forceRender: {
      type: Boolean,
      default: void 0
    },
    getContainer: M.any,
    visible: {
      type: Boolean,
      default: void 0
    },
    autoLock: re(),
    didUpdate: Function
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const o = z(), r = z(), i = z(), a = z(1), l = Ge() && document.createElement("div"), s = () => {
      var h, v;
      o.value === l && ((v = (h = o.value) === null || h === void 0 ? void 0 : h.parentNode) === null || v === void 0 || v.removeChild(o.value)), o.value = null;
    };
    let c = null;
    const u = function() {
      return (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1) || o.value && !o.value.parentNode ? (c = Pl(e.getContainer), c ? (c.appendChild(o.value), !0) : !1) : !0;
    }, d = () => yo ? (o.value || (o.value = l, u(!0)), p(), o.value) : null, p = () => {
      const {
        wrapperClassName: h
      } = e;
      o.value && h && h !== o.value.className && (o.value.className = h);
    };
    return Bo(() => {
      p(), u();
    }), _0(_(() => e.autoLock && e.visible && Ge() && (o.value === document.body || o.value === l))), Ne(() => {
      let h = !1;
      J([() => e.visible, () => e.getContainer], (v, y) => {
        let [x, m] = v, [C, w] = y;
        yo && (c = Pl(e.getContainer), c === document.body && (x && !C ? pt += 1 : h && (pt -= 1))), h && (typeof m == "function" && typeof w == "function" ? m.toString() !== w.toString() : m !== w) && s(), h = !0;
      }, {
        immediate: !0,
        flush: "post"
      }), Me(() => {
        u() || (i.value = ce(() => {
          a.value += 1;
        }));
      });
    }), Ie(() => {
      const {
        visible: h
      } = e;
      yo && c === document.body && (pt = h && pt ? pt - 1 : pt), s(), ce.cancel(i.value);
    }), () => {
      const {
        forceRender: h,
        visible: v
      } = e;
      let y = null;
      const x = {
        getOpenCount: () => pt,
        getContainer: d
      };
      return a.value && (h || v || r.value) && (y = g(cu, {
        getContainer: d,
        ref: r,
        didUpdate: e.didUpdate
      }, {
        default: () => {
          var m;
          return (m = n.default) === null || m === void 0 ? void 0 : m.call(n, x);
        }
      })), y;
    };
  }
}), T0 = ["onClick", "onMousedown", "onTouchstart", "onMouseenter", "onMouseleave", "onFocus", "onBlur", "onContextmenu"], E0 = F({
  compatConfig: {
    MODE: 3
  },
  name: "Trigger",
  mixins: [Qo],
  inheritAttrs: !1,
  props: qh(),
  setup(e) {
    const t = _(() => {
      const {
        popupPlacement: r,
        popupAlign: i,
        builtinPlacements: a
      } = e;
      return r && a ? $l(a, r, i) : i;
    }), n = z(null), o = (r) => {
      n.value = r;
    };
    return {
      vcTriggerContext: xe("vcTriggerContext", {}),
      popupRef: n,
      setPopupRef: o,
      triggerRef: z(null),
      align: t,
      focusTime: null,
      clickOutsideHandler: null,
      contextmenuOutsideHandler1: null,
      contextmenuOutsideHandler2: null,
      touchOutsideHandler: null,
      attachId: null,
      delayTimer: null,
      hasPopupMouseDown: !1,
      preClickTime: null,
      preTouchTime: null,
      mouseDownTimeout: null,
      childOriginEvents: {}
    };
  },
  data() {
    const e = this.$props;
    let t;
    return this.popupVisible !== void 0 ? t = !!e.popupVisible : t = !!e.defaultPopupVisible, T0.forEach((n) => {
      this[`fire${n}`] = (o) => {
        this.fireEvents(n, o);
      };
    }), {
      prevPopupVisible: t,
      sPopupVisible: t,
      point: null
    };
  },
  watch: {
    popupVisible(e) {
      e !== void 0 && (this.prevPopupVisible = this.sPopupVisible, this.sPopupVisible = e);
    }
  },
  created() {
    be("vcTriggerContext", {
      onPopupMouseDown: this.onPopupMouseDown,
      onPopupMouseenter: this.onPopupMouseenter,
      onPopupMouseleave: this.onPopupMouseleave
    }), su(this);
  },
  deactivated() {
    this.setPopupVisible(!1);
  },
  mounted() {
    this.$nextTick(() => {
      this.updatedCal();
    });
  },
  updated() {
    this.$nextTick(() => {
      this.updatedCal();
    });
  },
  beforeUnmount() {
    this.clearDelayTimer(), this.clearOutsideHandler(), clearTimeout(this.mouseDownTimeout), ce.cancel(this.attachId);
  },
  methods: {
    updatedCal() {
      const e = this.$props;
      if (this.$data.sPopupVisible) {
        let n;
        !this.clickOutsideHandler && (this.isClickToHide() || this.isContextmenuToShow()) && (n = e.getDocument(this.getRootDomNode()), this.clickOutsideHandler = Ve(n, "mousedown", this.onDocumentClick)), this.touchOutsideHandler || (n = n || e.getDocument(this.getRootDomNode()), this.touchOutsideHandler = Ve(n, "touchstart", this.onDocumentClick, Ze ? {
          passive: !1
        } : !1)), !this.contextmenuOutsideHandler1 && this.isContextmenuToShow() && (n = n || e.getDocument(this.getRootDomNode()), this.contextmenuOutsideHandler1 = Ve(n, "scroll", this.onContextmenuClose)), !this.contextmenuOutsideHandler2 && this.isContextmenuToShow() && (this.contextmenuOutsideHandler2 = Ve(window, "blur", this.onContextmenuClose));
      } else
        this.clearOutsideHandler();
    },
    onMouseenter(e) {
      const {
        mouseEnterDelay: t
      } = this.$props;
      this.fireEvents("onMouseenter", e), this.delaySetPopupVisible(!0, t, t ? null : e);
    },
    onMouseMove(e) {
      this.fireEvents("onMousemove", e), this.setPoint(e);
    },
    onMouseleave(e) {
      this.fireEvents("onMouseleave", e), this.delaySetPopupVisible(!1, this.$props.mouseLeaveDelay);
    },
    onPopupMouseenter() {
      const {
        vcTriggerContext: e = {}
      } = this;
      e.onPopupMouseenter && e.onPopupMouseenter(), this.clearDelayTimer();
    },
    onPopupMouseleave(e) {
      var t;
      if (e && e.relatedTarget && !e.relatedTarget.setTimeout && vt((t = this.popupRef) === null || t === void 0 ? void 0 : t.getElement(), e.relatedTarget))
        return;
      this.isMouseLeaveToHide() && this.delaySetPopupVisible(!1, this.$props.mouseLeaveDelay);
      const {
        vcTriggerContext: n = {}
      } = this;
      n.onPopupMouseleave && n.onPopupMouseleave(e);
    },
    onFocus(e) {
      this.fireEvents("onFocus", e), this.clearDelayTimer(), this.isFocusToShow() && (this.focusTime = Date.now(), this.delaySetPopupVisible(!0, this.$props.focusDelay));
    },
    onMousedown(e) {
      this.fireEvents("onMousedown", e), this.preClickTime = Date.now();
    },
    onTouchstart(e) {
      this.fireEvents("onTouchstart", e), this.preTouchTime = Date.now();
    },
    onBlur(e) {
      vt(e.target, e.relatedTarget || document.activeElement) || (this.fireEvents("onBlur", e), this.clearDelayTimer(), this.isBlurToHide() && this.delaySetPopupVisible(!1, this.$props.blurDelay));
    },
    onContextmenu(e) {
      e.preventDefault(), this.fireEvents("onContextmenu", e), this.setPopupVisible(!0, e);
    },
    onContextmenuClose() {
      this.isContextmenuToShow() && this.close();
    },
    onClick(e) {
      if (this.fireEvents("onClick", e), this.focusTime) {
        let n;
        if (this.preClickTime && this.preTouchTime ? n = Math.min(this.preClickTime, this.preTouchTime) : this.preClickTime ? n = this.preClickTime : this.preTouchTime && (n = this.preTouchTime), Math.abs(n - this.focusTime) < 20)
          return;
        this.focusTime = 0;
      }
      this.preClickTime = 0, this.preTouchTime = 0, this.isClickToShow() && (this.isClickToHide() || this.isBlurToHide()) && e && e.preventDefault && e.preventDefault(), e && e.domEvent && e.domEvent.preventDefault();
      const t = !this.$data.sPopupVisible;
      (this.isClickToHide() && !t || t && this.isClickToShow()) && this.setPopupVisible(!this.$data.sPopupVisible, e);
    },
    onPopupMouseDown() {
      const {
        vcTriggerContext: e = {}
      } = this;
      this.hasPopupMouseDown = !0, clearTimeout(this.mouseDownTimeout), this.mouseDownTimeout = setTimeout(() => {
        this.hasPopupMouseDown = !1;
      }, 0), e.onPopupMouseDown && e.onPopupMouseDown(...arguments);
    },
    onDocumentClick(e) {
      if (this.$props.mask && !this.$props.maskClosable)
        return;
      const t = e.target, n = this.getRootDomNode(), o = this.getPopupDomNode();
      // mousedown on the target should also close popup when action is contextMenu.
      // https://github.com/ant-design/ant-design/issues/29853
      (!vt(n, t) || this.isContextMenuOnly()) && !vt(o, t) && !this.hasPopupMouseDown && this.delaySetPopupVisible(!1, 0.1);
    },
    getPopupDomNode() {
      var e;
      return ((e = this.popupRef) === null || e === void 0 ? void 0 : e.getElement()) || null;
    },
    getRootDomNode() {
      var e, t, n, o;
      const {
        getTriggerDOMNode: r
      } = this.$props;
      if (r) {
        const i = ((t = (e = this.triggerRef) === null || e === void 0 ? void 0 : e.$el) === null || t === void 0 ? void 0 : t.nodeName) === "#comment" ? null : Ct(this.triggerRef);
        return Ct(r(i));
      }
      try {
        const i = ((o = (n = this.triggerRef) === null || n === void 0 ? void 0 : n.$el) === null || o === void 0 ? void 0 : o.nodeName) === "#comment" ? null : Ct(this.triggerRef);
        if (i)
          return i;
      } catch {
      }
      return Ct(this);
    },
    handleGetPopupClassFromAlign(e) {
      const t = [], n = this.$props, {
        popupPlacement: o,
        builtinPlacements: r,
        prefixCls: i,
        alignPoint: a,
        getPopupClassNameFromAlign: l
      } = n;
      return o && r && t.push(S0(r, i, e, a)), l && t.push(l(e)), t.join(" ");
    },
    getPopupAlign() {
      const e = this.$props, {
        popupPlacement: t,
        popupAlign: n,
        builtinPlacements: o
      } = e;
      return t && o ? $l(o, t, n) : n;
    },
    getComponent() {
      const e = {};
      this.isMouseEnterToShow() && (e.onMouseenter = this.onPopupMouseenter), this.isMouseLeaveToHide() && (e.onMouseleave = this.onPopupMouseleave), e.onMousedown = this.onPopupMouseDown, e[Ze ? "onTouchstartPassive" : "onTouchstart"] = this.onPopupMouseDown;
      const {
        handleGetPopupClassFromAlign: t,
        getRootDomNode: n,
        $attrs: o
      } = this, {
        prefixCls: r,
        destroyPopupOnHide: i,
        popupClassName: a,
        popupAnimation: l,
        popupTransitionName: s,
        popupStyle: c,
        mask: u,
        maskAnimation: d,
        maskTransitionName: p,
        zIndex: h,
        stretch: v,
        alignPoint: y,
        mobile: x,
        arrow: m,
        forceRender: C
      } = this.$props, {
        sPopupVisible: w,
        point: O
      } = this.$data, $ = f(f({
        prefixCls: r,
        arrow: m,
        destroyPopupOnHide: i,
        visible: w,
        point: y ? O : null,
        align: this.align,
        animation: l,
        getClassNameFromAlign: t,
        stretch: v,
        getRootDomNode: n,
        mask: u,
        zIndex: h,
        transitionName: s,
        maskAnimation: d,
        maskTransitionName: p,
        class: a,
        style: c,
        onAlign: o.onPopupAlign || Dc
      }, e), {
        ref: this.setPopupRef,
        mobile: x,
        forceRender: C
      });
      return g(C0, $, {
        default: this.$slots.popup || (() => $f(this, "popup"))
      });
    },
    attachParent(e) {
      ce.cancel(this.attachId);
      const {
        getPopupContainer: t,
        getDocument: n
      } = this.$props, o = this.getRootDomNode();
      let r;
      t ? (o || t.length === 0) && (r = t(o)) : r = n(this.getRootDomNode()).body, r ? r.appendChild(e) : this.attachId = ce(() => {
        this.attachParent(e);
      });
    },
    getContainer() {
      const {
        $props: e
      } = this, {
        getDocument: t
      } = e, n = t(this.getRootDomNode()).createElement("div");
      return n.style.position = "absolute", n.style.top = "0", n.style.left = "0", n.style.width = "100%", this.attachParent(n), n;
    },
    setPopupVisible(e, t) {
      const {
        alignPoint: n,
        sPopupVisible: o,
        onPopupVisibleChange: r
      } = this;
      this.clearDelayTimer(), o !== e && ($o(this, "popupVisible") || this.setState({
        sPopupVisible: e,
        prevPopupVisible: o
      }), r && r(e)), n && t && e && this.setPoint(t);
    },
    setPoint(e) {
      const {
        alignPoint: t
      } = this.$props;
      !t || !e || this.setState({
        point: {
          pageX: e.pageX,
          pageY: e.pageY
        }
      });
    },
    handlePortalUpdate() {
      this.prevPopupVisible !== this.sPopupVisible && this.afterPopupVisibleChange(this.sPopupVisible);
    },
    delaySetPopupVisible(e, t, n) {
      const o = t * 1e3;
      if (this.clearDelayTimer(), o) {
        const r = n ? {
          pageX: n.pageX,
          pageY: n.pageY
        } : null;
        this.delayTimer = setTimeout(() => {
          this.setPopupVisible(e, r), this.clearDelayTimer();
        }, o);
      } else
        this.setPopupVisible(e, n);
    },
    clearDelayTimer() {
      this.delayTimer && (clearTimeout(this.delayTimer), this.delayTimer = null);
    },
    clearOutsideHandler() {
      this.clickOutsideHandler && (this.clickOutsideHandler.remove(), this.clickOutsideHandler = null), this.contextmenuOutsideHandler1 && (this.contextmenuOutsideHandler1.remove(), this.contextmenuOutsideHandler1 = null), this.contextmenuOutsideHandler2 && (this.contextmenuOutsideHandler2.remove(), this.contextmenuOutsideHandler2 = null), this.touchOutsideHandler && (this.touchOutsideHandler.remove(), this.touchOutsideHandler = null);
    },
    createTwoChains(e) {
      let t = () => {
      };
      const n = ma(this);
      return this.childOriginEvents[e] && n[e] ? this[`fire${e}`] : (t = this.childOriginEvents[e] || n[e] || t, t);
    },
    isClickToShow() {
      const {
        action: e,
        showAction: t
      } = this.$props;
      return e.indexOf("click") !== -1 || t.indexOf("click") !== -1;
    },
    isContextMenuOnly() {
      const {
        action: e
      } = this.$props;
      return e === "contextmenu" || e.length === 1 && e[0] === "contextmenu";
    },
    isContextmenuToShow() {
      const {
        action: e,
        showAction: t
      } = this.$props;
      return e.indexOf("contextmenu") !== -1 || t.indexOf("contextmenu") !== -1;
    },
    isClickToHide() {
      const {
        action: e,
        hideAction: t
      } = this.$props;
      return e.indexOf("click") !== -1 || t.indexOf("click") !== -1;
    },
    isMouseEnterToShow() {
      const {
        action: e,
        showAction: t
      } = this.$props;
      return e.indexOf("hover") !== -1 || t.indexOf("mouseenter") !== -1;
    },
    isMouseLeaveToHide() {
      const {
        action: e,
        hideAction: t
      } = this.$props;
      return e.indexOf("hover") !== -1 || t.indexOf("mouseleave") !== -1;
    },
    isFocusToShow() {
      const {
        action: e,
        showAction: t
      } = this.$props;
      return e.indexOf("focus") !== -1 || t.indexOf("focus") !== -1;
    },
    isBlurToHide() {
      const {
        action: e,
        hideAction: t
      } = this.$props;
      return e.indexOf("focus") !== -1 || t.indexOf("blur") !== -1;
    },
    forcePopupAlign() {
      var e;
      this.$data.sPopupVisible && ((e = this.popupRef) === null || e === void 0 || e.forceAlign());
    },
    fireEvents(e, t) {
      this.childOriginEvents[e] && this.childOriginEvents[e](t);
      const n = this.$props[e] || this.$attrs[e];
      n && n(t);
    },
    close() {
      this.setPopupVisible(!1);
    }
  },
  render() {
    const {
      $attrs: e
    } = this, t = Ot(Rs(this)), {
      alignPoint: n,
      getPopupContainer: o
    } = this.$props, r = t[0];
    this.childOriginEvents = ma(r);
    const i = {
      key: "trigger"
    };
    this.isContextmenuToShow() ? i.onContextmenu = this.onContextmenu : i.onContextmenu = this.createTwoChains("onContextmenu"), this.isClickToHide() || this.isClickToShow() ? (i.onClick = this.onClick, i.onMousedown = this.onMousedown, i[Ze ? "onTouchstartPassive" : "onTouchstart"] = this.onTouchstart) : (i.onClick = this.createTwoChains("onClick"), i.onMousedown = this.createTwoChains("onMousedown"), i[Ze ? "onTouchstartPassive" : "onTouchstart"] = this.createTwoChains("onTouchstart")), this.isMouseEnterToShow() ? (i.onMouseenter = this.onMouseenter, n && (i.onMousemove = this.onMouseMove)) : i.onMouseenter = this.createTwoChains("onMouseenter"), this.isMouseLeaveToHide() ? i.onMouseleave = this.onMouseleave : i.onMouseleave = this.createTwoChains("onMouseleave"), this.isFocusToShow() || this.isBlurToHide() ? (i.onFocus = this.onFocus, i.onBlur = this.onBlur) : (i.onFocus = this.createTwoChains("onFocus"), i.onBlur = (c) => {
      c && (!c.relatedTarget || !vt(c.target, c.relatedTarget)) && this.createTwoChains("onBlur")(c);
    });
    const a = K(r && r.props && r.props.class, e.class);
    a && (i.class = a);
    const l = zn(r, f(f({}, i), {
      ref: "triggerRef"
    }), !0, !0), s = g(uu, {
      key: "portal",
      getContainer: o && (() => o(this.getRootDomNode())),
      didUpdate: this.handlePortalUpdate,
      visible: this.$data.sPopupVisible
    }, {
      default: this.getComponent
    });
    return g(Ue, null, [l, s]);
  }
}), k = {
  /**
   * MAC_ENTER
   */
  MAC_ENTER: 3,
  /**
   * BACKSPACE
   */
  BACKSPACE: 8,
  /**
   * TAB
   */
  TAB: 9,
  /**
   * NUMLOCK on FF/Safari Mac
   */
  NUM_CENTER: 12,
  /**
   * ENTER
   */
  ENTER: 13,
  /**
   * SHIFT
   */
  SHIFT: 16,
  /**
   * CTRL
   */
  CTRL: 17,
  /**
   * ALT
   */
  ALT: 18,
  /**
   * PAUSE
   */
  PAUSE: 19,
  /**
   * CAPS_LOCK
   */
  CAPS_LOCK: 20,
  /**
   * ESC
   */
  ESC: 27,
  /**
   * SPACE
   */
  SPACE: 32,
  /**
   * PAGE_UP
   */
  PAGE_UP: 33,
  /**
   * PAGE_DOWN
   */
  PAGE_DOWN: 34,
  /**
   * END
   */
  END: 35,
  /**
   * HOME
   */
  HOME: 36,
  /**
   * LEFT
   */
  LEFT: 37,
  /**
   * UP
   */
  UP: 38,
  /**
   * RIGHT
   */
  RIGHT: 39,
  /**
   * DOWN
   */
  DOWN: 40,
  /**
   * PRINT_SCREEN
   */
  PRINT_SCREEN: 44,
  /**
   * INSERT
   */
  INSERT: 45,
  /**
   * DELETE
   */
  DELETE: 46,
  /**
   * ZERO
   */
  ZERO: 48,
  /**
   * ONE
   */
  ONE: 49,
  /**
   * TWO
   */
  TWO: 50,
  /**
   * THREE
   */
  THREE: 51,
  /**
   * FOUR
   */
  FOUR: 52,
  /**
   * FIVE
   */
  FIVE: 53,
  /**
   * SIX
   */
  SIX: 54,
  /**
   * SEVEN
   */
  SEVEN: 55,
  /**
   * EIGHT
   */
  EIGHT: 56,
  /**
   * NINE
   */
  NINE: 57,
  /**
   * QUESTION_MARK
   */
  QUESTION_MARK: 63,
  /**
   * A
   */
  A: 65,
  /**
   * B
   */
  B: 66,
  /**
   * C
   */
  C: 67,
  /**
   * D
   */
  D: 68,
  /**
   * E
   */
  E: 69,
  /**
   * F
   */
  F: 70,
  /**
   * G
   */
  G: 71,
  /**
   * H
   */
  H: 72,
  /**
   * I
   */
  I: 73,
  /**
   * J
   */
  J: 74,
  /**
   * K
   */
  K: 75,
  /**
   * L
   */
  L: 76,
  /**
   * M
   */
  M: 77,
  /**
   * N
   */
  N: 78,
  /**
   * O
   */
  O: 79,
  /**
   * P
   */
  P: 80,
  /**
   * Q
   */
  Q: 81,
  /**
   * R
   */
  R: 82,
  /**
   * S
   */
  S: 83,
  /**
   * T
   */
  T: 84,
  /**
   * U
   */
  U: 85,
  /**
   * V
   */
  V: 86,
  /**
   * W
   */
  W: 87,
  /**
   * X
   */
  X: 88,
  /**
   * Y
   */
  Y: 89,
  /**
   * Z
   */
  Z: 90,
  /**
   * META
   */
  META: 91,
  /**
   * WIN_KEY_RIGHT
   */
  WIN_KEY_RIGHT: 92,
  /**
   * CONTEXT_MENU
   */
  CONTEXT_MENU: 93,
  /**
   * NUM_ZERO
   */
  NUM_ZERO: 96,
  /**
   * NUM_ONE
   */
  NUM_ONE: 97,
  /**
   * NUM_TWO
   */
  NUM_TWO: 98,
  /**
   * NUM_THREE
   */
  NUM_THREE: 99,
  /**
   * NUM_FOUR
   */
  NUM_FOUR: 100,
  /**
   * NUM_FIVE
   */
  NUM_FIVE: 101,
  /**
   * NUM_SIX
   */
  NUM_SIX: 102,
  /**
   * NUM_SEVEN
   */
  NUM_SEVEN: 103,
  /**
   * NUM_EIGHT
   */
  NUM_EIGHT: 104,
  /**
   * NUM_NINE
   */
  NUM_NINE: 105,
  /**
   * NUM_MULTIPLY
   */
  NUM_MULTIPLY: 106,
  /**
   * NUM_PLUS
   */
  NUM_PLUS: 107,
  /**
   * NUM_MINUS
   */
  NUM_MINUS: 109,
  /**
   * NUM_PERIOD
   */
  NUM_PERIOD: 110,
  /**
   * NUM_DIVISION
   */
  NUM_DIVISION: 111,
  /**
   * F1
   */
  F1: 112,
  /**
   * F2
   */
  F2: 113,
  /**
   * F3
   */
  F3: 114,
  /**
   * F4
   */
  F4: 115,
  /**
   * F5
   */
  F5: 116,
  /**
   * F6
   */
  F6: 117,
  /**
   * F7
   */
  F7: 118,
  /**
   * F8
   */
  F8: 119,
  /**
   * F9
   */
  F9: 120,
  /**
   * F10
   */
  F10: 121,
  /**
   * F11
   */
  F11: 122,
  /**
   * F12
   */
  F12: 123,
  /**
   * NUMLOCK
   */
  NUMLOCK: 144,
  /**
   * SEMICOLON
   */
  SEMICOLON: 186,
  /**
   * DASH
   */
  DASH: 189,
  /**
   * EQUALS
   */
  EQUALS: 187,
  /**
   * COMMA
   */
  COMMA: 188,
  /**
   * PERIOD
   */
  PERIOD: 190,
  /**
   * SLASH
   */
  SLASH: 191,
  /**
   * APOSTROPHE
   */
  APOSTROPHE: 192,
  /**
   * SINGLE_QUOTE
   */
  SINGLE_QUOTE: 222,
  /**
   * OPEN_SQUARE_BRACKET
   */
  OPEN_SQUARE_BRACKET: 219,
  /**
   * BACKSLASH
   */
  BACKSLASH: 220,
  /**
   * CLOSE_SQUARE_BRACKET
   */
  CLOSE_SQUARE_BRACKET: 221,
  /**
   * WIN_KEY
   */
  WIN_KEY: 224,
  /**
   * MAC_FF_META
   */
  MAC_FF_META: 224,
  /**
   * WIN_IME
   */
  WIN_IME: 229,
  // ======================== Function ========================
  /**
   * whether text and modified key is entered at the same time.
   */
  isTextModifyingKeyEvent: function(t) {
    const {
      keyCode: n
    } = t;
    if (t.altKey && !t.ctrlKey || t.metaKey || // Function keys don't generate text
    n >= k.F1 && n <= k.F12)
      return !1;
    switch (n) {
      case k.ALT:
      case k.CAPS_LOCK:
      case k.CONTEXT_MENU:
      case k.CTRL:
      case k.DOWN:
      case k.END:
      case k.ESC:
      case k.HOME:
      case k.INSERT:
      case k.LEFT:
      case k.MAC_FF_META:
      case k.META:
      case k.NUMLOCK:
      case k.NUM_CENTER:
      case k.PAGE_DOWN:
      case k.PAGE_UP:
      case k.PAUSE:
      case k.PRINT_SCREEN:
      case k.RIGHT:
      case k.SHIFT:
      case k.UP:
      case k.WIN_KEY:
      case k.WIN_KEY_RIGHT:
        return !1;
      default:
        return !0;
    }
  },
  /**
   * whether character is entered.
   */
  isCharacterKey: function(t) {
    if (t >= k.ZERO && t <= k.NINE || t >= k.NUM_ZERO && t <= k.NUM_MULTIPLY || t >= k.A && t <= k.Z || window.navigator.userAgent.indexOf("WebKit") !== -1 && t === 0)
      return !0;
    switch (t) {
      case k.SPACE:
      case k.QUESTION_MARK:
      case k.NUM_PLUS:
      case k.NUM_MINUS:
      case k.NUM_PERIOD:
      case k.NUM_DIVISION:
      case k.SEMICOLON:
      case k.DASH:
      case k.EQUALS:
      case k.COMMA:
      case k.PERIOD:
      case k.SLASH:
      case k.APOSTROPHE:
      case k.SINGLE_QUOTE:
      case k.OPEN_SQUARE_BRACKET:
      case k.BACKSLASH:
      case k.CLOSE_SQUARE_BRACKET:
        return !0;
      default:
        return !1;
    }
  }
}, M0 = () => {
  if (typeof navigator > "u" || typeof window > "u")
    return !1;
  const e = navigator.userAgent || navigator.vendor || window.opera;
  return /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(e) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw-(n|u)|c55\/|capi|ccwa|cdm-|cell|chtm|cldc|cmd-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc-s|devi|dica|dmob|do(c|p)o|ds(12|-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(-|_)|g1 u|g560|gene|gf-5|g-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd-(m|p|t)|hei-|hi(pt|ta)|hp( i|ip)|hs-c|ht(c(-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i-(20|go|ma)|i230|iac( |-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|-[a-w])|libw|lynx|m1-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|-([1-8]|c))|phil|pire|pl(ay|uc)|pn-2|po(ck|rt|se)|prox|psio|pt-g|qa-a|qc(07|12|21|32|60|-[2-7]|i-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h-|oo|p-)|sdk\/|se(c(-|0|1)|47|mc|nd|ri)|sgh-|shar|sie(-|m)|sk-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h-|v-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl-|tdg-|tel(i|m)|tim-|t-mo|to(pl|sh)|ts(70|m-|m3|m5)|tx-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas-|your|zeto|zte-/i.test(e == null ? void 0 : e.substring(0, 4));
};
function ht(e) {
  const t = typeof e == "function" ? e() : e, n = ne(t);
  function o(r) {
    n.value = r;
  }
  return [n, o];
}
var A0 = { icon: { tag: "svg", attrs: { viewBox: "64 64 896 896", focusable: "false" }, children: [{ tag: "path", attrs: { d: "M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z" } }] }, name: "down", theme: "outlined" }, I0 = Symbol("iconContext"), du = function() {
  return xe(I0, {
    prefixCls: ne("anticon"),
    rootClassName: ne(""),
    csp: ne()
  });
};
function Ui() {
  return !!(typeof window < "u" && window.document && window.document.createElement);
}
function N0(e, t) {
  return e && e.contains ? e.contains(t) : !1;
}
var _l = "data-vc-order", D0 = "vc-icon-key", fi = /* @__PURE__ */ new Map();
function fu() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = e.mark;
  return t ? t.startsWith("data-") ? t : "data-".concat(t) : D0;
}
function Gi(e) {
  if (e.attachTo)
    return e.attachTo;
  var t = document.querySelector("head");
  return t || document.body;
}
function R0(e) {
  return e === "queue" ? "prependQueue" : e ? "prepend" : "append";
}
function pu(e) {
  return Array.from((fi.get(e) || e).children).filter(function(t) {
    return t.tagName === "STYLE";
  });
}
function hu(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (!Ui())
    return null;
  var n = t.csp, o = t.prepend, r = document.createElement("style");
  r.setAttribute(_l, R0(o)), n && n.nonce && (r.nonce = n.nonce), r.innerHTML = e;
  var i = Gi(t), a = i.firstChild;
  if (o) {
    if (o === "queue") {
      var l = pu(i).filter(function(s) {
        return ["prepend", "prependQueue"].includes(s.getAttribute(_l));
      });
      if (l.length)
        return i.insertBefore(r, l[l.length - 1].nextSibling), r;
    }
    i.insertBefore(r, a);
  } else
    i.appendChild(r);
  return r;
}
function H0(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = Gi(t);
  return pu(n).find(function(o) {
    return o.getAttribute(fu(t)) === e;
  });
}
function B0(e, t) {
  var n = fi.get(e);
  if (!n || !N0(document, n)) {
    var o = hu("", t), r = o.parentNode;
    fi.set(e, r), e.removeChild(o);
  }
}
function j0(e, t) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, o = Gi(n);
  B0(o, n);
  var r = H0(t, n);
  if (r)
    return n.csp && n.csp.nonce && r.nonce !== n.csp.nonce && (r.nonce = n.csp.nonce), r.innerHTML !== e && (r.innerHTML = e), r;
  var i = hu(e, n);
  return i.setAttribute(fu(n), t), i;
}
function Tl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      k0(e, r, n[r]);
    });
  }
  return e;
}
function k0(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function z0(e, t) {
  process.env.NODE_ENV !== "production" && !e && console !== void 0 && console.error("Warning: ".concat(t));
}
function L0(e, t) {
  z0(e, "[@ant-design/icons-vue] ".concat(t));
}
function El(e) {
  return typeof e == "object" && typeof e.name == "string" && typeof e.theme == "string" && (typeof e.icon == "object" || typeof e.icon == "function");
}
function pi(e, t, n) {
  return n ? Wt(e.tag, Tl({
    key: t
  }, n, e.attrs), (e.children || []).map(function(o, r) {
    return pi(o, "".concat(t, "-").concat(e.tag, "-").concat(r));
  })) : Wt(e.tag, Tl({
    key: t
  }, e.attrs), (e.children || []).map(function(o, r) {
    return pi(o, "".concat(t, "-").concat(e.tag, "-").concat(r));
  }));
}
function gu(e) {
  return Pt(e)[0];
}
function vu(e) {
  return e ? Array.isArray(e) ? e : [e] : [];
}
var F0 = `
.anticon {
  display: inline-block;
  color: inherit;
  font-style: normal;
  line-height: 0;
  text-align: center;
  text-transform: none;
  vertical-align: -0.125em;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.anticon > * {
  line-height: 1;
}

.anticon svg {
  display: inline-block;
}

.anticon::before {
  display: none;
}

.anticon .anticon-icon {
  display: block;
}

.anticon[tabindex] {
  cursor: pointer;
}

.anticon-spin::before,
.anticon-spin {
  display: inline-block;
  -webkit-animation: loadingCircle 1s infinite linear;
  animation: loadingCircle 1s infinite linear;
}

@-webkit-keyframes loadingCircle {
  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}

@keyframes loadingCircle {
  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}
`;
function mu(e) {
  return e && e.getRootNode && e.getRootNode();
}
function V0(e) {
  return Ui() ? mu(e) instanceof ShadowRoot : !1;
}
function W0(e) {
  return V0(e) ? mu(e) : null;
}
var U0 = function() {
  var t = du(), n = t.prefixCls, o = t.csp, r = Xn(), i = F0;
  n && (i = i.replace(/anticon/g, n.value)), Me(function() {
    if (Ui()) {
      var a = r.vnode.el, l = W0(a);
      j0(i, "@ant-design-vue-icons", {
        prepend: !0,
        csp: o.value,
        attachTo: l
      });
    }
  });
}, G0 = ["icon", "primaryColor", "secondaryColor"];
function X0(e, t) {
  if (e == null) return {};
  var n = K0(e, t), o, r;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (r = 0; r < i.length; r++)
      o = i[r], !(t.indexOf(o) >= 0) && Object.prototype.propertyIsEnumerable.call(e, o) && (n[o] = e[o]);
  }
  return n;
}
function K0(e, t) {
  if (e == null) return {};
  var n = {}, o = Object.keys(e), r, i;
  for (i = 0; i < o.length; i++)
    r = o[i], !(t.indexOf(r) >= 0) && (n[r] = e[r]);
  return n;
}
function Co(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      Y0(e, r, n[r]);
    });
  }
  return e;
}
function Y0(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var wn = Je({
  primaryColor: "#333",
  secondaryColor: "#E6E6E6",
  calculated: !1
});
function q0(e) {
  var t = e.primaryColor, n = e.secondaryColor;
  wn.primaryColor = t, wn.secondaryColor = n || gu(t), wn.calculated = !!n;
}
function Q0() {
  return Co({}, wn);
}
var ut = function(t, n) {
  var o = Co({}, t, n.attrs), r = o.icon, i = o.primaryColor, a = o.secondaryColor, l = X0(o, G0), s = wn;
  if (i && (s = {
    primaryColor: i,
    secondaryColor: a || gu(i)
  }), L0(El(r), "icon should be icon definiton, but got ".concat(r)), !El(r))
    return null;
  var c = r;
  return c && typeof c.icon == "function" && (c = Co({}, c, {
    icon: c.icon(s.primaryColor, s.secondaryColor)
  })), pi(c.icon, "svg-".concat(c.name), Co({}, l, {
    "data-icon": c.name,
    width: "1em",
    height: "1em",
    fill: "currentColor",
    "aria-hidden": "true"
  }));
};
ut.props = {
  icon: Object,
  primaryColor: String,
  secondaryColor: String,
  focusable: String
};
ut.inheritAttrs = !1;
ut.displayName = "IconBase";
ut.getTwoToneColors = Q0;
ut.setTwoToneColors = q0;
function Z0(e, t) {
  return nb(e) || tb(e, t) || eb(e, t) || J0();
}
function J0() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function eb(e, t) {
  if (e) {
    if (typeof e == "string") return Ml(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Ml(e, t);
  }
}
function Ml(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = new Array(t); n < t; n++)
    o[n] = e[n];
  return o;
}
function tb(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var o = [], r = !0, i = !1, a, l;
    try {
      for (n = n.call(e); !(r = (a = n.next()).done) && (o.push(a.value), !(t && o.length === t)); r = !0)
        ;
    } catch (s) {
      i = !0, l = s;
    } finally {
      try {
        !r && n.return != null && n.return();
      } finally {
        if (i) throw l;
      }
    }
    return o;
  }
}
function nb(e) {
  if (Array.isArray(e)) return e;
}
function bu(e) {
  var t = vu(e), n = Z0(t, 2), o = n[0], r = n[1];
  return ut.setTwoToneColors({
    primaryColor: o,
    secondaryColor: r
  });
}
function ob() {
  var e = ut.getTwoToneColors();
  return e.calculated ? [e.primaryColor, e.secondaryColor] : e.primaryColor;
}
var rb = F({
  name: "InsertStyles",
  setup: function() {
    return U0(), function() {
      return null;
    };
  }
}), ib = ["class", "icon", "spin", "rotate", "tabindex", "twoToneColor", "onClick"];
function ab(e, t) {
  return ub(e) || cb(e, t) || sb(e, t) || lb();
}
function lb() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function sb(e, t) {
  if (e) {
    if (typeof e == "string") return Al(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Al(e, t);
  }
}
function Al(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = new Array(t); n < t; n++)
    o[n] = e[n];
  return o;
}
function cb(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var o = [], r = !0, i = !1, a, l;
    try {
      for (n = n.call(e); !(r = (a = n.next()).done) && (o.push(a.value), !(t && o.length === t)); r = !0)
        ;
    } catch (s) {
      i = !0, l = s;
    } finally {
      try {
        !r && n.return != null && n.return();
      } finally {
        if (i) throw l;
      }
    }
    return o;
  }
}
function ub(e) {
  if (Array.isArray(e)) return e;
}
function Il(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      Cn(e, r, n[r]);
    });
  }
  return e;
}
function Cn(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function db(e, t) {
  if (e == null) return {};
  var n = fb(e, t), o, r;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (r = 0; r < i.length; r++)
      o = i[r], !(t.indexOf(o) >= 0) && Object.prototype.propertyIsEnumerable.call(e, o) && (n[o] = e[o]);
  }
  return n;
}
function fb(e, t) {
  if (e == null) return {};
  var n = {}, o = Object.keys(e), r, i;
  for (i = 0; i < o.length; i++)
    r = o[i], !(t.indexOf(r) >= 0) && (n[r] = e[r]);
  return n;
}
bu(qp.primary);
var de = function(t, n) {
  var o, r = Il({}, t, n.attrs), i = r.class, a = r.icon, l = r.spin, s = r.rotate, c = r.tabindex, u = r.twoToneColor, d = r.onClick, p = db(r, ib), h = du(), v = h.prefixCls, y = h.rootClassName, x = (o = {}, Cn(o, y.value, !!y.value), Cn(o, v.value, !0), Cn(o, "".concat(v.value, "-").concat(a.name), !!a.name), Cn(o, "".concat(v.value, "-spin"), !!l || a.name === "loading"), o), m = c;
  m === void 0 && d && (m = -1);
  var C = s ? {
    msTransform: "rotate(".concat(s, "deg)"),
    transform: "rotate(".concat(s, "deg)")
  } : void 0, w = vu(u), O = ab(w, 2), $ = O[0], P = O[1];
  return g("span", Il({
    role: "img",
    "aria-label": a.name
  }, p, {
    onClick: d,
    class: [x, i],
    tabindex: m
  }), [g(ut, {
    icon: a,
    primaryColor: $,
    secondaryColor: P,
    style: C
  }, null), g(rb, null, null)]);
};
de.props = {
  spin: Boolean,
  rotate: Number,
  icon: Object,
  twoToneColor: [String, Array]
};
de.displayName = "AntdIcon";
de.inheritAttrs = !1;
de.getTwoToneColor = ob;
de.setTwoToneColor = bu;
function Nl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      pb(e, r, n[r]);
    });
  }
  return e;
}
function pb(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var Xi = function(t, n) {
  var o = Nl({}, t, n.attrs);
  return g(de, Nl({}, o, {
    icon: A0
  }), null);
};
Xi.displayName = "DownOutlined";
Xi.inheritAttrs = !1;
var hb = { icon: { tag: "svg", attrs: { viewBox: "0 0 1024 1024", focusable: "false" }, children: [{ tag: "path", attrs: { d: "M988 548c-19.9 0-36-16.1-36-36 0-59.4-11.6-117-34.6-171.3a440.45 440.45 0 00-94.3-139.9 437.71 437.71 0 00-139.9-94.3C629 83.6 571.4 72 512 72c-19.9 0-36-16.1-36-36s16.1-36 36-36c69.1 0 136.2 13.5 199.3 40.3C772.3 66 827 103 874 150c47 47 83.9 101.8 109.7 162.7 26.7 63.1 40.2 130.2 40.2 199.3.1 19.9-16 36-35.9 36z" } }] }, name: "loading", theme: "outlined" };
function Dl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      gb(e, r, n[r]);
    });
  }
  return e;
}
function gb(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var Mt = function(t, n) {
  var o = Dl({}, t, n.attrs);
  return g(de, Dl({}, o, {
    icon: hb
  }), null);
};
Mt.displayName = "LoadingOutlined";
Mt.inheritAttrs = !1;
var vb = { icon: { tag: "svg", attrs: { "fill-rule": "evenodd", viewBox: "64 64 896 896", focusable: "false" }, children: [{ tag: "path", attrs: { d: "M799.86 166.31c.02 0 .04.02.08.06l57.69 57.7c.04.03.05.05.06.08a.12.12 0 010 .06c0 .03-.02.05-.06.09L569.93 512l287.7 287.7c.04.04.05.06.06.09a.12.12 0 010 .07c0 .02-.02.04-.06.08l-57.7 57.69c-.03.04-.05.05-.07.06a.12.12 0 01-.07 0c-.03 0-.05-.02-.09-.06L512 569.93l-287.7 287.7c-.04.04-.06.05-.09.06a.12.12 0 01-.07 0c-.02 0-.04-.02-.08-.06l-57.69-57.7c-.04-.03-.05-.05-.06-.07a.12.12 0 010-.07c0-.03.02-.05.06-.09L454.07 512l-287.7-287.7c-.04-.04-.05-.06-.06-.09a.12.12 0 010-.07c0-.02.02-.04.06-.08l57.7-57.69c.03-.04.05-.05.07-.06a.12.12 0 01.07 0c.03 0 .05.02.09.06L512 454.07l287.7-287.7c.04-.04.06-.05.09-.06a.12.12 0 01.07 0z" } }] }, name: "close", theme: "outlined" };
function Rl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      mb(e, r, n[r]);
    });
  }
  return e;
}
function mb(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var rn = function(t, n) {
  var o = Rl({}, t, n.attrs);
  return g(de, Rl({}, o, {
    icon: vb
  }), null);
};
rn.displayName = "CloseOutlined";
rn.inheritAttrs = !1;
var bb = { icon: { tag: "svg", attrs: { "fill-rule": "evenodd", viewBox: "64 64 896 896", focusable: "false" }, children: [{ tag: "path", attrs: { d: "M512 64c247.4 0 448 200.6 448 448S759.4 960 512 960 64 759.4 64 512 264.6 64 512 64zm127.98 274.82h-.04l-.08.06L512 466.75 384.14 338.88c-.04-.05-.06-.06-.08-.06a.12.12 0 00-.07 0c-.03 0-.05.01-.09.05l-45.02 45.02a.2.2 0 00-.05.09.12.12 0 000 .07v.02a.27.27 0 00.06.06L466.75 512 338.88 639.86c-.05.04-.06.06-.06.08a.12.12 0 000 .07c0 .03.01.05.05.09l45.02 45.02a.2.2 0 00.09.05.12.12 0 00.07 0c.02 0 .04-.01.08-.05L512 557.25l127.86 127.87c.04.04.06.05.08.05a.12.12 0 00.07 0c.03 0 .05-.01.09-.05l45.02-45.02a.2.2 0 00.05-.09.12.12 0 000-.07v-.02a.27.27 0 00-.05-.06L557.25 512l127.87-127.86c.04-.04.05-.06.05-.08a.12.12 0 000-.07c0-.03-.01-.05-.05-.09l-45.02-45.02a.2.2 0 00-.09-.05.12.12 0 00-.07 0z" } }] }, name: "close-circle", theme: "filled" };
function Hl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      yb(e, r, n[r]);
    });
  }
  return e;
}
function yb(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var an = function(t, n) {
  var o = Hl({}, t, n.attrs);
  return g(de, Hl({}, o, {
    icon: bb
  }), null);
};
an.displayName = "CloseCircleFilled";
an.inheritAttrs = !1;
function Ki(e) {
  const t = Symbol("contextKey");
  return {
    useProvide: (r, i) => {
      const a = Je({});
      return be(t, a), ct(() => {
        f(a, r, i || {});
      }), a;
    },
    useInject: () => xe(t, e) || {}
  };
}
const hi = Symbol("ContextProps"), gi = Symbol("InternalContextProps"), vi = {
  id: _(() => {
  }),
  onFieldBlur: () => {
  },
  onFieldChange: () => {
  },
  clearValidate: () => {
  }
}, mi = {
  addFormItemField: () => {
  },
  removeFormItemField: () => {
  }
}, yu = () => {
  const e = xe(gi, mi), t = Symbol("FormItemFieldKey"), n = Xn();
  return e.addFormItemField(t, n.type), Ie(() => {
    e.removeFormItemField(t);
  }), be(gi, mi), be(hi, vi), xe(hi, vi);
};
F({
  compatConfig: {
    MODE: 3
  },
  name: "AFormItemRest",
  setup(e, t) {
    let {
      slots: n
    } = t;
    return be(gi, mi), be(hi, vi), () => {
      var o;
      return (o = n.default) === null || o === void 0 ? void 0 : o.call(n);
    };
  }
});
const Cu = Ki({}), Bl = F({
  name: "NoFormStatus",
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Cu.useProvide({}), () => {
      var o;
      return (o = n.default) === null || o === void 0 ? void 0 : o.call(n);
    };
  }
});
function Er(e, t, n) {
  return K({
    [`${e}-status-success`]: t === "success",
    [`${e}-status-warning`]: t === "warning",
    [`${e}-status-error`]: t === "error",
    [`${e}-status-validating`]: t === "validating",
    [`${e}-has-feedback`]: n
  });
}
const Cb = (e, t) => t || e, xb = (e) => {
  const {
    componentCls: t
  } = e;
  return {
    [t]: {
      display: "inline-flex",
      "&-block": {
        display: "flex",
        width: "100%"
      },
      "&-vertical": {
        flexDirection: "column"
      }
    }
  };
}, Sb = (e) => {
  const {
    componentCls: t
  } = e;
  return {
    [t]: {
      display: "inline-flex",
      "&-rtl": {
        direction: "rtl"
      },
      "&-vertical": {
        flexDirection: "column"
      },
      "&-align": {
        flexDirection: "column",
        "&-center": {
          alignItems: "center"
        },
        "&-start": {
          alignItems: "flex-start"
        },
        "&-end": {
          alignItems: "flex-end"
        },
        "&-baseline": {
          alignItems: "baseline"
        }
      },
      [`${t}-item`]: {
        "&:empty": {
          display: "none"
        }
      }
    }
  };
}, wb = Be("Space", (e) => [Sb(e), xb(e)]);
var $b = "[object Map]", Ob = "[object Set]", Pb = Object.prototype, _b = Pb.hasOwnProperty;
function xu(e) {
  if (e == null)
    return !0;
  if (ru(e) && (Vn(e) || typeof e == "string" || typeof e.splice == "function" || Ao(e) || Wi(e) || Zc(e)))
    return !e.length;
  var t = Qe(e);
  if (t == $b || t == Ob)
    return !e.size;
  if (nu(e))
    return !ou(e).length;
  for (var n in e)
    if (_b.call(e, n))
      return !1;
  return !0;
}
const Tb = () => ({
  compactSize: String,
  compactDirection: M.oneOf(Oo("horizontal", "vertical")).def("horizontal"),
  isFirstItem: re(),
  isLastItem: re()
}), Zo = Ki(null), Su = (e, t) => {
  const n = Zo.useInject(), o = _(() => {
    if (!n || xu(n)) return "";
    const {
      compactDirection: r,
      isFirstItem: i,
      isLastItem: a
    } = n, l = r === "vertical" ? "-vertical-" : "-";
    return K({
      [`${e.value}-compact${l}item`]: !0,
      [`${e.value}-compact${l}first-item`]: i,
      [`${e.value}-compact${l}last-item`]: a,
      [`${e.value}-compact${l}item-rtl`]: t.value === "rtl"
    });
  });
  return {
    compactSize: _(() => n == null ? void 0 : n.compactSize),
    compactDirection: _(() => n == null ? void 0 : n.compactDirection),
    compactItemClassnames: o
  };
}, bi = F({
  name: "NoCompactStyle",
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Zo.useProvide(null), () => {
      var o;
      return (o = n.default) === null || o === void 0 ? void 0 : o.call(n);
    };
  }
}), Eb = () => ({
  prefixCls: String,
  size: {
    type: String
  },
  direction: M.oneOf(Oo("horizontal", "vertical")).def("horizontal"),
  align: M.oneOf(Oo("start", "end", "center", "baseline")),
  block: {
    type: Boolean,
    default: void 0
  }
}), Mb = F({
  name: "CompactItem",
  props: Tb(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Zo.useProvide(e), () => {
      var o;
      return (o = n.default) === null || o === void 0 ? void 0 : o.call(n);
    };
  }
});
F({
  name: "ASpaceCompact",
  inheritAttrs: !1,
  props: Eb(),
  setup(e, t) {
    let {
      attrs: n,
      slots: o
    } = t;
    const {
      prefixCls: r,
      direction: i
    } = Se("space-compact", e), a = Zo.useInject(), [l, s] = wb(r), c = _(() => K(r.value, s.value, {
      [`${r.value}-rtl`]: i.value === "rtl",
      [`${r.value}-block`]: e.block,
      [`${r.value}-vertical`]: e.direction === "vertical"
    }));
    return () => {
      var u;
      const d = Re(((u = o.default) === null || u === void 0 ? void 0 : u.call(o)) || []);
      return d.length === 0 ? null : l(g("div", D(D({}, n), {}, {
        class: [c.value, n.class]
      }), [d.map((p, h) => {
        var v;
        const y = p && p.key || `${r.value}-item-${h}`, x = !a || xu(a);
        return g(Mb, {
          key: y,
          compactSize: (v = e.size) !== null && v !== void 0 ? v : "middle",
          compactDirection: e.direction,
          isFirstItem: h === 0 && (x || (a == null ? void 0 : a.isFirstItem)),
          isLastItem: h === d.length - 1 && (x || (a == null ? void 0 : a.isLastItem))
        }, {
          default: () => [p]
        });
      })]));
    };
  }
});
const Ab = (e) => ({
  animationDuration: e,
  animationFillMode: "both"
}), Ib = (e) => ({
  animationDuration: e,
  animationFillMode: "both"
}), Nb = function(e, t, n, o) {
  const i = (arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !1) ? "&" : "";
  return {
    [`
      ${i}${e}-enter,
      ${i}${e}-appear
    `]: f(f({}, Ab(o)), {
      animationPlayState: "paused"
    }),
    [`${i}${e}-leave`]: f(f({}, Ib(o)), {
      animationPlayState: "paused"
    }),
    [`
      ${i}${e}-enter${e}-enter-active,
      ${i}${e}-appear${e}-appear-active
    `]: {
      animationName: t,
      animationPlayState: "running"
    },
    [`${i}${e}-leave${e}-leave-active`]: {
      animationName: n,
      animationPlayState: "running",
      pointerEvents: "none"
    }
  };
}, Db = new le("antZoomIn", {
  "0%": {
    transform: "scale(0.2)",
    opacity: 0
  },
  "100%": {
    transform: "scale(1)",
    opacity: 1
  }
}), Rb = new le("antZoomOut", {
  "0%": {
    transform: "scale(1)"
  },
  "100%": {
    transform: "scale(0.2)",
    opacity: 0
  }
}), jl = new le("antZoomBigIn", {
  "0%": {
    transform: "scale(0.8)",
    opacity: 0
  },
  "100%": {
    transform: "scale(1)",
    opacity: 1
  }
}), kl = new le("antZoomBigOut", {
  "0%": {
    transform: "scale(1)"
  },
  "100%": {
    transform: "scale(0.8)",
    opacity: 0
  }
}), Hb = new le("antZoomUpIn", {
  "0%": {
    transform: "scale(0.8)",
    transformOrigin: "50% 0%",
    opacity: 0
  },
  "100%": {
    transform: "scale(1)",
    transformOrigin: "50% 0%"
  }
}), Bb = new le("antZoomUpOut", {
  "0%": {
    transform: "scale(1)",
    transformOrigin: "50% 0%"
  },
  "100%": {
    transform: "scale(0.8)",
    transformOrigin: "50% 0%",
    opacity: 0
  }
}), jb = new le("antZoomLeftIn", {
  "0%": {
    transform: "scale(0.8)",
    transformOrigin: "0% 50%",
    opacity: 0
  },
  "100%": {
    transform: "scale(1)",
    transformOrigin: "0% 50%"
  }
}), kb = new le("antZoomLeftOut", {
  "0%": {
    transform: "scale(1)",
    transformOrigin: "0% 50%"
  },
  "100%": {
    transform: "scale(0.8)",
    transformOrigin: "0% 50%",
    opacity: 0
  }
}), zb = new le("antZoomRightIn", {
  "0%": {
    transform: "scale(0.8)",
    transformOrigin: "100% 50%",
    opacity: 0
  },
  "100%": {
    transform: "scale(1)",
    transformOrigin: "100% 50%"
  }
}), Lb = new le("antZoomRightOut", {
  "0%": {
    transform: "scale(1)",
    transformOrigin: "100% 50%"
  },
  "100%": {
    transform: "scale(0.8)",
    transformOrigin: "100% 50%",
    opacity: 0
  }
}), Fb = new le("antZoomDownIn", {
  "0%": {
    transform: "scale(0.8)",
    transformOrigin: "50% 100%",
    opacity: 0
  },
  "100%": {
    transform: "scale(1)",
    transformOrigin: "50% 100%"
  }
}), Vb = new le("antZoomDownOut", {
  "0%": {
    transform: "scale(1)",
    transformOrigin: "50% 100%"
  },
  "100%": {
    transform: "scale(0.8)",
    transformOrigin: "50% 100%",
    opacity: 0
  }
}), Wb = {
  zoom: {
    inKeyframes: Db,
    outKeyframes: Rb
  },
  "zoom-big": {
    inKeyframes: jl,
    outKeyframes: kl
  },
  "zoom-big-fast": {
    inKeyframes: jl,
    outKeyframes: kl
  },
  "zoom-left": {
    inKeyframes: jb,
    outKeyframes: kb
  },
  "zoom-right": {
    inKeyframes: zb,
    outKeyframes: Lb
  },
  "zoom-up": {
    inKeyframes: Hb,
    outKeyframes: Bb
  },
  "zoom-down": {
    inKeyframes: Fb,
    outKeyframes: Vb
  }
}, wu = (e, t) => {
  const {
    antCls: n
  } = e, o = `${n}-${t}`, {
    inKeyframes: r,
    outKeyframes: i
  } = Wb[t];
  return [Nb(o, r, i, t === "zoom-big-fast" ? e.motionDurationFast : e.motionDurationMid), {
    [`
        ${o}-enter,
        ${o}-appear
      `]: {
      transform: "scale(0)",
      opacity: 0,
      animationTimingFunction: e.motionEaseOutCirc,
      "&-prepare": {
        transform: "none"
      }
    },
    [`${o}-leave`]: {
      animationTimingFunction: e.motionEaseInOutCirc
    }
  }];
};
function Ub(e, t, n) {
  const {
    focusElCls: o,
    focus: r,
    borderElCls: i
  } = n, a = i ? "> *" : "", l = ["hover", r ? "focus" : null, "active"].filter(Boolean).map((s) => `&:${s} ${a}`).join(",");
  return {
    [`&-item:not(${t}-last-item)`]: {
      marginInlineEnd: -e.lineWidth
    },
    "&-item": f(f({
      [l]: {
        zIndex: 2
      }
    }, o ? {
      [`&${o}`]: {
        zIndex: 2
      }
    } : {}), {
      [`&[disabled] ${a}`]: {
        zIndex: 0
      }
    })
  };
}
function Gb(e, t, n) {
  const {
    borderElCls: o
  } = n, r = o ? `> ${o}` : "";
  return {
    [`&-item:not(${t}-first-item):not(${t}-last-item) ${r}`]: {
      borderRadius: 0
    },
    [`&-item:not(${t}-last-item)${t}-first-item`]: {
      [`& ${r}, &${e}-sm ${r}, &${e}-lg ${r}`]: {
        borderStartEndRadius: 0,
        borderEndEndRadius: 0
      }
    },
    [`&-item:not(${t}-first-item)${t}-last-item`]: {
      [`& ${r}, &${e}-sm ${r}, &${e}-lg ${r}`]: {
        borderStartStartRadius: 0,
        borderEndStartRadius: 0
      }
    }
  };
}
function $u(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
    focus: !0
  };
  const {
    componentCls: n
  } = e, o = `${n}-compact`;
  return {
    [o]: f(f({}, Ub(e, o, t)), Gb(n, o, t))
  };
}
var Xb = { icon: { tag: "svg", attrs: { viewBox: "64 64 896 896", focusable: "false" }, children: [{ tag: "path", attrs: { d: "M699 353h-46.9c-10.2 0-19.9 4.9-25.9 13.3L469 584.3l-71.2-98.8c-6-8.3-15.6-13.3-25.9-13.3H325c-6.5 0-10.3 7.4-6.5 12.7l124.6 172.8a31.8 31.8 0 0051.7 0l210.6-292c3.9-5.3.1-12.7-6.4-12.7z" } }, { tag: "path", attrs: { d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" } }] }, name: "check-circle", theme: "outlined" };
function zl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      Kb(e, r, n[r]);
    });
  }
  return e;
}
function Kb(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var Yi = function(t, n) {
  var o = zl({}, t, n.attrs);
  return g(de, zl({}, o, {
    icon: Xb
  }), null);
};
Yi.displayName = "CheckCircleOutlined";
Yi.inheritAttrs = !1;
var Yb = { icon: { tag: "svg", attrs: { viewBox: "64 64 896 896", focusable: "false" }, children: [{ tag: "path", attrs: { d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" } }, { tag: "path", attrs: { d: "M464 688a48 48 0 1096 0 48 48 0 10-96 0zm24-112h48c4.4 0 8-3.6 8-8V296c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8z" } }] }, name: "exclamation-circle", theme: "outlined" };
function Ll(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      qb(e, r, n[r]);
    });
  }
  return e;
}
function qb(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var qi = function(t, n) {
  var o = Ll({}, t, n.attrs);
  return g(de, Ll({}, o, {
    icon: Yb
  }), null);
};
qi.displayName = "ExclamationCircleOutlined";
qi.inheritAttrs = !1;
var Qb = { icon: { tag: "svg", attrs: { viewBox: "64 64 896 896", focusable: "false" }, children: [{ tag: "path", attrs: { d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" } }, { tag: "path", attrs: { d: "M464 336a48 48 0 1096 0 48 48 0 10-96 0zm72 112h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V456c0-4.4-3.6-8-8-8z" } }] }, name: "info-circle", theme: "outlined" };
function Fl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      Zb(e, r, n[r]);
    });
  }
  return e;
}
function Zb(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var Qi = function(t, n) {
  var o = Fl({}, t, n.attrs);
  return g(de, Fl({}, o, {
    icon: Qb
  }), null);
};
Qi.displayName = "InfoCircleOutlined";
Qi.inheritAttrs = !1;
var Jb = { icon: { tag: "svg", attrs: { "fill-rule": "evenodd", viewBox: "64 64 896 896", focusable: "false" }, children: [{ tag: "path", attrs: { d: "M512 64c247.4 0 448 200.6 448 448S759.4 960 512 960 64 759.4 64 512 264.6 64 512 64zm0 76c-205.4 0-372 166.6-372 372s166.6 372 372 372 372-166.6 372-372-166.6-372-372-372zm128.01 198.83c.03 0 .05.01.09.06l45.02 45.01a.2.2 0 01.05.09.12.12 0 010 .07c0 .02-.01.04-.05.08L557.25 512l127.87 127.86a.27.27 0 01.05.06v.02a.12.12 0 010 .07c0 .03-.01.05-.05.09l-45.02 45.02a.2.2 0 01-.09.05.12.12 0 01-.07 0c-.02 0-.04-.01-.08-.05L512 557.25 384.14 685.12c-.04.04-.06.05-.08.05a.12.12 0 01-.07 0c-.03 0-.05-.01-.09-.05l-45.02-45.02a.2.2 0 01-.05-.09.12.12 0 010-.07c0-.02.01-.04.06-.08L466.75 512 338.88 384.14a.27.27 0 01-.05-.06l-.01-.02a.12.12 0 010-.07c0-.03.01-.05.05-.09l45.02-45.02a.2.2 0 01.09-.05.12.12 0 01.07 0c.02 0 .04.01.08.06L512 466.75l127.86-127.86c.04-.05.06-.06.08-.06a.12.12 0 01.07 0z" } }] }, name: "close-circle", theme: "outlined" };
function Vl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      ey(e, r, n[r]);
    });
  }
  return e;
}
function ey(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var Zi = function(t, n) {
  var o = Vl({}, t, n.attrs);
  return g(de, Vl({}, o, {
    icon: Jb
  }), null);
};
Zi.displayName = "CloseCircleOutlined";
Zi.inheritAttrs = !1;
var ty = { icon: { tag: "svg", attrs: { viewBox: "64 64 896 896", focusable: "false" }, children: [{ tag: "path", attrs: { d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm193.5 301.7l-210.6 292a31.8 31.8 0 01-51.7 0L318.5 484.9c-3.8-5.3 0-12.7 6.5-12.7h46.9c10.2 0 19.9 4.9 25.9 13.3l71.2 98.8 157.2-218c6-8.3 15.6-13.3 25.9-13.3H699c6.5 0 10.3 7.4 6.5 12.7z" } }] }, name: "check-circle", theme: "filled" };
function Wl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      ny(e, r, n[r]);
    });
  }
  return e;
}
function ny(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var ln = function(t, n) {
  var o = Wl({}, t, n.attrs);
  return g(de, Wl({}, o, {
    icon: ty
  }), null);
};
ln.displayName = "CheckCircleFilled";
ln.inheritAttrs = !1;
var oy = { icon: { tag: "svg", attrs: { viewBox: "64 64 896 896", focusable: "false" }, children: [{ tag: "path", attrs: { d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm-32 232c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v272c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V296zm32 440a48.01 48.01 0 010-96 48.01 48.01 0 010 96z" } }] }, name: "exclamation-circle", theme: "filled" };
function Ul(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      ry(e, r, n[r]);
    });
  }
  return e;
}
function ry(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var sn = function(t, n) {
  var o = Ul({}, t, n.attrs);
  return g(de, Ul({}, o, {
    icon: oy
  }), null);
};
sn.displayName = "ExclamationCircleFilled";
sn.inheritAttrs = !1;
var iy = { icon: { tag: "svg", attrs: { viewBox: "64 64 896 896", focusable: "false" }, children: [{ tag: "path", attrs: { d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm32 664c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V456c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v272zm-32-344a48.01 48.01 0 010-96 48.01 48.01 0 010 96z" } }] }, name: "info-circle", theme: "filled" };
function Gl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      ay(e, r, n[r]);
    });
  }
  return e;
}
function ay(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var cn = function(t, n) {
  var o = Gl({}, t, n.attrs);
  return g(de, Gl({}, o, {
    icon: iy
  }), null);
};
cn.displayName = "InfoCircleFilled";
cn.inheritAttrs = !1;
const Te = {
  adjustX: 1,
  adjustY: 1
}, Ee = [0, 0], Ou = {
  left: {
    points: ["cr", "cl"],
    overflow: Te,
    offset: [-4, 0],
    targetOffset: Ee
  },
  right: {
    points: ["cl", "cr"],
    overflow: Te,
    offset: [4, 0],
    targetOffset: Ee
  },
  top: {
    points: ["bc", "tc"],
    overflow: Te,
    offset: [0, -4],
    targetOffset: Ee
  },
  bottom: {
    points: ["tc", "bc"],
    overflow: Te,
    offset: [0, 4],
    targetOffset: Ee
  },
  topLeft: {
    points: ["bl", "tl"],
    overflow: Te,
    offset: [0, -4],
    targetOffset: Ee
  },
  leftTop: {
    points: ["tr", "tl"],
    overflow: Te,
    offset: [-4, 0],
    targetOffset: Ee
  },
  topRight: {
    points: ["br", "tr"],
    overflow: Te,
    offset: [0, -4],
    targetOffset: Ee
  },
  rightTop: {
    points: ["tl", "tr"],
    overflow: Te,
    offset: [4, 0],
    targetOffset: Ee
  },
  bottomRight: {
    points: ["tr", "br"],
    overflow: Te,
    offset: [0, 4],
    targetOffset: Ee
  },
  rightBottom: {
    points: ["bl", "br"],
    overflow: Te,
    offset: [4, 0],
    targetOffset: Ee
  },
  bottomLeft: {
    points: ["tl", "bl"],
    overflow: Te,
    offset: [0, 4],
    targetOffset: Ee
  },
  leftBottom: {
    points: ["br", "bl"],
    overflow: Te,
    offset: [-4, 0],
    targetOffset: Ee
  }
}, ly = {
  prefixCls: String,
  id: String,
  overlayInnerStyle: M.any
}, sy = F({
  compatConfig: {
    MODE: 3
  },
  name: "TooltipContent",
  props: ly,
  setup(e, t) {
    let {
      slots: n
    } = t;
    return () => {
      var o;
      return g("div", {
        class: `${e.prefixCls}-inner`,
        id: e.id,
        role: "tooltip",
        style: e.overlayInnerStyle
      }, [(o = n.overlay) === null || o === void 0 ? void 0 : o.call(n)]);
    };
  }
});
var cy = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
function Xl() {
}
const uy = F({
  compatConfig: {
    MODE: 3
  },
  name: "Tooltip",
  inheritAttrs: !1,
  props: {
    trigger: M.any.def(["hover"]),
    defaultVisible: {
      type: Boolean,
      default: void 0
    },
    visible: {
      type: Boolean,
      default: void 0
    },
    placement: M.string.def("right"),
    transitionName: String,
    animation: M.any,
    afterVisibleChange: M.func.def(() => {
    }),
    overlayStyle: {
      type: Object,
      default: void 0
    },
    overlayClassName: String,
    prefixCls: M.string.def("rc-tooltip"),
    mouseEnterDelay: M.number.def(0.1),
    mouseLeaveDelay: M.number.def(0.1),
    getPopupContainer: Function,
    destroyTooltipOnHide: {
      type: Boolean,
      default: !1
    },
    align: M.object.def(() => ({})),
    arrowContent: M.any.def(null),
    tipId: String,
    builtinPlacements: M.object,
    overlayInnerStyle: {
      type: Object,
      default: void 0
    },
    popupVisible: {
      type: Boolean,
      default: void 0
    },
    onVisibleChange: Function,
    onPopupAlign: Function,
    arrow: {
      type: Boolean,
      default: !0
    }
  },
  setup(e, t) {
    let {
      slots: n,
      attrs: o,
      expose: r
    } = t;
    const i = z(), a = () => {
      const {
        prefixCls: u,
        tipId: d,
        overlayInnerStyle: p
      } = e;
      return [e.arrow ? g("div", {
        class: `${u}-arrow`,
        key: "arrow"
      }, [po(n, e, "arrowContent")]) : null, g(sy, {
        key: "content",
        prefixCls: u,
        id: d,
        overlayInnerStyle: p
      }, {
        overlay: n.overlay
      })];
    };
    r({
      getPopupDomNode: () => i.value.getPopupDomNode(),
      triggerDOM: i,
      forcePopupAlign: () => {
        var u;
        return (u = i.value) === null || u === void 0 ? void 0 : u.forcePopupAlign();
      }
    });
    const s = z(!1), c = z(!1);
    return ct(() => {
      const {
        destroyTooltipOnHide: u
      } = e;
      if (typeof u == "boolean")
        s.value = u;
      else if (u && typeof u == "object") {
        const {
          keepParent: d
        } = u;
        s.value = d === !0, c.value = d === !1;
      }
    }), () => {
      const {
        overlayClassName: u,
        trigger: d,
        mouseEnterDelay: p,
        mouseLeaveDelay: h,
        overlayStyle: v,
        prefixCls: y,
        afterVisibleChange: x,
        transitionName: m,
        animation: C,
        placement: w,
        align: O,
        destroyTooltipOnHide: $,
        defaultVisible: P
      } = e, b = cy(e, ["overlayClassName", "trigger", "mouseEnterDelay", "mouseLeaveDelay", "overlayStyle", "prefixCls", "afterVisibleChange", "transitionName", "animation", "placement", "align", "destroyTooltipOnHide", "defaultVisible"]), T = f({}, b);
      e.visible !== void 0 && (T.popupVisible = e.visible);
      const N = f(f(f({
        popupClassName: u,
        prefixCls: y,
        action: d,
        builtinPlacements: Ou,
        popupPlacement: w,
        popupAlign: O,
        afterPopupVisibleChange: x,
        popupTransitionName: m,
        popupAnimation: C,
        defaultPopupVisible: P,
        destroyPopupOnHide: s.value,
        autoDestroy: c.value,
        mouseLeaveDelay: h,
        popupStyle: v,
        mouseEnterDelay: p
      }, T), o), {
        onPopupVisibleChange: e.onVisibleChange || Xl,
        onPopupAlign: e.onPopupAlign || Xl,
        ref: i,
        arrow: !!e.arrow,
        popup: a()
      });
      return g(E0, N, {
        default: n.default
      });
    };
  }
}), Pu = () => ({
  trigger: [String, Array],
  open: {
    type: Boolean,
    default: void 0
  },
  /** @deprecated Please use `open` instead. */
  visible: {
    type: Boolean,
    default: void 0
  },
  placement: String,
  color: String,
  transitionName: String,
  overlayStyle: te(),
  overlayInnerStyle: te(),
  overlayClassName: String,
  openClassName: String,
  prefixCls: String,
  mouseEnterDelay: Number,
  mouseLeaveDelay: Number,
  getPopupContainer: Function,
  /**@deprecated Please use `arrow={{ pointAtCenter: true }}` instead. */
  arrowPointAtCenter: {
    type: Boolean,
    default: void 0
  },
  arrow: {
    type: [Boolean, Object],
    default: !0
  },
  autoAdjustOverflow: {
    type: [Boolean, Object],
    default: void 0
  },
  destroyTooltipOnHide: {
    type: Boolean,
    default: void 0
  },
  align: te(),
  builtinPlacements: te(),
  children: Array,
  /** @deprecated Please use `onOpenChange` instead. */
  onVisibleChange: Function,
  /** @deprecated Please use `onUpdate:open` instead. */
  "onUpdate:visible": Function,
  onOpenChange: Function,
  "onUpdate:open": Function
}), dy = {
  adjustX: 1,
  adjustY: 1
}, Kl = {
  adjustX: 0,
  adjustY: 0
}, fy = [0, 0];
function Yl(e) {
  return typeof e == "boolean" ? e ? dy : Kl : f(f({}, Kl), e);
}
function py(e) {
  const {
    arrowWidth: t = 4,
    horizontalArrowShift: n = 16,
    verticalArrowShift: o = 8,
    autoAdjustOverflow: r,
    arrowPointAtCenter: i
  } = e, a = {
    left: {
      points: ["cr", "cl"],
      offset: [-4, 0]
    },
    right: {
      points: ["cl", "cr"],
      offset: [4, 0]
    },
    top: {
      points: ["bc", "tc"],
      offset: [0, -4]
    },
    bottom: {
      points: ["tc", "bc"],
      offset: [0, 4]
    },
    topLeft: {
      points: ["bl", "tc"],
      offset: [-(n + t), -4]
    },
    leftTop: {
      points: ["tr", "cl"],
      offset: [-4, -(o + t)]
    },
    topRight: {
      points: ["br", "tc"],
      offset: [n + t, -4]
    },
    rightTop: {
      points: ["tl", "cr"],
      offset: [4, -(o + t)]
    },
    bottomRight: {
      points: ["tr", "bc"],
      offset: [n + t, 4]
    },
    rightBottom: {
      points: ["bl", "cr"],
      offset: [4, o + t]
    },
    bottomLeft: {
      points: ["tl", "bc"],
      offset: [-(n + t), 4]
    },
    leftBottom: {
      points: ["br", "cl"],
      offset: [-4, o + t]
    }
  };
  return Object.keys(a).forEach((l) => {
    a[l] = i ? f(f({}, a[l]), {
      overflow: Yl(r),
      targetOffset: fy
    }) : f(f({}, Ou[l]), {
      overflow: Yl(r)
    }), a[l].ignoreShake = !0;
  }), a;
}
function hy() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
  for (let t = 0, n = e.length; t < n; t++)
    if (e[t] !== void 0)
      return e[t];
}
const gy = Hn.map((e) => `${e}-inverse`);
function vy(e) {
  return (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0) ? [...gy, ...Hn].includes(e) : Hn.includes(e);
}
function my(e, t) {
  const n = vy(t), o = K({
    [`${e}-${t}`]: t && n
  }), r = {}, i = {};
  return t && !n && (r.background = t, i["--antd-arrow-background-color"] = t), {
    className: o,
    overlayStyle: r,
    arrowStyle: i
  };
}
function uo(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
  return e.map((n) => `${t}${n}`).join(",");
}
const _u = 8;
function by(e) {
  const t = _u, {
    sizePopupArrow: n,
    contentRadius: o,
    borderRadiusOuter: r,
    limitVerticalRadius: i
  } = e, a = n / 2 - Math.ceil(r * (Math.sqrt(2) - 1)), l = (o > 12 ? o + 2 : 12) - a, s = i ? t - a : l;
  return {
    dropdownArrowOffset: l,
    dropdownArrowOffsetVertical: s
  };
}
function Tu(e, t) {
  const {
    componentCls: n,
    sizePopupArrow: o,
    marginXXS: r,
    borderRadiusXS: i,
    borderRadiusOuter: a,
    boxShadowPopoverArrow: l
  } = e, {
    colorBg: s,
    showArrowCls: c,
    contentRadius: u = e.borderRadiusLG,
    limitVerticalRadius: d
  } = t, {
    dropdownArrowOffsetVertical: p,
    dropdownArrowOffset: h
  } = by({
    sizePopupArrow: o,
    contentRadius: u,
    borderRadiusOuter: a,
    limitVerticalRadius: d
  }), v = o / 2 + r;
  return {
    [n]: {
      // ============================ Basic ============================
      [`${n}-arrow`]: [f(f({
        position: "absolute",
        zIndex: 1,
        display: "block"
      }, ch(o, i, a, s, l)), {
        "&:before": {
          background: s
        }
      })],
      // ========================== Placement ==========================
      // Here handle the arrow position and rotate stuff
      // >>>>> Top
      [[`&-placement-top ${n}-arrow`, `&-placement-topLeft ${n}-arrow`, `&-placement-topRight ${n}-arrow`].join(",")]: {
        bottom: 0,
        transform: "translateY(100%) rotate(180deg)"
      },
      [`&-placement-top ${n}-arrow`]: {
        left: {
          _skip_check_: !0,
          value: "50%"
        },
        transform: "translateX(-50%) translateY(100%) rotate(180deg)"
      },
      [`&-placement-topLeft ${n}-arrow`]: {
        left: {
          _skip_check_: !0,
          value: h
        }
      },
      [`&-placement-topRight ${n}-arrow`]: {
        right: {
          _skip_check_: !0,
          value: h
        }
      },
      // >>>>> Bottom
      [[`&-placement-bottom ${n}-arrow`, `&-placement-bottomLeft ${n}-arrow`, `&-placement-bottomRight ${n}-arrow`].join(",")]: {
        top: 0,
        transform: "translateY(-100%)"
      },
      [`&-placement-bottom ${n}-arrow`]: {
        left: {
          _skip_check_: !0,
          value: "50%"
        },
        transform: "translateX(-50%) translateY(-100%)"
      },
      [`&-placement-bottomLeft ${n}-arrow`]: {
        left: {
          _skip_check_: !0,
          value: h
        }
      },
      [`&-placement-bottomRight ${n}-arrow`]: {
        right: {
          _skip_check_: !0,
          value: h
        }
      },
      // >>>>> Left
      [[`&-placement-left ${n}-arrow`, `&-placement-leftTop ${n}-arrow`, `&-placement-leftBottom ${n}-arrow`].join(",")]: {
        right: {
          _skip_check_: !0,
          value: 0
        },
        transform: "translateX(100%) rotate(90deg)"
      },
      [`&-placement-left ${n}-arrow`]: {
        top: {
          _skip_check_: !0,
          value: "50%"
        },
        transform: "translateY(-50%) translateX(100%) rotate(90deg)"
      },
      [`&-placement-leftTop ${n}-arrow`]: {
        top: p
      },
      [`&-placement-leftBottom ${n}-arrow`]: {
        bottom: p
      },
      // >>>>> Right
      [[`&-placement-right ${n}-arrow`, `&-placement-rightTop ${n}-arrow`, `&-placement-rightBottom ${n}-arrow`].join(",")]: {
        left: {
          _skip_check_: !0,
          value: 0
        },
        transform: "translateX(-100%) rotate(-90deg)"
      },
      [`&-placement-right ${n}-arrow`]: {
        top: {
          _skip_check_: !0,
          value: "50%"
        },
        transform: "translateY(-50%) translateX(-100%) rotate(-90deg)"
      },
      [`&-placement-rightTop ${n}-arrow`]: {
        top: p
      },
      [`&-placement-rightBottom ${n}-arrow`]: {
        bottom: p
      },
      // =========================== Offset ============================
      // Offset the popover to account for the dropdown arrow
      // >>>>> Top
      [uo(["&-placement-topLeft", "&-placement-top", "&-placement-topRight"].map((y) => y += ":not(&-arrow-hidden)"), c)]: {
        paddingBottom: v
      },
      // >>>>> Bottom
      [uo(["&-placement-bottomLeft", "&-placement-bottom", "&-placement-bottomRight"].map((y) => y += ":not(&-arrow-hidden)"), c)]: {
        paddingTop: v
      },
      // >>>>> Left
      [uo(["&-placement-leftTop", "&-placement-left", "&-placement-leftBottom"].map((y) => y += ":not(&-arrow-hidden)"), c)]: {
        paddingRight: {
          _skip_check_: !0,
          value: v
        }
      },
      // >>>>> Right
      [uo(["&-placement-rightTop", "&-placement-right", "&-placement-rightBottom"].map((y) => y += ":not(&-arrow-hidden)"), c)]: {
        paddingLeft: {
          _skip_check_: !0,
          value: v
        }
      }
    }
  };
}
const yy = (e) => {
  const {
    componentCls: t,
    // ant-tooltip
    tooltipMaxWidth: n,
    tooltipColor: o,
    tooltipBg: r,
    tooltipBorderRadius: i,
    zIndexPopup: a,
    controlHeight: l,
    boxShadowSecondary: s,
    paddingSM: c,
    paddingXS: u,
    tooltipRadiusOuter: d
  } = e;
  return [
    {
      [t]: f(f(f(f({}, _t(e)), {
        position: "absolute",
        zIndex: a,
        display: "block",
        "&": [{
          width: "max-content"
        }, {
          width: "intrinsic"
        }],
        maxWidth: n,
        visibility: "visible",
        "&-hidden": {
          display: "none"
        },
        "--antd-arrow-background-color": r,
        // Wrapper for the tooltip content
        [`${t}-inner`]: {
          minWidth: l,
          minHeight: l,
          padding: `${c / 2}px ${u}px`,
          color: o,
          textAlign: "start",
          textDecoration: "none",
          wordWrap: "break-word",
          backgroundColor: r,
          borderRadius: i,
          boxShadow: s
        },
        // Limit left and right placement radius
        [["&-placement-left", "&-placement-leftTop", "&-placement-leftBottom", "&-placement-right", "&-placement-rightTop", "&-placement-rightBottom"].join(",")]: {
          [`${t}-inner`]: {
            borderRadius: Math.min(i, _u)
          }
        },
        [`${t}-content`]: {
          position: "relative"
        }
      }), uh(e, (p, h) => {
        let {
          darkColor: v
        } = h;
        return {
          [`&${t}-${p}`]: {
            [`${t}-inner`]: {
              backgroundColor: v
            },
            [`${t}-arrow`]: {
              "--antd-arrow-background-color": v
            }
          }
        };
      })), {
        // RTL
        "&-rtl": {
          direction: "rtl"
        }
      })
    },
    // Arrow Style
    Tu(ve(e, {
      borderRadiusOuter: d
    }), {
      colorBg: "var(--antd-arrow-background-color)",
      showArrowCls: "",
      contentRadius: i,
      limitVerticalRadius: !0
    }),
    // Pure Render
    {
      [`${t}-pure`]: {
        position: "relative",
        maxWidth: "none"
      }
    }
  ];
}, Cy = (e, t) => Be("Tooltip", (o) => {
  if ((t == null ? void 0 : t.value) === !1)
    return [];
  const {
    borderRadius: r,
    colorTextLightSolid: i,
    colorBgDefault: a,
    borderRadiusOuter: l
  } = o, s = ve(o, {
    // default variables
    tooltipMaxWidth: 250,
    tooltipColor: i,
    tooltipBorderRadius: r,
    tooltipBg: a,
    tooltipRadiusOuter: l > 4 ? 4 : l
  });
  return [yy(s), wu(o, "zoom-big-fast")];
}, (o) => {
  let {
    zIndexPopupBase: r,
    colorBgSpotlight: i
  } = o;
  return {
    zIndexPopup: r + 70,
    colorBgDefault: i
  };
})(e), xy = (e, t) => {
  const n = {}, o = f({}, e);
  return t.forEach((r) => {
    e && r in e && (n[r] = e[r], delete o[r]);
  }), {
    picked: n,
    omitted: o
  };
}, Eu = () => f(f({}, Pu()), {
  title: M.any
}), Sy = () => ({
  trigger: "hover",
  align: {},
  placement: "top",
  mouseEnterDelay: 0.1,
  mouseLeaveDelay: 0.1,
  arrowPointAtCenter: !1,
  autoAdjustOverflow: !0
}), wy = F({
  compatConfig: {
    MODE: 3
  },
  name: "ATooltip",
  inheritAttrs: !1,
  props: At(Eu(), {
    trigger: "hover",
    align: {},
    placement: "top",
    mouseEnterDelay: 0.1,
    mouseLeaveDelay: 0.1,
    arrowPointAtCenter: !1,
    autoAdjustOverflow: !0
  }),
  slots: Object,
  // emits: ['update:visible', 'visibleChange'],
  setup(e, t) {
    let {
      slots: n,
      emit: o,
      attrs: r,
      expose: i
    } = t;
    process.env.NODE_ENV !== "production" && [["visible", "open"], ["onVisibleChange", "onOpenChange"]].forEach((E) => {
      let [R, V] = E;
      nt(e[R] === void 0, "Tooltip", `\`${R}\` is deprecated, please use \`${V}\` instead.`);
    });
    const {
      prefixCls: a,
      getPopupContainer: l,
      direction: s,
      rootPrefixCls: c
    } = Se("tooltip", e), u = _(() => {
      var E;
      return (E = e.open) !== null && E !== void 0 ? E : e.visible;
    }), d = ne(hy([e.open, e.visible])), p = ne();
    let h;
    J(u, (E) => {
      ce.cancel(h), h = ce(() => {
        d.value = !!E;
      });
    });
    const v = () => {
      var E;
      const R = (E = e.title) !== null && E !== void 0 ? E : n.title;
      return !R && R !== 0;
    }, y = (E) => {
      const R = v();
      u.value === void 0 && (d.value = R ? !1 : E), R || (o("update:visible", E), o("visibleChange", E), o("update:open", E), o("openChange", E));
    };
    i({
      getPopupDomNode: () => p.value.getPopupDomNode(),
      open: d,
      forcePopupAlign: () => {
        var E;
        return (E = p.value) === null || E === void 0 ? void 0 : E.forcePopupAlign();
      }
    });
    const m = _(() => {
      var E;
      const {
        builtinPlacements: R,
        autoAdjustOverflow: V,
        arrow: B,
        arrowPointAtCenter: X
      } = e;
      let S = X;
      return typeof B == "object" && (S = (E = B.pointAtCenter) !== null && E !== void 0 ? E : X), R || py({
        arrowPointAtCenter: S,
        autoAdjustOverflow: V
      });
    }), C = (E) => E || E === "", w = (E) => {
      const R = E.type;
      if (typeof R == "object" && E.props && ((R.__ANT_BUTTON === !0 || R === "button") && C(E.props.disabled) || R.__ANT_SWITCH === !0 && (C(E.props.disabled) || C(E.props.loading)) || R.__ANT_RADIO === !0 && C(E.props.disabled))) {
        const {
          picked: V,
          omitted: B
        } = xy(Of(E), ["position", "left", "right", "top", "bottom", "float", "display", "zIndex"]), X = f(f({
          display: "inline-block"
        }, V), {
          cursor: "not-allowed",
          lineHeight: 1,
          width: E.props && E.props.block ? "100%" : void 0
        }), S = f(f({}, B), {
          pointerEvents: "none"
        }), A = zn(E, {
          style: S
        }, !0);
        return g("span", {
          style: X,
          class: `${a.value}-disabled-compatible-wrapper`
        }, [A]);
      }
      return E;
    }, O = () => {
      var E, R;
      return (E = e.title) !== null && E !== void 0 ? E : (R = n.title) === null || R === void 0 ? void 0 : R.call(n);
    }, $ = (E, R) => {
      const V = m.value, B = Object.keys(V).find((X) => {
        var S, A;
        return V[X].points[0] === ((S = R.points) === null || S === void 0 ? void 0 : S[0]) && V[X].points[1] === ((A = R.points) === null || A === void 0 ? void 0 : A[1]);
      });
      if (B) {
        const X = E.getBoundingClientRect(), S = {
          top: "50%",
          left: "50%"
        };
        B.indexOf("top") >= 0 || B.indexOf("Bottom") >= 0 ? S.top = `${X.height - R.offset[1]}px` : (B.indexOf("Top") >= 0 || B.indexOf("bottom") >= 0) && (S.top = `${-R.offset[1]}px`), B.indexOf("left") >= 0 || B.indexOf("Right") >= 0 ? S.left = `${X.width - R.offset[0]}px` : (B.indexOf("right") >= 0 || B.indexOf("Left") >= 0) && (S.left = `${-R.offset[0]}px`), E.style.transformOrigin = `${S.left} ${S.top}`;
      }
    }, P = _(() => my(a.value, e.color)), b = _(() => r["data-popover-inject"]), [T, N] = Cy(a, _(() => !b.value));
    return () => {
      var E, R;
      const {
        openClassName: V,
        overlayClassName: B,
        overlayStyle: X,
        overlayInnerStyle: S
      } = e;
      let A = (R = Ot((E = n.default) === null || E === void 0 ? void 0 : E.call(n))) !== null && R !== void 0 ? R : null;
      A = A.length === 1 ? A[0] : A;
      let W = d.value;
      if (u.value === void 0 && v() && (W = !1), !A)
        return null;
      const Q = w(Bs(A) && !Pf(A) ? A : g("span", null, [A])), H = K({
        [V || `${a.value}-open`]: !0,
        [Q.props && Q.props.class]: Q.props && Q.props.class
      }), L = K(B, {
        [`${a.value}-rtl`]: s.value === "rtl"
      }, P.value.className, N.value), Y = f(f({}, P.value.overlayStyle), S), I = P.value.arrowStyle, j = f(f(f({}, r), e), {
        prefixCls: a.value,
        arrow: !!e.arrow,
        getPopupContainer: l == null ? void 0 : l.value,
        builtinPlacements: m.value,
        visible: W,
        ref: p,
        overlayClassName: L,
        overlayStyle: f(f({}, I), X),
        overlayInnerStyle: Y,
        onVisibleChange: y,
        onPopupAlign: $,
        transitionName: Io(c.value, "zoom-big-fast", e.transitionName)
      });
      return T(g(uy, j, {
        default: () => [d.value ? zn(Q, {
          class: H
        }) : Q],
        arrowContent: () => g("span", {
          class: `${a.value}-arrow-content`
        }, null),
        overlay: O
      }));
    };
  }
}), Mu = It(wy), $y = (e) => {
  const {
    componentCls: t,
    popoverBg: n,
    popoverColor: o,
    width: r,
    fontWeightStrong: i,
    popoverPadding: a,
    boxShadowSecondary: l,
    colorTextHeading: s,
    borderRadiusLG: c,
    zIndexPopup: u,
    marginXS: d,
    colorBgElevated: p
  } = e;
  return [
    {
      [t]: f(f({}, _t(e)), {
        position: "absolute",
        top: 0,
        // use `left` to fix https://github.com/ant-design/ant-design/issues/39195
        left: {
          _skip_check_: !0,
          value: 0
        },
        zIndex: u,
        fontWeight: "normal",
        whiteSpace: "normal",
        textAlign: "start",
        cursor: "auto",
        userSelect: "text",
        "--antd-arrow-background-color": p,
        "&-rtl": {
          direction: "rtl"
        },
        "&-hidden": {
          display: "none"
        },
        [`${t}-content`]: {
          position: "relative"
        },
        [`${t}-inner`]: {
          backgroundColor: n,
          backgroundClip: "padding-box",
          borderRadius: c,
          boxShadow: l,
          padding: a
        },
        [`${t}-title`]: {
          minWidth: r,
          marginBottom: d,
          color: s,
          fontWeight: i
        },
        [`${t}-inner-content`]: {
          color: o
        }
      })
    },
    // Arrow Style
    Tu(e, {
      colorBg: "var(--antd-arrow-background-color)"
    }),
    // Pure Render
    {
      [`${t}-pure`]: {
        position: "relative",
        maxWidth: "none",
        [`${t}-content`]: {
          display: "inline-block"
        }
      }
    }
  ];
}, Oy = (e) => {
  const {
    componentCls: t
  } = e;
  return {
    [t]: Hn.map((n) => {
      const o = e[`${n}-6`];
      return {
        [`&${t}-${n}`]: {
          "--antd-arrow-background-color": o,
          [`${t}-inner`]: {
            backgroundColor: o
          },
          [`${t}-arrow`]: {
            background: "transparent"
          }
        }
      };
    })
  };
}, Py = (e) => {
  const {
    componentCls: t,
    lineWidth: n,
    lineType: o,
    colorSplit: r,
    paddingSM: i,
    controlHeight: a,
    fontSize: l,
    lineHeight: s,
    padding: c
  } = e, u = a - Math.round(l * s), d = u / 2, p = u / 2 - n, h = c;
  return {
    [t]: {
      [`${t}-inner`]: {
        padding: 0
      },
      [`${t}-title`]: {
        margin: 0,
        padding: `${d}px ${h}px ${p}px`,
        borderBottom: `${n}px ${o} ${r}`
      },
      [`${t}-inner-content`]: {
        padding: `${i}px ${h}px`
      }
    }
  };
}, _y = Be("Popover", (e) => {
  const {
    colorBgElevated: t,
    colorText: n,
    wireframe: o
  } = e, r = ve(e, {
    popoverBg: t,
    popoverColor: n,
    popoverPadding: 12
    // Fixed Value
  });
  return [$y(r), Oy(r), o && Py(r), wu(r, "zoom-big")];
}, (e) => {
  let {
    zIndexPopupBase: t
  } = e;
  return {
    zIndexPopup: t + 30,
    width: 177
  };
}), Ty = () => f(f({}, Pu()), {
  content: Mn(),
  title: Mn()
}), Ey = F({
  compatConfig: {
    MODE: 3
  },
  name: "APopover",
  inheritAttrs: !1,
  props: At(Ty(), f(f({}, Sy()), {
    trigger: "hover",
    placement: "top",
    mouseEnterDelay: 0.1,
    mouseLeaveDelay: 0.1
  })),
  setup(e, t) {
    let {
      expose: n,
      slots: o,
      attrs: r
    } = t;
    const i = ne();
    nt(e.visible === void 0, "popover", "`visible` will be removed in next major version, please use `open` instead."), n({
      getPopupDomNode: () => {
        var p, h;
        return (h = (p = i.value) === null || p === void 0 ? void 0 : p.getPopupDomNode) === null || h === void 0 ? void 0 : h.call(p);
      }
    });
    const {
      prefixCls: a,
      configProvider: l
    } = Se("popover", e), [s, c] = _y(a), u = _(() => l.getPrefixCls()), d = () => {
      var p, h;
      const {
        title: v = Ot((p = o.title) === null || p === void 0 ? void 0 : p.call(o)),
        content: y = Ot((h = o.content) === null || h === void 0 ? void 0 : h.call(o))
      } = e, x = !!(Array.isArray(v) ? v.length : v), m = !!(Array.isArray(y) ? y.length : v);
      return !x && !m ? null : g(Ue, null, [x && g("div", {
        class: `${a.value}-title`
      }, [v]), g("div", {
        class: `${a.value}-inner-content`
      }, [y])]);
    };
    return () => {
      const p = K(e.overlayClassName, c.value);
      return s(g(Mu, D(D(D({}, Go(e, ["title", "content"])), r), {}, {
        prefixCls: a.value,
        ref: i,
        overlayClassName: p,
        transitionName: Io(u.value, "zoom-big", e.transitionName),
        "data-popover-inject": !0
      }), {
        title: d,
        default: o.default
      }));
    };
  }
}), My = It(Ey), ql = (e) => !isNaN(parseFloat(e)) && isFinite(e), Ay = (e) => {
  const {
    componentCls: t,
    colorPrimary: n
  } = e;
  return {
    [t]: {
      position: "absolute",
      background: "transparent",
      pointerEvents: "none",
      boxSizing: "border-box",
      color: `var(--wave-color, ${n})`,
      boxShadow: "0 0 0 0 currentcolor",
      opacity: 0.2,
      // =================== Motion ===================
      "&.wave-motion-appear": {
        transition: [`box-shadow 0.4s ${e.motionEaseOutCirc}`, `opacity 2s ${e.motionEaseOutCirc}`].join(","),
        "&-active": {
          boxShadow: "0 0 0 6px currentcolor",
          opacity: 0
        }
      }
    }
  };
}, Iy = Be("Wave", (e) => [Ay(e)]);
function Ny(e) {
  const t = (e || "").match(/rgba?\((\d*), (\d*), (\d*)(, [\d.]*)?\)/);
  return t && t[1] && t[2] && t[3] ? !(t[1] === t[2] && t[2] === t[3]) : !0;
}
function Mr(e) {
  return e && e !== "#fff" && e !== "#ffffff" && e !== "rgb(255, 255, 255)" && e !== "rgba(255, 255, 255, 1)" && Ny(e) && !/rgba\((?:\d*, ){3}0\)/.test(e) && // any transparent rgba color
  e !== "transparent";
}
function Dy(e) {
  const {
    borderTopColor: t,
    borderColor: n,
    backgroundColor: o
  } = getComputedStyle(e);
  return Mr(t) ? t : Mr(n) ? n : Mr(o) ? o : null;
}
function Ar(e) {
  return Number.isNaN(e) ? 0 : e;
}
const Ry = F({
  props: {
    target: te(),
    className: String
  },
  setup(e) {
    const t = z(null), [n, o] = ht(null), [r, i] = ht([]), [a, l] = ht(0), [s, c] = ht(0), [u, d] = ht(0), [p, h] = ht(0), [v, y] = ht(!1);
    function x() {
      const {
        target: b
      } = e, T = getComputedStyle(b);
      o(Dy(b));
      const N = T.position === "static", {
        borderLeftWidth: E,
        borderTopWidth: R
      } = T;
      l(N ? b.offsetLeft : Ar(-parseFloat(E))), c(N ? b.offsetTop : Ar(-parseFloat(R))), d(b.offsetWidth), h(b.offsetHeight);
      const {
        borderTopLeftRadius: V,
        borderTopRightRadius: B,
        borderBottomLeftRadius: X,
        borderBottomRightRadius: S
      } = T;
      i([V, B, S, X].map((A) => Ar(parseFloat(A))));
    }
    let m, C, w;
    const O = () => {
      clearTimeout(w), ce.cancel(C), m == null || m.disconnect();
    }, $ = () => {
      var b;
      const T = (b = t.value) === null || b === void 0 ? void 0 : b.parentElement;
      T && (Tn(null, T), T.parentElement && T.parentElement.removeChild(T));
    };
    Ne(() => {
      O(), w = setTimeout(() => {
        $();
      }, 5e3);
      const {
        target: b
      } = e;
      b && (C = ce(() => {
        x(), y(!0);
      }), typeof ResizeObserver < "u" && (m = new ResizeObserver(x), m.observe(b)));
    }), Ie(() => {
      O();
    });
    const P = (b) => {
      b.propertyName === "opacity" && $();
    };
    return () => {
      if (!v.value)
        return null;
      const b = {
        left: `${a.value}px`,
        top: `${s.value}px`,
        width: `${u.value}px`,
        height: `${p.value}px`,
        borderRadius: r.value.map((T) => `${T}px`).join(" ")
      };
      return n && (b["--wave-color"] = n.value), g($t, {
        appear: !0,
        name: "wave-motion",
        appearFromClass: "wave-motion-appear",
        appearActiveClass: "wave-motion-appear",
        appearToClass: "wave-motion-appear wave-motion-appear-active"
      }, {
        default: () => [g("div", {
          ref: t,
          class: e.className,
          style: b,
          onTransitionend: P
        }, null)]
      });
    };
  }
});
function Hy(e, t) {
  const n = document.createElement("div");
  return n.style.position = "absolute", n.style.left = "0px", n.style.top = "0px", e == null || e.insertBefore(n, e == null ? void 0 : e.firstChild), Tn(g(Ry, {
    target: e,
    className: t
  }, null), n), () => {
    Tn(null, n), n.parentElement && n.parentElement.removeChild(n);
  };
}
function By(e, t) {
  const n = Xn();
  let o;
  function r() {
    var i;
    const a = Ct(n);
    o == null || o(), !(!((i = t == null ? void 0 : t.value) === null || i === void 0) && i.disabled || !a) && (o = Hy(a, e.value));
  }
  return Ie(() => {
    o == null || o();
  }), r;
}
const jy = F({
  compatConfig: {
    MODE: 3
  },
  name: "Wave",
  props: {
    disabled: Boolean
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const o = Xn(), {
      prefixCls: r,
      wave: i
    } = Se("wave", e), [, a] = Iy(r), l = By(_(() => K(r.value, a.value)), i);
    let s;
    const c = () => {
      Ct(o).removeEventListener("click", s, !0);
    };
    return Ne(() => {
      J(() => e.disabled, () => {
        c(), Me(() => {
          const u = Ct(o);
          u == null || u.removeEventListener("click", s, !0), !(!u || u.nodeType !== 1 || e.disabled) && (s = (d) => {
            d.target.tagName === "INPUT" || !Wc(d.target) || // No need wave
            !u.getAttribute || u.getAttribute("disabled") || u.disabled || u.className.includes("disabled") || u.className.includes("-leave") || l();
          }, u.addEventListener("click", s, !0));
        });
      }, {
        immediate: !0,
        flush: "post"
      });
    }), Ie(() => {
      c();
    }), () => {
      var u;
      return (u = n.default) === null || u === void 0 ? void 0 : u.call(n)[0];
    };
  }
}), ky = () => ({
  prefixCls: String,
  type: String,
  htmlType: {
    type: String,
    default: "button"
  },
  shape: {
    type: String
  },
  size: {
    type: String
  },
  loading: {
    type: [Boolean, Object],
    default: () => !1
  },
  disabled: {
    type: Boolean,
    default: void 0
  },
  ghost: {
    type: Boolean,
    default: void 0
  },
  block: {
    type: Boolean,
    default: void 0
  },
  danger: {
    type: Boolean,
    default: void 0
  },
  icon: M.any,
  href: String,
  target: String,
  title: String,
  onClick: ya(),
  onMousedown: ya()
}), Ql = (e) => {
  e && (e.style.width = "0px", e.style.opacity = "0", e.style.transform = "scale(0)");
}, Zl = (e) => {
  Me(() => {
    e && (e.style.width = `${e.scrollWidth}px`, e.style.opacity = "1", e.style.transform = "scale(1)");
  });
}, Jl = (e) => {
  e && e.style && (e.style.width = null, e.style.opacity = null, e.style.transform = null);
}, zy = F({
  compatConfig: {
    MODE: 3
  },
  name: "LoadingIcon",
  props: {
    prefixCls: String,
    loading: [Boolean, Object],
    existIcon: Boolean
  },
  setup(e) {
    return () => {
      const {
        existIcon: t,
        prefixCls: n,
        loading: o
      } = e;
      if (t)
        return g("span", {
          class: `${n}-loading-icon`
        }, [g(Mt, null, null)]);
      const r = !!o;
      return g($t, {
        name: `${n}-loading-icon-motion`,
        onBeforeEnter: Ql,
        onEnter: Zl,
        onAfterEnter: Jl,
        onBeforeLeave: Zl,
        onLeave: (i) => {
          setTimeout(() => {
            Ql(i);
          });
        },
        onAfterLeave: Jl
      }, {
        default: () => [r ? g("span", {
          class: `${n}-loading-icon`
        }, [g(Mt, null, null)]) : null]
      });
    };
  }
}), es = (e, t) => ({
  // Border
  [`> span, > ${e}`]: {
    "&:not(:last-child)": {
      [`&, & > ${e}`]: {
        "&:not(:disabled)": {
          borderInlineEndColor: t
        }
      }
    },
    "&:not(:first-child)": {
      [`&, & > ${e}`]: {
        "&:not(:disabled)": {
          borderInlineStartColor: t
        }
      }
    }
  }
}), Ly = (e) => {
  const {
    componentCls: t,
    fontSize: n,
    lineWidth: o,
    colorPrimaryHover: r,
    colorErrorHover: i
  } = e;
  return {
    [`${t}-group`]: [
      {
        position: "relative",
        display: "inline-flex",
        // Border
        [`> span, > ${t}`]: {
          "&:not(:last-child)": {
            [`&, & > ${t}`]: {
              borderStartEndRadius: 0,
              borderEndEndRadius: 0
            }
          },
          "&:not(:first-child)": {
            marginInlineStart: -o,
            [`&, & > ${t}`]: {
              borderStartStartRadius: 0,
              borderEndStartRadius: 0
            }
          }
        },
        [t]: {
          position: "relative",
          zIndex: 1,
          "&:hover,\n          &:focus,\n          &:active": {
            zIndex: 2
          },
          "&[disabled]": {
            zIndex: 0
          }
        },
        [`${t}-icon-only`]: {
          fontSize: n
        }
      },
      // Border Color
      es(`${t}-primary`, r),
      es(`${t}-danger`, i)
    ]
  };
};
function Fy(e, t) {
  return {
    // border collapse
    [`&-item:not(${t}-last-item)`]: {
      marginBottom: -e.lineWidth
    },
    "&-item": {
      "&:hover,&:focus,&:active": {
        zIndex: 2
      },
      "&[disabled]": {
        zIndex: 0
      }
    }
  };
}
function Vy(e, t) {
  return {
    [`&-item:not(${t}-first-item):not(${t}-last-item)`]: {
      borderRadius: 0
    },
    [`&-item${t}-first-item:not(${t}-last-item)`]: {
      [`&, &${e}-sm, &${e}-lg`]: {
        borderEndEndRadius: 0,
        borderEndStartRadius: 0
      }
    },
    [`&-item${t}-last-item:not(${t}-first-item)`]: {
      [`&, &${e}-sm, &${e}-lg`]: {
        borderStartStartRadius: 0,
        borderStartEndRadius: 0
      }
    }
  };
}
function Wy(e) {
  const t = `${e.componentCls}-compact-vertical`;
  return {
    [t]: f(f({}, Fy(e, t)), Vy(e.componentCls, t))
  };
}
const Uy = (e) => {
  const {
    componentCls: t,
    iconCls: n
  } = e;
  return {
    [t]: {
      outline: "none",
      position: "relative",
      display: "inline-block",
      fontWeight: 400,
      whiteSpace: "nowrap",
      textAlign: "center",
      backgroundImage: "none",
      backgroundColor: "transparent",
      border: `${e.lineWidth}px ${e.lineType} transparent`,
      cursor: "pointer",
      transition: `all ${e.motionDurationMid} ${e.motionEaseInOut}`,
      userSelect: "none",
      touchAction: "manipulation",
      lineHeight: e.lineHeight,
      color: e.colorText,
      "> span": {
        display: "inline-block"
      },
      // Leave a space between icon and text.
      [`> ${n} + span, > span + ${n}`]: {
        marginInlineStart: e.marginXS
      },
      "> a": {
        color: "currentColor"
      },
      "&:not(:disabled)": f({}, gh(e)),
      // make `btn-icon-only` not too narrow
      [`&-icon-only${t}-compact-item`]: {
        flex: "none"
      },
      // Special styles for Primary Button
      [`&-compact-item${t}-primary`]: {
        [`&:not([disabled]) + ${t}-compact-item${t}-primary:not([disabled])`]: {
          position: "relative",
          "&:before": {
            position: "absolute",
            top: -e.lineWidth,
            insetInlineStart: -e.lineWidth,
            display: "inline-block",
            width: e.lineWidth,
            height: `calc(100% + ${e.lineWidth * 2}px)`,
            backgroundColor: e.colorPrimaryHover,
            content: '""'
          }
        }
      },
      // Special styles for Primary Button
      "&-compact-vertical-item": {
        [`&${t}-primary`]: {
          [`&:not([disabled]) + ${t}-compact-vertical-item${t}-primary:not([disabled])`]: {
            position: "relative",
            "&:before": {
              position: "absolute",
              top: -e.lineWidth,
              insetInlineStart: -e.lineWidth,
              display: "inline-block",
              width: `calc(100% + ${e.lineWidth * 2}px)`,
              height: e.lineWidth,
              backgroundColor: e.colorPrimaryHover,
              content: '""'
            }
          }
        }
      }
    }
  };
}, tt = (e, t) => ({
  "&:not(:disabled)": {
    "&:hover": e,
    "&:active": t
  }
}), Gy = (e) => ({
  minWidth: e.controlHeight,
  paddingInlineStart: 0,
  paddingInlineEnd: 0,
  borderRadius: "50%"
}), Xy = (e) => ({
  borderRadius: e.controlHeight,
  paddingInlineStart: e.controlHeight / 2,
  paddingInlineEnd: e.controlHeight / 2
}), yi = (e) => ({
  cursor: "not-allowed",
  borderColor: e.colorBorder,
  color: e.colorTextDisabled,
  backgroundColor: e.colorBgContainerDisabled,
  boxShadow: "none"
}), No = (e, t, n, o, r, i, a) => ({
  [`&${e}-background-ghost`]: f(f({
    color: t || void 0,
    backgroundColor: "transparent",
    borderColor: n || void 0,
    boxShadow: "none"
  }, tt(f({
    backgroundColor: "transparent"
  }, i), f({
    backgroundColor: "transparent"
  }, a))), {
    "&:disabled": {
      cursor: "not-allowed",
      color: o || void 0,
      borderColor: r || void 0
    }
  })
}), Ji = (e) => ({
  "&:disabled": f({}, yi(e))
}), Au = (e) => f({}, Ji(e)), Do = (e) => ({
  "&:disabled": {
    cursor: "not-allowed",
    color: e.colorTextDisabled
  }
}), Iu = (e) => f(f(f(f(f({}, Au(e)), {
  backgroundColor: e.colorBgContainer,
  borderColor: e.colorBorder,
  boxShadow: `0 ${e.controlOutlineWidth}px 0 ${e.controlTmpOutline}`
}), tt({
  color: e.colorPrimaryHover,
  borderColor: e.colorPrimaryHover
}, {
  color: e.colorPrimaryActive,
  borderColor: e.colorPrimaryActive
})), No(e.componentCls, e.colorBgContainer, e.colorBgContainer, e.colorTextDisabled, e.colorBorder)), {
  [`&${e.componentCls}-dangerous`]: f(f(f({
    color: e.colorError,
    borderColor: e.colorError
  }, tt({
    color: e.colorErrorHover,
    borderColor: e.colorErrorBorderHover
  }, {
    color: e.colorErrorActive,
    borderColor: e.colorErrorActive
  })), No(e.componentCls, e.colorError, e.colorError, e.colorTextDisabled, e.colorBorder)), Ji(e))
}), Ky = (e) => f(f(f(f(f({}, Au(e)), {
  color: e.colorTextLightSolid,
  backgroundColor: e.colorPrimary,
  boxShadow: `0 ${e.controlOutlineWidth}px 0 ${e.controlOutline}`
}), tt({
  color: e.colorTextLightSolid,
  backgroundColor: e.colorPrimaryHover
}, {
  color: e.colorTextLightSolid,
  backgroundColor: e.colorPrimaryActive
})), No(e.componentCls, e.colorPrimary, e.colorPrimary, e.colorTextDisabled, e.colorBorder, {
  color: e.colorPrimaryHover,
  borderColor: e.colorPrimaryHover
}, {
  color: e.colorPrimaryActive,
  borderColor: e.colorPrimaryActive
})), {
  [`&${e.componentCls}-dangerous`]: f(f(f({
    backgroundColor: e.colorError,
    boxShadow: `0 ${e.controlOutlineWidth}px 0 ${e.colorErrorOutline}`
  }, tt({
    backgroundColor: e.colorErrorHover
  }, {
    backgroundColor: e.colorErrorActive
  })), No(e.componentCls, e.colorError, e.colorError, e.colorTextDisabled, e.colorBorder, {
    color: e.colorErrorHover,
    borderColor: e.colorErrorHover
  }, {
    color: e.colorErrorActive,
    borderColor: e.colorErrorActive
  })), Ji(e))
}), Yy = (e) => f(f({}, Iu(e)), {
  borderStyle: "dashed"
}), qy = (e) => f(f(f({
  color: e.colorLink
}, tt({
  color: e.colorLinkHover
}, {
  color: e.colorLinkActive
})), Do(e)), {
  [`&${e.componentCls}-dangerous`]: f(f({
    color: e.colorError
  }, tt({
    color: e.colorErrorHover
  }, {
    color: e.colorErrorActive
  })), Do(e))
}), Qy = (e) => f(f(f({}, tt({
  color: e.colorText,
  backgroundColor: e.colorBgTextHover
}, {
  color: e.colorText,
  backgroundColor: e.colorBgTextActive
})), Do(e)), {
  [`&${e.componentCls}-dangerous`]: f(f({
    color: e.colorError
  }, Do(e)), tt({
    color: e.colorErrorHover,
    backgroundColor: e.colorErrorBg
  }, {
    color: e.colorErrorHover,
    backgroundColor: e.colorErrorBg
  }))
}), Zy = (e) => f(f({}, yi(e)), {
  [`&${e.componentCls}:hover`]: f({}, yi(e))
}), Jy = (e) => {
  const {
    componentCls: t
  } = e;
  return {
    [`${t}-default`]: Iu(e),
    [`${t}-primary`]: Ky(e),
    [`${t}-dashed`]: Yy(e),
    [`${t}-link`]: qy(e),
    [`${t}-text`]: Qy(e),
    [`${t}-disabled`]: Zy(e)
  };
}, ea = function(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
  const {
    componentCls: n,
    iconCls: o,
    controlHeight: r,
    fontSize: i,
    lineHeight: a,
    lineWidth: l,
    borderRadius: s,
    buttonPaddingHorizontal: c
  } = e, u = Math.max(0, (r - i * a) / 2 - l), d = c - l, p = `${n}-icon-only`;
  return [
    // Size
    {
      [`${n}${t}`]: {
        fontSize: i,
        height: r,
        padding: `${u}px ${d}px`,
        borderRadius: s,
        [`&${p}`]: {
          width: r,
          paddingInlineStart: 0,
          paddingInlineEnd: 0,
          [`&${n}-round`]: {
            width: "auto"
          },
          "> span": {
            transform: "scale(1.143)"
            // 14px -> 16px
          }
        },
        // Loading
        [`&${n}-loading`]: {
          opacity: e.opacityLoading,
          cursor: "default"
        },
        [`${n}-loading-icon`]: {
          transition: `width ${e.motionDurationSlow} ${e.motionEaseInOut}, opacity ${e.motionDurationSlow} ${e.motionEaseInOut}`
        },
        [`&:not(${p}) ${n}-loading-icon > ${o}`]: {
          marginInlineEnd: e.marginXS
        }
      }
    },
    // Shape - patch prefixCls again to override solid border radius style
    {
      [`${n}${n}-circle${t}`]: Gy(e)
    },
    {
      [`${n}${n}-round${t}`]: Xy(e)
    }
  ];
}, e1 = (e) => ea(e), t1 = (e) => {
  const t = ve(e, {
    controlHeight: e.controlHeightSM,
    padding: e.paddingXS,
    buttonPaddingHorizontal: 8,
    borderRadius: e.borderRadiusSM
  });
  return ea(t, `${e.componentCls}-sm`);
}, n1 = (e) => {
  const t = ve(e, {
    controlHeight: e.controlHeightLG,
    fontSize: e.fontSizeLG,
    borderRadius: e.borderRadiusLG
  });
  return ea(t, `${e.componentCls}-lg`);
}, o1 = (e) => {
  const {
    componentCls: t
  } = e;
  return {
    [t]: {
      [`&${t}-block`]: {
        width: "100%"
      }
    }
  };
}, r1 = Be("Button", (e) => {
  const {
    controlTmpOutline: t,
    paddingContentHorizontal: n
  } = e, o = ve(e, {
    colorOutlineDefault: t,
    buttonPaddingHorizontal: n
  });
  return [
    // Shared
    Uy(o),
    // Size
    t1(o),
    e1(o),
    n1(o),
    // Block
    o1(o),
    // Group (type, ghost, danger, disabled, loading)
    Jy(o),
    // Button Group
    Ly(o),
    // Space Compact
    $u(e, {
      focus: !1
    }),
    Wy(e)
  ];
}), i1 = () => ({
  prefixCls: String,
  size: {
    type: String
  }
}), Nu = Ki(), Ci = F({
  compatConfig: {
    MODE: 3
  },
  name: "AButtonGroup",
  props: i1(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      prefixCls: o,
      direction: r
    } = Se("btn-group", e), [, , i] = Kn();
    Nu.useProvide(Je({
      size: _(() => e.size)
    }));
    const a = _(() => {
      const {
        size: l
      } = e;
      let s = "";
      switch (l) {
        case "large":
          s = "lg";
          break;
        case "small":
          s = "sm";
          break;
        case "middle":
        case void 0:
          break;
        default:
          jn(!l, "Button.Group", "Invalid prop `size`.");
      }
      return {
        [`${o.value}`]: !0,
        [`${o.value}-${s}`]: s,
        [`${o.value}-rtl`]: r.value === "rtl",
        [i.value]: !0
      };
    });
    return () => {
      var l;
      return g("div", {
        class: a.value
      }, [Re((l = n.default) === null || l === void 0 ? void 0 : l.call(n))]);
    };
  }
}), ts = /^[\u4e00-\u9fa5]{2}$/, ns = ts.test.bind(ts);
function fo(e) {
  return e === "text" || e === "link";
}
const $n = F({
  compatConfig: {
    MODE: 3
  },
  name: "AButton",
  inheritAttrs: !1,
  __ANT_BUTTON: !0,
  props: At(ky(), {
    type: "default"
  }),
  slots: Object,
  // emits: ['click', 'mousedown'],
  setup(e, t) {
    let {
      slots: n,
      attrs: o,
      emit: r,
      expose: i
    } = t;
    const {
      prefixCls: a,
      autoInsertSpaceInButton: l,
      direction: s,
      size: c
    } = Se("btn", e), [u, d] = r1(a), p = Nu.useInject(), h = zo(), v = _(() => {
      var S;
      return (S = e.disabled) !== null && S !== void 0 ? S : h.value;
    }), y = z(null), x = z(void 0);
    let m = !1;
    const C = z(!1), w = z(!1), O = _(() => l.value !== !1), {
      compactSize: $,
      compactItemClassnames: P
    } = Su(a, s), b = _(() => typeof e.loading == "object" && e.loading.delay ? e.loading.delay || !0 : !!e.loading);
    J(b, (S) => {
      clearTimeout(x.value), typeof b.value == "number" ? x.value = setTimeout(() => {
        C.value = S;
      }, b.value) : C.value = S;
    }, {
      immediate: !0
    });
    const T = _(() => {
      const {
        type: S,
        shape: A = "default",
        ghost: W,
        block: Q,
        danger: H
      } = e, L = a.value, Y = {
        large: "lg",
        small: "sm",
        middle: void 0
      }, I = $.value || (p == null ? void 0 : p.size) || c.value, j = I && Y[I] || "";
      return [P.value, {
        [d.value]: !0,
        [`${L}`]: !0,
        [`${L}-${A}`]: A !== "default" && A,
        [`${L}-${S}`]: S,
        [`${L}-${j}`]: j,
        [`${L}-loading`]: C.value,
        [`${L}-background-ghost`]: W && !fo(S),
        [`${L}-two-chinese-chars`]: w.value && O.value,
        [`${L}-block`]: Q,
        [`${L}-dangerous`]: !!H,
        [`${L}-rtl`]: s.value === "rtl"
      }];
    }), N = () => {
      const S = y.value;
      if (!S || l.value === !1)
        return;
      const A = S.textContent;
      m && ns(A) ? w.value || (w.value = !0) : w.value && (w.value = !1);
    }, E = (S) => {
      if (C.value || v.value) {
        S.preventDefault();
        return;
      }
      r("click", S);
    }, R = (S) => {
      r("mousedown", S);
    }, V = (S, A) => {
      const W = A ? " " : "";
      if (S.type === $s) {
        let Q = S.children.trim();
        return ns(Q) && (Q = Q.split("").join(W)), g("span", null, [Q]);
      }
      return S;
    };
    return ct(() => {
      jn(!(e.ghost && fo(e.type)), "Button", "`link` or `text` button can't be a `ghost` button.");
    }), Ne(N), Bo(N), Ie(() => {
      x.value && clearTimeout(x.value);
    }), i({
      focus: () => {
        var S;
        (S = y.value) === null || S === void 0 || S.focus();
      },
      blur: () => {
        var S;
        (S = y.value) === null || S === void 0 || S.blur();
      }
    }), () => {
      var S, A;
      const {
        icon: W = (S = n.icon) === null || S === void 0 ? void 0 : S.call(n)
      } = e, Q = Re((A = n.default) === null || A === void 0 ? void 0 : A.call(n));
      m = Q.length === 1 && !W && !fo(e.type);
      const {
        type: H,
        htmlType: L,
        href: Y,
        title: I,
        target: j
      } = e, U = C.value ? "loading" : W, Z = f(f({}, o), {
        title: I,
        disabled: v.value,
        class: [T.value, o.class, {
          [`${a.value}-icon-only`]: Q.length === 0 && !!U
        }],
        onClick: E,
        onMousedown: R
      });
      v.value || delete Z.disabled;
      const se = W && !C.value ? W : g(zy, {
        existIcon: !!W,
        prefixCls: a.value,
        loading: !!C.value
      }, null), fe = Q.map((je) => V(je, m && O.value));
      if (Y !== void 0)
        return u(g("a", D(D({}, Z), {}, {
          href: Y,
          target: j,
          ref: y
        }), [se, fe]));
      let _e = g("button", D(D({}, Z), {}, {
        ref: y,
        type: L
      }), [se, fe]);
      if (!fo(H)) {
        const je = /* @__PURE__ */ function() {
          return _e;
        }();
        _e = g(jy, {
          ref: "wave",
          disabled: !!C.value
        }, {
          default: () => [je]
        });
      }
      return u(_e);
    };
  }
});
$n.Group = Ci;
$n.install = function(e) {
  return e.component($n.name, $n), e.component(Ci.name, Ci), e;
};
const Du = (e) => ({
  // Firefox
  "&::-moz-placeholder": {
    opacity: 1
  },
  "&::placeholder": {
    color: e,
    userSelect: "none"
    // https://github.com/ant-design/ant-design/pull/32639
  },
  "&:placeholder-shown": {
    textOverflow: "ellipsis"
  }
}), Jo = (e) => ({
  borderColor: e.inputBorderHoverColor,
  borderInlineEndWidth: e.lineWidth
}), Ro = (e) => ({
  borderColor: e.inputBorderHoverColor,
  boxShadow: `0 0 0 ${e.controlOutlineWidth}px ${e.controlOutline}`,
  borderInlineEndWidth: e.lineWidth,
  outline: 0
}), Ru = (e) => ({
  color: e.colorTextDisabled,
  backgroundColor: e.colorBgContainerDisabled,
  borderColor: e.colorBorder,
  boxShadow: "none",
  cursor: "not-allowed",
  opacity: 1,
  "&:hover": f({}, Jo(ve(e, {
    inputBorderHoverColor: e.colorBorder
  })))
}), Hu = (e) => {
  const {
    inputPaddingVerticalLG: t,
    fontSizeLG: n,
    lineHeightLG: o,
    borderRadiusLG: r,
    inputPaddingHorizontalLG: i
  } = e;
  return {
    padding: `${t}px ${i}px`,
    fontSize: n,
    lineHeight: o,
    borderRadius: r
  };
}, Bu = (e) => ({
  padding: `${e.inputPaddingVerticalSM}px ${e.controlPaddingHorizontalSM - 1}px`,
  borderRadius: e.borderRadiusSM
}), ju = (e, t) => {
  const {
    componentCls: n,
    colorError: o,
    colorWarning: r,
    colorErrorOutline: i,
    colorWarningOutline: a,
    colorErrorBorderHover: l,
    colorWarningBorderHover: s
  } = e;
  return {
    [`&-status-error:not(${t}-disabled):not(${t}-borderless)${t}`]: {
      borderColor: o,
      "&:hover": {
        borderColor: l
      },
      "&:focus, &-focused": f({}, Ro(ve(e, {
        inputBorderActiveColor: o,
        inputBorderHoverColor: o,
        controlOutline: i
      }))),
      [`${n}-prefix`]: {
        color: o
      }
    },
    [`&-status-warning:not(${t}-disabled):not(${t}-borderless)${t}`]: {
      borderColor: r,
      "&:hover": {
        borderColor: s
      },
      "&:focus, &-focused": f({}, Ro(ve(e, {
        inputBorderActiveColor: r,
        inputBorderHoverColor: r,
        controlOutline: a
      }))),
      [`${n}-prefix`]: {
        color: r
      }
    }
  };
}, ku = (e) => f(f({
  position: "relative",
  display: "inline-block",
  width: "100%",
  minWidth: 0,
  padding: `${e.inputPaddingVertical}px ${e.inputPaddingHorizontal}px`,
  color: e.colorText,
  fontSize: e.fontSize,
  lineHeight: e.lineHeight,
  backgroundColor: e.colorBgContainer,
  backgroundImage: "none",
  borderWidth: e.lineWidth,
  borderStyle: e.lineType,
  borderColor: e.colorBorder,
  borderRadius: e.borderRadius,
  transition: `all ${e.motionDurationMid}`
}, Du(e.colorTextPlaceholder)), {
  "&:hover": f({}, Jo(e)),
  "&:focus, &-focused": f({}, Ro(e)),
  "&-disabled, &[disabled]": f({}, Ru(e)),
  "&-borderless": {
    "&, &:hover, &:focus, &-focused, &-disabled, &[disabled]": {
      backgroundColor: "transparent",
      border: "none",
      boxShadow: "none"
    }
  },
  // Reset height for `textarea`s
  "textarea&": {
    maxWidth: "100%",
    height: "auto",
    minHeight: e.controlHeight,
    lineHeight: e.lineHeight,
    verticalAlign: "bottom",
    transition: `all ${e.motionDurationSlow}, height 0s`,
    resize: "vertical"
  },
  // Size
  "&-lg": f({}, Hu(e)),
  "&-sm": f({}, Bu(e)),
  // RTL
  "&-rtl": {
    direction: "rtl"
  },
  "&-textarea-rtl": {
    direction: "rtl"
  }
}), a1 = (e) => {
  const {
    componentCls: t,
    antCls: n
  } = e;
  return {
    position: "relative",
    display: "table",
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: 0,
    // Undo padding and float of grid classes
    "&[class*='col-']": {
      paddingInlineEnd: e.paddingXS,
      "&:last-child": {
        paddingInlineEnd: 0
      }
    },
    // Sizing options
    [`&-lg ${t}, &-lg > ${t}-group-addon`]: f({}, Hu(e)),
    [`&-sm ${t}, &-sm > ${t}-group-addon`]: f({}, Bu(e)),
    [`> ${t}`]: {
      display: "table-cell",
      "&:not(:first-child):not(:last-child)": {
        borderRadius: 0
      }
    },
    [`${t}-group`]: {
      "&-addon, &-wrap": {
        display: "table-cell",
        width: 1,
        whiteSpace: "nowrap",
        verticalAlign: "middle",
        "&:not(:first-child):not(:last-child)": {
          borderRadius: 0
        }
      },
      "&-wrap > *": {
        display: "block !important"
      },
      "&-addon": {
        position: "relative",
        padding: `0 ${e.inputPaddingHorizontal}px`,
        color: e.colorText,
        fontWeight: "normal",
        fontSize: e.fontSize,
        textAlign: "center",
        backgroundColor: e.colorFillAlter,
        border: `${e.lineWidth}px ${e.lineType} ${e.colorBorder}`,
        borderRadius: e.borderRadius,
        transition: `all ${e.motionDurationSlow}`,
        lineHeight: 1,
        // Reset Select's style in addon
        [`${n}-select`]: {
          margin: `-${e.inputPaddingVertical + 1}px -${e.inputPaddingHorizontal}px`,
          [`&${n}-select-single:not(${n}-select-customize-input)`]: {
            [`${n}-select-selector`]: {
              backgroundColor: "inherit",
              border: `${e.lineWidth}px ${e.lineType} transparent`,
              boxShadow: "none"
            }
          },
          "&-open, &-focused": {
            [`${n}-select-selector`]: {
              color: e.colorPrimary
            }
          }
        },
        // https://github.com/ant-design/ant-design/issues/31333
        [`${n}-cascader-picker`]: {
          margin: `-9px -${e.inputPaddingHorizontal}px`,
          backgroundColor: "transparent",
          [`${n}-cascader-input`]: {
            textAlign: "start",
            border: 0,
            boxShadow: "none"
          }
        }
      },
      "&-addon:first-child": {
        borderInlineEnd: 0
      },
      "&-addon:last-child": {
        borderInlineStart: 0
      }
    },
    [`${t}`]: {
      float: "inline-start",
      width: "100%",
      marginBottom: 0,
      textAlign: "inherit",
      "&:focus": {
        zIndex: 1,
        borderInlineEndWidth: 1
      },
      "&:hover": {
        zIndex: 1,
        borderInlineEndWidth: 1,
        [`${t}-search-with-button &`]: {
          zIndex: 0
        }
      }
    },
    // Reset rounded corners
    [`> ${t}:first-child, ${t}-group-addon:first-child`]: {
      borderStartEndRadius: 0,
      borderEndEndRadius: 0,
      // Reset Select's style in addon
      [`${n}-select ${n}-select-selector`]: {
        borderStartEndRadius: 0,
        borderEndEndRadius: 0
      }
    },
    [`> ${t}-affix-wrapper`]: {
      [`&:not(:first-child) ${t}`]: {
        borderStartStartRadius: 0,
        borderEndStartRadius: 0
      },
      [`&:not(:last-child) ${t}`]: {
        borderStartEndRadius: 0,
        borderEndEndRadius: 0
      }
    },
    [`> ${t}:last-child, ${t}-group-addon:last-child`]: {
      borderStartStartRadius: 0,
      borderEndStartRadius: 0,
      // Reset Select's style in addon
      [`${n}-select ${n}-select-selector`]: {
        borderStartStartRadius: 0,
        borderEndStartRadius: 0
      }
    },
    [`${t}-affix-wrapper`]: {
      "&:not(:last-child)": {
        borderStartEndRadius: 0,
        borderEndEndRadius: 0,
        [`${t}-search &`]: {
          borderStartStartRadius: e.borderRadius,
          borderEndStartRadius: e.borderRadius
        }
      },
      [`&:not(:first-child), ${t}-search &:not(:first-child)`]: {
        borderStartStartRadius: 0,
        borderEndStartRadius: 0
      }
    },
    [`&${t}-group-compact`]: f(f({
      display: "block"
    }, dh()), {
      [`${t}-group-addon, ${t}-group-wrap, > ${t}`]: {
        "&:not(:first-child):not(:last-child)": {
          borderInlineEndWidth: e.lineWidth,
          "&:hover": {
            zIndex: 1
          },
          "&:focus": {
            zIndex: 1
          }
        }
      },
      "& > *": {
        display: "inline-block",
        float: "none",
        verticalAlign: "top",
        borderRadius: 0
      },
      [`& > ${t}-affix-wrapper`]: {
        display: "inline-flex"
      },
      [`& > ${n}-picker-range`]: {
        display: "inline-flex"
      },
      "& > *:not(:last-child)": {
        marginInlineEnd: -e.lineWidth,
        borderInlineEndWidth: e.lineWidth
      },
      // Undo float for .ant-input-group .ant-input
      [`${t}`]: {
        float: "none"
      },
      // reset border for Select, DatePicker, AutoComplete, Cascader, Mention, TimePicker, Input
      [`& > ${n}-select > ${n}-select-selector,
      & > ${n}-select-auto-complete ${t},
      & > ${n}-cascader-picker ${t},
      & > ${t}-group-wrapper ${t}`]: {
        borderInlineEndWidth: e.lineWidth,
        borderRadius: 0,
        "&:hover": {
          zIndex: 1
        },
        "&:focus": {
          zIndex: 1
        }
      },
      [`& > ${n}-select-focused`]: {
        zIndex: 1
      },
      // update z-index for arrow icon
      [`& > ${n}-select > ${n}-select-arrow`]: {
        zIndex: 1
        // https://github.com/ant-design/ant-design/issues/20371
      },
      [`& > *:first-child,
      & > ${n}-select:first-child > ${n}-select-selector,
      & > ${n}-select-auto-complete:first-child ${t},
      & > ${n}-cascader-picker:first-child ${t}`]: {
        borderStartStartRadius: e.borderRadius,
        borderEndStartRadius: e.borderRadius
      },
      [`& > *:last-child,
      & > ${n}-select:last-child > ${n}-select-selector,
      & > ${n}-cascader-picker:last-child ${t},
      & > ${n}-cascader-picker-focused:last-child ${t}`]: {
        borderInlineEndWidth: e.lineWidth,
        borderStartEndRadius: e.borderRadius,
        borderEndEndRadius: e.borderRadius
      },
      // https://github.com/ant-design/ant-design/issues/12493
      [`& > ${n}-select-auto-complete ${t}`]: {
        verticalAlign: "top"
      },
      [`${t}-group-wrapper + ${t}-group-wrapper`]: {
        marginInlineStart: -e.lineWidth,
        [`${t}-affix-wrapper`]: {
          borderRadius: 0
        }
      },
      [`${t}-group-wrapper:not(:last-child)`]: {
        [`&${t}-search > ${t}-group`]: {
          [`& > ${t}-group-addon > ${t}-search-button`]: {
            borderRadius: 0
          },
          [`& > ${t}`]: {
            borderStartStartRadius: e.borderRadius,
            borderStartEndRadius: 0,
            borderEndEndRadius: 0,
            borderEndStartRadius: e.borderRadius
          }
        }
      }
    }),
    [`&&-sm ${n}-btn`]: {
      fontSize: e.fontSizeSM,
      height: e.controlHeightSM,
      lineHeight: "normal"
    },
    [`&&-lg ${n}-btn`]: {
      fontSize: e.fontSizeLG,
      height: e.controlHeightLG,
      lineHeight: "normal"
    },
    // Fix https://github.com/ant-design/ant-design/issues/5754
    [`&&-lg ${n}-select-single ${n}-select-selector`]: {
      height: `${e.controlHeightLG}px`,
      [`${n}-select-selection-item, ${n}-select-selection-placeholder`]: {
        // -2 is for the border size & override default
        lineHeight: `${e.controlHeightLG - 2}px`
      },
      [`${n}-select-selection-search-input`]: {
        height: `${e.controlHeightLG}px`
      }
    },
    [`&&-sm ${n}-select-single ${n}-select-selector`]: {
      height: `${e.controlHeightSM}px`,
      [`${n}-select-selection-item, ${n}-select-selection-placeholder`]: {
        // -2 is for the border size & override default
        lineHeight: `${e.controlHeightSM - 2}px`
      },
      [`${n}-select-selection-search-input`]: {
        height: `${e.controlHeightSM}px`
      }
    }
  };
};
function l1(e) {
  return ve(e, {
    inputAffixPadding: e.paddingXXS,
    inputPaddingVertical: Math.max(Math.round((e.controlHeight - e.fontSize * e.lineHeight) / 2 * 10) / 10 - e.lineWidth, 3),
    inputPaddingVerticalLG: Math.ceil((e.controlHeightLG - e.fontSizeLG * e.lineHeightLG) / 2 * 10) / 10 - e.lineWidth,
    inputPaddingVerticalSM: Math.max(Math.round((e.controlHeightSM - e.fontSize * e.lineHeight) / 2 * 10) / 10 - e.lineWidth, 0),
    inputPaddingHorizontal: e.paddingSM - e.lineWidth,
    inputPaddingHorizontalSM: e.paddingXS - e.lineWidth,
    inputPaddingHorizontalLG: e.controlPaddingHorizontal - e.lineWidth,
    inputBorderHoverColor: e.colorPrimaryHover,
    inputBorderActiveColor: e.colorPrimaryHover
  });
}
let Ir = f({}, An.Modal);
function s1(e) {
  e ? Ir = f(f({}, Ir), e) : Ir = f({}, An.Modal);
}
const xi = "internalMark", xo = F({
  compatConfig: {
    MODE: 3
  },
  name: "ALocaleProvider",
  props: {
    locale: {
      type: Object
    },
    ANT_MARK__: String
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    nt(e.ANT_MARK__ === xi, "LocaleProvider", "`LocaleProvider` is deprecated. Please use `locale` with `ConfigProvider` instead");
    const o = Je({
      antLocale: f(f({}, e.locale), {
        exist: !0
      }),
      ANT_MARK__: xi
    });
    return be("localeData", o), J(() => e.locale, (r) => {
      s1(r && r.Modal), o.antLocale = f(f({}, r), {
        exist: !0
      });
    }, {
      immediate: !0
    }), () => {
      var r;
      return (r = n.default) === null || r === void 0 ? void 0 : r.call(n);
    };
  }
});
xo.install = function(e) {
  return e.component(xo.name, xo), e;
};
const c1 = It(xo), er = F({
  name: "Notice",
  inheritAttrs: !1,
  props: ["prefixCls", "duration", "updateMark", "noticeKey", "closeIcon", "closable", "props", "onClick", "onClose", "holder", "visible"],
  setup(e, t) {
    let {
      attrs: n,
      slots: o
    } = t, r, i = !1;
    const a = _(() => e.duration === void 0 ? 4.5 : e.duration), l = () => {
      a.value && !i && (r = setTimeout(() => {
        c();
      }, a.value * 1e3));
    }, s = () => {
      r && (clearTimeout(r), r = null);
    }, c = (d) => {
      d && d.stopPropagation(), s();
      const {
        onClose: p,
        noticeKey: h
      } = e;
      p && p(h);
    }, u = () => {
      s(), l();
    };
    return Ne(() => {
      l();
    }), jo(() => {
      i = !0, s();
    }), J([a, () => e.updateMark, () => e.visible], (d, p) => {
      let [h, v, y] = d, [x, m, C] = p;
      (h !== x || v !== m || y !== C && C) && u();
    }, {
      flush: "post"
    }), () => {
      var d, p;
      const {
        prefixCls: h,
        closable: v,
        closeIcon: y = (d = o.closeIcon) === null || d === void 0 ? void 0 : d.call(o),
        onClick: x,
        holder: m
      } = e, {
        class: C,
        style: w
      } = n, O = `${h}-notice`, $ = Object.keys(n).reduce((b, T) => ((T.startsWith("data-") || T.startsWith("aria-") || T === "role") && (b[T] = n[T]), b), {}), P = g("div", D({
        class: K(O, C, {
          [`${O}-closable`]: v
        }),
        style: w,
        onMouseenter: s,
        onMouseleave: l,
        onClick: x
      }, $), [g("div", {
        class: `${O}-content`
      }, [(p = o.default) === null || p === void 0 ? void 0 : p.call(o)]), v ? g("a", {
        tabindex: 0,
        onClick: c,
        class: `${O}-close`
      }, [y || g("span", {
        class: `${O}-close-x`
      }, null)]) : null]);
      return m ? g(Os, {
        to: m
      }, {
        default: () => P
      }) : P;
    };
  }
});
var u1 = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
let os = 0;
const d1 = Date.now();
function rs() {
  const e = os;
  return os += 1, `rcNotification_${d1}_${e}`;
}
const Ho = F({
  name: "Notification",
  inheritAttrs: !1,
  props: ["prefixCls", "transitionName", "animation", "maxCount", "closeIcon", "hashId"],
  setup(e, t) {
    let {
      attrs: n,
      expose: o,
      slots: r
    } = t;
    const i = /* @__PURE__ */ new Map(), a = ne([]), l = _(() => {
      const {
        prefixCls: u,
        animation: d = "fade"
      } = e;
      let p = e.transitionName;
      return !p && d && (p = `${u}-${d}`), au(p);
    }), s = (u, d) => {
      const p = u.key || rs(), h = f(f({}, u), {
        key: p
      }), {
        maxCount: v
      } = e, y = a.value.map((m) => m.notice.key).indexOf(p), x = a.value.concat();
      y !== -1 ? x.splice(y, 1, {
        notice: h,
        holderCallback: d
      }) : (v && a.value.length >= v && (h.key = x[0].notice.key, h.updateMark = rs(), h.userPassKey = p, x.shift()), x.push({
        notice: h,
        holderCallback: d
      })), a.value = x;
    }, c = (u) => {
      a.value = Nd(a.value).filter((d) => {
        let {
          notice: {
            key: p,
            userPassKey: h
          }
        } = d;
        return (h || p) !== u;
      });
    };
    return o({
      add: s,
      remove: c,
      notices: a
    }), () => {
      var u;
      const {
        prefixCls: d,
        closeIcon: p = (u = r.closeIcon) === null || u === void 0 ? void 0 : u.call(r, {
          prefixCls: d
        })
      } = e, h = a.value.map((y, x) => {
        let {
          notice: m,
          holderCallback: C
        } = y;
        const w = x === a.value.length - 1 ? m.updateMark : void 0, {
          key: O,
          userPassKey: $
        } = m, {
          content: P
        } = m, b = f(f(f({
          prefixCls: d,
          closeIcon: typeof p == "function" ? p({
            prefixCls: d
          }) : p
        }, m), m.props), {
          key: O,
          noticeKey: $ || O,
          updateMark: w,
          onClose: (T) => {
            var N;
            c(T), (N = m.onClose) === null || N === void 0 || N.call(m);
          },
          onClick: m.onClick
        });
        return C ? g("div", {
          key: O,
          class: `${d}-hook-holder`,
          ref: (T) => {
            typeof O > "u" || (T ? (i.set(O, T), C(T, b)) : i.delete(O));
          }
        }, null) : g(er, D(D({}, b), {}, {
          class: K(b.class, e.hashId)
        }), {
          default: () => [typeof P == "function" ? P({
            prefixCls: d
          }) : P]
        });
      }), v = {
        [d]: 1,
        [n.class]: !!n.class,
        [e.hashId]: !0
      };
      return g("div", {
        class: v,
        style: n.style || {
          top: "65px",
          left: "50%"
        }
      }, [g(Ps, D({
        tag: "div"
      }, l.value), {
        default: () => [h]
      })]);
    };
  }
});
Ho.newInstance = function(t, n) {
  const o = t || {}, {
    name: r = "notification",
    getContainer: i,
    appContext: a,
    prefixCls: l,
    rootPrefixCls: s,
    transitionName: c,
    hasTransitionName: u,
    useStyle: d
  } = o, p = u1(o, ["name", "getContainer", "appContext", "prefixCls", "rootPrefixCls", "transitionName", "hasTransitionName", "useStyle"]), h = document.createElement("div");
  i ? i().appendChild(h) : document.body.appendChild(h);
  const v = F({
    compatConfig: {
      MODE: 3
    },
    name: "NotificationWrapper",
    setup(x, m) {
      let {
        attrs: C
      } = m;
      const w = z(), O = _(() => pe.getPrefixCls(r, l)), [, $] = d(O);
      return Ne(() => {
        n({
          notice(P) {
            var b;
            (b = w.value) === null || b === void 0 || b.add(P);
          },
          removeNotice(P) {
            var b;
            (b = w.value) === null || b === void 0 || b.remove(P);
          },
          destroy() {
            Tn(null, h), h.parentNode && h.parentNode.removeChild(h);
          },
          component: w
        });
      }), () => {
        const P = pe, b = P.getRootPrefixCls(s, O.value), T = u ? c : `${O.value}-${c}`;
        return g(On, D(D({}, P), {}, {
          prefixCls: b
        }), {
          default: () => [g(Ho, D(D({
            ref: w
          }, C), {}, {
            prefixCls: O.value,
            transitionName: T,
            hashId: $.value
          }), null)]
        });
      };
    }
  }), y = g(v, p);
  y.appContext = a || y.appContext, Tn(y, h);
};
let is = 0;
const f1 = Date.now();
function as() {
  const e = is;
  return is += 1, `rcNotification_${f1}_${e}`;
}
const p1 = F({
  name: "HookNotification",
  inheritAttrs: !1,
  props: ["prefixCls", "transitionName", "animation", "maxCount", "closeIcon", "hashId", "remove", "notices", "getStyles", "getClassName", "onAllRemoved", "getContainer"],
  setup(e, t) {
    let {
      attrs: n,
      slots: o
    } = t;
    const r = /* @__PURE__ */ new Map(), i = _(() => e.notices), a = _(() => {
      let u = e.transitionName;
      if (!u && e.animation)
        switch (typeof e.animation) {
          case "string":
            u = e.animation;
            break;
          case "function":
            u = e.animation().name;
            break;
          case "object":
            u = e.animation.name;
            break;
          default:
            u = `${e.prefixCls}-fade`;
            break;
        }
      return au(u);
    }), l = (u) => e.remove(u), s = ne({});
    J(i, () => {
      const u = {};
      Object.keys(s.value).forEach((d) => {
        u[d] = [];
      }), e.notices.forEach((d) => {
        const {
          placement: p = "topRight"
        } = d.notice;
        p && (u[p] = u[p] || [], u[p].push(d));
      }), s.value = u;
    });
    const c = _(() => Object.keys(s.value));
    return () => {
      var u;
      const {
        prefixCls: d,
        closeIcon: p = (u = o.closeIcon) === null || u === void 0 ? void 0 : u.call(o, {
          prefixCls: d
        })
      } = e, h = c.value.map((v) => {
        var y, x;
        const m = s.value[v], C = (y = e.getClassName) === null || y === void 0 ? void 0 : y.call(e, v), w = (x = e.getStyles) === null || x === void 0 ? void 0 : x.call(e, v), O = m.map((b, T) => {
          let {
            notice: N,
            holderCallback: E
          } = b;
          const R = T === i.value.length - 1 ? N.updateMark : void 0, {
            key: V,
            userPassKey: B
          } = N, {
            content: X
          } = N, S = f(f(f({
            prefixCls: d,
            closeIcon: typeof p == "function" ? p({
              prefixCls: d
            }) : p
          }, N), N.props), {
            key: V,
            noticeKey: B || V,
            updateMark: R,
            onClose: (A) => {
              var W;
              l(A), (W = N.onClose) === null || W === void 0 || W.call(N);
            },
            onClick: N.onClick
          });
          return E ? g("div", {
            key: V,
            class: `${d}-hook-holder`,
            ref: (A) => {
              typeof V > "u" || (A ? (r.set(V, A), E(A, S)) : r.delete(V));
            }
          }, null) : g(er, D(D({}, S), {}, {
            class: K(S.class, e.hashId)
          }), {
            default: () => [typeof X == "function" ? X({
              prefixCls: d
            }) : X]
          });
        }), $ = {
          [d]: 1,
          [`${d}-${v}`]: 1,
          [n.class]: !!n.class,
          [e.hashId]: !0,
          [C]: !!C
        };
        function P() {
          var b;
          m.length > 0 || (Reflect.deleteProperty(s.value, v), (b = e.onAllRemoved) === null || b === void 0 || b.call(e));
        }
        return g("div", {
          key: v,
          class: $,
          style: n.style || w || {
            top: "65px",
            left: "50%"
          }
        }, [g(Ps, D(D({
          tag: "div"
        }, a.value), {}, {
          onAfterLeave: P
        }), {
          default: () => [O]
        })]);
      });
      return g(cu, {
        getContainer: e.getContainer
      }, {
        default: () => [h]
      });
    };
  }
});
var h1 = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const g1 = () => document.body;
let ls = 0;
function v1() {
  const e = {};
  for (var t = arguments.length, n = new Array(t), o = 0; o < t; o++)
    n[o] = arguments[o];
  return n.forEach((r) => {
    r && Object.keys(r).forEach((i) => {
      const a = r[i];
      a !== void 0 && (e[i] = a);
    });
  }), e;
}
function zu() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const {
    getContainer: t = g1,
    motion: n,
    prefixCls: o,
    maxCount: r,
    getClassName: i,
    getStyles: a,
    onAllRemoved: l
  } = e, s = h1(e, ["getContainer", "motion", "prefixCls", "maxCount", "getClassName", "getStyles", "onAllRemoved"]), c = z([]), u = z(), d = (m, C) => {
    const w = m.key || as(), O = f(f({}, m), {
      key: w
    }), $ = c.value.map((b) => b.notice.key).indexOf(w), P = c.value.concat();
    $ !== -1 ? P.splice($, 1, {
      notice: O,
      holderCallback: C
    }) : (r && c.value.length >= r && (O.key = P[0].notice.key, O.updateMark = as(), O.userPassKey = w, P.shift()), P.push({
      notice: O,
      holderCallback: C
    })), c.value = P;
  }, p = (m) => {
    c.value = c.value.filter((C) => {
      let {
        notice: {
          key: w,
          userPassKey: O
        }
      } = C;
      return (O || w) !== m;
    });
  }, h = () => {
    c.value = [];
  }, v = () => g(p1, {
    ref: u,
    prefixCls: o,
    maxCount: r,
    notices: c.value,
    remove: p,
    getClassName: i,
    getStyles: a,
    animation: n,
    hashId: e.hashId,
    onAllRemoved: l,
    getContainer: t
  }, null), y = z([]), x = {
    open: (m) => {
      const C = v1(s, m);
      (C.key === null || C.key === void 0) && (C.key = `vc-notification-${ls}`, ls += 1), y.value = [...y.value, {
        type: "open",
        config: C
      }];
    },
    close: (m) => {
      y.value = [...y.value, {
        type: "close",
        key: m
      }];
    },
    destroy: () => {
      y.value = [...y.value, {
        type: "destroy"
      }];
    }
  };
  return J(y, () => {
    y.value.length && (y.value.forEach((m) => {
      switch (m.type) {
        case "open":
          d(m.config);
          break;
        case "close":
          p(m.key);
          break;
        case "destroy":
          h();
          break;
      }
    }), y.value = []);
  }), [x, v];
}
const m1 = (e) => {
  const {
    componentCls: t,
    iconCls: n,
    boxShadowSecondary: o,
    colorBgElevated: r,
    colorSuccess: i,
    colorError: a,
    colorWarning: l,
    colorInfo: s,
    fontSizeLG: c,
    motionEaseInOutCirc: u,
    motionDurationSlow: d,
    marginXS: p,
    paddingXS: h,
    borderRadiusLG: v,
    zIndexPopup: y,
    // Custom token
    messageNoticeContentPadding: x
  } = e, m = new le("MessageMoveIn", {
    "0%": {
      padding: 0,
      transform: "translateY(-100%)",
      opacity: 0
    },
    "100%": {
      padding: h,
      transform: "translateY(0)",
      opacity: 1
    }
  }), C = new le("MessageMoveOut", {
    "0%": {
      maxHeight: e.height,
      padding: h,
      opacity: 1
    },
    "100%": {
      maxHeight: 0,
      padding: 0,
      opacity: 0
    }
  });
  return [
    // ============================ Holder ============================
    {
      [t]: f(f({}, _t(e)), {
        position: "fixed",
        top: p,
        left: "50%",
        transform: "translateX(-50%)",
        width: "100%",
        pointerEvents: "none",
        zIndex: y,
        [`${t}-move-up`]: {
          animationFillMode: "forwards"
        },
        [`
        ${t}-move-up-appear,
        ${t}-move-up-enter
      `]: {
          animationName: m,
          animationDuration: d,
          animationPlayState: "paused",
          animationTimingFunction: u
        },
        [`
        ${t}-move-up-appear${t}-move-up-appear-active,
        ${t}-move-up-enter${t}-move-up-enter-active
      `]: {
          animationPlayState: "running"
        },
        [`${t}-move-up-leave`]: {
          animationName: C,
          animationDuration: d,
          animationPlayState: "paused",
          animationTimingFunction: u
        },
        [`${t}-move-up-leave${t}-move-up-leave-active`]: {
          animationPlayState: "running"
        },
        "&-rtl": {
          direction: "rtl",
          span: {
            direction: "rtl"
          }
        }
      })
    },
    // ============================ Notice ============================
    {
      [`${t}-notice`]: {
        padding: h,
        textAlign: "center",
        [n]: {
          verticalAlign: "text-bottom",
          marginInlineEnd: p,
          fontSize: c
        },
        [`${t}-notice-content`]: {
          display: "inline-block",
          padding: x,
          background: r,
          borderRadius: v,
          boxShadow: o,
          pointerEvents: "all"
        },
        [`${t}-success ${n}`]: {
          color: i
        },
        [`${t}-error ${n}`]: {
          color: a
        },
        [`${t}-warning ${n}`]: {
          color: l
        },
        [`
        ${t}-info ${n},
        ${t}-loading ${n}`]: {
          color: s
        }
      }
    },
    // ============================= Pure =============================
    {
      [`${t}-notice-pure-panel`]: {
        padding: 0,
        textAlign: "start"
      }
    }
  ];
}, ta = Be("Message", (e) => {
  const t = ve(e, {
    messageNoticeContentPadding: `${(e.controlHeightLG - e.fontSize * e.lineHeight) / 2}px ${e.paddingSM}px`
  });
  return [m1(t)];
}, (e) => ({
  height: 150,
  zIndexPopup: e.zIndexPopupBase + 10
})), b1 = {
  info: g(cn, null, null),
  success: g(ln, null, null),
  error: g(an, null, null),
  warning: g(sn, null, null),
  loading: g(Mt, null, null)
}, Lu = F({
  name: "PureContent",
  inheritAttrs: !1,
  props: ["prefixCls", "type", "icon"],
  setup(e, t) {
    let {
      slots: n
    } = t;
    return () => {
      var o;
      return g("div", {
        class: K(`${e.prefixCls}-custom-content`, `${e.prefixCls}-${e.type}`)
      }, [e.icon || b1[e.type], g("span", null, [(o = n.default) === null || o === void 0 ? void 0 : o.call(n)])]);
    };
  }
});
F({
  name: "PurePanel",
  inheritAttrs: !1,
  props: ["prefixCls", "class", "type", "icon", "content"],
  setup(e, t) {
    let {
      slots: n,
      attrs: o
    } = t;
    var r;
    const {
      getPrefixCls: i
    } = Ei(), a = _(() => e.prefixCls || i("message")), [, l] = ta(a);
    return g(er, D(D({}, o), {}, {
      prefixCls: a.value,
      class: K(l.value, `${a.value}-notice-pure-panel`),
      noticeKey: "pure",
      duration: null
    }), {
      default: () => [g(Lu, {
        prefixCls: a.value,
        type: e.type,
        icon: e.icon
      }, {
        default: () => [(r = n.default) === null || r === void 0 ? void 0 : r.call(n)]
      })]
    });
  }
});
var y1 = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const C1 = 8, x1 = 3, S1 = F({
  name: "Holder",
  inheritAttrs: !1,
  props: ["top", "prefixCls", "getContainer", "maxCount", "duration", "rtl", "transitionName", "onAllRemoved", "animation", "staticGetContainer"],
  setup(e, t) {
    let {
      expose: n
    } = t;
    var o, r;
    const {
      getPrefixCls: i,
      getPopupContainer: a
    } = Se("message", e), l = _(() => i("message", e.prefixCls)), [, s] = ta(l), c = () => {
      var y;
      const x = (y = e.top) !== null && y !== void 0 ? y : C1;
      return {
        left: "50%",
        transform: "translateX(-50%)",
        top: typeof x == "number" ? `${x}px` : x
      };
    }, u = () => K(s.value, e.rtl ? `${l.value}-rtl` : ""), d = () => {
      var y;
      return ji({
        prefixCls: l.value,
        animation: (y = e.animation) !== null && y !== void 0 ? y : "move-up",
        transitionName: e.transitionName
      });
    }, p = g("span", {
      class: `${l.value}-close-x`
    }, [g(rn, {
      class: `${l.value}-close-icon`
    }, null)]), [h, v] = zu({
      //@ts-ignore
      getStyles: c,
      prefixCls: l.value,
      getClassName: u,
      motion: d,
      closable: !1,
      closeIcon: p,
      duration: (o = e.duration) !== null && o !== void 0 ? o : x1,
      getContainer: (r = e.staticGetContainer) !== null && r !== void 0 ? r : a.value,
      maxCount: e.maxCount,
      onAllRemoved: e.onAllRemoved
    });
    return n(f(f({}, h), {
      prefixCls: l,
      hashId: s
    })), v;
  }
});
let ss = 0;
function w1(e) {
  const t = z(null), n = Symbol("messageHolderKey"), o = (s) => {
    var c;
    (c = t.value) === null || c === void 0 || c.close(s);
  }, r = (s) => {
    if (!t.value) {
      const $ = () => {
      };
      return $.then = () => {
      }, $;
    }
    const {
      open: c,
      prefixCls: u,
      hashId: d
    } = t.value, p = `${u}-notice`, {
      content: h,
      icon: v,
      type: y,
      key: x,
      class: m,
      onClose: C
    } = s, w = y1(s, ["content", "icon", "type", "key", "class", "onClose"]);
    let O = x;
    return O == null && (ss += 1, O = `antd-message-${ss}`), Jd(($) => (c(f(f({}, w), {
      key: O,
      content: () => g(Lu, {
        prefixCls: u,
        type: y,
        icon: typeof v == "function" ? v() : v
      }, {
        default: () => [typeof h == "function" ? h() : h]
      }),
      placement: "top",
      // @ts-ignore
      class: K(y && `${p}-${y}`, d, m),
      onClose: () => {
        C == null || C(), $();
      }
    })), () => {
      o(O);
    }));
  }, a = {
    open: r,
    destroy: (s) => {
      var c;
      s !== void 0 ? o(s) : (c = t.value) === null || c === void 0 || c.destroy();
    }
  };
  return ["info", "success", "warning", "error", "loading"].forEach((s) => {
    const c = (u, d, p) => {
      let h;
      u && typeof u == "object" && "content" in u ? h = u : h = {
        content: u
      };
      let v, y;
      typeof d == "function" ? y = d : (v = d, y = p);
      const x = f(f({
        onClose: y,
        duration: v
      }, h), {
        type: s
      });
      return r(x);
    };
    a[s] = c;
  }), [a, () => g(S1, D(D({
    key: n
  }, e), {}, {
    ref: t
  }), null)];
}
function $1(e) {
  return w1(e);
}
let Fu = 3, Vu, me, O1 = 1, Wu = "", Uu = "move-up", Gu = !1, Xu = () => document.body, Ku, Yu = !1;
function P1() {
  return O1++;
}
function _1(e) {
  e.top !== void 0 && (Vu = e.top, me = null), e.duration !== void 0 && (Fu = e.duration), e.prefixCls !== void 0 && (Wu = e.prefixCls), e.getContainer !== void 0 && (Xu = e.getContainer, me = null), e.transitionName !== void 0 && (Uu = e.transitionName, me = null, Gu = !0), e.maxCount !== void 0 && (Ku = e.maxCount, me = null), e.rtl !== void 0 && (Yu = e.rtl);
}
function T1(e, t) {
  if (me) {
    t(me);
    return;
  }
  Ho.newInstance({
    appContext: e.appContext,
    prefixCls: e.prefixCls || Wu,
    rootPrefixCls: e.rootPrefixCls,
    transitionName: Uu,
    hasTransitionName: Gu,
    style: {
      top: Vu
    },
    getContainer: Xu || e.getPopupContainer,
    maxCount: Ku,
    name: "message",
    useStyle: ta
  }, (n) => {
    if (me) {
      t(me);
      return;
    }
    me = n, t(n);
  });
}
const qu = {
  info: cn,
  success: ln,
  error: an,
  warning: sn,
  loading: Mt
}, E1 = Object.keys(qu);
function M1(e) {
  const t = e.duration !== void 0 ? e.duration : Fu, n = e.key || P1(), o = new Promise((i) => {
    const a = () => (typeof e.onClose == "function" && e.onClose(), i(!0));
    T1(e, (l) => {
      l.notice({
        key: n,
        duration: t,
        style: e.style || {},
        class: e.class,
        content: (s) => {
          let {
            prefixCls: c
          } = s;
          const u = qu[e.type], d = u ? g(u, null, null) : "", p = K(`${c}-custom-content`, {
            [`${c}-${e.type}`]: e.type,
            [`${c}-rtl`]: Yu === !0
          });
          return g("div", {
            class: p
          }, [typeof e.icon == "function" ? e.icon() : e.icon || d, g("span", null, [typeof e.content == "function" ? e.content() : e.content])]);
        },
        onClose: a,
        onClick: e.onClick
      });
    });
  }), r = () => {
    me && me.removeNotice(n);
  };
  return r.then = (i, a) => o.then(i, a), r.promise = o, r;
}
function A1(e) {
  return Object.prototype.toString.call(e) === "[object Object]" && !!e.content;
}
const Jt = {
  open: M1,
  config: _1,
  destroy(e) {
    if (me)
      if (e) {
        const {
          removeNotice: t
        } = me;
        t(e);
      } else {
        const {
          destroy: t
        } = me;
        t(), me = null;
      }
  }
};
function I1(e, t) {
  e[t] = (n, o, r) => A1(n) ? e.open(f(f({}, n), {
    type: t
  })) : (typeof o == "function" && (r = o, o = void 0), e.open({
    content: n,
    duration: o,
    type: t,
    onClose: r
  }));
}
E1.forEach((e) => I1(Jt, e));
Jt.warn = Jt.warning;
Jt.useMessage = $1;
const N1 = (e) => {
  const {
    componentCls: t,
    width: n,
    notificationMarginEdge: o
  } = e, r = new le("antNotificationTopFadeIn", {
    "0%": {
      marginTop: "-100%",
      opacity: 0
    },
    "100%": {
      marginTop: 0,
      opacity: 1
    }
  }), i = new le("antNotificationBottomFadeIn", {
    "0%": {
      marginBottom: "-100%",
      opacity: 0
    },
    "100%": {
      marginBottom: 0,
      opacity: 1
    }
  }), a = new le("antNotificationLeftFadeIn", {
    "0%": {
      right: {
        _skip_check_: !0,
        value: n
      },
      opacity: 0
    },
    "100%": {
      right: {
        _skip_check_: !0,
        value: 0
      },
      opacity: 1
    }
  });
  return {
    [`&${t}-top, &${t}-bottom`]: {
      marginInline: 0
    },
    [`&${t}-top`]: {
      [`${t}-fade-enter${t}-fade-enter-active, ${t}-fade-appear${t}-fade-appear-active`]: {
        animationName: r
      }
    },
    [`&${t}-bottom`]: {
      [`${t}-fade-enter${t}-fade-enter-active, ${t}-fade-appear${t}-fade-appear-active`]: {
        animationName: i
      }
    },
    [`&${t}-topLeft, &${t}-bottomLeft`]: {
      marginInlineEnd: 0,
      marginInlineStart: o,
      [`${t}-fade-enter${t}-fade-enter-active, ${t}-fade-appear${t}-fade-appear-active`]: {
        animationName: a
      }
    }
  };
}, D1 = (e) => {
  const {
    iconCls: t,
    componentCls: n,
    // .ant-notification
    boxShadowSecondary: o,
    fontSizeLG: r,
    notificationMarginBottom: i,
    borderRadiusLG: a,
    colorSuccess: l,
    colorInfo: s,
    colorWarning: c,
    colorError: u,
    colorTextHeading: d,
    notificationBg: p,
    notificationPadding: h,
    notificationMarginEdge: v,
    motionDurationMid: y,
    motionEaseInOut: x,
    fontSize: m,
    lineHeight: C,
    width: w,
    notificationIconSize: O
  } = e, $ = `${n}-notice`, P = new le("antNotificationFadeIn", {
    "0%": {
      left: {
        _skip_check_: !0,
        value: w
      },
      opacity: 0
    },
    "100%": {
      left: {
        _skip_check_: !0,
        value: 0
      },
      opacity: 1
    }
  }), b = new le("antNotificationFadeOut", {
    "0%": {
      maxHeight: e.animationMaxHeight,
      marginBottom: i,
      opacity: 1
    },
    "100%": {
      maxHeight: 0,
      marginBottom: 0,
      paddingTop: 0,
      paddingBottom: 0,
      opacity: 0
    }
  });
  return [
    // ============================ Holder ============================
    {
      [n]: f(f(f(f({}, _t(e)), {
        position: "fixed",
        zIndex: e.zIndexPopup,
        marginInlineEnd: v,
        [`${n}-hook-holder`]: {
          position: "relative"
        },
        [`&${n}-top, &${n}-bottom`]: {
          [`${n}-notice`]: {
            marginInline: "auto auto"
          }
        },
        [`&${n}-topLeft, &${n}-bottomLeft`]: {
          [`${n}-notice`]: {
            marginInlineEnd: "auto",
            marginInlineStart: 0
          }
        },
        //  animation
        [`${n}-fade-enter, ${n}-fade-appear`]: {
          animationDuration: e.motionDurationMid,
          animationTimingFunction: x,
          animationFillMode: "both",
          opacity: 0,
          animationPlayState: "paused"
        },
        [`${n}-fade-leave`]: {
          animationTimingFunction: x,
          animationFillMode: "both",
          animationDuration: y,
          animationPlayState: "paused"
        },
        [`${n}-fade-enter${n}-fade-enter-active, ${n}-fade-appear${n}-fade-appear-active`]: {
          animationName: P,
          animationPlayState: "running"
        },
        [`${n}-fade-leave${n}-fade-leave-active`]: {
          animationName: b,
          animationPlayState: "running"
        }
      }), N1(e)), {
        // RTL
        "&-rtl": {
          direction: "rtl",
          [`${n}-notice-btn`]: {
            float: "left"
          }
        }
      })
    },
    // ============================ Notice ============================
    {
      [$]: {
        position: "relative",
        width: w,
        maxWidth: `calc(100vw - ${v * 2}px)`,
        marginBottom: i,
        marginInlineStart: "auto",
        padding: h,
        overflow: "hidden",
        lineHeight: C,
        wordWrap: "break-word",
        background: p,
        borderRadius: a,
        boxShadow: o,
        [`${n}-close-icon`]: {
          fontSize: m,
          cursor: "pointer"
        },
        [`${$}-message`]: {
          marginBottom: e.marginXS,
          color: d,
          fontSize: r,
          lineHeight: e.lineHeightLG
        },
        [`${$}-description`]: {
          fontSize: m
        },
        [`&${$}-closable ${$}-message`]: {
          paddingInlineEnd: e.paddingLG
        },
        [`${$}-with-icon ${$}-message`]: {
          marginBottom: e.marginXS,
          marginInlineStart: e.marginSM + O,
          fontSize: r
        },
        [`${$}-with-icon ${$}-description`]: {
          marginInlineStart: e.marginSM + O,
          fontSize: m
        },
        // Icon & color style in different selector level
        // https://github.com/ant-design/ant-design/issues/16503
        // https://github.com/ant-design/ant-design/issues/15512
        [`${$}-icon`]: {
          position: "absolute",
          fontSize: O,
          lineHeight: 0,
          // icon-font
          [`&-success${t}`]: {
            color: l
          },
          [`&-info${t}`]: {
            color: s
          },
          [`&-warning${t}`]: {
            color: c
          },
          [`&-error${t}`]: {
            color: u
          }
        },
        [`${$}-close`]: {
          position: "absolute",
          top: e.notificationPaddingVertical,
          insetInlineEnd: e.notificationPaddingHorizontal,
          color: e.colorIcon,
          outline: "none",
          width: e.notificationCloseButtonSize,
          height: e.notificationCloseButtonSize,
          borderRadius: e.borderRadiusSM,
          transition: `background-color ${e.motionDurationMid}, color ${e.motionDurationMid}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          "&:hover": {
            color: e.colorIconHover,
            backgroundColor: e.wireframe ? "transparent" : e.colorFillContent
          }
        },
        [`${$}-btn`]: {
          float: "right",
          marginTop: e.marginSM
        }
      }
    },
    // ============================= Pure =============================
    {
      [`${$}-pure-panel`]: {
        margin: 0
      }
    }
  ];
}, na = Be("Notification", (e) => {
  const t = e.paddingMD, n = e.paddingLG, o = ve(e, {
    // default.less variables
    notificationBg: e.colorBgElevated,
    notificationPaddingVertical: t,
    notificationPaddingHorizontal: n,
    // index.less variables
    notificationPadding: `${e.paddingMD}px ${e.paddingContentHorizontalLG}px`,
    notificationMarginBottom: e.margin,
    notificationMarginEdge: e.marginLG,
    animationMaxHeight: 150,
    notificationIconSize: e.fontSizeLG * e.lineHeightLG,
    notificationCloseButtonSize: e.controlHeightLG * 0.55
  });
  return [D1(o)];
}, (e) => ({
  zIndexPopup: e.zIndexPopupBase + 50,
  width: 384
}));
function Qu(e, t) {
  return t || g("span", {
    class: `${e}-close-x`
  }, [g(rn, {
    class: `${e}-close-icon`
  }, null)]);
}
g(cn, null, null), g(ln, null, null), g(an, null, null), g(sn, null, null), g(Mt, null, null);
const R1 = {
  success: ln,
  info: cn,
  error: an,
  warning: sn
};
function Zu(e) {
  let {
    prefixCls: t,
    icon: n,
    type: o,
    message: r,
    description: i,
    btn: a
  } = e, l = null;
  if (n)
    l = g("span", {
      class: `${t}-icon`
    }, [kt(n)]);
  else if (o) {
    const s = R1[o];
    l = g(s, {
      class: `${t}-icon ${t}-icon-${o}`
    }, null);
  }
  return g("div", {
    class: K({
      [`${t}-with-icon`]: l
    }),
    role: "alert"
  }, [l, g("div", {
    class: `${t}-message`
  }, [r]), g("div", {
    class: `${t}-description`
  }, [i]), a && g("div", {
    class: `${t}-btn`
  }, [a])]);
}
F({
  name: "PurePanel",
  inheritAttrs: !1,
  props: ["prefixCls", "icon", "type", "message", "description", "btn", "closeIcon"],
  setup(e) {
    const {
      getPrefixCls: t
    } = Se("notification", e), n = _(() => e.prefixCls || t("notification")), o = _(() => `${n.value}-notice`), [, r] = na(n);
    return () => g(er, D(D({}, e), {}, {
      prefixCls: n.value,
      class: K(r.value, `${o.value}-pure-panel`),
      noticeKey: "pure",
      duration: null,
      closable: e.closable,
      closeIcon: Qu(n.value, e.closeIcon)
    }), {
      default: () => [g(Zu, {
        prefixCls: o.value,
        icon: e.icon,
        type: e.type,
        message: e.message,
        description: e.description,
        btn: e.btn
      }, null)]
    });
  }
});
function Ju(e, t, n) {
  let o;
  switch (t = typeof t == "number" ? `${t}px` : t, n = typeof n == "number" ? `${n}px` : n, e) {
    case "top":
      o = {
        left: "50%",
        transform: "translateX(-50%)",
        right: "auto",
        top: t,
        bottom: "auto"
      };
      break;
    case "topLeft":
      o = {
        left: 0,
        top: t,
        bottom: "auto"
      };
      break;
    case "topRight":
      o = {
        right: 0,
        top: t,
        bottom: "auto"
      };
      break;
    case "bottom":
      o = {
        left: "50%",
        transform: "translateX(-50%)",
        right: "auto",
        top: "auto",
        bottom: n
      };
      break;
    case "bottomLeft":
      o = {
        left: 0,
        top: "auto",
        bottom: n
      };
      break;
    default:
      o = {
        right: 0,
        top: "auto",
        bottom: n
      };
      break;
  }
  return o;
}
function H1(e) {
  return {
    name: `${e}-fade`
  };
}
var B1 = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const cs = 24, j1 = 4.5, k1 = F({
  name: "Holder",
  inheritAttrs: !1,
  props: ["prefixCls", "class", "type", "icon", "content", "onAllRemoved"],
  setup(e, t) {
    let {
      expose: n
    } = t;
    const {
      getPrefixCls: o,
      getPopupContainer: r
    } = Se("notification", e), i = _(() => e.prefixCls || o("notification")), a = (p) => {
      var h, v;
      return Ju(p, (h = e.top) !== null && h !== void 0 ? h : cs, (v = e.bottom) !== null && v !== void 0 ? v : cs);
    }, [, l] = na(i), s = () => K(l.value, {
      [`${i.value}-rtl`]: e.rtl
    }), c = () => H1(i.value), [u, d] = zu({
      prefixCls: i.value,
      getStyles: a,
      getClassName: s,
      motion: c,
      closable: !0,
      closeIcon: Qu(i.value),
      duration: j1,
      getContainer: () => {
        var p, h;
        return ((p = e.getPopupContainer) === null || p === void 0 ? void 0 : p.call(e)) || ((h = r.value) === null || h === void 0 ? void 0 : h.call(r)) || document.body;
      },
      maxCount: e.maxCount,
      hashId: l.value,
      onAllRemoved: e.onAllRemoved
    });
    return n(f(f({}, u), {
      prefixCls: i.value,
      hashId: l
    })), d;
  }
});
function z1(e) {
  const t = z(null), n = Symbol("notificationHolderKey"), o = (l) => {
    if (!t.value)
      return;
    const {
      open: s,
      prefixCls: c,
      hashId: u
    } = t.value, d = `${c}-notice`, {
      message: p,
      description: h,
      icon: v,
      type: y,
      btn: x,
      class: m
    } = l, C = B1(l, ["message", "description", "icon", "type", "btn", "class"]);
    return s(f(f({
      placement: "topRight"
    }, C), {
      content: () => g(Zu, {
        prefixCls: d,
        icon: typeof v == "function" ? v() : v,
        type: y,
        message: typeof p == "function" ? p() : p,
        description: typeof h == "function" ? h() : h,
        btn: typeof x == "function" ? x() : x
      }, null),
      // @ts-ignore
      class: K(y && `${d}-${y}`, u, m)
    }));
  }, i = {
    open: o,
    destroy: (l) => {
      var s, c;
      l !== void 0 ? (s = t.value) === null || s === void 0 || s.close(l) : (c = t.value) === null || c === void 0 || c.destroy();
    }
  };
  return ["success", "info", "warning", "error"].forEach((l) => {
    i[l] = (s) => o(f(f({}, s), {
      type: l
    }));
  }), [i, () => g(k1, D(D({
    key: n
  }, e), {}, {
    ref: t
  }), null)];
}
function L1(e) {
  return z1(e);
}
const bt = {};
let ed = 4.5, td = "24px", nd = "24px", Si = "", od = "topRight", rd = () => document.body, id = null, wi = !1, ad;
function F1(e) {
  const {
    duration: t,
    placement: n,
    bottom: o,
    top: r,
    getContainer: i,
    closeIcon: a,
    prefixCls: l
  } = e;
  l !== void 0 && (Si = l), t !== void 0 && (ed = t), n !== void 0 && (od = n), o !== void 0 && (nd = typeof o == "number" ? `${o}px` : o), r !== void 0 && (td = typeof r == "number" ? `${r}px` : r), i !== void 0 && (rd = i), a !== void 0 && (id = a), e.rtl !== void 0 && (wi = e.rtl), e.maxCount !== void 0 && (ad = e.maxCount);
}
function V1(e, t) {
  let {
    prefixCls: n,
    placement: o = od,
    getContainer: r = rd,
    top: i,
    bottom: a,
    closeIcon: l = id,
    appContext: s
  } = e;
  const {
    getPrefixCls: c
  } = tC(), u = c("notification", n || Si), d = `${u}-${o}-${wi}`, p = bt[d];
  if (p) {
    Promise.resolve(p).then((v) => {
      t(v);
    });
    return;
  }
  const h = K(`${u}-${o}`, {
    [`${u}-rtl`]: wi === !0
  });
  Ho.newInstance({
    name: "notification",
    prefixCls: n || Si,
    useStyle: na,
    class: h,
    style: Ju(o, i ?? td, a ?? nd),
    appContext: s,
    getContainer: r,
    closeIcon: (v) => {
      let {
        prefixCls: y
      } = v;
      return g("span", {
        class: `${y}-close-x`
      }, [kt(l, {}, g(rn, {
        class: `${y}-close-icon`
      }, null))]);
    },
    maxCount: ad,
    hasTransitionName: !0
  }, (v) => {
    bt[d] = v, t(v);
  });
}
const W1 = {
  success: Yi,
  info: Qi,
  error: Zi,
  warning: qi
};
function U1(e) {
  const {
    icon: t,
    type: n,
    description: o,
    message: r,
    btn: i
  } = e, a = e.duration === void 0 ? ed : e.duration;
  V1(e, (l) => {
    l.notice({
      content: (s) => {
        let {
          prefixCls: c
        } = s;
        const u = `${c}-notice`;
        let d = null;
        if (t)
          d = () => g("span", {
            class: `${u}-icon`
          }, [kt(t)]);
        else if (n) {
          const p = W1[n];
          d = () => g(p, {
            class: `${u}-icon ${u}-icon-${n}`
          }, null);
        }
        return g("div", {
          class: d ? `${u}-with-icon` : ""
        }, [d && d(), g("div", {
          class: `${u}-message`
        }, [!o && d ? g("span", {
          class: `${u}-message-single-line-auto-margin`
        }, null) : null, kt(r)]), g("div", {
          class: `${u}-description`
        }, [kt(o)]), i ? g("span", {
          class: `${u}-btn`
        }, [kt(i)]) : null]);
      },
      duration: a,
      closable: !0,
      onClose: e.onClose,
      onClick: e.onClick,
      key: e.key,
      style: e.style || {},
      class: e.class
    });
  });
}
const en = {
  open: U1,
  close(e) {
    Object.keys(bt).forEach((t) => Promise.resolve(bt[t]).then((n) => {
      n.removeNotice(e);
    }));
  },
  config: F1,
  destroy() {
    Object.keys(bt).forEach((e) => {
      Promise.resolve(bt[e]).then((t) => {
        t.destroy();
      }), delete bt[e];
    });
  }
}, G1 = ["success", "info", "warning", "error"];
G1.forEach((e) => {
  en[e] = (t) => en.open(f(f({}, t), {
    type: e
  }));
});
en.warn = en.warning;
en.useNotification = L1;
const X1 = `-ant-${Date.now()}-${Math.random()}`;
function K1(e, t) {
  const n = {}, o = (a, l) => {
    let s = a.clone();
    return s = (l == null ? void 0 : l(s)) || s, s.toRgbString();
  }, r = (a, l) => {
    const s = new ae(a), c = Pt(s.toRgbString());
    n[`${l}-color`] = o(s), n[`${l}-color-disabled`] = c[1], n[`${l}-color-hover`] = c[4], n[`${l}-color-active`] = c[6], n[`${l}-color-outline`] = s.clone().setAlpha(0.2).toRgbString(), n[`${l}-color-deprecated-bg`] = c[0], n[`${l}-color-deprecated-border`] = c[2];
  };
  if (t.primaryColor) {
    r(t.primaryColor, "primary");
    const a = new ae(t.primaryColor), l = Pt(a.toRgbString());
    l.forEach((c, u) => {
      n[`primary-${u + 1}`] = c;
    }), n["primary-color-deprecated-l-35"] = o(a, (c) => c.lighten(35)), n["primary-color-deprecated-l-20"] = o(a, (c) => c.lighten(20)), n["primary-color-deprecated-t-20"] = o(a, (c) => c.tint(20)), n["primary-color-deprecated-t-50"] = o(a, (c) => c.tint(50)), n["primary-color-deprecated-f-12"] = o(a, (c) => c.setAlpha(c.getAlpha() * 0.12));
    const s = new ae(l[0]);
    n["primary-color-active-deprecated-f-30"] = o(s, (c) => c.setAlpha(c.getAlpha() * 0.3)), n["primary-color-active-deprecated-d-02"] = o(s, (c) => c.darken(2));
  }
  return t.successColor && r(t.successColor, "success"), t.warningColor && r(t.warningColor, "warning"), t.errorColor && r(t.errorColor, "error"), t.infoColor && r(t.infoColor, "info"), `
  :root {
    ${Object.keys(n).map((a) => `--${e}-${a}: ${n[a]};`).join(`
`)}
  }
  `.trim();
}
function Y1(e, t) {
  const n = K1(e, t);
  Ge() ? Nn(n, `${X1}-dynamic-theme`) : nt(!1, "ConfigProvider", "SSR do not support dynamic theme with css variables.");
}
const q1 = (e) => {
  const [t, n] = Kn();
  return Qr(_(() => ({
    theme: t.value,
    token: n.value,
    hashId: "",
    path: ["ant-design-icons", e.value]
  })), () => [{
    [`.${e.value}`]: f(f({}, mc()), {
      [`.${e.value} .${e.value}-icon`]: {
        display: "block"
      }
    })
  }]);
};
function Q1(e, t) {
  const n = _(() => (e == null ? void 0 : e.value) || {}), o = _(() => n.value.inherit === !1 || !(t != null && t.value) ? yc : t.value);
  return _(() => {
    if (!(e != null && e.value))
      return t == null ? void 0 : t.value;
    const i = f({}, o.value.components);
    return Object.keys(e.value.components || {}).forEach((a) => {
      i[a] = f(f({}, i[a]), e.value.components[a]);
    }), f(f(f({}, o.value), n.value), {
      token: f(f({}, o.value.token), n.value.token),
      components: i
    });
  });
}
var Z1 = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const J1 = "ant";
function Vt() {
  return pe.prefixCls || J1;
}
function ld() {
  return pe.iconPrefixCls || _i;
}
const oa = Je({}), pe = Je({});
ct(() => {
  f(pe, oa), pe.prefixCls = Vt(), pe.iconPrefixCls = ld(), pe.getPrefixCls = (e, t) => t || (e ? `${pe.prefixCls}-${e}` : pe.prefixCls), pe.getRootPrefixCls = () => pe.prefixCls ? pe.prefixCls : Vt();
});
let Nr;
const eC = (e) => {
  Nr && Nr(), Nr = ct(() => {
    f(oa, Je(e)), f(pe, Je(e));
  }), e.theme && Y1(Vt(), e.theme);
}, tC = () => ({
  getPrefixCls: (e, t) => t || (e ? `${Vt()}-${e}` : Vt()),
  getIconPrefixCls: ld,
  getRootPrefixCls: () => pe.prefixCls ? pe.prefixCls : Vt()
}), On = F({
  compatConfig: {
    MODE: 3
  },
  name: "AConfigProvider",
  inheritAttrs: !1,
  props: Ef(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const o = Ei(), r = (S, A) => {
      const {
        prefixCls: W = "ant"
      } = e;
      if (A) return A;
      const Q = W || o.getPrefixCls("");
      return S ? `${Q}-${S}` : Q;
    }, i = _(() => e.iconPrefixCls || o.iconPrefixCls.value || _i), a = _(() => i.value !== o.iconPrefixCls.value), l = _(() => {
      var S;
      return e.csp || ((S = o.csp) === null || S === void 0 ? void 0 : S.value);
    }), s = q1(i), c = Q1(_(() => e.theme), _(() => {
      var S;
      return (S = o.theme) === null || S === void 0 ? void 0 : S.value;
    })), u = (S) => (e.renderEmpty || n.renderEmpty || o.renderEmpty || Oh)(S), d = _(() => {
      var S, A;
      return (S = e.autoInsertSpaceInButton) !== null && S !== void 0 ? S : (A = o.autoInsertSpaceInButton) === null || A === void 0 ? void 0 : A.value;
    }), p = _(() => {
      var S;
      return e.locale || ((S = o.locale) === null || S === void 0 ? void 0 : S.value);
    });
    J(p, () => {
      oa.locale = p.value;
    }, {
      immediate: !0
    });
    const h = _(() => {
      var S;
      return e.direction || ((S = o.direction) === null || S === void 0 ? void 0 : S.value);
    }), v = _(() => {
      var S, A;
      return (S = e.space) !== null && S !== void 0 ? S : (A = o.space) === null || A === void 0 ? void 0 : A.value;
    }), y = _(() => {
      var S, A;
      return (S = e.virtual) !== null && S !== void 0 ? S : (A = o.virtual) === null || A === void 0 ? void 0 : A.value;
    }), x = _(() => {
      var S, A;
      return (S = e.dropdownMatchSelectWidth) !== null && S !== void 0 ? S : (A = o.dropdownMatchSelectWidth) === null || A === void 0 ? void 0 : A.value;
    }), m = _(() => {
      var S;
      return e.getTargetContainer !== void 0 ? e.getTargetContainer : (S = o.getTargetContainer) === null || S === void 0 ? void 0 : S.value;
    }), C = _(() => {
      var S;
      return e.getPopupContainer !== void 0 ? e.getPopupContainer : (S = o.getPopupContainer) === null || S === void 0 ? void 0 : S.value;
    }), w = _(() => {
      var S;
      return e.pageHeader !== void 0 ? e.pageHeader : (S = o.pageHeader) === null || S === void 0 ? void 0 : S.value;
    }), O = _(() => {
      var S;
      return e.input !== void 0 ? e.input : (S = o.input) === null || S === void 0 ? void 0 : S.value;
    }), $ = _(() => {
      var S;
      return e.pagination !== void 0 ? e.pagination : (S = o.pagination) === null || S === void 0 ? void 0 : S.value;
    }), P = _(() => {
      var S;
      return e.form !== void 0 ? e.form : (S = o.form) === null || S === void 0 ? void 0 : S.value;
    }), b = _(() => {
      var S;
      return e.select !== void 0 ? e.select : (S = o.select) === null || S === void 0 ? void 0 : S.value;
    }), T = _(() => e.componentSize), N = _(() => e.componentDisabled), E = _(() => {
      var S, A;
      return (S = e.wave) !== null && S !== void 0 ? S : (A = o.wave) === null || A === void 0 ? void 0 : A.value;
    }), R = {
      csp: l,
      autoInsertSpaceInButton: d,
      locale: p,
      direction: h,
      space: v,
      virtual: y,
      dropdownMatchSelectWidth: x,
      getPrefixCls: r,
      iconPrefixCls: i,
      theme: _(() => {
        var S, A;
        return (S = c.value) !== null && S !== void 0 ? S : (A = o.theme) === null || A === void 0 ? void 0 : A.value;
      }),
      renderEmpty: u,
      getTargetContainer: m,
      getPopupContainer: C,
      pageHeader: w,
      input: O,
      pagination: $,
      form: P,
      select: b,
      componentSize: T,
      componentDisabled: N,
      transformCellText: _(() => e.transformCellText),
      wave: E
    }, V = _(() => {
      const S = c.value || {}, {
        algorithm: A,
        token: W
      } = S, Q = Z1(S, ["algorithm", "token"]), H = A && (!Array.isArray(A) || A.length > 0) ? tc(A) : void 0;
      return f(f({}, Q), {
        theme: H,
        token: f(f({}, Uo), W)
      });
    }), B = _(() => {
      var S, A;
      let W = {};
      return p.value && (W = ((S = p.value.Form) === null || S === void 0 ? void 0 : S.defaultValidateMessages) || ((A = An.Form) === null || A === void 0 ? void 0 : A.defaultValidateMessages) || {}), e.form && e.form.validateMessages && (W = f(f({}, W), e.form.validateMessages)), W;
    });
    Mf(R), Tf({
      validateMessages: B
    }), Ph(T), Af(N);
    const X = (S) => {
      var A, W;
      let Q = a.value ? s((A = n.default) === null || A === void 0 ? void 0 : A.call(n)) : (W = n.default) === null || W === void 0 ? void 0 : W.call(n);
      if (e.theme) {
        const H = /* @__PURE__ */ function() {
          return Q;
        }();
        Q = g(Ch, {
          value: V.value
        }, {
          default: () => [H]
        });
      }
      return g(c1, {
        locale: p.value || S,
        ANT_MARK__: xi
      }, {
        default: () => [Q]
      });
    };
    return ct(() => {
      h.value && (Jt.config({
        rtl: h.value === "rtl"
      }), en.config({
        rtl: h.value === "rtl"
      }));
    }), () => g(Ws, {
      children: (S, A, W) => X(W)
    }, null);
  }
});
On.config = eC;
On.install = function(e) {
  e.component(On.name, On);
};
const sd = () => ({
  prefixCls: String,
  width: M.oneOfType([M.string, M.number]),
  height: M.oneOfType([M.string, M.number]),
  style: {
    type: Object,
    default: void 0
  },
  class: String,
  rootClassName: String,
  rootStyle: te(),
  placement: {
    type: String
  },
  wrapperClassName: String,
  level: {
    type: [String, Array]
  },
  levelMove: {
    type: [Number, Function, Array]
  },
  duration: String,
  ease: String,
  showMask: {
    type: Boolean,
    default: void 0
  },
  maskClosable: {
    type: Boolean,
    default: void 0
  },
  maskStyle: {
    type: Object,
    default: void 0
  },
  afterVisibleChange: Function,
  keyboard: {
    type: Boolean,
    default: void 0
  },
  contentWrapperStyle: Vr(),
  autofocus: {
    type: Boolean,
    default: void 0
  },
  open: {
    type: Boolean,
    default: void 0
  },
  // Motion
  motion: he(),
  maskMotion: te()
}), nC = () => f(f({}, sd()), {
  forceRender: {
    type: Boolean,
    default: void 0
  },
  getContainer: M.oneOfType([M.string, M.func, M.object, M.looseBool])
}), oC = () => f(f({}, sd()), {
  getContainer: Function,
  getOpenCount: Function,
  scrollLocker: M.any,
  inline: Boolean
});
function rC(e) {
  return Array.isArray(e) ? e : [e];
}
const iC = {
  transition: "transitionend",
  WebkitTransition: "webkitTransitionEnd",
  MozTransition: "transitionend",
  OTransition: "oTransitionEnd otransitionend"
};
Object.keys(iC).filter((e) => {
  if (typeof document > "u")
    return !1;
  const t = document.getElementsByTagName("html")[0];
  return e in (t ? t.style : {});
})[0];
const aC = !(typeof window < "u" && window.document && window.document.createElement);
var lC = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const us = F({
  compatConfig: {
    MODE: 3
  },
  inheritAttrs: !1,
  props: oC(),
  emits: ["close", "handleClick", "change"],
  setup(e, t) {
    let {
      emit: n,
      slots: o
    } = t;
    const r = z(), i = z(), a = z(), l = z(), s = z();
    let c = [];
    `${Number((Date.now() + Math.random()).toString().replace(".", Math.round(Math.random() * 9).toString())).toString(16)}`, Ne(() => {
      Me(() => {
        var m;
        const {
          open: C,
          getContainer: w,
          showMask: O,
          autofocus: $
        } = e, P = w == null ? void 0 : w();
        v(e), C && (P && (P.parentNode, document.body), Me(() => {
          $ && u();
        }), O && ((m = e.scrollLocker) === null || m === void 0 || m.lock()));
      });
    }), J(() => e.level, () => {
      v(e);
    }, {
      flush: "post"
    }), J(() => e.open, () => {
      const {
        open: m,
        getContainer: C,
        scrollLocker: w,
        showMask: O,
        autofocus: $
      } = e, P = C == null ? void 0 : C();
      P && (P.parentNode, document.body), m ? ($ && u(), O && (w == null || w.lock())) : w == null || w.unLock();
    }, {
      flush: "post"
    }), jo(() => {
      var m;
      const {
        open: C
      } = e;
      C && (document.body.style.touchAction = ""), (m = e.scrollLocker) === null || m === void 0 || m.unLock();
    }), J(() => e.placement, (m) => {
      m && (s.value = null);
    });
    const u = () => {
      var m, C;
      (C = (m = i.value) === null || m === void 0 ? void 0 : m.focus) === null || C === void 0 || C.call(m);
    }, d = (m) => {
      n("close", m);
    }, p = (m) => {
      m.keyCode === k.ESC && (m.stopPropagation(), d(m));
    }, h = () => {
      const {
        open: m,
        afterVisibleChange: C
      } = e;
      C && C(!!m);
    }, v = (m) => {
      let {
        level: C,
        getContainer: w
      } = m;
      if (aC)
        return;
      const O = w == null ? void 0 : w(), $ = O ? O.parentNode : null;
      c = [], C === "all" ? ($ ? Array.prototype.slice.call($.children) : []).forEach((b) => {
        b.nodeName !== "SCRIPT" && b.nodeName !== "STYLE" && b.nodeName !== "LINK" && b !== O && c.push(b);
      }) : C && rC(C).forEach((P) => {
        document.querySelectorAll(P).forEach((b) => {
          c.push(b);
        });
      });
    }, y = (m) => {
      n("handleClick", m);
    }, x = z(!1);
    return J(i, () => {
      Me(() => {
        x.value = !0;
      });
    }), () => {
      var m, C;
      const {
        width: w,
        height: O,
        open: $,
        prefixCls: P,
        placement: b,
        level: T,
        levelMove: N,
        ease: E,
        duration: R,
        getContainer: V,
        onChange: B,
        afterVisibleChange: X,
        showMask: S,
        maskClosable: A,
        maskStyle: W,
        keyboard: Q,
        getOpenCount: H,
        scrollLocker: L,
        contentWrapperStyle: Y,
        style: I,
        class: j,
        rootClassName: U,
        rootStyle: Z,
        maskMotion: se,
        motion: fe,
        inline: _e
      } = e, je = lC(e, ["width", "height", "open", "prefixCls", "placement", "level", "levelMove", "ease", "duration", "getContainer", "onChange", "afterVisibleChange", "showMask", "maskClosable", "maskStyle", "keyboard", "getOpenCount", "scrollLocker", "contentWrapperStyle", "style", "class", "rootClassName", "rootStyle", "maskMotion", "motion", "inline"]), Ke = $ && x.value, ee = K(P, {
        [`${P}-${b}`]: !0,
        [`${P}-open`]: Ke,
        [`${P}-inline`]: _e,
        "no-mask": !S,
        [U]: !0
      }), fn = typeof fe == "function" ? fe(b) : fe;
      return g("div", D(D({}, Go(je, ["autofocus"])), {}, {
        tabindex: -1,
        class: ee,
        style: Z,
        ref: i,
        onKeydown: Ke && Q ? p : void 0
      }), [g($t, se, {
        default: () => [S && _n(g("div", {
          class: `${P}-mask`,
          onClick: A ? d : void 0,
          style: W,
          ref: a
        }, null), [[zr, Ke]])]
      }), g($t, D(D({}, fn), {}, {
        onAfterEnter: h,
        onAfterLeave: h
      }), {
        default: () => [_n(g("div", {
          class: `${P}-content-wrapper`,
          style: [Y],
          ref: r
        }, [g("div", {
          class: [`${P}-content`, j],
          style: I,
          ref: s
        }, [(m = o.default) === null || m === void 0 ? void 0 : m.call(o)]), o.handler ? g("div", {
          onClick: y,
          ref: l
        }, [(C = o.handler) === null || C === void 0 ? void 0 : C.call(o)]) : null]), [[zr, Ke]])]
      })]);
    };
  }
});
var ds = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const sC = F({
  compatConfig: {
    MODE: 3
  },
  inheritAttrs: !1,
  props: At(nC(), {
    prefixCls: "drawer",
    placement: "left",
    getContainer: "body",
    level: "all",
    duration: ".3s",
    ease: "cubic-bezier(0.78, 0.14, 0.15, 0.86)",
    afterVisibleChange: () => {
    },
    showMask: !0,
    maskClosable: !0,
    maskStyle: {},
    wrapperClassName: "",
    keyboard: !0,
    forceRender: !1,
    autofocus: !0
  }),
  emits: ["handleClick", "close"],
  setup(e, t) {
    let {
      emit: n,
      slots: o
    } = t;
    const r = ne(null), i = (l) => {
      n("handleClick", l);
    }, a = (l) => {
      n("close", l);
    };
    return () => {
      const {
        getContainer: l,
        wrapperClassName: s,
        rootClassName: c,
        rootStyle: u,
        forceRender: d
      } = e, p = ds(e, ["getContainer", "wrapperClassName", "rootClassName", "rootStyle", "forceRender"]);
      let h = null;
      if (!l)
        return g(us, D(D({}, p), {}, {
          rootClassName: c,
          rootStyle: u,
          open: e.open,
          onClose: a,
          onHandleClick: i,
          inline: !0
        }), o);
      const v = !!o.handler || d;
      return (v || e.open || r.value) && (h = g(uu, {
        autoLock: !0,
        visible: e.open,
        forceRender: v,
        getContainer: l,
        wrapperClassName: s
      }, {
        default: (y) => {
          var {
            visible: x,
            afterClose: m
          } = y, C = ds(y, ["visible", "afterClose"]);
          return g(us, D(D(D({
            ref: r
          }, p), C), {}, {
            rootClassName: c,
            rootStyle: u,
            open: x !== void 0 ? x : e.open,
            afterVisibleChange: m !== void 0 ? m : e.afterVisibleChange,
            onClose: a,
            onHandleClick: i
          }), o);
        }
      })), h;
    };
  }
}), cC = (e) => {
  const {
    componentCls: t,
    motionDurationSlow: n
  } = e, o = {
    "&-enter, &-appear, &-leave": {
      "&-start": {
        transition: "none"
      },
      "&-active": {
        transition: `all ${n}`
      }
    }
  };
  return {
    [t]: {
      // ======================== Mask ========================
      [`${t}-mask-motion`]: {
        "&-enter, &-appear, &-leave": {
          "&-active": {
            transition: `all ${n}`
          }
        },
        "&-enter, &-appear": {
          opacity: 0,
          "&-active": {
            opacity: 1
          }
        },
        "&-leave": {
          opacity: 1,
          "&-active": {
            opacity: 0
          }
        }
      },
      // ======================= Panel ========================
      [`${t}-panel-motion`]: {
        // Left
        "&-left": [o, {
          "&-enter, &-appear": {
            "&-start": {
              transform: "translateX(-100%) !important"
            },
            "&-active": {
              transform: "translateX(0)"
            }
          },
          "&-leave": {
            transform: "translateX(0)",
            "&-active": {
              transform: "translateX(-100%)"
            }
          }
        }],
        // Right
        "&-right": [o, {
          "&-enter, &-appear": {
            "&-start": {
              transform: "translateX(100%) !important"
            },
            "&-active": {
              transform: "translateX(0)"
            }
          },
          "&-leave": {
            transform: "translateX(0)",
            "&-active": {
              transform: "translateX(100%)"
            }
          }
        }],
        // Top
        "&-top": [o, {
          "&-enter, &-appear": {
            "&-start": {
              transform: "translateY(-100%) !important"
            },
            "&-active": {
              transform: "translateY(0)"
            }
          },
          "&-leave": {
            transform: "translateY(0)",
            "&-active": {
              transform: "translateY(-100%)"
            }
          }
        }],
        // Bottom
        "&-bottom": [o, {
          "&-enter, &-appear": {
            "&-start": {
              transform: "translateY(100%) !important"
            },
            "&-active": {
              transform: "translateY(0)"
            }
          },
          "&-leave": {
            transform: "translateY(0)",
            "&-active": {
              transform: "translateY(100%)"
            }
          }
        }]
      }
    }
  };
}, uC = (e) => {
  const {
    componentCls: t,
    zIndexPopup: n,
    colorBgMask: o,
    colorBgElevated: r,
    motionDurationSlow: i,
    motionDurationMid: a,
    padding: l,
    paddingLG: s,
    fontSizeLG: c,
    lineHeightLG: u,
    lineWidth: d,
    lineType: p,
    colorSplit: h,
    marginSM: v,
    colorIcon: y,
    colorIconHover: x,
    colorText: m,
    fontWeightStrong: C,
    drawerFooterPaddingVertical: w,
    drawerFooterPaddingHorizontal: O
  } = e, $ = `${t}-content-wrapper`;
  return {
    [t]: {
      position: "fixed",
      inset: 0,
      zIndex: n,
      pointerEvents: "none",
      "&-pure": {
        position: "relative",
        background: r,
        [`&${t}-left`]: {
          boxShadow: e.boxShadowDrawerLeft
        },
        [`&${t}-right`]: {
          boxShadow: e.boxShadowDrawerRight
        },
        [`&${t}-top`]: {
          boxShadow: e.boxShadowDrawerUp
        },
        [`&${t}-bottom`]: {
          boxShadow: e.boxShadowDrawerDown
        }
      },
      "&-inline": {
        position: "absolute"
      },
      // ====================== Mask ======================
      [`${t}-mask`]: {
        position: "absolute",
        inset: 0,
        zIndex: n,
        background: o,
        pointerEvents: "auto"
      },
      // ==================== Content =====================
      [$]: {
        position: "absolute",
        zIndex: n,
        transition: `all ${i}`,
        "&-hidden": {
          display: "none"
        }
      },
      // Placement
      [`&-left > ${$}`]: {
        top: 0,
        bottom: 0,
        left: {
          _skip_check_: !0,
          value: 0
        },
        boxShadow: e.boxShadowDrawerLeft
      },
      [`&-right > ${$}`]: {
        top: 0,
        right: {
          _skip_check_: !0,
          value: 0
        },
        bottom: 0,
        boxShadow: e.boxShadowDrawerRight
      },
      [`&-top > ${$}`]: {
        top: 0,
        insetInline: 0,
        boxShadow: e.boxShadowDrawerUp
      },
      [`&-bottom > ${$}`]: {
        bottom: 0,
        insetInline: 0,
        boxShadow: e.boxShadowDrawerDown
      },
      [`${t}-content`]: {
        width: "100%",
        height: "100%",
        overflow: "auto",
        background: r,
        pointerEvents: "auto"
      },
      // ===================== Panel ======================
      [`${t}-wrapper-body`]: {
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%"
      },
      // Header
      [`${t}-header`]: {
        display: "flex",
        flex: 0,
        alignItems: "center",
        padding: `${l}px ${s}px`,
        fontSize: c,
        lineHeight: u,
        borderBottom: `${d}px ${p} ${h}`,
        "&-title": {
          display: "flex",
          flex: 1,
          alignItems: "center",
          minWidth: 0,
          minHeight: 0
        }
      },
      [`${t}-extra`]: {
        flex: "none"
      },
      [`${t}-close`]: {
        display: "inline-block",
        marginInlineEnd: v,
        color: y,
        fontWeight: C,
        fontSize: c,
        fontStyle: "normal",
        lineHeight: 1,
        textAlign: "center",
        textTransform: "none",
        textDecoration: "none",
        background: "transparent",
        border: 0,
        outline: 0,
        cursor: "pointer",
        transition: `color ${a}`,
        textRendering: "auto",
        "&:focus, &:hover": {
          color: x,
          textDecoration: "none"
        }
      },
      [`${t}-title`]: {
        flex: 1,
        margin: 0,
        color: m,
        fontWeight: e.fontWeightStrong,
        fontSize: c,
        lineHeight: u
      },
      // Body
      [`${t}-body`]: {
        flex: 1,
        minWidth: 0,
        minHeight: 0,
        padding: s,
        overflow: "auto"
      },
      // Footer
      [`${t}-footer`]: {
        flexShrink: 0,
        padding: `${w}px ${O}px`,
        borderTop: `${d}px ${p} ${h}`
      },
      // ====================== RTL =======================
      "&-rtl": {
        direction: "rtl"
      }
    }
  };
}, dC = Be("Drawer", (e) => {
  const t = ve(e, {
    drawerFooterPaddingVertical: e.paddingXS,
    drawerFooterPaddingHorizontal: e.padding
  });
  return [uC(t), cC(t)];
}, (e) => ({
  zIndexPopup: e.zIndexPopupBase
}));
var fC = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const pC = ["top", "right", "bottom", "left"], fs = {
  distance: 180
}, hC = () => ({
  autofocus: {
    type: Boolean,
    default: void 0
  },
  closable: {
    type: Boolean,
    default: void 0
  },
  closeIcon: M.any,
  destroyOnClose: {
    type: Boolean,
    default: void 0
  },
  forceRender: {
    type: Boolean,
    default: void 0
  },
  getContainer: {
    type: [String, Function, Boolean, Object],
    default: void 0
  },
  maskClosable: {
    type: Boolean,
    default: void 0
  },
  mask: {
    type: Boolean,
    default: void 0
  },
  maskStyle: te(),
  rootClassName: String,
  rootStyle: te(),
  size: {
    type: String
  },
  drawerStyle: te(),
  headerStyle: te(),
  bodyStyle: te(),
  contentWrapperStyle: {
    type: Object,
    default: void 0
  },
  title: M.any,
  /** @deprecated Please use `open` instead */
  visible: {
    type: Boolean,
    default: void 0
  },
  open: {
    type: Boolean,
    default: void 0
  },
  width: M.oneOfType([M.string, M.number]),
  height: M.oneOfType([M.string, M.number]),
  zIndex: Number,
  prefixCls: String,
  push: M.oneOfType([M.looseBool, {
    type: Object
  }]),
  placement: M.oneOf(pC),
  keyboard: {
    type: Boolean,
    default: void 0
  },
  extra: M.any,
  footer: M.any,
  footerStyle: te(),
  level: M.any,
  levelMove: {
    type: [Number, Array, Function]
  },
  handle: M.any,
  /** @deprecated Use `@afterVisibleChange` instead */
  afterVisibleChange: Function,
  /** @deprecated Please use `@afterOpenChange` instead */
  onAfterVisibleChange: Function,
  onAfterOpenChange: Function,
  /** @deprecated Please use `onUpdate:open` instead */
  "onUpdate:visible": Function,
  "onUpdate:open": Function,
  onClose: Function
}), gC = F({
  compatConfig: {
    MODE: 3
  },
  name: "ADrawer",
  inheritAttrs: !1,
  props: At(hC(), {
    closable: !0,
    placement: "right",
    maskClosable: !0,
    mask: !0,
    level: null,
    keyboard: !0,
    push: fs
  }),
  slots: Object,
  // emits: ['update:visible', 'close', 'afterVisibleChange'],
  setup(e, t) {
    let {
      emit: n,
      slots: o,
      attrs: r
    } = t;
    const i = z(!1), a = z(!1), l = z(null), s = z(!1), c = z(!1), u = _(() => {
      var H;
      return (H = e.open) !== null && H !== void 0 ? H : e.visible;
    });
    J(u, () => {
      u.value ? s.value = !0 : c.value = !1;
    }, {
      immediate: !0
    }), J([u, s], () => {
      u.value && s.value && (c.value = !0);
    }, {
      immediate: !0
    });
    const d = xe("parentDrawerOpts", null), {
      prefixCls: p,
      getPopupContainer: h,
      direction: v
    } = Se("drawer", e), [y, x] = dC(p), m = _(() => (
      // 有可能为 false，所以不能直接判断
      e.getContainer === void 0 && (h != null && h.value) ? () => h.value(document.body) : e.getContainer
    ));
    jn(!e.afterVisibleChange, "Drawer", "`afterVisibleChange` prop is deprecated, please use `@afterVisibleChange` event instead"), process.env.NODE_ENV !== "production" && [["visible", "open"], ["onUpdate:visible", "onUpdate:open"], ["onAfterVisibleChange", "onAfterOpenChange"]].forEach((H) => {
      let [L, Y] = H;
      jn(!e[L], "Drawer", `\`${L}\` is deprecated, please use \`${Y}\` instead.`);
    }), be("parentDrawerOpts", {
      setPush: () => {
        i.value = !0;
      },
      setPull: () => {
        i.value = !1, Me(() => {
          O();
        });
      }
    }), Ne(() => {
      u.value && d && d.setPush();
    }), jo(() => {
      d && d.setPull();
    }), J(c, () => {
      d && (c.value ? d.setPush() : d.setPull());
    }, {
      flush: "post"
    });
    const O = () => {
      var H, L;
      (L = (H = l.value) === null || H === void 0 ? void 0 : H.domFocus) === null || L === void 0 || L.call(H);
    }, $ = (H) => {
      n("update:visible", !1), n("update:open", !1), n("close", H);
    }, P = (H) => {
      var L;
      H || (a.value === !1 && (a.value = !0), e.destroyOnClose && (s.value = !1)), (L = e.afterVisibleChange) === null || L === void 0 || L.call(e, H), n("afterVisibleChange", H), n("afterOpenChange", H);
    }, b = _(() => {
      const {
        push: H,
        placement: L
      } = e;
      let Y;
      return typeof H == "boolean" ? Y = H ? fs.distance : 0 : Y = H.distance, Y = parseFloat(String(Y || 0)), L === "left" || L === "right" ? `translateX(${L === "left" ? Y : -Y}px)` : L === "top" || L === "bottom" ? `translateY(${L === "top" ? Y : -Y}px)` : null;
    }), T = _(() => {
      var H;
      return (H = e.width) !== null && H !== void 0 ? H : e.size === "large" ? 736 : 378;
    }), N = _(() => {
      var H;
      return (H = e.height) !== null && H !== void 0 ? H : e.size === "large" ? 736 : 378;
    }), E = _(() => {
      const {
        mask: H,
        placement: L
      } = e;
      if (!c.value && !H)
        return {};
      const Y = {};
      return L === "left" || L === "right" ? Y.width = ql(T.value) ? `${T.value}px` : T.value : Y.height = ql(N.value) ? `${N.value}px` : N.value, Y;
    }), R = _(() => {
      const {
        zIndex: H,
        contentWrapperStyle: L
      } = e, Y = E.value;
      return [{
        zIndex: H,
        transform: i.value ? b.value : void 0
      }, f({}, L), Y];
    }), V = (H) => {
      const {
        closable: L,
        headerStyle: Y
      } = e, I = po(o, e, "extra"), j = po(o, e, "title");
      return !j && !L ? null : g("div", {
        class: K(`${H}-header`, {
          [`${H}-header-close-only`]: L && !j && !I
        }),
        style: Y
      }, [g("div", {
        class: `${H}-header-title`
      }, [B(H), j && g("div", {
        class: `${H}-title`
      }, [j])]), I && g("div", {
        class: `${H}-extra`
      }, [I])]);
    }, B = (H) => {
      var L;
      const {
        closable: Y
      } = e, I = o.closeIcon ? (L = o.closeIcon) === null || L === void 0 ? void 0 : L.call(o) : e.closeIcon;
      return Y && g("button", {
        key: "closer",
        onClick: $,
        "aria-label": "Close",
        class: `${H}-close`
      }, [I === void 0 ? g(rn, null, null) : I]);
    }, X = (H) => {
      var L;
      if (a.value && !e.forceRender && !s.value)
        return null;
      const {
        bodyStyle: Y,
        drawerStyle: I
      } = e;
      return g("div", {
        class: `${H}-wrapper-body`,
        style: I
      }, [V(H), g("div", {
        key: "body",
        class: `${H}-body`,
        style: Y
      }, [(L = o.default) === null || L === void 0 ? void 0 : L.call(o)]), S(H)]);
    }, S = (H) => {
      const L = po(o, e, "footer");
      if (!L)
        return null;
      const Y = `${H}-footer`;
      return g("div", {
        class: Y,
        style: e.footerStyle
      }, [L]);
    }, A = _(() => K({
      "no-mask": !e.mask,
      [`${p.value}-rtl`]: v.value === "rtl"
    }, e.rootClassName, x.value)), W = _(() => di(Io(p.value, "mask-motion"))), Q = (H) => di(Io(p.value, `panel-motion-${H}`));
    return () => {
      const {
        width: H,
        height: L,
        placement: Y,
        mask: I,
        forceRender: j
      } = e, U = fC(e, ["width", "height", "placement", "mask", "forceRender"]), Z = f(f(f({}, r), Go(U, ["size", "closeIcon", "closable", "destroyOnClose", "drawerStyle", "headerStyle", "bodyStyle", "title", "push", "onAfterVisibleChange", "onClose", "onUpdate:visible", "onUpdate:open", "visible"])), {
        forceRender: j,
        onClose: $,
        afterVisibleChange: P,
        handler: !1,
        prefixCls: p.value,
        open: c.value,
        showMask: I,
        placement: Y,
        ref: l
      });
      return y(g(bi, null, {
        default: () => [g(sC, D(D({}, Z), {}, {
          maskMotion: W.value,
          motion: Q,
          width: T.value,
          height: N.value,
          getContainer: m.value,
          rootClassName: A.value,
          rootStyle: e.rootStyle,
          contentWrapperStyle: R.value
        }), {
          handler: e.handle ? () => e.handle : o.handle,
          default: () => X(p.value)
        })]
      }));
    };
  }
}), vC = It(gC);
var mC = { icon: { tag: "svg", attrs: { viewBox: "64 64 896 896", focusable: "false" }, children: [{ tag: "path", attrs: { d: "M890.5 755.3L537.9 269.2c-12.8-17.6-39-17.6-51.7 0L133.5 755.3A8 8 0 00140 768h75c5.1 0 9.9-2.5 12.9-6.6L512 369.8l284.1 391.6c3 4.1 7.8 6.6 12.9 6.6h75c6.5 0 10.3-7.4 6.5-12.7z" } }] }, name: "up", theme: "outlined" };
function ps(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? Object(arguments[t]) : {}, o = Object.keys(n);
    typeof Object.getOwnPropertySymbols == "function" && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(r) {
      return Object.getOwnPropertyDescriptor(n, r).enumerable;
    }))), o.forEach(function(r) {
      bC(e, r, n[r]);
    });
  }
  return e;
}
function bC(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
var ra = function(t, n) {
  var o = ps({}, t, n.attrs);
  return g(de, ps({}, o, {
    icon: mC
  }), null);
};
ra.displayName = "UpOutlined";
ra.inheritAttrs = !1;
function $i() {
  return typeof BigInt == "function";
}
function Pn(e) {
  let t = e.trim(), n = t.startsWith("-");
  n && (t = t.slice(1)), t = t.replace(/(\.\d*[^0])0*$/, "$1").replace(/\.0*$/, "").replace(/^0+/, ""), t.startsWith(".") && (t = `0${t}`);
  const o = t || "0", r = o.split("."), i = r[0] || "0", a = r[1] || "0";
  i === "0" && a === "0" && (n = !1);
  const l = n ? "-" : "";
  return {
    negative: n,
    negativeStr: l,
    trimStr: o,
    integerStr: i,
    decimalStr: a,
    fullStr: `${l}${o}`
  };
}
function ia(e) {
  const t = String(e);
  return !Number.isNaN(Number(t)) && t.includes("e");
}
function Un(e) {
  const t = String(e);
  if (ia(e)) {
    let n = Number(t.slice(t.indexOf("e-") + 2));
    const o = t.match(/\.(\d+)/);
    return o != null && o[1] && (n += o[1].length), n;
  }
  return t.includes(".") && la(t) ? t.length - t.indexOf(".") - 1 : 0;
}
function aa(e) {
  let t = String(e);
  if (ia(e)) {
    if (e > Number.MAX_SAFE_INTEGER)
      return String($i() ? BigInt(e).toString() : Number.MAX_SAFE_INTEGER);
    if (e < Number.MIN_SAFE_INTEGER)
      return String($i() ? BigInt(e).toString() : Number.MIN_SAFE_INTEGER);
    t = e.toFixed(Un(t));
  }
  return Pn(t).fullStr;
}
function la(e) {
  return typeof e == "number" ? !Number.isNaN(e) : e ? (
    // Normal type: 11.28
    /^\s*-?\d+(\.\d+)?\s*$/.test(e) || // Pre-number: 1.
    /^\s*-?\d+\.\s*$/.test(e) || // Post-number: .1
    /^\s*-?\.\d+\s*$/.test(e)
  ) : !1;
}
function cd(e) {
  return !e && e !== 0 && !Number.isNaN(e) || !String(e).trim();
}
class yt {
  constructor(t) {
    if (this.origin = "", cd(t)) {
      this.empty = !0;
      return;
    }
    this.origin = String(t), this.number = Number(t);
  }
  negate() {
    return new yt(-this.toNumber());
  }
  add(t) {
    if (this.isInvalidate())
      return new yt(t);
    const n = Number(t);
    if (Number.isNaN(n))
      return this;
    const o = this.number + n;
    if (o > Number.MAX_SAFE_INTEGER)
      return new yt(Number.MAX_SAFE_INTEGER);
    if (o < Number.MIN_SAFE_INTEGER)
      return new yt(Number.MIN_SAFE_INTEGER);
    const r = Math.max(Un(this.number), Un(n));
    return new yt(o.toFixed(r));
  }
  isEmpty() {
    return this.empty;
  }
  isNaN() {
    return Number.isNaN(this.number);
  }
  isInvalidate() {
    return this.isEmpty() || this.isNaN();
  }
  equals(t) {
    return this.toNumber() === (t == null ? void 0 : t.toNumber());
  }
  lessEquals(t) {
    return this.add(t.negate().toString()).toNumber() <= 0;
  }
  toNumber() {
    return this.number;
  }
  toString() {
    return (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0) ? this.isInvalidate() ? "" : aa(this.number) : this.origin;
  }
}
class Lt {
  constructor(t) {
    if (this.origin = "", cd(t)) {
      this.empty = !0;
      return;
    }
    if (this.origin = String(t), t === "-" || Number.isNaN(t)) {
      this.nan = !0;
      return;
    }
    let n = t;
    if (ia(n) && (n = Number(n)), n = typeof n == "string" ? n : aa(n), la(n)) {
      const o = Pn(n);
      this.negative = o.negative;
      const r = o.trimStr.split(".");
      this.integer = BigInt(r[0]);
      const i = r[1] || "0";
      this.decimal = BigInt(i), this.decimalLen = i.length;
    } else
      this.nan = !0;
  }
  getMark() {
    return this.negative ? "-" : "";
  }
  getIntegerStr() {
    return this.integer.toString();
  }
  getDecimalStr() {
    return this.decimal.toString().padStart(this.decimalLen, "0");
  }
  /**
   * Align BigIntDecimal with same decimal length. e.g. 12.3 + 5 = 1230000
   * This is used for add function only.
   */
  alignDecimal(t) {
    const n = `${this.getMark()}${this.getIntegerStr()}${this.getDecimalStr().padEnd(t, "0")}`;
    return BigInt(n);
  }
  negate() {
    const t = new Lt(this.toString());
    return t.negative = !t.negative, t;
  }
  add(t) {
    if (this.isInvalidate())
      return new Lt(t);
    const n = new Lt(t);
    if (n.isInvalidate())
      return this;
    const o = Math.max(this.getDecimalStr().length, n.getDecimalStr().length), r = this.alignDecimal(o), i = n.alignDecimal(o), a = (r + i).toString(), {
      negativeStr: l,
      trimStr: s
    } = Pn(a), c = `${l}${s.padStart(o + 1, "0")}`;
    return new Lt(`${c.slice(0, -o)}.${c.slice(-o)}`);
  }
  isEmpty() {
    return this.empty;
  }
  isNaN() {
    return this.nan;
  }
  isInvalidate() {
    return this.isEmpty() || this.isNaN();
  }
  equals(t) {
    return this.toString() === (t == null ? void 0 : t.toString());
  }
  lessEquals(t) {
    return this.add(t.negate().toString()).toNumber() <= 0;
  }
  toNumber() {
    return this.isNaN() ? NaN : Number(this.toString());
  }
  toString() {
    return (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0) ? this.isInvalidate() ? "" : Pn(`${this.getMark()}${this.getIntegerStr()}.${this.getDecimalStr()}`).fullStr : this.origin;
  }
}
function ze(e) {
  return $i() ? new Lt(e) : new yt(e);
}
function Oi(e, t, n) {
  let o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
  if (e === "")
    return "";
  const {
    negativeStr: r,
    integerStr: i,
    decimalStr: a
  } = Pn(e), l = `${t}${a}`, s = `${r}${i}`;
  if (n >= 0) {
    const c = Number(a[n]);
    if (c >= 5 && !o) {
      const u = ze(e).add(`${r}0.${"0".repeat(n)}${10 - c}`);
      return Oi(u.toString(), t, n, o);
    }
    return n === 0 ? s : `${s}${t}${a.padEnd(n, "0").slice(0, n)}`;
  }
  return l === ".0" ? s : `${s}${l}`;
}
const yC = 200, CC = 600, xC = F({
  compatConfig: {
    MODE: 3
  },
  name: "StepHandler",
  inheritAttrs: !1,
  props: {
    prefixCls: String,
    upDisabled: Boolean,
    downDisabled: Boolean,
    onStep: he()
  },
  slots: Object,
  setup(e, t) {
    let {
      slots: n,
      emit: o
    } = t;
    const r = ne(), i = (l, s) => {
      l.preventDefault(), o("step", s);
      function c() {
        o("step", s), r.value = setTimeout(c, yC);
      }
      r.value = setTimeout(c, CC);
    }, a = () => {
      clearTimeout(r.value);
    };
    return Ie(() => {
      a();
    }), () => {
      if (M0())
        return null;
      const {
        prefixCls: l,
        upDisabled: s,
        downDisabled: c
      } = e, u = `${l}-handler`, d = K(u, `${u}-up`, {
        [`${u}-up-disabled`]: s
      }), p = K(u, `${u}-down`, {
        [`${u}-down-disabled`]: c
      }), h = {
        unselectable: "on",
        role: "button",
        onMouseup: a,
        onMouseleave: a
      }, {
        upNode: v,
        downNode: y
      } = n;
      return g("div", {
        class: `${u}-wrap`
      }, [g("span", D(D({}, h), {}, {
        onMousedown: (x) => {
          i(x, !0);
        },
        "aria-label": "Increase Value",
        "aria-disabled": s,
        class: d
      }), [(v == null ? void 0 : v()) || g("span", {
        unselectable: "on",
        class: `${l}-handler-up-inner`
      }, null)]), g("span", D(D({}, h), {}, {
        onMousedown: (x) => {
          i(x, !1);
        },
        "aria-label": "Decrease Value",
        "aria-disabled": c,
        class: p
      }), [(y == null ? void 0 : y()) || g("span", {
        unselectable: "on",
        class: `${l}-handler-down-inner`
      }, null)])]);
    };
  }
});
function SC(e, t) {
  const n = ne(null);
  function o() {
    try {
      const {
        selectionStart: i,
        selectionEnd: a,
        value: l
      } = e.value, s = l.substring(0, i), c = l.substring(a);
      n.value = {
        start: i,
        end: a,
        value: l,
        beforeTxt: s,
        afterTxt: c
      };
    } catch {
    }
  }
  function r() {
    if (e.value && n.value && t.value)
      try {
        const {
          value: i
        } = e.value, {
          beforeTxt: a,
          afterTxt: l,
          start: s
        } = n.value;
        let c = i.length;
        if (i.endsWith(l))
          c = i.length - n.value.afterTxt.length;
        else if (i.startsWith(a))
          c = a.length;
        else {
          const u = a[s - 1], d = i.indexOf(u, s - 1);
          d !== -1 && (c = d + 1);
        }
        e.value.setSelectionRange(c, c);
      } catch (i) {
        Js(!1, `Something warning of cursor restore. Please fire issue about this: ${i.message}`);
      }
  }
  return [o, r];
}
const wC = () => {
  const e = z(0), t = () => {
    ce.cancel(e.value);
  };
  return Ie(() => {
    t();
  }), (n) => {
    t(), e.value = ce(() => {
      n();
    });
  };
};
var $C = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const hs = (e, t) => e || t.isEmpty() ? t.toString() : t.toNumber(), gs = (e) => {
  const t = ze(e);
  return t.isInvalidate() ? null : t;
}, ud = () => ({
  /** value will show as string */
  stringMode: re(),
  defaultValue: Oe([String, Number]),
  value: Oe([String, Number]),
  prefixCls: Gt(),
  min: Oe([String, Number]),
  max: Oe([String, Number]),
  step: Oe([String, Number], 1),
  tabindex: Number,
  controls: re(!0),
  readonly: re(),
  disabled: re(),
  autofocus: re(),
  keyboard: re(!0),
  /** Parse display value to validate number */
  parser: he(),
  /** Transform `value` to display value show in input */
  formatter: he(),
  /** Syntactic sugar of `formatter`. Config precision of display. */
  precision: Number,
  /** Syntactic sugar of `formatter`. Config decimal separator of display. */
  decimalSeparator: String,
  onInput: he(),
  onChange: he(),
  onPressEnter: he(),
  onStep: he(),
  onBlur: he(),
  onFocus: he()
}), OC = F({
  compatConfig: {
    MODE: 3
  },
  name: "InnerInputNumber",
  inheritAttrs: !1,
  props: f(f({}, ud()), {
    lazy: Boolean
  }),
  slots: Object,
  setup(e, t) {
    let {
      attrs: n,
      slots: o,
      emit: r,
      expose: i
    } = t;
    const a = z(), l = z(!1), s = z(!1), c = z(!1), u = z(ze(e.value));
    function d(I) {
      e.value === void 0 && (u.value = I);
    }
    const p = (I, j) => {
      if (!j)
        return e.precision >= 0 ? e.precision : Math.max(Un(I), Un(e.step));
    }, h = (I) => {
      const j = String(I);
      if (e.parser)
        return e.parser(j);
      let U = j;
      return e.decimalSeparator && (U = U.replace(e.decimalSeparator, ".")), U.replace(/[^\w.-]+/g, "");
    }, v = z(""), y = (I, j) => {
      if (e.formatter)
        return e.formatter(I, {
          userTyping: j,
          input: String(v.value)
        });
      let U = typeof I == "number" ? aa(I) : I;
      if (!j) {
        const Z = p(U, j);
        if (la(U) && (e.decimalSeparator || Z >= 0)) {
          const se = e.decimalSeparator || ".";
          U = Oi(U, se, Z);
        }
      }
      return U;
    }, x = (() => {
      const I = e.value;
      return u.value.isInvalidate() && ["string", "number"].includes(typeof I) ? Number.isNaN(I) ? "" : I : y(u.value.toString(), !1);
    })();
    v.value = x;
    function m(I, j) {
      v.value = y(
        // Invalidate number is sometime passed by external control, we should let it go
        // Otherwise is controlled by internal interactive logic which check by userTyping
        // You can ref 'show limited value when input is not focused' test for more info.
        I.isInvalidate() ? I.toString(!1) : I.toString(!j),
        j
      );
    }
    const C = _(() => gs(e.max)), w = _(() => gs(e.min)), O = _(() => !C.value || !u.value || u.value.isInvalidate() ? !1 : C.value.lessEquals(u.value)), $ = _(() => !w.value || !u.value || u.value.isInvalidate() ? !1 : u.value.lessEquals(w.value)), [P, b] = SC(a, l), T = (I) => C.value && !I.lessEquals(C.value) ? C.value : w.value && !w.value.lessEquals(I) ? w.value : null, N = (I) => !T(I), E = (I, j) => {
      var U;
      let Z = I, se = N(Z) || Z.isEmpty();
      if (!Z.isEmpty() && !j && (Z = T(Z) || Z, se = !0), !e.readonly && !e.disabled && se) {
        const fe = Z.toString(), _e = p(fe, j);
        return _e >= 0 && (Z = ze(Oi(fe, ".", _e))), Z.equals(u.value) || (d(Z), (U = e.onChange) === null || U === void 0 || U.call(e, Z.isEmpty() ? null : hs(e.stringMode, Z)), e.value === void 0 && m(Z, j)), Z;
      }
      return u.value;
    }, R = wC(), V = (I) => {
      var j;
      if (P(), v.value = I, !c.value) {
        const U = h(I), Z = ze(U);
        Z.isNaN() || E(Z, !0);
      }
      (j = e.onInput) === null || j === void 0 || j.call(e, I), R(() => {
        let U = I;
        e.parser || (U = I.replace(/。/g, ".")), U !== I && V(U);
      });
    }, B = () => {
      c.value = !0;
    }, X = () => {
      c.value = !1, V(a.value.value);
    }, S = (I) => {
      V(I.target.value);
    }, A = (I) => {
      var j, U;
      if (I && O.value || !I && $.value)
        return;
      s.value = !1;
      let Z = ze(e.step);
      I || (Z = Z.negate());
      const se = (u.value || ze(0)).add(Z.toString()), fe = E(se, !1);
      (j = e.onStep) === null || j === void 0 || j.call(e, hs(e.stringMode, fe), {
        offset: e.step,
        type: I ? "up" : "down"
      }), (U = a.value) === null || U === void 0 || U.focus();
    }, W = (I) => {
      const j = ze(h(v.value));
      let U = j;
      j.isNaN() ? U = u.value : U = E(j, I), e.value !== void 0 ? m(u.value, !1) : U.isNaN() || m(U, !1);
    }, Q = () => {
      s.value = !0;
    }, H = (I) => {
      var j;
      const {
        which: U
      } = I;
      s.value = !0, U === k.ENTER && (c.value || (s.value = !1), W(!1), (j = e.onPressEnter) === null || j === void 0 || j.call(e, I)), e.keyboard !== !1 && !c.value && [k.UP, k.DOWN].includes(U) && (A(k.UP === U), I.preventDefault());
    }, L = () => {
      s.value = !1;
    }, Y = (I) => {
      W(!1), l.value = !1, s.value = !1, r("blur", I);
    };
    return J(() => e.precision, () => {
      u.value.isInvalidate() || m(u.value, !1);
    }, {
      flush: "post"
    }), J(() => e.value, () => {
      const I = ze(e.value);
      u.value = I;
      const j = ze(h(v.value));
      (!I.equals(j) || !s.value || e.formatter) && m(I, s.value);
    }, {
      flush: "post"
    }), J(v, () => {
      e.formatter && b();
    }, {
      flush: "post"
    }), J(() => e.disabled, (I) => {
      I && (l.value = !1);
    }), i({
      focus: () => {
        var I;
        (I = a.value) === null || I === void 0 || I.focus();
      },
      blur: () => {
        var I;
        (I = a.value) === null || I === void 0 || I.blur();
      }
    }), () => {
      const I = f(f({}, n), e), {
        prefixCls: j = "rc-input-number",
        min: U,
        max: Z,
        step: se = 1,
        defaultValue: fe,
        value: _e,
        disabled: je,
        readonly: Ke,
        keyboard: ee,
        controls: fn = !0,
        autofocus: dt,
        stringMode: ar,
        parser: lr,
        formatter: Ht,
        precision: sr,
        decimalSeparator: cr,
        onChange: ur,
        onInput: ua,
        onPressEnter: da,
        onStep: eS,
        lazy: Cd,
        class: xd,
        style: Sd
      } = I, wd = $C(I, ["prefixCls", "min", "max", "step", "defaultValue", "value", "disabled", "readonly", "keyboard", "controls", "autofocus", "stringMode", "parser", "formatter", "precision", "decimalSeparator", "onChange", "onInput", "onPressEnter", "onStep", "lazy", "class", "style"]), {
        upHandler: $d,
        downHandler: Od
      } = o, fa = `${j}-input`, dr = {};
      return Cd ? dr.onChange = S : dr.onInput = S, g("div", {
        class: K(j, xd, {
          [`${j}-focused`]: l.value,
          [`${j}-disabled`]: je,
          [`${j}-readonly`]: Ke,
          [`${j}-not-a-number`]: u.value.isNaN(),
          [`${j}-out-of-range`]: !u.value.isInvalidate() && !N(u.value)
        }),
        style: Sd,
        onKeydown: H,
        onKeyup: L
      }, [fn && g(xC, {
        prefixCls: j,
        upDisabled: O.value,
        downDisabled: $.value,
        onStep: A
      }, {
        upNode: $d,
        downNode: Od
      }), g("div", {
        class: `${fa}-wrap`
      }, [g("input", D(D(D({
        autofocus: dt,
        autocomplete: "off",
        role: "spinbutton",
        "aria-valuemin": U,
        "aria-valuemax": Z,
        "aria-valuenow": u.value.isInvalidate() ? null : u.value.toString(),
        step: se
      }, wd), {}, {
        ref: a,
        class: fa,
        value: v.value,
        disabled: je,
        readonly: Ke,
        onFocus: (Pd) => {
          l.value = !0, r("focus", Pd);
        }
      }, dr), {}, {
        onBlur: Y,
        onCompositionstart: B,
        onCompositionend: X,
        onBeforeinput: Q
      }), null)])]);
    };
  }
});
function Dr(e) {
  return e != null;
}
const PC = (e) => {
  const {
    componentCls: t,
    lineWidth: n,
    lineType: o,
    colorBorder: r,
    borderRadius: i,
    fontSizeLG: a,
    controlHeightLG: l,
    controlHeightSM: s,
    colorError: c,
    inputPaddingHorizontalSM: u,
    colorTextDescription: d,
    motionDurationMid: p,
    colorPrimary: h,
    controlHeight: v,
    inputPaddingHorizontal: y,
    colorBgContainer: x,
    colorTextDisabled: m,
    borderRadiusSM: C,
    borderRadiusLG: w,
    controlWidth: O,
    handleVisible: $
  } = e;
  return [
    {
      [t]: f(f(f(f({}, _t(e)), ku(e)), ju(e, t)), {
        display: "inline-block",
        width: O,
        margin: 0,
        padding: 0,
        border: `${n}px ${o} ${r}`,
        borderRadius: i,
        "&-rtl": {
          direction: "rtl",
          [`${t}-input`]: {
            direction: "rtl"
          }
        },
        "&-lg": {
          padding: 0,
          fontSize: a,
          borderRadius: w,
          [`input${t}-input`]: {
            height: l - 2 * n
          }
        },
        "&-sm": {
          padding: 0,
          borderRadius: C,
          [`input${t}-input`]: {
            height: s - 2 * n,
            padding: `0 ${u}px`
          }
        },
        "&:hover": f({}, Jo(e)),
        "&-focused": f({}, Ro(e)),
        "&-disabled": f(f({}, Ru(e)), {
          [`${t}-input`]: {
            cursor: "not-allowed"
          }
        }),
        // ===================== Out Of Range =====================
        "&-out-of-range": {
          input: {
            color: c
          }
        },
        // Style for input-group: input with label, with button or dropdown...
        "&-group": f(f(f({}, _t(e)), a1(e)), {
          "&-wrapper": {
            display: "inline-block",
            textAlign: "start",
            verticalAlign: "top",
            [`${t}-affix-wrapper`]: {
              width: "100%"
            },
            // Size
            "&-lg": {
              [`${t}-group-addon`]: {
                borderRadius: w
              }
            },
            "&-sm": {
              [`${t}-group-addon`]: {
                borderRadius: C
              }
            }
          }
        }),
        [t]: {
          "&-input": f(f({
            width: "100%",
            height: v - 2 * n,
            padding: `0 ${y}px`,
            textAlign: "start",
            backgroundColor: "transparent",
            border: 0,
            borderRadius: i,
            outline: 0,
            transition: `all ${p} linear`,
            appearance: "textfield",
            color: e.colorText,
            fontSize: "inherit",
            verticalAlign: "top"
          }, Du(e.colorTextPlaceholder)), {
            '&[type="number"]::-webkit-inner-spin-button, &[type="number"]::-webkit-outer-spin-button': {
              margin: 0,
              /* stylelint-disable-next-line property-no-vendor-prefix */
              webkitAppearance: "none",
              appearance: "none"
            }
          })
        }
      })
    },
    // Handler
    {
      [t]: {
        [`&:hover ${t}-handler-wrap, &-focused ${t}-handler-wrap`]: {
          opacity: 1
        },
        [`${t}-handler-wrap`]: {
          position: "absolute",
          insetBlockStart: 0,
          insetInlineEnd: 0,
          width: e.handleWidth,
          height: "100%",
          background: x,
          borderStartStartRadius: 0,
          borderStartEndRadius: i,
          borderEndEndRadius: i,
          borderEndStartRadius: 0,
          opacity: $ === !0 ? 1 : 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          transition: `opacity ${p} linear ${p}`,
          // Fix input number inside Menu makes icon too large
          // We arise the selector priority by nest selector here
          // https://github.com/ant-design/ant-design/issues/14367
          [`${t}-handler`]: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: "auto",
            height: "40%",
            [`
              ${t}-handler-up-inner,
              ${t}-handler-down-inner
            `]: {
              marginInlineEnd: 0,
              fontSize: e.handleFontSize
            }
          }
        },
        [`${t}-handler`]: {
          height: "50%",
          overflow: "hidden",
          color: d,
          fontWeight: "bold",
          lineHeight: 0,
          textAlign: "center",
          cursor: "pointer",
          borderInlineStart: `${n}px ${o} ${r}`,
          transition: `all ${p} linear`,
          "&:active": {
            background: e.colorFillAlter
          },
          // Hover
          "&:hover": {
            height: "60%",
            [`
              ${t}-handler-up-inner,
              ${t}-handler-down-inner
            `]: {
              color: h
            }
          },
          "&-up-inner, &-down-inner": f(f({}, mc()), {
            color: d,
            transition: `all ${p} linear`,
            userSelect: "none"
          })
        },
        [`${t}-handler-up`]: {
          borderStartEndRadius: i
        },
        [`${t}-handler-down`]: {
          borderBlockStart: `${n}px ${o} ${r}`,
          borderEndEndRadius: i
        },
        // Disabled
        "&-disabled, &-readonly": {
          [`${t}-handler-wrap`]: {
            display: "none"
          },
          [`${t}-input`]: {
            color: "inherit"
          }
        },
        [`
          ${t}-handler-up-disabled,
          ${t}-handler-down-disabled
        `]: {
          cursor: "not-allowed"
        },
        [`
          ${t}-handler-up-disabled:hover &-handler-up-inner,
          ${t}-handler-down-disabled:hover &-handler-down-inner
        `]: {
          color: m
        }
      }
    },
    // Border-less
    {
      [`${t}-borderless`]: {
        borderColor: "transparent",
        boxShadow: "none",
        [`${t}-handler-down`]: {
          borderBlockStartWidth: 0
        }
      }
    }
  ];
}, _C = (e) => {
  const {
    componentCls: t,
    inputPaddingHorizontal: n,
    inputAffixPadding: o,
    controlWidth: r,
    borderRadiusLG: i,
    borderRadiusSM: a
  } = e;
  return {
    [`${t}-affix-wrapper`]: f(f(f({}, ku(e)), ju(e, `${t}-affix-wrapper`)), {
      // or number handler will cover form status
      position: "relative",
      display: "inline-flex",
      width: r,
      padding: 0,
      paddingInlineStart: n,
      "&-lg": {
        borderRadius: i
      },
      "&-sm": {
        borderRadius: a
      },
      [`&:not(${t}-affix-wrapper-disabled):hover`]: f(f({}, Jo(e)), {
        zIndex: 1
      }),
      "&-focused, &:focus": {
        zIndex: 1
      },
      "&-disabled": {
        [`${t}[disabled]`]: {
          background: "transparent"
        }
      },
      [`> div${t}`]: {
        width: "100%",
        border: "none",
        outline: "none",
        [`&${t}-focused`]: {
          boxShadow: "none !important"
        }
      },
      [`input${t}-input`]: {
        padding: 0
      },
      "&::before": {
        width: 0,
        visibility: "hidden",
        content: '"\\a0"'
      },
      [`${t}-handler-wrap`]: {
        zIndex: 2
      },
      [t]: {
        "&-prefix, &-suffix": {
          display: "flex",
          flex: "none",
          alignItems: "center",
          pointerEvents: "none"
        },
        "&-prefix": {
          marginInlineEnd: o
        },
        "&-suffix": {
          position: "absolute",
          insetBlockStart: 0,
          insetInlineEnd: 0,
          zIndex: 1,
          height: "100%",
          marginInlineEnd: n,
          marginInlineStart: o
        }
      }
    })
  };
}, TC = Be("InputNumber", (e) => {
  const t = l1(e);
  return [
    PC(t),
    _C(t),
    // =====================================================
    // ==             Space Compact                       ==
    // =====================================================
    $u(t)
  ];
}, (e) => ({
  controlWidth: 90,
  handleWidth: e.controlHeightSM - e.lineWidth * 2,
  handleFontSize: e.fontSize / 2,
  handleVisible: "auto"
}));
var EC = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const vs = ud(), MC = () => f(f({}, vs), {
  size: Gt(),
  bordered: re(!0),
  placeholder: String,
  name: String,
  id: String,
  type: String,
  addonBefore: M.any,
  addonAfter: M.any,
  prefix: M.any,
  "onUpdate:value": vs.onChange,
  valueModifiers: Object,
  status: Gt()
}), Rr = F({
  compatConfig: {
    MODE: 3
  },
  name: "AInputNumber",
  inheritAttrs: !1,
  props: MC(),
  // emits: ['focus', 'blur', 'change', 'input', 'update:value'],
  slots: Object,
  setup(e, t) {
    let {
      emit: n,
      expose: o,
      attrs: r,
      slots: i
    } = t;
    var a;
    const l = yu(), s = Cu.useInject(), c = _(() => Cb(s.status, e.status)), {
      prefixCls: u,
      size: d,
      direction: p,
      disabled: h
    } = Se("input-number", e), {
      compactSize: v,
      compactItemClassnames: y
    } = Su(u, p), x = zo(), m = _(() => {
      var B;
      return (B = h.value) !== null && B !== void 0 ? B : x.value;
    }), [C, w] = TC(u), O = _(() => v.value || d.value), $ = z((a = e.value) !== null && a !== void 0 ? a : e.defaultValue), P = z(!1);
    J(() => e.value, () => {
      $.value = e.value;
    });
    const b = z(null), T = () => {
      var B;
      (B = b.value) === null || B === void 0 || B.focus();
    };
    o({
      focus: T,
      blur: () => {
        var B;
        (B = b.value) === null || B === void 0 || B.blur();
      }
    });
    const E = (B) => {
      e.value === void 0 && ($.value = B), n("update:value", B), n("change", B), l.onFieldChange();
    }, R = (B) => {
      P.value = !1, n("blur", B), l.onFieldBlur();
    }, V = (B) => {
      P.value = !0, n("focus", B);
    };
    return () => {
      var B, X, S, A;
      const {
        hasFeedback: W,
        isFormItemInput: Q,
        feedbackIcon: H
      } = s, L = (B = e.id) !== null && B !== void 0 ? B : l.id.value, Y = f(f(f({}, r), e), {
        id: L,
        disabled: m.value
      }), {
        class: I,
        bordered: j,
        readonly: U,
        style: Z,
        addonBefore: se = (X = i.addonBefore) === null || X === void 0 ? void 0 : X.call(i),
        addonAfter: fe = (S = i.addonAfter) === null || S === void 0 ? void 0 : S.call(i),
        prefix: _e = (A = i.prefix) === null || A === void 0 ? void 0 : A.call(i),
        valueModifiers: je = {}
      } = Y, Ke = EC(Y, ["class", "bordered", "readonly", "style", "addonBefore", "addonAfter", "prefix", "valueModifiers"]), ee = u.value, fn = K({
        [`${ee}-lg`]: O.value === "large",
        [`${ee}-sm`]: O.value === "small",
        [`${ee}-rtl`]: p.value === "rtl",
        [`${ee}-readonly`]: U,
        [`${ee}-borderless`]: !j,
        [`${ee}-in-form-item`]: Q
      }, Er(ee, c.value), I, y.value, w.value);
      let dt = g(OC, D(D({}, Go(Ke, ["size", "defaultValue"])), {}, {
        ref: b,
        lazy: !!je.lazy,
        value: $.value,
        class: fn,
        prefixCls: ee,
        readonly: U,
        onChange: E,
        onBlur: R,
        onFocus: V
      }), {
        upHandler: i.upIcon ? () => g("span", {
          class: `${ee}-handler-up-inner`
        }, [i.upIcon()]) : () => g(ra, {
          class: `${ee}-handler-up-inner`
        }, null),
        downHandler: i.downIcon ? () => g("span", {
          class: `${ee}-handler-down-inner`
        }, [i.downIcon()]) : () => g(Xi, {
          class: `${ee}-handler-down-inner`
        }, null)
      });
      const ar = Dr(se) || Dr(fe), lr = Dr(_e);
      if (lr || W) {
        const Ht = K(`${ee}-affix-wrapper`, Er(`${ee}-affix-wrapper`, c.value, W), {
          [`${ee}-affix-wrapper-focused`]: P.value,
          [`${ee}-affix-wrapper-disabled`]: m.value,
          [`${ee}-affix-wrapper-sm`]: O.value === "small",
          [`${ee}-affix-wrapper-lg`]: O.value === "large",
          [`${ee}-affix-wrapper-rtl`]: p.value === "rtl",
          [`${ee}-affix-wrapper-readonly`]: U,
          [`${ee}-affix-wrapper-borderless`]: !j,
          // className will go to addon wrapper
          [`${I}`]: !ar && I
        }, w.value);
        dt = g("div", {
          class: Ht,
          style: Z,
          onClick: T
        }, [lr && g("span", {
          class: `${ee}-prefix`
        }, [_e]), dt, W && g("span", {
          class: `${ee}-suffix`
        }, [H])]);
      }
      if (ar) {
        const Ht = `${ee}-group`, sr = `${Ht}-addon`, cr = se ? g("div", {
          class: sr
        }, [se]) : null, ur = fe ? g("div", {
          class: sr
        }, [fe]) : null, ua = K(`${ee}-wrapper`, Ht, {
          [`${Ht}-rtl`]: p.value === "rtl"
        }, w.value), da = K(`${ee}-group-wrapper`, {
          [`${ee}-group-wrapper-sm`]: O.value === "small",
          [`${ee}-group-wrapper-lg`]: O.value === "large",
          [`${ee}-group-wrapper-rtl`]: p.value === "rtl"
        }, Er(`${u}-group-wrapper`, c.value, W), I, w.value);
        dt = g("div", {
          class: da,
          style: Z
        }, [g("div", {
          class: ua
        }, [cr && g(bi, null, {
          default: () => [g(Bl, null, {
            default: () => [cr]
          })]
        }), dt, ur && g(bi, null, {
          default: () => [g(Bl, null, {
            default: () => [ur]
          })]
        })])]);
      }
      return C(zn(dt, {
        style: Z
      }));
    };
  }
}), ms = f(Rr, {
  install: (e) => (e.component(Rr.name, Rr), e)
}), sa = (e, t) => {
  let {
    attrs: n
  } = t;
  const {
    included: o,
    vertical: r,
    style: i,
    class: a
  } = n;
  let {
    length: l,
    offset: s,
    reverse: c
  } = n;
  l < 0 && (c = !c, l = Math.abs(l), s = 100 - s);
  const u = r ? {
    [c ? "top" : "bottom"]: `${s}%`,
    [c ? "bottom" : "top"]: "auto",
    height: `${l}%`
  } : {
    [c ? "right" : "left"]: `${s}%`,
    [c ? "left" : "right"]: "auto",
    width: `${l}%`
  }, d = f(f({}, i), u);
  return o ? g("div", {
    class: a,
    style: d
  }, null) : null;
};
sa.inheritAttrs = !1;
const AC = (e, t, n, o, r, i) => {
  nt(n ? o > 0 : !0, "Slider", "`Slider[step]` should be a positive number in order to make Slider[dots] work.");
  const a = Object.keys(t).map(parseFloat).sort((l, s) => l - s);
  if (n && o)
    for (let l = r; l <= i; l += o)
      a.indexOf(l) === -1 && a.push(l);
  return a;
}, dd = (e, t) => {
  let {
    attrs: n
  } = t;
  const {
    prefixCls: o,
    vertical: r,
    reverse: i,
    marks: a,
    dots: l,
    step: s,
    included: c,
    lowerBound: u,
    upperBound: d,
    max: p,
    min: h,
    dotStyle: v,
    activeDotStyle: y
  } = n, x = p - h, m = AC(r, a, l, s, h, p).map((C) => {
    const w = `${Math.abs(C - h) / x * 100}%`, O = !c && C === d || c && C <= d && C >= u;
    let $ = r ? f(f({}, v), {
      [i ? "top" : "bottom"]: w
    }) : f(f({}, v), {
      [i ? "right" : "left"]: w
    });
    O && ($ = f(f({}, $), y));
    const P = K({
      [`${o}-dot`]: !0,
      [`${o}-dot-active`]: O,
      [`${o}-dot-reverse`]: i
    });
    return g("span", {
      class: P,
      style: $,
      key: C
    }, null);
  });
  return g("div", {
    class: `${o}-step`
  }, [m]);
};
dd.inheritAttrs = !1;
const fd = (e, t) => {
  let {
    attrs: n,
    slots: o
  } = t;
  const {
    class: r,
    vertical: i,
    reverse: a,
    marks: l,
    included: s,
    upperBound: c,
    lowerBound: u,
    max: d,
    min: p,
    onClickLabel: h
  } = n, v = Object.keys(l), y = o.mark, x = d - p, m = v.map(parseFloat).sort((C, w) => C - w).map((C) => {
    const w = typeof l[C] == "function" ? l[C]() : l[C], O = typeof w == "object" && !Bs(w);
    let $ = O ? w.label : w;
    if (!$ && $ !== 0)
      return null;
    y && ($ = y({
      point: C,
      label: $
    }));
    const P = !s && C === c || s && C <= c && C >= u, b = K({
      [`${r}-text`]: !0,
      [`${r}-text-active`]: P
    }), T = {
      marginBottom: "-50%",
      [a ? "top" : "bottom"]: `${(C - p) / x * 100}%`
    }, N = {
      transform: `translateX(${a ? "50%" : "-50%"})`,
      msTransform: `translateX(${a ? "50%" : "-50%"})`,
      [a ? "right" : "left"]: `${(C - p) / x * 100}%`
    }, E = i ? T : N, R = O ? f(f({}, E), w.style) : E, V = {
      [Ze ? "onTouchstartPassive" : "onTouchstart"]: (B) => h(B, C)
    };
    return g("span", D({
      class: b,
      style: R,
      key: C,
      onMousedown: (B) => h(B, C)
    }, V), [$]);
  });
  return g("div", {
    class: r
  }, [m]);
};
fd.inheritAttrs = !1;
const pd = F({
  compatConfig: {
    MODE: 3
  },
  name: "Handle",
  inheritAttrs: !1,
  props: {
    prefixCls: String,
    vertical: {
      type: Boolean,
      default: void 0
    },
    offset: Number,
    disabled: {
      type: Boolean,
      default: void 0
    },
    min: Number,
    max: Number,
    value: Number,
    tabindex: M.oneOfType([M.number, M.string]),
    reverse: {
      type: Boolean,
      default: void 0
    },
    ariaLabel: String,
    ariaLabelledBy: String,
    ariaValueTextFormatter: Function,
    onMouseenter: {
      type: Function
    },
    onMouseleave: {
      type: Function
    },
    onMousedown: {
      type: Function
    }
  },
  setup(e, t) {
    let {
      attrs: n,
      emit: o,
      expose: r
    } = t;
    const i = z(!1), a = z(), l = () => {
      document.activeElement === a.value && (i.value = !0);
    }, s = (x) => {
      i.value = !1, o("blur", x);
    }, c = () => {
      i.value = !1;
    }, u = () => {
      var x;
      (x = a.value) === null || x === void 0 || x.focus();
    }, d = () => {
      var x;
      (x = a.value) === null || x === void 0 || x.blur();
    }, p = () => {
      i.value = !0, u();
    }, h = (x) => {
      x.preventDefault(), u(), o("mousedown", x);
    };
    r({
      focus: u,
      blur: d,
      clickFocus: p,
      ref: a
    });
    let v = null;
    Ne(() => {
      v = Ve(document, "mouseup", l);
    }), Ie(() => {
      v == null || v.remove();
    });
    const y = _(() => {
      const {
        vertical: x,
        offset: m,
        reverse: C
      } = e;
      return x ? {
        [C ? "top" : "bottom"]: `${m}%`,
        [C ? "bottom" : "top"]: "auto",
        transform: C ? null : "translateY(+50%)"
      } : {
        [C ? "right" : "left"]: `${m}%`,
        [C ? "left" : "right"]: "auto",
        transform: `translateX(${C ? "+" : "-"}50%)`
      };
    });
    return () => {
      const {
        prefixCls: x,
        disabled: m,
        min: C,
        max: w,
        value: O,
        tabindex: $,
        ariaLabel: P,
        ariaLabelledBy: b,
        ariaValueTextFormatter: T,
        onMouseenter: N,
        onMouseleave: E
      } = e, R = K(n.class, {
        [`${x}-handle-click-focused`]: i.value
      }), V = {
        "aria-valuemin": C,
        "aria-valuemax": w,
        "aria-valuenow": O,
        "aria-disabled": !!m
      }, B = [n.style, y.value];
      let X = $ || 0;
      (m || $ === null) && (X = null);
      let S;
      T && (S = T(O));
      const A = f(f(f(f({}, n), {
        role: "slider",
        tabindex: X
      }), V), {
        class: R,
        onBlur: s,
        onKeydown: c,
        onMousedown: h,
        onMouseenter: N,
        onMouseleave: E,
        ref: a,
        style: B
      });
      return g("div", D(D({}, A), {}, {
        "aria-label": P,
        "aria-labelledby": b,
        "aria-valuetext": S
      }), null);
    };
  }
});
function Hr(e, t) {
  try {
    return Object.keys(t).some((n) => e.target === t[n].ref);
  } catch {
    return !1;
  }
}
function hd(e, t) {
  let {
    min: n,
    max: o
  } = t;
  return e < n || e > o;
}
function bs(e) {
  return e.touches.length > 1 || e.type.toLowerCase() === "touchend" && e.touches.length > 0;
}
function ys(e, t) {
  let {
    marks: n,
    step: o,
    min: r,
    max: i
  } = t;
  const a = Object.keys(n).map(parseFloat);
  if (o !== null) {
    const s = Math.pow(10, gd(o)), c = Math.floor((i * s - r * s) / (o * s)), u = Math.min((e - r) / o, c), d = Math.round(u) * o + r;
    a.push(d);
  }
  const l = a.map((s) => Math.abs(e - s));
  return a[l.indexOf(Math.min(...l))];
}
function gd(e) {
  const t = e.toString();
  let n = 0;
  return t.indexOf(".") >= 0 && (n = t.length - t.indexOf(".") - 1), n;
}
function Cs(e, t) {
  let n = 1;
  return window.visualViewport && (n = +(window.visualViewport.width / document.body.getBoundingClientRect().width).toFixed(2)), (e ? t.clientY : t.pageX) / n;
}
function xs(e, t) {
  let n = 1;
  return window.visualViewport && (n = +(window.visualViewport.width / document.body.getBoundingClientRect().width).toFixed(2)), (e ? t.touches[0].clientY : t.touches[0].pageX) / n;
}
function Ss(e, t) {
  const n = t.getBoundingClientRect();
  return e ? n.top + n.height * 0.5 : window.scrollX + n.left + n.width * 0.5;
}
function ca(e, t) {
  let {
    max: n,
    min: o
  } = t;
  return e <= o ? o : e >= n ? n : e;
}
function vd(e, t) {
  const {
    step: n
  } = t, o = isFinite(ys(e, t)) ? ys(e, t) : 0;
  return n === null ? o : parseFloat(o.toFixed(gd(n)));
}
function tn(e) {
  e.stopPropagation(), e.preventDefault();
}
function IC(e, t, n) {
  const o = {
    increase: (a, l) => a + l,
    decrease: (a, l) => a - l
  }, r = o[e](Object.keys(n.marks).indexOf(JSON.stringify(t)), 1), i = Object.keys(n.marks)[r];
  return n.step ? o[e](t, n.step) : Object.keys(n.marks).length && n.marks[i] ? n.marks[i] : t;
}
function md(e, t, n) {
  const o = "increase", r = "decrease";
  let i = o;
  switch (e.keyCode) {
    case k.UP:
      i = t && n ? r : o;
      break;
    case k.RIGHT:
      i = !t && n ? r : o;
      break;
    case k.DOWN:
      i = t && n ? o : r;
      break;
    case k.LEFT:
      i = !t && n ? o : r;
      break;
    case k.END:
      return (a, l) => l.max;
    case k.HOME:
      return (a, l) => l.min;
    case k.PAGE_UP:
      return (a, l) => a + l.step * 2;
    case k.PAGE_DOWN:
      return (a, l) => a - l.step * 2;
    default:
      return;
  }
  return (a, l) => IC(i, a, l);
}
var NC = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
function gt() {
}
function bd(e) {
  const t = {
    id: String,
    min: Number,
    max: Number,
    step: Number,
    marks: M.object,
    included: {
      type: Boolean,
      default: void 0
    },
    prefixCls: String,
    disabled: {
      type: Boolean,
      default: void 0
    },
    handle: Function,
    dots: {
      type: Boolean,
      default: void 0
    },
    vertical: {
      type: Boolean,
      default: void 0
    },
    reverse: {
      type: Boolean,
      default: void 0
    },
    minimumTrackStyle: M.object,
    maximumTrackStyle: M.object,
    handleStyle: M.oneOfType([M.object, M.arrayOf(M.object)]),
    trackStyle: M.oneOfType([M.object, M.arrayOf(M.object)]),
    railStyle: M.object,
    dotStyle: M.object,
    activeDotStyle: M.object,
    autofocus: {
      type: Boolean,
      default: void 0
    },
    draggableTrack: {
      type: Boolean,
      default: void 0
    }
  };
  return F({
    compatConfig: {
      MODE: 3
    },
    name: "CreateSlider",
    mixins: [Qo, e],
    inheritAttrs: !1,
    props: At(t, {
      prefixCls: "rc-slider",
      min: 0,
      max: 100,
      step: 1,
      marks: {},
      included: !0,
      disabled: !1,
      dots: !1,
      vertical: !1,
      reverse: !1,
      trackStyle: [{}],
      handleStyle: [{}],
      railStyle: {},
      dotStyle: {},
      activeDotStyle: {}
    }),
    emits: ["change", "blur", "focus"],
    data() {
      const {
        step: n,
        max: o,
        min: r
      } = this, i = isFinite(o - r) ? (o - r) % n === 0 : !0;
      return nt(n && Math.floor(n) === n ? i : !0, `Slider[max] - Slider[min] (${o - r}) should be a multiple of Slider[step] (${n})`), this.handlesRefs = {}, {};
    },
    mounted() {
      this.$nextTick(() => {
        this.document = this.sliderRef && this.sliderRef.ownerDocument;
        const {
          autofocus: n,
          disabled: o
        } = this;
        n && !o && this.focus();
      });
    },
    beforeUnmount() {
      this.$nextTick(() => {
        this.removeDocumentEvents();
      });
    },
    methods: {
      defaultHandle(n) {
        var {
          index: o,
          directives: r,
          className: i,
          style: a
        } = n, l = NC(n, ["index", "directives", "className", "style"]);
        if (delete l.dragging, l.value === null)
          return null;
        const s = f(f({}, l), {
          class: i,
          style: a,
          key: o
        });
        return g(pd, s, null);
      },
      onDown(n, o) {
        let r = o;
        const {
          draggableTrack: i,
          vertical: a
        } = this.$props, {
          bounds: l
        } = this.$data, s = i && this.positionGetValue ? this.positionGetValue(r) || [] : [], c = Hr(n, this.handlesRefs);
        if (this.dragTrack = i && l.length >= 2 && !c && !s.map((u, d) => {
          const p = d ? !0 : u >= l[d];
          return d === s.length - 1 ? u <= l[d] : p;
        }).some((u) => !u), this.dragTrack)
          this.dragOffset = r, this.startBounds = [...l];
        else {
          if (!c)
            this.dragOffset = 0;
          else {
            const u = Ss(a, n.target);
            this.dragOffset = r - u, r = u;
          }
          this.onStart(r);
        }
      },
      onMouseDown(n) {
        if (n.button !== 0)
          return;
        this.removeDocumentEvents();
        const o = this.$props.vertical, r = Cs(o, n);
        this.onDown(n, r), this.addDocumentMouseEvents();
      },
      onTouchStart(n) {
        if (bs(n)) return;
        const o = this.vertical, r = xs(o, n);
        this.onDown(n, r), this.addDocumentTouchEvents(), tn(n);
      },
      onFocus(n) {
        const {
          vertical: o
        } = this;
        if (Hr(n, this.handlesRefs) && !this.dragTrack) {
          const r = Ss(o, n.target);
          this.dragOffset = 0, this.onStart(r), tn(n), this.$emit("focus", n);
        }
      },
      onBlur(n) {
        this.dragTrack || this.onEnd(), this.$emit("blur", n);
      },
      onMouseUp() {
        this.handlesRefs[this.prevMovedHandleIndex] && this.handlesRefs[this.prevMovedHandleIndex].clickFocus();
      },
      onMouseMove(n) {
        if (!this.sliderRef) {
          this.onEnd();
          return;
        }
        const o = Cs(this.vertical, n);
        this.onMove(n, o - this.dragOffset, this.dragTrack, this.startBounds);
      },
      onTouchMove(n) {
        if (bs(n) || !this.sliderRef) {
          this.onEnd();
          return;
        }
        const o = xs(this.vertical, n);
        this.onMove(n, o - this.dragOffset, this.dragTrack, this.startBounds);
      },
      onKeyDown(n) {
        this.sliderRef && Hr(n, this.handlesRefs) && this.onKeyboard(n);
      },
      onClickMarkLabel(n, o) {
        n.stopPropagation(), this.onChange({
          sValue: o
        }), this.setState({
          sValue: o
        }, () => this.onEnd(!0));
      },
      getSliderStart() {
        const n = this.sliderRef, {
          vertical: o,
          reverse: r
        } = this, i = n.getBoundingClientRect();
        return o ? r ? i.bottom : i.top : window.scrollX + (r ? i.right : i.left);
      },
      getSliderLength() {
        const n = this.sliderRef;
        if (!n)
          return 0;
        const o = n.getBoundingClientRect();
        return this.vertical ? o.height : o.width;
      },
      addDocumentTouchEvents() {
        this.onTouchMoveListener = Ve(this.document, "touchmove", this.onTouchMove), this.onTouchUpListener = Ve(this.document, "touchend", this.onEnd);
      },
      addDocumentMouseEvents() {
        this.onMouseMoveListener = Ve(this.document, "mousemove", this.onMouseMove), this.onMouseUpListener = Ve(this.document, "mouseup", this.onEnd);
      },
      removeDocumentEvents() {
        this.onTouchMoveListener && this.onTouchMoveListener.remove(), this.onTouchUpListener && this.onTouchUpListener.remove(), this.onMouseMoveListener && this.onMouseMoveListener.remove(), this.onMouseUpListener && this.onMouseUpListener.remove();
      },
      focus() {
        var n;
        this.$props.disabled || (n = this.handlesRefs[0]) === null || n === void 0 || n.focus();
      },
      blur() {
        this.$props.disabled || Object.keys(this.handlesRefs).forEach((n) => {
          var o, r;
          (r = (o = this.handlesRefs[n]) === null || o === void 0 ? void 0 : o.blur) === null || r === void 0 || r.call(o);
        });
      },
      calcValue(n) {
        const {
          vertical: o,
          min: r,
          max: i
        } = this, a = Math.abs(Math.max(n, 0) / this.getSliderLength());
        return o ? (1 - a) * (i - r) + r : a * (i - r) + r;
      },
      calcValueByPos(n) {
        const r = (this.reverse ? -1 : 1) * (n - this.getSliderStart());
        return this.trimAlignValue(this.calcValue(r));
      },
      calcOffset(n) {
        const {
          min: o,
          max: r
        } = this, i = (n - o) / (r - o);
        return Math.max(0, i * 100);
      },
      saveSlider(n) {
        this.sliderRef = n;
      },
      saveHandle(n, o) {
        this.handlesRefs[n] = o;
      }
    },
    render() {
      const {
        prefixCls: n,
        marks: o,
        dots: r,
        step: i,
        included: a,
        disabled: l,
        vertical: s,
        reverse: c,
        min: u,
        max: d,
        maximumTrackStyle: p,
        railStyle: h,
        dotStyle: v,
        activeDotStyle: y,
        id: x
      } = this, {
        class: m,
        style: C
      } = this.$attrs, {
        tracks: w,
        handles: O
      } = this.renderSlider(), $ = K(n, m, {
        [`${n}-with-marks`]: Object.keys(o).length,
        [`${n}-disabled`]: l,
        [`${n}-vertical`]: s,
        [`${n}-horizontal`]: !s
      }), P = {
        vertical: s,
        marks: o,
        included: a,
        lowerBound: this.getLowerBound(),
        upperBound: this.getUpperBound(),
        max: d,
        min: u,
        reverse: c,
        class: `${n}-mark`,
        onClickLabel: l ? gt : this.onClickMarkLabel
      }, b = {
        [Ze ? "onTouchstartPassive" : "onTouchstart"]: l ? gt : this.onTouchStart
      };
      return g("div", D(D({
        id: x,
        ref: this.saveSlider,
        tabindex: "-1",
        class: $
      }, b), {}, {
        onMousedown: l ? gt : this.onMouseDown,
        onMouseup: l ? gt : this.onMouseUp,
        onKeydown: l ? gt : this.onKeyDown,
        onFocus: l ? gt : this.onFocus,
        onBlur: l ? gt : this.onBlur,
        style: C
      }), [g("div", {
        class: `${n}-rail`,
        style: f(f({}, p), h)
      }, null), w, g(dd, {
        prefixCls: n,
        vertical: s,
        reverse: c,
        marks: o,
        dots: r,
        step: i,
        included: a,
        lowerBound: this.getLowerBound(),
        upperBound: this.getUpperBound(),
        max: d,
        min: u,
        dotStyle: v,
        activeDotStyle: y
      }, null), O, g(fd, P, {
        mark: this.$slots.mark
      }), Rs(this)]);
    }
  });
}
const DC = F({
  compatConfig: {
    MODE: 3
  },
  name: "Slider",
  mixins: [Qo],
  inheritAttrs: !1,
  props: {
    defaultValue: Number,
    value: Number,
    disabled: {
      type: Boolean,
      default: void 0
    },
    autofocus: {
      type: Boolean,
      default: void 0
    },
    tabindex: M.oneOfType([M.number, M.string]),
    reverse: {
      type: Boolean,
      default: void 0
    },
    min: Number,
    max: Number,
    ariaLabelForHandle: String,
    ariaLabelledByForHandle: String,
    ariaValueTextFormatterForHandle: String,
    startPoint: Number
  },
  emits: ["beforeChange", "afterChange", "change"],
  data() {
    const e = this.defaultValue !== void 0 ? this.defaultValue : this.min, t = this.value !== void 0 ? this.value : e;
    return {
      sValue: this.trimAlignValue(t),
      dragging: !1
    };
  },
  watch: {
    value: {
      handler(e) {
        this.setChangeValue(e);
      },
      deep: !0
    },
    min() {
      const {
        sValue: e
      } = this;
      this.setChangeValue(e);
    },
    max() {
      const {
        sValue: e
      } = this;
      this.setChangeValue(e);
    }
  },
  methods: {
    setChangeValue(e) {
      const t = e !== void 0 ? e : this.sValue, n = this.trimAlignValue(t, this.$props);
      n !== this.sValue && (this.setState({
        sValue: n
      }), hd(t, this.$props) && this.$emit("change", n));
    },
    onChange(e) {
      const t = !$o(this, "value"), n = e.sValue > this.max ? f(f({}, e), {
        sValue: this.max
      }) : e;
      t && this.setState(n);
      const o = n.sValue;
      this.$emit("change", o);
    },
    onStart(e) {
      this.setState({
        dragging: !0
      });
      const {
        sValue: t
      } = this;
      this.$emit("beforeChange", t);
      const n = this.calcValueByPos(e);
      this.startValue = n, this.startPosition = e, n !== t && (this.prevMovedHandleIndex = 0, this.onChange({
        sValue: n
      }));
    },
    onEnd(e) {
      const {
        dragging: t
      } = this;
      this.removeDocumentEvents(), (t || e) && this.$emit("afterChange", this.sValue), this.setState({
        dragging: !1
      });
    },
    onMove(e, t) {
      tn(e);
      const {
        sValue: n
      } = this, o = this.calcValueByPos(t);
      o !== n && this.onChange({
        sValue: o
      });
    },
    onKeyboard(e) {
      const {
        reverse: t,
        vertical: n
      } = this.$props, o = md(e, n, t);
      if (o) {
        tn(e);
        const {
          sValue: r
        } = this, i = o(r, this.$props), a = this.trimAlignValue(i);
        if (a === r) return;
        this.onChange({
          sValue: a
        }), this.$emit("afterChange", a), this.onEnd();
      }
    },
    getLowerBound() {
      const e = this.$props.startPoint || this.$props.min;
      return this.$data.sValue > e ? e : this.$data.sValue;
    },
    getUpperBound() {
      return this.$data.sValue < this.$props.startPoint ? this.$props.startPoint : this.$data.sValue;
    },
    trimAlignValue(e) {
      let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      if (e === null)
        return null;
      const n = f(f({}, this.$props), t), o = ca(e, n);
      return vd(o, n);
    },
    getTrack(e) {
      let {
        prefixCls: t,
        reverse: n,
        vertical: o,
        included: r,
        minimumTrackStyle: i,
        mergedTrackStyle: a,
        length: l,
        offset: s
      } = e;
      return g(sa, {
        class: `${t}-track`,
        vertical: o,
        included: r,
        offset: s,
        reverse: n,
        length: l,
        style: f(f({}, i), a)
      }, null);
    },
    renderSlider() {
      const {
        prefixCls: e,
        vertical: t,
        included: n,
        disabled: o,
        minimumTrackStyle: r,
        trackStyle: i,
        handleStyle: a,
        tabindex: l,
        ariaLabelForHandle: s,
        ariaLabelledByForHandle: c,
        ariaValueTextFormatterForHandle: u,
        min: d,
        max: p,
        startPoint: h,
        reverse: v,
        handle: y,
        defaultHandle: x
      } = this, m = y || x, {
        sValue: C,
        dragging: w
      } = this, O = this.calcOffset(C), $ = m({
        class: `${e}-handle`,
        prefixCls: e,
        vertical: t,
        offset: O,
        value: C,
        dragging: w,
        disabled: o,
        min: d,
        max: p,
        reverse: v,
        index: 0,
        tabindex: l,
        ariaLabel: s,
        ariaLabelledBy: c,
        ariaValueTextFormatter: u,
        style: a[0] || a,
        ref: (T) => this.saveHandle(0, T),
        onFocus: this.onFocus,
        onBlur: this.onBlur
      }), P = h !== void 0 ? this.calcOffset(h) : 0, b = i[0] || i;
      return {
        tracks: this.getTrack({
          prefixCls: e,
          reverse: v,
          vertical: t,
          included: n,
          offset: P,
          minimumTrackStyle: r,
          mergedTrackStyle: b,
          length: O - P
        }),
        handles: $
      };
    }
  }
}), RC = bd(DC), bn = (e) => {
  let {
    value: t,
    handle: n,
    bounds: o,
    props: r
  } = e;
  const {
    allowCross: i,
    pushable: a
  } = r, l = Number(a), s = ca(t, r);
  let c = s;
  return !i && n != null && o !== void 0 && (n > 0 && s <= o[n - 1] + l && (c = o[n - 1] + l), n < o.length - 1 && s >= o[n + 1] - l && (c = o[n + 1] - l)), vd(c, r);
}, HC = {
  defaultValue: M.arrayOf(M.number),
  value: M.arrayOf(M.number),
  count: Number,
  pushable: Xh(M.oneOfType([M.looseBool, M.number])),
  allowCross: {
    type: Boolean,
    default: void 0
  },
  disabled: {
    type: Boolean,
    default: void 0
  },
  reverse: {
    type: Boolean,
    default: void 0
  },
  tabindex: M.arrayOf(M.number),
  prefixCls: String,
  min: Number,
  max: Number,
  autofocus: {
    type: Boolean,
    default: void 0
  },
  ariaLabelGroupForHandles: Array,
  ariaLabelledByGroupForHandles: Array,
  ariaValueTextFormatterGroupForHandles: Array,
  draggableTrack: {
    type: Boolean,
    default: void 0
  }
}, BC = F({
  compatConfig: {
    MODE: 3
  },
  name: "Range",
  mixins: [Qo],
  inheritAttrs: !1,
  props: At(HC, {
    count: 1,
    allowCross: !0,
    pushable: !1,
    tabindex: [],
    draggableTrack: !1,
    ariaLabelGroupForHandles: [],
    ariaLabelledByGroupForHandles: [],
    ariaValueTextFormatterGroupForHandles: []
  }),
  emits: ["beforeChange", "afterChange", "change"],
  displayName: "Range",
  data() {
    const {
      count: e,
      min: t,
      max: n
    } = this, o = Array(...Array(e + 1)).map(() => t), r = $o(this, "defaultValue") ? this.defaultValue : o;
    let {
      value: i
    } = this;
    i === void 0 && (i = r);
    const a = i.map((s, c) => bn({
      value: s,
      handle: c,
      props: this.$props
    }));
    return {
      sHandle: null,
      recent: a[0] === n ? 0 : a.length - 1,
      bounds: a
    };
  },
  watch: {
    value: {
      handler(e) {
        const {
          bounds: t
        } = this;
        this.setChangeValue(e || t);
      },
      deep: !0
    },
    min() {
      const {
        value: e
      } = this;
      this.setChangeValue(e || this.bounds);
    },
    max() {
      const {
        value: e
      } = this;
      this.setChangeValue(e || this.bounds);
    }
  },
  methods: {
    setChangeValue(e) {
      const {
        bounds: t
      } = this;
      let n = e.map((o, r) => bn({
        value: o,
        handle: r,
        bounds: t,
        props: this.$props
      }));
      if (t.length === n.length) {
        if (n.every((o, r) => o === t[r]))
          return null;
      } else
        n = e.map((o, r) => bn({
          value: o,
          handle: r,
          props: this.$props
        }));
      if (this.setState({
        bounds: n
      }), e.some((o) => hd(o, this.$props))) {
        const o = e.map((r) => ca(r, this.$props));
        this.$emit("change", o);
      }
    },
    onChange(e) {
      if (!$o(this, "value"))
        this.setState(e);
      else {
        const r = {};
        ["sHandle", "recent"].forEach((i) => {
          e[i] !== void 0 && (r[i] = e[i]);
        }), Object.keys(r).length && this.setState(r);
      }
      const o = f(f({}, this.$data), e).bounds;
      this.$emit("change", o);
    },
    positionGetValue(e) {
      const t = this.getValue(), n = this.calcValueByPos(e), o = this.getClosestBound(n), r = this.getBoundNeedMoving(n, o), i = t[r];
      if (n === i) return null;
      const a = [...t];
      return a[r] = n, a;
    },
    onStart(e) {
      const {
        bounds: t
      } = this;
      this.$emit("beforeChange", t);
      const n = this.calcValueByPos(e);
      this.startValue = n, this.startPosition = e;
      const o = this.getClosestBound(n);
      this.prevMovedHandleIndex = this.getBoundNeedMoving(n, o), this.setState({
        sHandle: this.prevMovedHandleIndex,
        recent: this.prevMovedHandleIndex
      });
      const r = t[this.prevMovedHandleIndex];
      if (n === r) return;
      const i = [...t];
      i[this.prevMovedHandleIndex] = n, this.onChange({
        bounds: i
      });
    },
    onEnd(e) {
      const {
        sHandle: t
      } = this;
      this.removeDocumentEvents(), t || (this.dragTrack = !1), (t !== null || e) && this.$emit("afterChange", this.bounds), this.setState({
        sHandle: null
      });
    },
    onMove(e, t, n, o) {
      tn(e);
      const {
        $data: r,
        $props: i
      } = this, a = i.max || 100, l = i.min || 0;
      if (n) {
        let p = i.vertical ? -t : t;
        p = i.reverse ? -p : p;
        const h = a - Math.max(...o), v = l - Math.min(...o), y = Math.min(Math.max(p / (this.getSliderLength() / 100), v), h), x = o.map((m) => Math.floor(Math.max(Math.min(m + y, a), l)));
        r.bounds.map((m, C) => m === x[C]).some((m) => !m) && this.onChange({
          bounds: x
        });
        return;
      }
      const {
        bounds: s,
        sHandle: c
      } = this, u = this.calcValueByPos(t), d = s[c];
      u !== d && this.moveTo(u);
    },
    onKeyboard(e) {
      const {
        reverse: t,
        vertical: n
      } = this.$props, o = md(e, n, t);
      if (o) {
        tn(e);
        const {
          bounds: r,
          sHandle: i
        } = this, a = r[i === null ? this.recent : i], l = o(a, this.$props), s = bn({
          value: l,
          handle: i,
          bounds: r,
          props: this.$props
        });
        if (s === a) return;
        this.moveTo(s, !0);
      }
    },
    getClosestBound(e) {
      const {
        bounds: t
      } = this;
      let n = 0;
      for (let o = 1; o < t.length - 1; o += 1)
        e >= t[o] && (n = o);
      return Math.abs(t[n + 1] - e) < Math.abs(t[n] - e) && (n += 1), n;
    },
    getBoundNeedMoving(e, t) {
      const {
        bounds: n,
        recent: o
      } = this;
      let r = t;
      const i = n[t + 1] === n[t];
      return i && n[o] === n[t] && (r = o), i && e !== n[t + 1] && (r = e < n[t + 1] ? t : t + 1), r;
    },
    getLowerBound() {
      return this.bounds[0];
    },
    getUpperBound() {
      const {
        bounds: e
      } = this;
      return e[e.length - 1];
    },
    /**
     * Returns an array of possible slider points, taking into account both
     * `marks` and `step`. The result is cached.
     */
    getPoints() {
      const {
        marks: e,
        step: t,
        min: n,
        max: o
      } = this, r = this.internalPointsCache;
      if (!r || r.marks !== e || r.step !== t) {
        const i = f({}, e);
        if (t !== null)
          for (let l = n; l <= o; l += t)
            i[l] = l;
        const a = Object.keys(i).map(parseFloat);
        a.sort((l, s) => l - s), this.internalPointsCache = {
          marks: e,
          step: t,
          points: a
        };
      }
      return this.internalPointsCache.points;
    },
    moveTo(e, t) {
      const n = [...this.bounds], {
        sHandle: o,
        recent: r
      } = this, i = o === null ? r : o;
      n[i] = e;
      let a = i;
      this.$props.pushable !== !1 ? this.pushSurroundingHandles(n, a) : this.$props.allowCross && (n.sort((l, s) => l - s), a = n.indexOf(e)), this.onChange({
        recent: a,
        sHandle: a,
        bounds: n
      }), t && (this.$emit("afterChange", n), this.setState({}, () => {
        this.handlesRefs[a].focus();
      }), this.onEnd());
    },
    pushSurroundingHandles(e, t) {
      const n = e[t], {
        pushable: o
      } = this, r = Number(o);
      let i = 0;
      if (e[t + 1] - n < r && (i = 1), n - e[t - 1] < r && (i = -1), i === 0)
        return;
      const a = t + i, l = i * (e[a] - n);
      this.pushHandle(e, a, i, r - l) || (e[t] = e[a] - i * r);
    },
    pushHandle(e, t, n, o) {
      const r = e[t];
      let i = e[t];
      for (; n * (i - r) < o; ) {
        if (!this.pushHandleOnePoint(e, t, n))
          return e[t] = r, !1;
        i = e[t];
      }
      return !0;
    },
    pushHandleOnePoint(e, t, n) {
      const o = this.getPoints(), i = o.indexOf(e[t]) + n;
      if (i >= o.length || i < 0)
        return !1;
      const a = t + n, l = o[i], {
        pushable: s
      } = this, c = Number(s), u = n * (e[a] - l);
      return this.pushHandle(e, a, n, c - u) ? (e[t] = l, !0) : !1;
    },
    trimAlignValue(e) {
      const {
        sHandle: t,
        bounds: n
      } = this;
      return bn({
        value: e,
        handle: t,
        bounds: n,
        props: this.$props
      });
    },
    ensureValueNotConflict(e, t, n) {
      let {
        allowCross: o,
        pushable: r
      } = n;
      const i = this.$data || {}, {
        bounds: a
      } = i;
      if (e = e === void 0 ? i.sHandle : e, r = Number(r), !o && e != null && a !== void 0) {
        if (e > 0 && t <= a[e - 1] + r)
          return a[e - 1] + r;
        if (e < a.length - 1 && t >= a[e + 1] - r)
          return a[e + 1] - r;
      }
      return t;
    },
    getTrack(e) {
      let {
        bounds: t,
        prefixCls: n,
        reverse: o,
        vertical: r,
        included: i,
        offsets: a,
        trackStyle: l
      } = e;
      return t.slice(0, -1).map((s, c) => {
        const u = c + 1, d = K({
          [`${n}-track`]: !0,
          [`${n}-track-${u}`]: !0
        });
        return g(sa, {
          class: d,
          vertical: r,
          reverse: o,
          included: i,
          offset: a[u - 1],
          length: a[u] - a[u - 1],
          style: l[c],
          key: u
        }, null);
      });
    },
    renderSlider() {
      const {
        sHandle: e,
        bounds: t,
        prefixCls: n,
        vertical: o,
        included: r,
        disabled: i,
        min: a,
        max: l,
        reverse: s,
        handle: c,
        defaultHandle: u,
        trackStyle: d,
        handleStyle: p,
        tabindex: h,
        ariaLabelGroupForHandles: v,
        ariaLabelledByGroupForHandles: y,
        ariaValueTextFormatterGroupForHandles: x
      } = this, m = c || u, C = t.map(($) => this.calcOffset($)), w = `${n}-handle`, O = t.map(($, P) => {
        let b = h[P] || 0;
        (i || h[P] === null) && (b = null);
        const T = e === P;
        return m({
          class: K({
            [w]: !0,
            [`${w}-${P + 1}`]: !0,
            [`${w}-dragging`]: T
          }),
          prefixCls: n,
          vertical: o,
          dragging: T,
          offset: C[P],
          value: $,
          index: P,
          tabindex: b,
          min: a,
          max: l,
          reverse: s,
          disabled: i,
          style: p[P],
          ref: (N) => this.saveHandle(P, N),
          onFocus: this.onFocus,
          onBlur: this.onBlur,
          ariaLabel: v[P],
          ariaLabelledBy: y[P],
          ariaValueTextFormatter: x[P]
        });
      });
      return {
        tracks: this.getTrack({
          bounds: t,
          prefixCls: n,
          reverse: s,
          vertical: o,
          included: r,
          offsets: C,
          trackStyle: d
        }),
        handles: O
      };
    }
  }
}), jC = bd(BC), kC = F({
  compatConfig: {
    MODE: 3
  },
  name: "SliderTooltip",
  inheritAttrs: !1,
  props: Eu(),
  setup(e, t) {
    let {
      attrs: n,
      slots: o
    } = t;
    const r = ne(null), i = ne(null);
    function a() {
      ce.cancel(i.value), i.value = null;
    }
    function l() {
      i.value = ce(() => {
        var c;
        (c = r.value) === null || c === void 0 || c.forcePopupAlign(), i.value = null;
      });
    }
    const s = () => {
      a(), e.open && l();
    };
    return J([() => e.open, () => e.title], () => {
      s();
    }, {
      flush: "post",
      immediate: !0
    }), Dd(() => {
      s();
    }), Ie(() => {
      a();
    }), () => g(Mu, D(D({
      ref: r
    }, e), n), o);
  }
}), zC = (e) => {
  const {
    componentCls: t,
    controlSize: n,
    dotSize: o,
    marginFull: r,
    marginPart: i,
    colorFillContentHover: a
  } = e;
  return {
    [t]: f(f({}, _t(e)), {
      position: "relative",
      height: n,
      margin: `${i}px ${r}px`,
      padding: 0,
      cursor: "pointer",
      touchAction: "none",
      "&-vertical": {
        margin: `${r}px ${i}px`
      },
      [`${t}-rail`]: {
        position: "absolute",
        backgroundColor: e.colorFillTertiary,
        borderRadius: e.borderRadiusXS,
        transition: `background-color ${e.motionDurationMid}`
      },
      [`${t}-track`]: {
        position: "absolute",
        backgroundColor: e.colorPrimaryBorder,
        borderRadius: e.borderRadiusXS,
        transition: `background-color ${e.motionDurationMid}`
      },
      "&:hover": {
        [`${t}-rail`]: {
          backgroundColor: e.colorFillSecondary
        },
        [`${t}-track`]: {
          backgroundColor: e.colorPrimaryBorderHover
        },
        [`${t}-dot`]: {
          borderColor: a
        },
        [`${t}-handle::after`]: {
          boxShadow: `0 0 0 ${e.handleLineWidth}px ${e.colorPrimaryBorderHover}`
        },
        [`${t}-dot-active`]: {
          borderColor: e.colorPrimary
        }
      },
      [`${t}-handle`]: {
        position: "absolute",
        width: e.handleSize,
        height: e.handleSize,
        outline: "none",
        [`${t}-dragging`]: {
          zIndex: 1
        },
        // 扩大选区
        "&::before": {
          content: '""',
          position: "absolute",
          insetInlineStart: -e.handleLineWidth,
          insetBlockStart: -e.handleLineWidth,
          width: e.handleSize + e.handleLineWidth * 2,
          height: e.handleSize + e.handleLineWidth * 2,
          backgroundColor: "transparent"
        },
        "&::after": {
          content: '""',
          position: "absolute",
          insetBlockStart: 0,
          insetInlineStart: 0,
          width: e.handleSize,
          height: e.handleSize,
          backgroundColor: e.colorBgElevated,
          boxShadow: `0 0 0 ${e.handleLineWidth}px ${e.colorPrimaryBorder}`,
          borderRadius: "50%",
          cursor: "pointer",
          transition: `
            inset-inline-start ${e.motionDurationMid},
            inset-block-start ${e.motionDurationMid},
            width ${e.motionDurationMid},
            height ${e.motionDurationMid},
            box-shadow ${e.motionDurationMid}
          `
        },
        "&:hover, &:active, &:focus": {
          "&::before": {
            insetInlineStart: -((e.handleSizeHover - e.handleSize) / 2 + e.handleLineWidthHover),
            insetBlockStart: -((e.handleSizeHover - e.handleSize) / 2 + e.handleLineWidthHover),
            width: e.handleSizeHover + e.handleLineWidthHover * 2,
            height: e.handleSizeHover + e.handleLineWidthHover * 2
          },
          "&::after": {
            boxShadow: `0 0 0 ${e.handleLineWidthHover}px ${e.colorPrimary}`,
            width: e.handleSizeHover,
            height: e.handleSizeHover,
            insetInlineStart: (e.handleSize - e.handleSizeHover) / 2,
            insetBlockStart: (e.handleSize - e.handleSizeHover) / 2
          }
        }
      },
      [`${t}-mark`]: {
        position: "absolute",
        fontSize: e.fontSize
      },
      [`${t}-mark-text`]: {
        position: "absolute",
        display: "inline-block",
        color: e.colorTextDescription,
        textAlign: "center",
        wordBreak: "keep-all",
        cursor: "pointer",
        userSelect: "none",
        "&-active": {
          color: e.colorText
        }
      },
      [`${t}-step`]: {
        position: "absolute",
        background: "transparent",
        pointerEvents: "none"
      },
      [`${t}-dot`]: {
        position: "absolute",
        width: o,
        height: o,
        backgroundColor: e.colorBgElevated,
        border: `${e.handleLineWidth}px solid ${e.colorBorderSecondary}`,
        borderRadius: "50%",
        cursor: "pointer",
        transition: `border-color ${e.motionDurationSlow}`,
        "&-active": {
          borderColor: e.colorPrimaryBorder
        }
      },
      [`&${t}-disabled`]: {
        cursor: "not-allowed",
        [`${t}-rail`]: {
          backgroundColor: `${e.colorFillSecondary} !important`
        },
        [`${t}-track`]: {
          backgroundColor: `${e.colorTextDisabled} !important`
        },
        [`
          ${t}-dot
        `]: {
          backgroundColor: e.colorBgElevated,
          borderColor: e.colorTextDisabled,
          boxShadow: "none",
          cursor: "not-allowed"
        },
        [`${t}-handle::after`]: {
          backgroundColor: e.colorBgElevated,
          cursor: "not-allowed",
          width: e.handleSize,
          height: e.handleSize,
          boxShadow: `0 0 0 ${e.handleLineWidth}px ${new ae(e.colorTextDisabled).onBackground(e.colorBgContainer).toHexString()}`,
          insetInlineStart: 0,
          insetBlockStart: 0
        },
        [`
          ${t}-mark-text,
          ${t}-dot
        `]: {
          cursor: "not-allowed !important"
        }
      }
    })
  };
}, yd = (e, t) => {
  const {
    componentCls: n,
    railSize: o,
    handleSize: r,
    dotSize: i
  } = e, a = t ? "paddingBlock" : "paddingInline", l = t ? "width" : "height", s = t ? "height" : "width", c = t ? "insetBlockStart" : "insetInlineStart", u = t ? "top" : "insetInlineStart";
  return {
    [a]: o,
    [s]: o * 3,
    [`${n}-rail`]: {
      [l]: "100%",
      [s]: o
    },
    [`${n}-track`]: {
      [s]: o
    },
    [`${n}-handle`]: {
      [c]: (o * 3 - r) / 2
    },
    [`${n}-mark`]: {
      // Reset all
      insetInlineStart: 0,
      top: 0,
      [u]: r,
      [l]: "100%"
    },
    [`${n}-step`]: {
      // Reset all
      insetInlineStart: 0,
      top: 0,
      [u]: o,
      [l]: "100%",
      [s]: o
    },
    [`${n}-dot`]: {
      position: "absolute",
      [c]: (o - i) / 2
    }
  };
}, LC = (e) => {
  const {
    componentCls: t,
    marginPartWithMark: n
  } = e;
  return {
    [`${t}-horizontal`]: f(f({}, yd(e, !0)), {
      [`&${t}-with-marks`]: {
        marginBottom: n
      }
    })
  };
}, FC = (e) => {
  const {
    componentCls: t
  } = e;
  return {
    [`${t}-vertical`]: f(f({}, yd(e, !1)), {
      height: "100%"
    })
  };
}, VC = Be("Slider", (e) => {
  const t = ve(e, {
    marginPart: (e.controlHeight - e.controlSize) / 2,
    marginFull: e.controlSize / 2,
    marginPartWithMark: e.controlHeightLG - e.controlSize
  });
  return [zC(t), LC(t), FC(t)];
}, (e) => {
  const n = e.controlHeightLG / 4, o = e.controlHeightSM / 2, r = e.lineWidth + 1, i = e.lineWidth + 1 * 3;
  return {
    controlSize: n,
    railSize: 4,
    handleSize: n,
    handleSizeHover: o,
    dotSize: 8,
    handleLineWidth: r,
    handleLineWidthHover: i
  };
});
var ws = function(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
    t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const WC = (e) => typeof e == "number" ? e.toString() : "", UC = () => ({
  id: String,
  prefixCls: String,
  tooltipPrefixCls: String,
  range: Oe([Boolean, Object]),
  reverse: re(),
  min: Number,
  max: Number,
  step: Oe([Object, Number]),
  marks: te(),
  dots: re(),
  value: Oe([Array, Number]),
  defaultValue: Oe([Array, Number]),
  included: re(),
  disabled: re(),
  vertical: re(),
  tipFormatter: Oe([Function, Object], () => WC),
  tooltipOpen: re(),
  /** @deprecated `tooltipVisible` is deprecated. Please use `tooltipOpen` instead. */
  tooltipVisible: re(),
  tooltipPlacement: Gt(),
  getTooltipPopupContainer: he(),
  autofocus: re(),
  handleStyle: Oe([Array, Object]),
  trackStyle: Oe([Array, Object]),
  onChange: he(),
  onAfterChange: he(),
  onFocus: he(),
  onBlur: he(),
  "onUpdate:value": he()
}), GC = F({
  compatConfig: {
    MODE: 3
  },
  name: "ASlider",
  inheritAttrs: !1,
  props: UC(),
  // emits: ['update:value', 'change', 'afterChange', 'blur'],
  slots: Object,
  setup(e, t) {
    let {
      attrs: n,
      slots: o,
      emit: r,
      expose: i
    } = t;
    process.env.NODE_ENV !== "production" && [["tooltipVisible", "tooltipOpen"]].forEach((b) => {
      let [T, N] = b;
      jn(e.tooltipVisible === void 0, "Slider", `\`${T}\` is deprecated, please use \`${N}\` instead.`);
    });
    const {
      prefixCls: a,
      rootPrefixCls: l,
      direction: s,
      getPopupContainer: c,
      configProvider: u
    } = Se("slider", e), [d, p] = VC(a), h = yu(), v = ne(), y = ne({}), x = (b, T) => {
      y.value[b] = T;
    }, m = _(() => e.tooltipPlacement ? e.tooltipPlacement : e.vertical ? s.value === "rtl" ? "left" : "right" : "top"), C = () => {
      var b;
      (b = v.value) === null || b === void 0 || b.focus();
    }, w = () => {
      var b;
      (b = v.value) === null || b === void 0 || b.blur();
    }, O = (b) => {
      r("update:value", b), r("change", b), h.onFieldChange();
    }, $ = (b) => {
      r("blur", b);
    };
    i({
      focus: C,
      blur: w
    });
    const P = (b) => {
      var {
        tooltipPrefixCls: T
      } = b, N = b.info, {
        value: E,
        dragging: R,
        index: V
      } = N, B = ws(N, ["value", "dragging", "index"]);
      const {
        tipFormatter: X,
        tooltipOpen: S = e.tooltipVisible,
        getTooltipPopupContainer: A
      } = e, W = X ? y.value[V] || R : !1, Q = S || S === void 0 && W;
      return g(kC, {
        prefixCls: T,
        title: X ? X(E) : "",
        open: Q,
        placement: m.value,
        transitionName: `${l.value}-zoom-down`,
        key: V,
        overlayClassName: `${a.value}-tooltip`,
        getPopupContainer: A || (c == null ? void 0 : c.value)
      }, {
        default: () => [g(pd, D(D({}, B), {}, {
          value: E,
          onMouseenter: () => x(V, !0),
          onMouseleave: () => x(V, !1)
        }), null)]
      });
    };
    return () => {
      const {
        tooltipPrefixCls: b,
        range: T,
        id: N = h.id.value
      } = e, E = ws(e, ["tooltipPrefixCls", "range", "id"]), R = u.getPrefixCls("tooltip", b), V = K(n.class, {
        [`${a.value}-rtl`]: s.value === "rtl"
      }, p.value);
      s.value === "rtl" && !E.vertical && (E.reverse = !E.reverse);
      let B;
      return typeof T == "object" && (B = T.draggableTrack), d(T ? g(jC, D(D(D({}, n), E), {}, {
        step: E.step,
        draggableTrack: B,
        class: V,
        ref: v,
        handle: (X) => P({
          tooltipPrefixCls: R,
          prefixCls: a.value,
          info: X
        }),
        prefixCls: a.value,
        onChange: O,
        onBlur: $
      }), {
        mark: o.mark
      }) : g(RC, D(D(D({}, n), E), {}, {
        id: N,
        step: E.step,
        class: V,
        ref: v,
        handle: (X) => P({
          tooltipPrefixCls: R,
          prefixCls: a.value,
          info: X
        }),
        prefixCls: a.value,
        onChange: O,
        onBlur: $
      }), {
        mark: o.mark
      }));
    };
  }
}), XC = It(GC), KC = "";
function un(e, t) {
  t === void 0 && (t = {});
  var n = t.insertAt;
  if (!(!e || typeof document > "u")) {
    var o = document.head || document.getElementsByTagName("head")[0], r = document.createElement("style");
    r.type = "text/css", n === "top" && o.firstChild ? o.insertBefore(r, o.firstChild) : o.appendChild(r), r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e));
  }
}
const dn = function(e, t) {
  const { componentPrefix: n = KC } = t || {};
  e.component(`${n}${this.name}`, this);
}, Br = {};
var Qn = {
  name: "Checkboard",
  props: {
    size: {
      type: [Number, String],
      default: 8
    },
    white: {
      type: String,
      default: "#fff"
    },
    grey: {
      type: String,
      default: "#e6e6e6"
    }
  },
  computed: {
    bgStyle() {
      return {
        "background-image": `url(${qC(this.white, this.grey, this.size)})`
      };
    }
  }
};
function YC(e, t, n) {
  if (typeof document > "u")
    return null;
  const o = document.createElement("canvas");
  o.width = o.height = n * 2;
  const r = o.getContext("2d");
  return r ? (r.fillStyle = e, r.fillRect(0, 0, o.width, o.height), r.fillStyle = t, r.fillRect(0, 0, n, n), r.translate(n, n), r.fillRect(0, 0, n, n), o.toDataURL()) : null;
}
function qC(e, t, n) {
  const o = `${e},${t},${n}`;
  if (Br[o])
    return Br[o];
  const r = YC(e, t, n);
  return Br[o] = r, r;
}
function QC(e, t, n, o, r, i) {
  return ye(), Ce(
    "div",
    {
      class: "vc-checkerboard",
      style: et(i.bgStyle)
    },
    null,
    4
    /* STYLE */
  );
}
var ZC = ".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}";
un(ZC);
Qn.render = QC;
Qn.__file = "src/components/checkboard/checkboard.vue";
Qn.install = dn;
var tr = {
  name: "Alpha",
  components: {
    Checkboard: Qn
  },
  props: {
    value: Object,
    onChange: Function
  },
  computed: {
    colors() {
      return this.value;
    },
    gradientColor() {
      const { rgba: e } = this.colors, t = [e.r, e.g, e.b].join(",");
      return `linear-gradient(to right, rgba(${t}, 0) 0%, rgba(${t}, 1) 100%)`;
    }
  },
  methods: {
    handleChange(e, t) {
      !t && e.preventDefault();
      const { container: n } = this.$refs;
      if (!n)
        return;
      const o = n.clientWidth, r = n.getBoundingClientRect().left + window.pageXOffset, a = (e.pageX || (e.touches ? e.touches[0].pageX : 0)) - r;
      let l;
      a < 0 ? l = 0 : a > o ? l = 1 : l = Math.round(a * 100 / o) / 100, this.colors.a !== l && this.$emit("change", {
        h: this.colors.hsl.h,
        s: this.colors.hsl.s,
        l: this.colors.hsl.l,
        a: l,
        source: "rgba"
      });
    },
    handleMouseDown(e) {
      this.handleChange(e, !0), window.addEventListener("mousemove", this.handleChange), window.addEventListener("mouseup", this.handleMouseUp);
    },
    handleMouseUp() {
      this.unbindEventListeners();
    },
    unbindEventListeners() {
      window.removeEventListener("mousemove", this.handleChange), window.removeEventListener("mouseup", this.handleMouseUp);
    }
  }
};
const JC = { class: "vc-alpha" }, ex = { class: "vc-alpha-checkboard-wrap" }, tx = /* @__PURE__ */ q(
  "div",
  { class: "vc-alpha-picker" },
  null,
  -1
  /* HOISTED */
), nx = [
  tx
];
function ox(e, t, n, o, r, i) {
  const a = Bt("Checkboard");
  return ye(), Ce("div", JC, [
    q("div", ex, [
      g(a)
    ]),
    q(
      "div",
      {
        class: "vc-alpha-gradient",
        style: et({ background: i.gradientColor })
      },
      null,
      4
      /* STYLE */
    ),
    q(
      "div",
      {
        ref: "container",
        class: "vc-alpha-container",
        onMousedown: t[0] || (t[0] = (...l) => i.handleMouseDown && i.handleMouseDown(...l)),
        onTouchmove: t[1] || (t[1] = (...l) => i.handleChange && i.handleChange(...l)),
        onTouchstart: t[2] || (t[2] = (...l) => i.handleChange && i.handleChange(...l))
      },
      [
        q(
          "div",
          {
            class: "vc-alpha-pointer",
            style: et({ left: `${i.colors.a * 100}%` })
          },
          nx,
          4
          /* STYLE */
        )
      ],
      544
      /* HYDRATE_EVENTS, NEED_PATCH */
    )
  ]);
}
var rx = ".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}";
un(rx);
tr.render = ox;
tr.__file = "src/components/alpha/alpha.vue";
tr.install = dn;
function it(...e) {
  return new ae(...e);
}
function jr(e, t) {
  const n = e && e.a;
  let o;
  e && e.hsl ? o = it(e.hsl) : e && e.hex && e.hex.length > 0 ? o = it(e.hex) : e && e.hsv ? o = it(e.hsv) : e && e.rgba ? o = it(e.rgba) : e && e.rgb ? o = it(e.rgb) : o = it(e), o && (o._a === void 0 || o._a === null) && o.setAlpha(n || o.getAlpha());
  const r = o.toHsl(), i = o.toHsv();
  return r.s === 0 && (i.h = r.h = e.h || e.hsl && e.hsl.h || t || 0), i.v < 0.0164 && (i.h = e.h || e.hsv && e.hsv.h || 0, i.s = e.s || e.hsv && e.hsv.s || 0), r.l < 0.01 && (r.h = e.h || e.hsl && e.hsl.h || 0, r.s = e.s || e.hsl && e.hsl.s || 0), {
    hsl: r,
    hex: o.toHexString().toUpperCase(),
    hex8: o.toHex8String().toUpperCase(),
    rgba: o.toRgb(),
    hsv: i,
    oldHue: e.h || t || r.h,
    source: e.source,
    a: o.getAlpha()
  };
}
var ix = {
  model: {
    prop: "modelValue",
    event: "update:modelValue"
  },
  props: ["modelValue"],
  data() {
    return {
      val: jr(this.modelValue)
    };
  },
  computed: {
    colors: {
      get() {
        return this.val;
      },
      set(e) {
        this.val = e, this.$emit("update:modelValue", e);
      }
    }
  },
  watch: {
    modelValue(e) {
      this.val = jr(e);
    }
  },
  methods: {
    colorChange(e, t) {
      this.oldHue = this.colors.hsl.h, this.colors = jr(e, t || this.oldHue);
    },
    isValidHex(e) {
      return it(e).isValid;
    },
    simpleCheckForValidColor(e) {
      const t = ["r", "g", "b", "a", "h", "s", "l", "v"];
      let n = 0, o = 0;
      for (let r = 0; r < t.length; r++) {
        const i = t[r];
        e[i] && (n++, isNaN(e[i]) || o++);
      }
      if (n === o)
        return e;
    },
    paletteUpperCase(e) {
      return e.map((t) => t.toUpperCase());
    },
    isTransparent(e) {
      return it(e).getAlpha() === 0;
    }
  }
}, nr = {
  name: "EditableInput",
  props: {
    label: String,
    labelText: String,
    desc: String,
    value: [String, Number],
    max: Number,
    min: Number,
    arrowOffset: {
      type: Number,
      default: 1
    }
  },
  computed: {
    val: {
      get() {
        return this.value;
      },
      set(e) {
        if (this.max !== void 0 && +e > this.max)
          this.$refs.input.value = this.max;
        else
          return e;
      }
    },
    labelId() {
      return `input__label__${this.label}__${Math.random().toString().slice(2, 5)}`;
    },
    labelSpanText() {
      return this.labelText || this.label;
    }
  },
  methods: {
    update(e) {
      this.handleChange(e.target.value);
    },
    handleChange(e) {
      const t = {};
      t[this.label] = e, t.hex === void 0 && t["#"] === void 0 ? this.$emit("change", t) : e.length > 5 && this.$emit("change", t);
    },
    // **** unused
    // handleBlur (e) {
    //   console.log(e)
    // },
    handleKeyDown(e) {
      let { val: t } = this;
      const n = Number(t);
      if (n) {
        const o = this.arrowOffset || 1;
        e.keyCode === 38 && (t = n + o, this.handleChange(t), e.preventDefault()), e.keyCode === 40 && (t = n - o, this.handleChange(t), e.preventDefault());
      }
    }
    // **** unused
    // handleDrag (e) {
    //   console.log(e)
    // },
    // handleMouseDown (e) {
    //   console.log(e)
    // }
  }
};
const ax = { class: "vc-editable-input" }, lx = ["aria-labelledby"], sx = ["id", "for"], cx = { class: "vc-input__desc" };
function ux(e, t, n, o, r, i) {
  return ye(), Ce("div", ax, [
    _n(q("input", {
      ref: "input",
      "onUpdate:modelValue": t[0] || (t[0] = (a) => i.val = a),
      "aria-labelledby": i.labelId,
      class: "vc-input__input",
      onKeydown: t[1] || (t[1] = (...a) => i.handleKeyDown && i.handleKeyDown(...a)),
      onInput: t[2] || (t[2] = (...a) => i.update && i.update(...a))
    }, null, 40, lx), [
      [Rd, i.val]
    ]),
    q("span", {
      id: i.labelId,
      for: n.label,
      class: "vc-input__label"
    }, Lr(i.labelSpanText), 9, sx),
    q(
      "span",
      cx,
      Lr(n.desc),
      1
      /* TEXT */
    )
  ]);
}
var dx = ".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}";
un(dx);
nr.render = ux;
nr.__file = "src/components/editable-input/editable-input.vue";
nr.install = dn;
function kr(e, t, n) {
  return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
var or = {
  name: "Saturation",
  props: {
    value: Object
  },
  computed: {
    colors() {
      return this.value;
    },
    bgColor() {
      return `hsl(${this.colors.hsv.h}, 100%, 50%)`;
    },
    pointerTop() {
      return `${-(this.colors.hsv.v * 100) + 1 + 100}%`;
    },
    pointerLeft() {
      return `${this.colors.hsv.s * 100}%`;
    }
  },
  methods: {
    handleChange(e, t) {
      !t && e.preventDefault();
      const { container: n } = this.$refs;
      if (!n)
        return;
      const o = n.clientWidth, r = n.clientHeight, i = n.getBoundingClientRect().left + window.pageXOffset, a = n.getBoundingClientRect().top + window.pageYOffset, l = e.pageX || (e.touches ? e.touches[0].pageX : 0), s = e.pageY || (e.touches ? e.touches[0].pageY : 0), c = kr(l - i, 0, o), u = kr(s - a, 0, r), d = c / o, p = kr(-(u / r) + 1, 0, 1);
      this.onChange({
        h: this.colors.hsv.h,
        s: d,
        v: p,
        a: this.colors.hsv.a,
        source: "hsva"
      });
    },
    onChange(e) {
      this.$emit("change", e);
    },
    handleMouseDown(e) {
      window.addEventListener("mousemove", this.handleChange), window.addEventListener("mouseup", this.handleChange), window.addEventListener("mouseup", this.handleMouseUp);
    },
    handleMouseUp(e) {
      this.unbindEventListeners();
    },
    unbindEventListeners() {
      window.removeEventListener("mousemove", this.handleChange), window.removeEventListener("mouseup", this.handleChange), window.removeEventListener("mouseup", this.handleMouseUp);
    }
  }
};
const fx = /* @__PURE__ */ q(
  "div",
  { class: "vc-saturation--white" },
  null,
  -1
  /* HOISTED */
), px = /* @__PURE__ */ q(
  "div",
  { class: "vc-saturation--black" },
  null,
  -1
  /* HOISTED */
), hx = /* @__PURE__ */ q(
  "div",
  { class: "vc-saturation-circle" },
  null,
  -1
  /* HOISTED */
), gx = [
  hx
];
function vx(e, t, n, o, r, i) {
  return ye(), Ce(
    "div",
    {
      ref: "container",
      class: "vc-saturation",
      style: et({ background: i.bgColor }),
      onMousedown: t[0] || (t[0] = (...a) => i.handleMouseDown && i.handleMouseDown(...a)),
      onTouchmove: t[1] || (t[1] = (...a) => i.handleChange && i.handleChange(...a)),
      onTouchstart: t[2] || (t[2] = (...a) => i.handleChange && i.handleChange(...a))
    },
    [
      fx,
      px,
      q(
        "div",
        {
          class: "vc-saturation-pointer",
          style: et({ top: i.pointerTop, left: i.pointerLeft })
        },
        gx,
        4
        /* STYLE */
      )
    ],
    36
    /* STYLE, HYDRATE_EVENTS */
  );
}
var mx = ".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}";
un(mx);
or.render = vx;
or.__file = "src/components/saturation/saturation.vue";
or.install = dn;
var rr = {
  name: "Hue",
  props: {
    value: Object,
    direction: {
      type: String,
      // [horizontal | vertical]
      default: "horizontal"
    }
  },
  data() {
    return {
      oldHue: 0,
      pullDirection: ""
    };
  },
  computed: {
    colors() {
      return this.value;
    },
    directionClass() {
      return {
        "vc-hue--horizontal": this.direction === "horizontal",
        "vc-hue--vertical": this.direction === "vertical"
      };
    },
    pointerTop() {
      return this.direction === "vertical" ? this.colors.hsl.h === 0 && this.pullDirection === "right" ? 0 : `${-(this.colors.hsl.h * 100 / 360) + 100}%` : 0;
    },
    pointerLeft() {
      return this.direction === "vertical" ? 0 : this.colors.hsl.h === 0 && this.pullDirection === "right" ? "100%" : `${this.colors.hsl.h * 100 / 360}%`;
    }
  },
  watch: {
    value: {
      handler(e, t) {
        const { h: n } = e.hsl;
        n !== 0 && n - this.oldHue > 0 && (this.pullDirection = "right"), n !== 0 && n - this.oldHue < 0 && (this.pullDirection = "left"), this.oldHue = n;
      },
      deep: !0,
      immediate: !0
    }
  },
  methods: {
    handleChange(e, t) {
      !t && e.preventDefault();
      const { container: n } = this.$refs;
      if (!n)
        return;
      const o = n.clientWidth, r = n.clientHeight, i = n.getBoundingClientRect().left + window.pageXOffset, a = n.getBoundingClientRect().top + window.pageYOffset, l = e.pageX || (e.touches ? e.touches[0].pageX : 0), s = e.pageY || (e.touches ? e.touches[0].pageY : 0), c = l - i, u = s - a;
      let d, p;
      this.direction === "vertical" ? (u < 0 ? d = 360 : u > r ? d = 0 : (p = -(u * 100 / r) + 100, d = 360 * p / 100), this.colors.hsl.h !== d && this.$emit("change", {
        h: d,
        s: this.colors.hsl.s,
        l: this.colors.hsl.l,
        a: this.colors.hsl.a,
        source: "hsl"
      })) : (c < 0 ? d = 0 : c > o ? d = 360 : (p = c * 100 / o, d = 360 * p / 100), this.colors.hsl.h !== d && this.$emit("change", {
        h: d,
        s: this.colors.hsl.s,
        l: this.colors.hsl.l,
        a: this.colors.hsl.a,
        source: "hsl"
      }));
    },
    handleMouseDown(e) {
      this.handleChange(e, !0), window.addEventListener("mousemove", this.handleChange), window.addEventListener("mouseup", this.handleChange), window.addEventListener("mouseup", this.handleMouseUp);
    },
    handleMouseUp(e) {
      this.unbindEventListeners();
    },
    unbindEventListeners() {
      window.removeEventListener("mousemove", this.handleChange), window.removeEventListener("mouseup", this.handleChange), window.removeEventListener("mouseup", this.handleMouseUp);
    }
  }
};
const bx = ["aria-valuenow"], yx = /* @__PURE__ */ q(
  "div",
  { class: "vc-hue-picker" },
  null,
  -1
  /* HOISTED */
), Cx = [
  yx
];
function xx(e, t, n, o, r, i) {
  return ye(), Ce(
    "div",
    {
      class: _s(["vc-hue", [i.directionClass]])
    },
    [
      q("div", {
        ref: "container",
        class: "vc-hue-container",
        role: "slider",
        "aria-valuenow": i.colors.hsl.h,
        "aria-valuemin": "0",
        "aria-valuemax": "360",
        onMousedown: t[0] || (t[0] = (...a) => i.handleMouseDown && i.handleMouseDown(...a)),
        onTouchmove: t[1] || (t[1] = (...a) => i.handleChange && i.handleChange(...a)),
        onTouchstart: t[2] || (t[2] = (...a) => i.handleChange && i.handleChange(...a))
      }, [
        q(
          "div",
          {
            class: "vc-hue-pointer",
            style: et({ top: i.pointerTop, left: i.pointerLeft }),
            role: "presentation"
          },
          Cx,
          4
          /* STYLE */
        )
      ], 40, bx)
    ],
    2
    /* CLASS */
  );
}
var Sx = ".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}";
un(Sx);
rr.render = xx;
rr.__file = "src/components/hue/hue.vue";
rr.install = dn;
const wx = [
  "#D0021B",
  "#F5A623",
  "#F8E71C",
  "#8B572A",
  "#7ED321",
  "#417505",
  "#BD10E0",
  "#9013FE",
  "#4A90E2",
  "#50E3C2",
  "#B8E986",
  "#000000",
  "#4A4A4A",
  "#9B9B9B",
  "#FFFFFF",
  "rgba(0,0,0,0)"
];
var ir = {
  name: "Sketch",
  components: {
    Saturation: or,
    Hue: rr,
    Alpha: tr,
    EdIn: nr,
    Checkboard: Qn
  },
  mixins: [ix],
  props: {
    presetColors: {
      type: Array,
      default() {
        return wx;
      }
    },
    disableAlpha: {
      type: Boolean,
      default: !1
    },
    disableFields: {
      type: Boolean,
      default: !1
    }
  },
  computed: {
    hex() {
      let e;
      return this.colors.a < 1 ? e = this.colors.hex8 : e = this.colors.hex, e.replace("#", "");
    },
    activeColor() {
      const { rgba: e } = this.colors;
      return `rgba(${[e.r, e.g, e.b, e.a].join(",")})`;
    }
  },
  methods: {
    handlePreset(e) {
      this.colorChange(e);
    },
    childChange(e) {
      this.colorChange(e);
    },
    inputChange(e) {
      e && (e.hex ? this.isValidHex(e.hex) && this.colorChange({
        hex: e.hex,
        source: "hex"
      }) : (e.r || e.g || e.b || e.a) && this.colorChange({
        r: e.r || this.colors.rgba.r,
        g: e.g || this.colors.rgba.g,
        b: e.b || this.colors.rgba.b,
        a: e.a || this.colors.rgba.a,
        source: "rgba"
      }));
    }
  }
};
const $x = { class: "vc-sketch-saturation-wrap" }, Ox = { class: "vc-sketch-controls" }, Px = { class: "vc-sketch-sliders" }, _x = { class: "vc-sketch-hue-wrap" }, Tx = {
  key: 0,
  class: "vc-sketch-alpha-wrap"
}, Ex = { class: "vc-sketch-color-wrap" }, Mx = ["aria-label"], Ax = {
  key: 0,
  class: "vc-sketch-field"
}, Ix = { class: "vc-sketch-field--double" }, Nx = { class: "vc-sketch-field--single" }, Dx = { class: "vc-sketch-field--single" }, Rx = { class: "vc-sketch-field--single" }, Hx = {
  key: 0,
  class: "vc-sketch-field--single"
}, Bx = {
  class: "vc-sketch-presets",
  role: "group",
  "aria-label": "A color preset, pick one to set as current color"
}, jx = ["aria-label", "onClick"], kx = ["aria-label", "onClick"];
function zx(e, t, n, o, r, i) {
  const a = Bt("Saturation"), l = Bt("Hue"), s = Bt("Alpha"), c = Bt("Checkboard"), u = Bt("EdIn");
  return ye(), Ce(
    "div",
    {
      role: "application",
      "aria-label": "Sketch color picker",
      class: _s(["vc-sketch", [n.disableAlpha ? "vc-sketch__disable-alpha" : ""]])
    },
    [
      q("div", $x, [
        g(a, {
          value: e.colors,
          onChange: i.childChange
        }, null, 8, ["value", "onChange"])
      ]),
      q("div", Ox, [
        q("div", Px, [
          q("div", _x, [
            g(l, {
              value: e.colors,
              onChange: i.childChange
            }, null, 8, ["value", "onChange"])
          ]),
          n.disableAlpha ? Zn("v-if", !0) : (ye(), Ce("div", Tx, [
            g(s, {
              value: e.colors,
              onChange: i.childChange
            }, null, 8, ["value", "onChange"])
          ]))
        ]),
        q("div", Ex, [
          q("div", {
            "aria-label": `Current color is ${i.activeColor}`,
            class: "vc-sketch-active-color",
            style: et({ background: i.activeColor })
          }, null, 12, Mx),
          g(c)
        ])
      ]),
      n.disableFields ? Zn("v-if", !0) : (ye(), Ce("div", Ax, [
        Zn(" rgba "),
        q("div", Ix, [
          g(u, {
            label: "hex",
            value: i.hex,
            onChange: i.inputChange
          }, null, 8, ["value", "onChange"])
        ]),
        q("div", Nx, [
          g(u, {
            label: "r",
            value: e.colors.rgba.r,
            onChange: i.inputChange
          }, null, 8, ["value", "onChange"])
        ]),
        q("div", Dx, [
          g(u, {
            label: "g",
            value: e.colors.rgba.g,
            onChange: i.inputChange
          }, null, 8, ["value", "onChange"])
        ]),
        q("div", Rx, [
          g(u, {
            label: "b",
            value: e.colors.rgba.b,
            onChange: i.inputChange
          }, null, 8, ["value", "onChange"])
        ]),
        n.disableAlpha ? Zn("v-if", !0) : (ye(), Ce("div", Hx, [
          g(u, {
            label: "a",
            value: e.colors.a,
            "arrow-offset": 0.01,
            max: 1,
            onChange: i.inputChange
          }, null, 8, ["value", "arrow-offset", "onChange"])
        ]))
      ])),
      q("div", Bx, [
        (ye(!0), Ce(
          Ue,
          null,
          Hd(n.presetColors, (d) => (ye(), Ce(
            Ue,
            null,
            [
              e.isTransparent(d) ? (ye(), Ce("div", {
                key: d,
                "aria-label": `Color:${d}`,
                class: "vc-sketch-presets-color",
                onClick: (p) => i.handlePreset(d)
              }, [
                g(c)
              ], 8, kx)) : (ye(), Ce("div", {
                key: `!${d}`,
                class: "vc-sketch-presets-color",
                "aria-label": `Color:${d}`,
                style: et({ background: d }),
                onClick: (p) => i.handlePreset(d)
              }, null, 12, jx))
            ],
            64
            /* STABLE_FRAGMENT */
          ))),
          256
          /* UNKEYED_FRAGMENT */
        ))
      ])
    ],
    2
    /* CLASS */
  );
}
var Lx = ".vc-sketch{background:#fff;border-radius:4px;box-shadow:0 0 0 1px rgba(0,0,0,.15),0 8px 16px rgba(0,0,0,.15);box-sizing:initial;padding:10px 10px 0;position:relative;width:200px}.vc-sketch-saturation-wrap{overflow:hidden;padding-bottom:75%;position:relative;width:100%}.vc-sketch-controls{display:flex}.vc-sketch-sliders{flex:1;padding:4px 0}.vc-sketch-sliders .vc-alpha-gradient,.vc-sketch-sliders .vc-hue{border-radius:2px}.vc-sketch-alpha-wrap,.vc-sketch-hue-wrap{height:10px;position:relative}.vc-sketch-alpha-wrap{margin-top:4px;overflow:hidden}.vc-sketch-color-wrap{border-radius:3px;height:24px;margin-left:4px;margin-top:4px;position:relative;width:24px}.vc-sketch-active-color{border-radius:2px;bottom:0;box-shadow:inset 0 0 0 1px rgba(0,0,0,.15),inset 0 0 4px rgba(0,0,0,.25);left:0;position:absolute;right:0;top:0;z-index:2}.vc-sketch-color-wrap .vc-checkerboard{background-size:auto}.vc-sketch-field{display:flex;padding-top:4px}.vc-sketch-field .vc-input__input{border:none;box-shadow:inset 0 0 0 1px #ccc;font-size:10px;padding:4px 0 3px 10%;width:90%}.vc-sketch-field .vc-input__label{color:#222;display:block;font-size:11px;padding-bottom:4px;padding-top:3px;text-align:center;text-transform:capitalize}.vc-sketch-field--single{flex:1;padding-left:6px}.vc-sketch-field--double{flex:2}.vc-sketch-presets{border-top:1px solid #eee;margin-left:-10px;margin-right:-10px;padding-left:10px;padding-top:10px}.vc-sketch-presets-color{cursor:pointer;display:inline-block;height:16px;margin:0 10px 10px 0;overflow:hidden;position:relative;vertical-align:top;width:16px}.vc-sketch-presets-color,.vc-sketch-presets-color .vc-checkerboard{border-radius:3px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)}.vc-sketch__disable-alpha .vc-sketch-color-wrap{height:10px}";
un(Lx);
ir.render = zx;
ir.__file = "src/components/sketch/sketch.vue";
ir.install = dn;
const Fx = { class: "token-panel-pro-token-item-seed" }, Vx = { class: "token-panel-pro-token-list-seed-block" }, Wx = { class: "flex-align-center" }, Ux = { class: "theme-config-color-text" }, Gx = { class: "token-panel-pro-token-item-seed" }, Xx = { class: "flex-align-center" }, Kx = { class: "token-panel-pro-token-item-seed" }, Yx = { class: "flex-align-center" }, qx = /* @__PURE__ */ F({
  __name: "CheryUiModalComponent",
  setup(e) {
    const t = ne(!1), n = Je({ colorPrimary: "#ff0000", fontSize: 14 }), o = (i) => {
      t.value = i;
    };
    J(
      () => n.colorPrimary,
      (i) => {
        console.log(i);
      },
      { deep: !0, immediate: !0 }
    );
    const r = () => {
      const { colorPrimary: i } = n, a = { ...n, colorPrimary: typeof i == "object" ? i.hex8 : i };
      localStorage.setItem("fuseDesignThemeConfig", JSON.stringify(a)), Jt.success("保存成功"), o(!1);
    };
    return (i, a) => (ye(), Ce("div", null, [
      q("div", {
        class: "fuse-theme-editor-enter-btn",
        onClick: a[0] || (a[0] = (l) => o(!0))
      }),
      g(Le(vC), {
        open: t.value,
        "onUpdate:open": a[5] || (a[5] = (l) => t.value = l),
        onClose: a[6] || (a[6] = (l) => o(!1)),
        title: "主题配置"
      }, {
        footer: pn(() => [
          g(Le($n), { onClick: r }, {
            default: pn(() => a[10] || (a[10] = [
              Bd("发布")
            ])),
            _: 1
          })
        ]),
        default: pn(() => [
          q("div", Fx, [
            a[7] || (a[7] = q("div", { class: "color-title" }, "主题色", -1)),
            q("div", Vx, [
              g(Le(My), {
                placement: "bottomRight",
                trigger: "click"
              }, {
                content: pn(() => [
                  g(Le(ir), {
                    modelValue: n.colorPrimary,
                    "onUpdate:modelValue": a[1] || (a[1] = (l) => n.colorPrimary = l)
                  }, null, 8, ["modelValue"])
                ]),
                default: pn(() => [
                  q("div", Wx, [
                    q("span", Ux, Lr(n.colorPrimary.hex8), 1),
                    q("div", {
                      style: et({ backgroundColor: n.colorPrimary.hex8 }),
                      class: "theme-config-color-container"
                    }, null, 4)
                  ])
                ]),
                _: 1
              })
            ])
          ]),
          q("div", Gx, [
            a[8] || (a[8] = q("div", { class: "color-title" }, "字体大小", -1)),
            q("div", Xx, [
              g(Le(ms), {
                value: n.fontSize,
                "onUpdate:value": a[2] || (a[2] = (l) => n.fontSize = l)
              }, null, 8, ["value"])
            ])
          ]),
          q("div", Kx, [
            a[9] || (a[9] = q("div", { class: "color-title" }, "圆角", -1)),
            q("div", Yx, [
              g(Le(XC), {
                style: { width: "120px" },
                value: n.borderRadius,
                "onUpdate:value": a[3] || (a[3] = (l) => n.borderRadius = l),
                min: 1,
                max: 20
              }, null, 8, ["value"]),
              g(Le(ms), {
                value: n.borderRadius,
                "onUpdate:value": a[4] || (a[4] = (l) => n.borderRadius = l)
              }, null, 8, ["value"])
            ])
          ])
        ]),
        _: 1
      }, 8, ["open"])
    ]));
  }
}), Qx = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, r] of t)
    n[o] = r;
  return n;
}, Zx = /* @__PURE__ */ Qx(qx, [["__scopeId", "data-v-5d442976"]]);
function Jx() {
  const e = localStorage.setItem;
  localStorage.setItem = function(t, n) {
    let o = new Event("setItemEvent");
    o.key = t, o.newValue = n, window.dispatchEvent(o), e.apply(this, arguments);
  };
}
function nS(e) {
  const t = document.createElement("div");
  t.classList.add("fuse-theme-editor-sdk-container"), document.body.appendChild(t), jd(Zx).use(Jx).mount(t), window.addEventListener("setItemEvent", function(o) {
    console.log("staorgechange...", o), o.key === "fuseDesignThemeConfig" && e && e({ token: JSON.parse(o.newValue) });
  });
}
export {
  nS as initSDK
};
