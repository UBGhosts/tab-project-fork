import { n as no, b as Nn, a as Ri, s as $s, m as vt, c as Fn, f as wt, d as Ts, e as Is, p as fo, S as Di, g as Ni, u as Ls, h as Nt, i as xe, j as Es, k as As, l as go, o as Bs, r as Os, q as Ps } from "./drawer-store-Jz2HES9y.js";
import { t as g, c as ot, _ as Ae, o as Fi, i as Wn, e as Rs } from "./_plugin-vue_export-helper-BHnenOGm.js";
/* empty css                */
import { c as Hn, r as ge, a as Kt, w as Fe, d as ce, o as ze, b as d, e as m, n as V, f as i, g as W, h as ct, i as at, u as s, j as ee, t as w, k as Y, F as ne, l as me, m as D, p as Z, q as co, v as Ko, s as Xe, x as H, y as te, T as Fo, z as io, A as li, B as Et, C as jt, D as zt, E as oe, G as eo, H as He, I as Wi, J as Ds } from "./vendor-vue-F3c1IavX.js";
import { n as fe, a as vo } from "./store-BVpMc6vJ.js";
import { s as on, b as ci, a as Ns } from "./history-contract-DZ4kPpbK.js";
import { h as rt, i as Fs, a as se } from "./store-Ccdiyl6P.js";
import { t as Ws, a as Ao } from "./main-workspace-store-D_vm5FbA.js";
import { W as jn, b as Hs } from "./wallpaper.service-BD7QvO-L.js";
import { w as Ne, s as zn, P as js, i as Wo, D as nn, a as di, g as Ye, p as zs, L as Vs, b as lt, c as Ct, d as Ks, e as Gs, l as Hi, f as Us } from "./api-client-CwOtWpkb.js";
import { b as Vn, a as ji, c as qs, d as Ys, s as Xs } from "./up-group-manager-store-DxfgEGZC.js";
import { b as Zs } from "./bilibili.service-lHBSZER6.js";
import { biliMiniPlayerController as Js, biliMiniPlayerState as Qs } from "./mini-player-store-BtXQAXvN.js";
import { r as er, a as Ut } from "./radio-player-BTPRq9AK.js";
import { biliMessagePanelController as Rt, biliMessagePanelState as tr } from "./message-panel-store-C6iwczI_.js";
import { w as St, h as or, r as Tn } from "./storage-repo-CeKQXDMh.js";
import { a as zi, b as nr } from "./aihot.service-D49TXU7q.js";
import { fullscreenCardsController as so } from "./fullscreen-cards.store-BEICAq14.js";
import { g as ir, L as Ho } from "./LauncherTileContent-CBVIe2K1.js";
import { k as sr, e as rr } from "./core-utils-9NI7MY7O.js";
import { s as ar } from "./runtime-protocol-C_r09aKr.js";
import { T as lr, i as cr, a as dr, b as ur, g as pr, c as hr, G as mr, d as fr, e as gr } from "./trending-store-Cf5B1lVi.js";
import { a as Vi, b as vr } from "./store-DhXj0R0a.js";
import wr from "./LauncherBookGuideDialog-BscOFNqo.js";
import { d as pt } from "./resilient-async-component-Bm1J0bZp.js";
import { g as yr, a as br } from "./repo-detail-store-Co8GZGZ2.js";
import { biliVideoTaskState as kr } from "./video-task-store-Do_7N42Q.js";
import { i as xr } from "./image-viewer-store-Dd55WcSo.js";
import { a as _r } from "./app-dialog.store-fdluTGnX.js";
import { g as Ze, a as tt, b as _e, c as It, d as Cr, e as Ot, f as Bo, h as qt, i as Sr, j as Mr, k as $r, l as Tr } from "./github.service-Dkf5mQVW.js";
const Ir = /^[a-z][a-z0-9]*(?:[.:-][a-z0-9]+)*$/;
function Lr() {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  function o(l) {
    if (!l || !Ir.test(l.id)) throw new TypeError(`Invalid command id: ${l?.id || ""}`);
    if (!l.title?.trim() || !l.category?.trim() || typeof l.run != "function")
      throw new TypeError(`Command ${l.id} requires title, category and run()`);
    if (e.has(l.id)) throw new Error(`Command already registered: ${l.id}`);
    return e.set(l.id, Object.freeze({
      ...l,
      description: l.description || "",
      keywords: Object.freeze([...l.keywords || []]),
      concurrency: l.concurrency || "replace"
    })), () => {
      n(l.id), e.delete(l.id);
    };
  }
  function n(l) {
    const b = t.get(l);
    return b ? (b.abort(), t.delete(l), !0) : !1;
  }
  async function r(l, b, S = "api") {
    const $ = e.get(l);
    if (!$) throw new Error(`Unknown command: ${l}`);
    if ($.enabled && !$.enabled()) return;
    const c = $.concurrency || "replace";
    if (t.has(l)) {
      if (c === "drop") return;
      c === "replace" && n(l);
    }
    const f = new AbortController();
    c !== "parallel" && t.set(l, f);
    try {
      return await $.run(b, { signal: f.signal, source: S });
    } finally {
      t.get(l) === f && t.delete(l);
    }
  }
  function a(l) {
    return Object.freeze({
      id: l.id,
      title: l.title,
      category: l.category,
      description: l.description || "",
      keywords: Object.freeze([...l.keywords || []]),
      concurrency: l.concurrency || "replace",
      enabled: l.enabled ? !!l.enabled() : !0,
      running: t.has(l.id)
    });
  }
  function u() {
    return Object.freeze([...e.values()].map(a).sort((l, b) => l.category.localeCompare(b.category, "zh") || l.title.localeCompare(b.title, "zh")));
  }
  function p(l, b = 20) {
    const S = String(l || "").trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    if (!S.length) return u().slice(0, b);
    const $ = [...e.values()].map((c) => {
      const f = a(c), v = f.title.toLocaleLowerCase(), k = `${f.id} ${v} ${f.category} ${f.description} ${f.keywords.join(" ")}`.toLocaleLowerCase();
      if (!S.every((M) => k.includes(M))) return null;
      let y = 0;
      for (const M of S)
        f.id === M ? y += 200 : f.id.startsWith(M) && (y += 120), v === M ? y += 160 : v.startsWith(M) ? y += 100 : v.includes(M) && (y += 60), f.keywords.some((P) => P.toLocaleLowerCase().startsWith(M)) && (y += 40);
      return { item: f, score: y };
    }).filter((c) => !!c);
    return $.sort((c, f) => f.score - c.score || c.item.title.localeCompare(f.item.title, "zh")), Object.freeze($.slice(0, Math.max(1, b)).map((c) => c.item));
  }
  return Object.freeze({ register: o, execute: r, cancel: n, has: (l) => e.has(l), list: u, search: p });
}
const Kn = Lr(), Er = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
function Ar(e) {
  const t = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  function a(c) {
    if (!c || !Er.test(c.id)) throw new TypeError(`Invalid feature id: ${c?.id || ""}`);
    if (!c.title?.trim() || typeof c.mount != "function") throw new TypeError(`Feature ${c.id} requires title and mount()`);
    if (t.has(c.id)) throw new Error(`Feature already registered: ${c.id}`);
    return t.set(c.id, Object.freeze({
      ...c,
      order: Number(c.order) || 100,
      eager: c.eager === !0,
      roots: Object.freeze([...c.roots || []]),
      capabilities: Object.freeze([...c.capabilities || []])
    })), () => {
      l(c.id), r.delete(c.id), t.delete(c.id);
    };
  }
  function u(c) {
    return typeof c == "function" ? c : c && typeof c.unmount == "function" ? () => c.unmount() : () => {
    };
  }
  function p(c) {
    if (o.has(c)) return Promise.resolve(o.get(c)?.cleanup);
    if (n.has(c)) return n.get(c);
    const f = t.get(c);
    if (!f) return Promise.reject(new Error(`Unknown feature: ${c}`));
    r.delete(c);
    const v = new AbortController(), k = Object.freeze({
      signal: v.signal,
      commands: e,
      getRoot: (M) => document.getElementById(M)
    }), y = Promise.resolve().then(() => f.mount(k)).then((M) => (n.delete(c), o.set(c, { cleanup: M, controller: v }), M), (M) => {
      throw n.delete(c), r.set(c, M), v.abort(), M;
    });
    return n.set(c, y), y;
  }
  async function l(c) {
    const f = n.get(c);
    if (f)
      try {
        await f;
      } catch {
        return;
      }
    const v = o.get(c);
    v && (o.delete(c), v.controller.abort(), await u(v.cleanup)());
  }
  async function b() {
    const c = typeof document < "u" && !!(document.getElementById("vue-spa-root") || document.getElementById("logicweaver-spa-root")), f = [...t.values()].filter((y) => !(!y.eager || !c && y.roots && y.roots.length > 0 && !y.roots.some((P) => !!document.getElementById(P)))).sort((y, M) => (y.order || 100) - (M.order || 100)), k = (await Promise.allSettled(f.map((y) => p(y.id)))).flatMap((y, M) => y.status === "rejected" ? [{ id: f[M].id, reason: y.reason }] : []);
    k.length && console.warn("LogicWeaver Vue features failed to mount", k);
  }
  async function S() {
    const c = [...o.keys()].reverse();
    await Promise.allSettled(c.map(l));
  }
  function $() {
    return Object.freeze([...t.values()].map((c) => Object.freeze({
      id: c.id,
      title: c.title,
      order: c.order || 100,
      eager: c.eager === !0,
      roots: Object.freeze([...c.roots || []]),
      capabilities: Object.freeze([...c.capabilities || []]),
      status: n.has(c.id) ? "mounting" : o.has(c.id) ? "mounted" : r.has(c.id) ? "failed" : "registered",
      error: r.has(c.id) ? String(r.get(c.id)?.message || r.get(c.id) || "Feature mount failed") : ""
    })).sort((c, f) => c.order - f.order));
  }
  return Object.freeze({ register: a, start: p, startEager: b, stop: l, stopAll: S, has: (c) => t.has(c), list: $ });
}
const Br = localStorage.getItem("startupAnimationStyle") || localStorage.getItem("logicweaverStartupStyle") || "endfield", ui = (() => {
  try {
    const e = localStorage.getItem("showStartupAnimation"), t = localStorage.getItem("logicweaverEndfieldLoader"), o = e ?? t;
    return o === "1" || o === "true";
  } catch {
    return !1;
  }
})(), X = ge({
  enabled: ui,
  style: Br === "rhinelab" ? "rhinelab" : "endfield",
  renderedProgress: 4,
  targetProgress: 4,
  status: "CORE SHELL...",
  finished: !ui,
  exiting: !1,
  forced: !1
});
let Vt = 0, jo = 4, Ki = performance.now(), In = 0, Oo = null, Ln = !1, En = [], sn = 0;
function Gn() {
  for (const e of En) clearTimeout(e);
  En = [];
}
function Gi(e) {
  const t = e - Ki, o = In ? Math.min(1, t / In) : 1, n = o * o * (3 - 2 * o);
  X.renderedProgress = jo + (X.targetProgress - jo) * n, o < 1 && !X.finished ? Vt = requestAnimationFrame(Gi) : Vt = 0;
}
function Po(e, t) {
  if (!X.enabled || X.finished) return;
  const o = Math.max(X.targetProgress, Math.max(4, Math.min(100, Number(e) || 4)));
  t && (X.status = t), jo = X.renderedProgress, X.targetProgress = o, Ki = performance.now(), In = Math.max(280, Math.min(920, 220 + Math.abs(o - jo) * 7.5)), cancelAnimationFrame(Vt), Vt = requestAnimationFrame(Gi);
}
function Go(e = "Ready", t = !1) {
  X.finished || (Gn(), X.finished = !0, X.forced = t, X.status = e, X.targetProgress = 100, cancelAnimationFrame(Vt), Vt = 0, X.renderedProgress = 100, Oo?.(t));
}
function Or(e = "KEYBOARD SKIP") {
  Go(e, !0);
}
function Pr() {
  X.enabled || Go("BOOT COMPLETE", !0);
}
function Ui() {
  !X.enabled || X.finished || Ln || (Ln = !0, Gn(), Po(38, "INITIALIZING CORE SHELL..."), En.push(
    setTimeout(() => {
      X.finished || Po(76, "SYNTHESIZING RUNTIME...");
    }, 400),
    setTimeout(() => {
      X.finished || Po(100, X.style === "rhinelab" ? "ID CONFIRMED : JOYCE MOORE" : "TERRA LINK READY / 终端就绪");
    }, 900),
    setTimeout(() => {
      X.finished || Go("BOOT COMPLETE / 首页就绪", !1);
    }, 1650)
  ));
}
async function Rr() {
  if (document.getElementById("vue-spa-root")) {
    try {
      const e = await chrome.storage.local.get(["showStartupAnimation", "startupAnimationStyle"]);
      typeof e.showStartupAnimation == "boolean" && (X.enabled = e.showStartupAnimation, localStorage.setItem("showStartupAnimation", X.enabled ? "1" : "0"), localStorage.setItem("logicweaverEndfieldLoader", X.enabled ? "1" : "0")), (e.startupAnimationStyle === "endfield" || e.startupAnimationStyle === "rhinelab") && (X.style = e.startupAnimationStyle, localStorage.setItem("startupAnimationStyle", X.style));
    } catch {
      console.warn("[Intro] Startup preferences unavailable; using first-paint preference.");
    }
    X.finished = !X.enabled, document.documentElement.dataset.startupStyle = X.style, document.documentElement.classList.toggle("skip-endfield-loader", !X.enabled), document.body.classList.toggle("is-starting", X.enabled);
  }
}
const Je = Kt(X), yt = Object.freeze({
  update: Po,
  finish: Go,
  skip: Or,
  notifyBootReady: Pr,
  async playIntro(e) {
    const t = ++sn;
    if (Gn(), e?.style && (X.style = e.style), typeof document < "u" && (document.documentElement.dataset.startupStyle = X.style, document.documentElement.classList.remove("skip-endfield-loader"), document.body.classList.add("is-starting")), X.enabled = !0, X.finished = !1, X.forced = !!e?.force, X.renderedProgress = 4, X.targetProgress = 4, Ln = !1, typeof document < "u") {
      let o = document.getElementById("endfield-loader");
      if (!o) {
        o = document.createElement("div"), o.id = "endfield-loader", o.className = "endfield-loader notranslate", document.body.appendChild(o);
        const { default: n } = await import("./IntroAnimation-DjFD48b1.js");
        if (t !== sn) {
          o.remove();
          return;
        }
        const r = Hn(n), a = () => {
          window.removeEventListener("logicweaver:intro-complete", a), r.unmount(), o?.remove(), document.body.classList.remove("is-starting");
        };
        window.addEventListener("logicweaver:intro-complete", a, { once: !0 }), r.mount(o);
      }
    }
    t === sn && Ui();
  },
  get enabled() {
    return X.enabled;
  },
  get finished() {
    return X.finished;
  }
});
function Dr(e) {
  return Oo = e, X.finished && e(X.forced), () => {
    Oo === e && (Oo = null);
  };
}
const qi = [
  { date: "今天", dayName: "周四", emoji: "🌤️", condition: "多云", highTemp: 26, lowTemp: 18, rainProb: 15 },
  { date: "明天", dayName: "周五", emoji: "⛅", condition: "阴天", highTemp: 24, lowTemp: 17, rainProb: 30 },
  { date: "后天", dayName: "周六", emoji: "🌧️", condition: "小雨", highTemp: 21, lowTemp: 16, rainProb: 75 },
  { date: "周日", dayName: "周日", emoji: "🌦️", condition: "阵雨", highTemp: 23, lowTemp: 15, rainProb: 45 },
  { date: "周一", dayName: "周一", emoji: "☀️", condition: "晴天", highTemp: 27, lowTemp: 18, rainProb: 10 },
  { date: "周二", dayName: "周二", emoji: "🌤️", condition: "多云", highTemp: 28, lowTemp: 19, rainProb: 15 },
  { date: "周三", dayName: "周三", emoji: "☀️", condition: "晴天", highTemp: 29, lowTemp: 20, rainProb: 5 }
], Yi = "lw_weather_snapshot_v1";
function Nr() {
  if (typeof window > "u" || typeof localStorage > "u") return null;
  try {
    const e = localStorage.getItem(Yi);
    if (!e) return null;
    const t = JSON.parse(e);
    if (t && t.data && t.data.currentTemp !== void 0)
      return {
        state: "ready",
        city: t.city || t.data.cityName || "",
        data: t.data,
        forecastDays: Array.isArray(t.forecastDays) && t.forecastDays.length ? t.forecastDays : qi,
        detailInfo: t.detailInfo || null,
        updatedAt: t.savedAt || Date.now()
      };
  } catch {
  }
  return null;
}
function wo(e) {
  if (!(typeof window > "u" || typeof localStorage > "u"))
    try {
      e.data && localStorage.setItem(
        Yi,
        JSON.stringify({
          data: e.data,
          city: e.city,
          forecastDays: e.forecastDays,
          detailInfo: e.detailInfo,
          savedAt: e.updatedAt || Date.now()
        })
      );
    } catch {
    }
}
const Fr = () => {
  const e = Nr();
  return {
    state: e?.state || "loading",
    city: e?.city || "",
    errorMessage: "",
    data: e?.data || null,
    updatedAt: e?.updatedAt || null,
    forecastModalOpen: !1,
    forecastDays: e?.forecastDays || qi,
    detailInfo: e?.detailInfo || {
      humidity: "62%",
      wind: "东北风 2级",
      uvIndex: "中等 (4)",
      airQuality: "优 (32)"
    }
  };
}, z = ge(Fr());
let rn = null, an = null;
const je = {
  get snapshot() {
    return Kt(z);
  },
  update(e) {
    Object.assign(z, e), wo(z);
  },
  unconfigured() {
    Object.assign(z, {
      state: "unconfigured",
      city: "",
      errorMessage: "",
      data: null,
      updatedAt: Date.now()
    });
  },
  loading(e = "") {
    if (z.data) {
      e && (z.city = e);
      return;
    }
    Object.assign(z, {
      state: "loading",
      city: e,
      errorMessage: "",
      updatedAt: Date.now()
    });
  },
  ready(e, t = "") {
    Object.assign(z, {
      state: "ready",
      city: t || e.cityName,
      errorMessage: "",
      data: e,
      updatedAt: Date.now()
    }), wo(z);
  },
  notFound(e = "") {
    Object.assign(z, {
      state: "not_found",
      city: e,
      errorMessage: `找不到城市「${e}」，右键可重新选择地点。`,
      data: null,
      updatedAt: Date.now()
    });
  },
  error(e = "天气加载失败，右键此处可重新选择地点。", t = "") {
    z.data || Object.assign(z, {
      state: "error",
      city: t,
      errorMessage: e,
      data: null,
      updatedAt: Date.now()
    });
  },
  openForecastModal(e) {
    e && (z.city = e), z.forecastModalOpen = !0;
  },
  closeForecastModal() {
    z.forecastModalOpen = !1;
  },
  setForecastDays(e) {
    z.forecastDays = Array.isArray(e) ? e.map((t) => ({
      dayName: t.dayName || t.day || "",
      date: t.date || "",
      emoji: t.emoji || "🌤️",
      condition: t.condition || t.text || "",
      rainProb: t.rainProb ?? 0,
      lowTemp: t.lowTemp ?? t.tempMin ?? 0,
      highTemp: t.highTemp ?? t.tempMax ?? 0
    })) : [], wo(z);
  },
  setDetailInfo(e) {
    z.detailInfo = { ...e }, wo(z);
  },
  applyCity(e) {
    typeof window < "u" && window.dispatchEvent(new CustomEvent("logicweaver:weather-city-selected", { detail: { city: e } })), this.refresh();
  },
  refresh() {
    rn ? rn() : typeof window < "u" && window.dispatchEvent(new CustomEvent("logicweaver:weather-refresh"));
  },
  changeLocation(e) {
    an ? an(e) : typeof window < "u" && window.dispatchEvent(new CustomEvent("logicweaver:weather-change-location", { detail: { clientX: e?.clientX, clientY: e?.clientY } }));
  },
  setRefreshAction(e) {
    rn = e;
  },
  setChangeLocationAction(e) {
    an = e;
  }
}, ln = "ui-monospace, SFMono-Regular, Menlo, monospace", Wr = () => ({
  timeText: "--:--",
  secsText: ":--",
  greetingText: "你好",
  dateText: "",
  fontFamily: ln,
  colorHex: "#ffffff",
  greetColor: "#ffffff",
  dateColor: "#ffffff",
  isBlack: !1,
  isCustomColor: !1,
  side: {
    fontFamily: ln,
    colorHex: "#ffffff",
    isCustomColor: !1
  },
  bottom: {
    fontFamily: ln,
    colorHex: "#ffffff",
    isCustomColor: !1
  },
  updatedAt: null
}), G = ge(Wr());
let cn = null;
const ro = {
  get snapshot() {
    return Kt(G);
  },
  update(e) {
    Object.assign(G, e);
  },
  updateTime(e, t, o, n) {
    G.timeText = e, G.secsText = t, G.greetingText = o, G.dateText = n, G.updatedAt = Date.now();
  },
  applyConfig(e) {
    e.fontFamily !== void 0 && (G.fontFamily = e.fontFamily), e.colorHex !== void 0 && (G.colorHex = e.colorHex), e.greetColor !== void 0 && (G.greetColor = e.greetColor), e.dateColor !== void 0 && (G.dateColor = e.dateColor), e.isBlack !== void 0 && (G.isBlack = e.isBlack), e.isCustomColor !== void 0 && (G.isCustomColor = e.isCustomColor), G.updatedAt = Date.now();
  },
  applyModuleConfig(e, t) {
    if (e === "clock") {
      this.applyConfig({
        ...t,
        ...t.colorHex !== void 0 ? { greetColor: t.colorHex, dateColor: t.colorHex } : {}
      });
      return;
    }
    const o = G[e];
    t.fontFamily !== void 0 && (o.fontFamily = t.fontFamily), t.colorHex !== void 0 && (o.colorHex = t.colorHex), t.isCustomColor !== void 0 && (o.isCustomColor = t.isCustomColor), G.updatedAt = Date.now();
  },
  openSettings(e) {
    cn ? cn(e) : window.dispatchEvent(new CustomEvent("logicweaver:clock-open-settings", { detail: { clientX: e?.clientX, clientY: e?.clientY } }));
  },
  setOpenSettingsAction(e) {
    cn = e;
  }
}, yo = ge({
  avatarUrl: "assets/bilibili.svg",
  userName: "哔哩哔哩用户",
  buttonTitle: "通知中心"
}), Hr = () => ({
  mounted: !1,
  visible: !1,
  x: 0,
  y: 0,
  avatarUrl: "assets/bilibili.svg",
  userName: "用户"
}), ut = ge(Hr());
let Qe = {};
const uo = {
  getSnapshot() {
    return Kt(ut);
  },
  update(e) {
    Object.assign(ut, e);
  },
  setMounted(e) {
    ut.mounted = e;
  },
  open(e, t) {
    ut.x = e, ut.y = t, ut.visible = !0;
    const o = document.getElementById("bili-profile-menu");
    o && (o.hidden = !1, o.style.left = `${Math.min(window.innerWidth - 205, e)}px`, o.style.top = `${Math.min(window.innerHeight - 150, t)}px`);
  },
  close() {
    ut.visible = !1;
    const e = document.getElementById("bili-profile-menu");
    e && (e.hidden = !0);
  },
  trigger(e) {
    if (uo.close(), Qe.onAction) {
      Qe.onAction(e);
      return;
    }
    e === "messages" && Qe.showInfo ? Qe.showInfo() : e === "refresh" && Qe.refresh ? Qe.refresh() : e === "switch" && Qe.switchUser ? Qe.switchUser() : e === "web" && Qe.openWeb ? Qe.openWeb() : window.dispatchEvent(new CustomEvent("logicweaver:profile-menu-action", { detail: { action: e } }));
  },
  setActions(e) {
    Qe = { ...Qe, ...e };
  }
}, jr = [
  { id: "ai", title: "AI 助手" },
  { id: "todoist", title: "Todoist" },
  { id: "stickers", title: "表情包" },
  { id: "wallpaper", title: "壁纸库" }
], zr = () => ({
  mounted: !1,
  visible: !1,
  items: [...jr]
}), dn = ge(zr());
let bo = {};
const Vr = {
  getSnapshot() {
    return Kt(dn);
  },
  update(e) {
    Object.assign(dn, e);
  },
  setMounted(e) {
    dn.mounted = e;
  },
  openWorkspace(e, t = !1) {
    if (bo.open) {
      bo.open(e);
      return;
    }
    const o = typeof window < "u" ? window : {};
    if (e === "todoist") {
      o.LogicWeaverTodoistMainWorkspace?.open(), o.LogicWeaverWindowTabs?.bringToFront("todoist");
      return;
    }
    if (e === "ai") {
      o.enterFullscreenCard?.("multica");
      return;
    }
    const n = o.LogicWeaverWindowTabs;
    if (n?.open) {
      n.open(e);
      return;
    }
    const r = document.getElementById(`${e}-top-open`);
    r && !t ? r.click() : window.dispatchEvent(new CustomEvent("logicweaver:open-workspace", { detail: { id: e } }));
  },
  setActions(e) {
    bo = { ...bo, ...e };
  }
}, un = ge({ visible: !1, pendingWrites: 0 });
async function Kr(e) {
  if (un.pendingWrites) throw new Error("壁纸操作正在处理，未自动排队");
  un.pendingWrites++;
  try {
    return await e();
  } finally {
    un.pendingWrites--;
  }
}
const pi = {
  openDialog() {
    Ne.open("wallpaper");
  },
  closeDialog() {
    Ne.close("wallpaper");
  },
  resetDefault() {
    return Kr(() => jn.clearWallpaper());
  }
}, kt = ge({
  mounted: !1,
  isOpen: !1,
  frameSrc: "",
  requestedSection: null,
  sectionRequest: 0
});
let pn = null;
const xt = {
  state: kt,
  setMounted(e) {
    kt.mounted = e;
  },
  onAction(e) {
    pn = e;
  },
  dispatch(e, t) {
    if (pn)
      return pn(e, t);
  },
  open(e) {
    e && (kt.requestedSection = e, ++kt.sectionRequest), kt.isOpen = !0, this.dispatch("open");
  },
  minimize() {
    kt.isOpen = !1, this.dispatch("minimize");
  },
  close() {
    kt.isOpen = !1, this.dispatch("close");
  },
  toggle() {
    kt.isOpen ? this.minimize() : this.open();
  }
}, to = [
  { id: "mono", label: "极简等宽", font: "ui-monospace, 'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace", sample: "15:50:10" },
  { id: "sans", label: "现代无衬线", font: "-apple-system, BlinkMacSystemFont, 'Segoe UI Variable Display', 'Segoe UI', Roboto, 'PingFang SC', sans-serif", sample: "15:50:10" },
  { id: "din", label: "经典几何", font: "'DIN Alternate', 'DIN Pro', 'Franklin Gothic Medium', Futura, sans-serif", sample: "15:50:10" },
  { id: "digital", label: "数码管等宽", font: "'Courier New', Courier, monospace", sample: "15:50:10" },
  { id: "impact", label: "硬派力量", font: "Impact, 'Arial Black', 'Trebuchet MS', sans-serif", sample: "15:50:10" },
  { id: "serif", label: "典雅衬线", font: "'Playfair Display', Georgia, 'Times New Roman', serif", sample: "15:50:10" },
  { id: "rounded", label: "圆润亲和", font: "'Quicksand', 'Comic Sans MS', 'Segoe UI', sans-serif", sample: "15:50:10" }
], An = [
  { id: "white", label: "纯净皓白 (默认)", hex: "#ffffff" },
  { id: "black", label: "曜石极黑", hex: "#0f172a" },
  { id: "gold", label: "香槟金砂", hex: "#f59e0b" },
  { id: "cyan", label: "科技青蓝", hex: "#38bdf8" },
  { id: "emerald", label: "翡翠竹绿", hex: "#10b981" },
  { id: "rose", label: "淡雅樱粉", hex: "#fb7185" }
], hn = [
  { id: "local", label: "📍 本地系统时区", offset: "Local" },
  { id: "Asia/Shanghai", label: "🇨🇳 北京 / 香港", offset: "UTC+8" },
  { id: "Asia/Tokyo", label: "🇯🇵 东京 / 首尔", offset: "UTC+9" },
  { id: "Europe/London", label: "🇬🇧 伦敦 / 格林威治", offset: "UTC+0/+1" },
  { id: "Europe/Paris", label: "🇫🇷 巴黎 / 柏林", offset: "UTC+1/+2" },
  { id: "America/New_York", label: "🇺🇸 纽约 / 东部时间", offset: "UTC-5/-4" },
  { id: "America/Los_Angeles", label: "🇺🇸 洛杉矶 / 西部时间", offset: "UTC-8/-7" },
  { id: "Australia/Sydney", label: "🇦🇺 悉尼", offset: "UTC+10/+11" },
  { id: "UTC", label: "🌐 协调世界时 (UTC)", offset: "UTC" }
], ie = ge({
  mounted: !1,
  isOpen: !1,
  x: 200,
  y: 200,
  font: "mono",
  color: "auto",
  timezone: "local",
  sideFont: "mono",
  sideColor: "auto",
  bottomFont: "mono",
  bottomColor: "auto"
}), ht = {
  clock: { font: "lw_clock_font", color: "lw_clock_color" },
  side: { font: "lw_side_font", color: "lw_side_color" },
  bottom: { font: "lw_bottom_font", color: "lw_bottom_color" }
};
function ko(e, t) {
  const o = to.find((n) => n.id === t);
  o && ro.applyModuleConfig(e, { fontFamily: o.font });
}
function xo(e, t) {
  if (t === "auto") {
    ro.applyModuleConfig(e, { isCustomColor: !1 });
    return;
  }
  const o = An.find((n) => n.id === t);
  o && ro.applyModuleConfig(e, { colorHex: o.hex, isCustomColor: !0 });
}
let mn = null;
const he = {
  state: ie,
  setMounted(e) {
    ie.mounted = e;
  },
  onAction(e) {
    mn = e;
  },
  dispatch(e, t) {
    if (mn)
      return mn(e, t);
  },
  open(e) {
    const n = typeof window < "u" ? window.innerWidth : 1280, r = typeof window < "u" ? window.innerHeight : 800, a = e?.clientX ?? e?.x ?? n / 2, u = e?.clientY ?? e?.y ?? r / 2, p = Math.max(12, Math.min(a - 40, n - 290 - 12)), l = Math.max(12, Math.min(u + 10, r - 420 - 12));
    ie.x = p, ie.y = l, ie.isOpen = !0, this.dispatch("open", { x: p, y: l });
  },
  close() {
    ie.isOpen = !1, this.dispatch("close");
  },
  setModuleFont(e, t) {
    e === "clock" ? ie.font = t : e === "side" ? ie.sideFont = t : ie.bottomFont = t, ko(e, t);
    try {
      localStorage.setItem(ht[e].font, t);
    } catch {
    }
    this.dispatch("change", { font: ie.font, color: ie.color, timezone: ie.timezone });
  },
  setModuleColor(e, t) {
    e === "clock" ? ie.color = t : e === "side" ? ie.sideColor = t : ie.bottomColor = t, xo(e, t);
    try {
      localStorage.setItem(ht[e].color, t);
    } catch {
    }
    this.dispatch("change", { font: ie.font, color: ie.color, timezone: ie.timezone });
  },
  setFont(e) {
    this.setModuleFont("clock", e);
  },
  setColor(e) {
    this.setModuleColor("clock", e);
  },
  setTimezone(e) {
    ie.timezone = e;
    try {
      localStorage.setItem("lw_clock_tz", e);
    } catch {
    }
    this.dispatch("change", { font: ie.font, color: ie.color, timezone: e });
  },
  initPreferences() {
    try {
      const e = localStorage.getItem(ht.clock.font);
      e && (ie.font = e, ko("clock", e));
      let t = localStorage.getItem(ht.clock.color);
      localStorage.getItem("lw_clock_color_v2_migrated") || (localStorage.setItem("lw_clock_color_v2_migrated", "1"), t === "white" && (t = "auto", localStorage.setItem(ht.clock.color, "auto"))), t && (ie.color = t, xo("clock", t));
      const o = localStorage.getItem(ht.side.font) ?? e;
      o && (ie.sideFont = o, ko("side", o));
      const n = localStorage.getItem(ht.side.color);
      n && (ie.sideColor = n, xo("side", n));
      const r = localStorage.getItem(ht.bottom.font) ?? e;
      r && (ie.bottomFont = r, ko("bottom", r));
      const a = localStorage.getItem(ht.bottom.color);
      a && (ie.bottomColor = a, xo("bottom", a));
      const u = localStorage.getItem("lw_clock_tz");
      u && (ie.timezone = u);
    } catch {
    }
  },
  syncConfig(e) {
    e.font && (ie.font = e.font), e.color && (ie.color = e.color), e.timezone && (ie.timezone = e.timezone);
  }
}, Ro = ge({ isOpen: !1 }), Xi = {
  state: Ro,
  open() {
    Ro.isOpen = !0;
  },
  close() {
    Ro.isOpen = !1;
  }
}, fn = "biliProfileCacheV1", mt = "biliLocallyKnownMessageIdsV1", _o = "biliMessageUserCacheV1", Yt = "githubKnownReleaseVersionsV1", Co = "customNewtabAvatar", hi = "biliToastKnownCountsV1";
class Gr {
  constructor() {
    this.customAvatar = "", this.profile = null, this.unread = {}, this.locallyKnownIds = {}, this.userCache = {}, this.activeKind = "reply", this.messageRequestId = 0, this.isBiliRefreshing = !1, this.biliToastKnownCounts = null, this.githubUpdates = [], this.githubResults = [], this.githubLastRun = "", this.githubTracked = 0, this.githubLoading = !1, this.githubKnownVersions = {}, this.githubListeners = /* @__PURE__ */ new Set(), this.initialized = !1, this.init();
  }
  // ---------- GitHub Star Release Updates ----------
  getGitHubSnapshot() {
    const t = this.githubUpdates.filter(
      (o) => o.repository && o.version && this.githubKnownVersions[o.repository] !== o.version
    ).length;
    return {
      updates: this.githubUpdates.map((o) => ({
        ...o,
        known: this.githubKnownVersions[o.repository] === o.version
      })),
      unread: t,
      tracked: this.githubTracked,
      lastRun: this.githubLastRun,
      loading: this.githubLoading
    };
  }
  notifyGitHubListeners() {
    const t = this.getGitHubSnapshot();
    for (const o of this.githubListeners)
      try {
        o(t);
      } catch {
      }
  }
  subscribeGitHubUpdates(t) {
    return this.githubListeners.add(t), t(this.getGitHubSnapshot()), () => this.githubListeners.delete(t);
  }
  async acknowledgeGitHubUpdate(t) {
    !t?.repository || !t?.version || (this.githubKnownVersions[t.repository] = t.version, await St({ [Yt]: this.githubKnownVersions }), this.notifyGitHubListeners());
  }
  async loadGitHubUpdates(t = !1) {
    if (!(this.githubLoading && !t)) {
      this.githubLoading = !0, this.notifyGitHubListeners();
      try {
        this.githubUpdates = [], this.githubResults = [], this.githubLastRun = "", this.githubTracked = 0;
      } finally {
        this.githubLoading = !1, this.notifyGitHubListeners();
      }
    }
  }
  // ---------- B站用户资料与消息 ----------
  getVisibleUnread() {
    const t = {};
    let o = !1;
    return ["reply", "at", "like", "system", "private"].forEach((r) => {
      const a = Math.max(0, Number(this.unread?.[r] || 0));
      let u = Array.isArray(this.locallyKnownIds?.[r]) ? this.locallyKnownIds[r] : [];
      a < u.length && (u = [], this.locallyKnownIds[r] = [], o = !0), t[r] = Math.max(0, a - u.length);
    }), o && St({ [mt]: this.locallyKnownIds }).catch(() => {
    }), t;
  }
  markKnown(t, o, n) {
    this.locallyKnownIds[t] || (this.locallyKnownIds[t] = []);
    let r = !1;
    o && !this.locallyKnownIds[t].includes(o) && (this.locallyKnownIds[t].push(o), r = !0), n && !this.locallyKnownIds[t].includes(n) && (this.locallyKnownIds[t].push(n), r = !0), r && St({ [mt]: this.locallyKnownIds }).catch(() => {
    }), this.applyBiliProfile(this.profile, this.unread);
  }
  markAllKnown(t, o = []) {
    this.locallyKnownIds[t] || (this.locallyKnownIds[t] = []);
    const n = new Set(this.locallyKnownIds[t]);
    for (const a of o) a && n.add(a);
    const r = Math.max(0, Number(this.unread?.[t] || 0));
    if (n.size < r) {
      const a = r - n.size;
      for (let u = 0; u < a; u++) n.add(`__pad_${Date.now()}_${u}`);
    }
    this.locallyKnownIds[t] = Array.from(n), St({ [mt]: this.locallyKnownIds }).catch(() => {
    }), this.applyBiliProfile(this.profile, this.unread);
  }
  applyBiliProfile(t, o = {}) {
    this.profile = t || null, this.unread = o || {};
    const r = this.customAvatar || String(t?.face || "assets/bilibili.svg").replace(/^http:/, "https:"), a = this.getVisibleUnread();
    if (yo.avatarUrl = r, yo.userName = t?.uname || "哔哩哔哩用户", yo.buttonTitle = "通知中心", ut.avatarUrl = r, ut.userName = t?.uname || "用户", ut.mid = t?.mid, typeof document < "u") {
      const u = document.getElementById("bili-profile-avatar");
      u && (u.src = r);
      const p = document.getElementById("bili-profile-button");
      p && (p.title = yo.buttonTitle);
    }
    Rt.updateState({
      userName: t?.uname || "哔哩哔哩用户",
      userMid: t?.mid ? String(t.mid) : "",
      userAvatar: r,
      unreadCounts: {
        reply: Number(a.reply || 0),
        at: Number(a.at || 0),
        like: Number(a.like || 0),
        system: Number(a.system || 0),
        private: Number(a.private || 0)
      }
    });
  }
  async refreshBiliProfile() {
    if (!this.isBiliRefreshing) {
      this.isBiliRefreshing = !0;
      try {
        const o = await (await fetch("https://api.bilibili.com/x/web-interface/nav", { credentials: "include" })).json();
        if (!o?.data?.isLogin) throw new Error("未登录");
        const n = {
          mid: o.data.mid,
          uname: o.data.uname,
          face: o.data.face
        }, [r, a, u] = await Promise.allSettled([
          fetch("https://api.bilibili.com/x/msgfeed/unread?build=0&mobi_app=web", { credentials: "include" }).then((f) => f.json()),
          fetch("https://api.vc.bilibili.com/x/im/web/msgfeed/unread", { credentials: "include" }).then((f) => f.json()),
          fetch("https://api.vc.bilibili.com/session_svr/v1/session_svr/single_unread", { credentials: "include" }).then((f) => f.json())
        ]), p = r.status === "fulfilled" ? r.value?.data || {} : {}, l = a.status === "fulfilled" ? a.value?.data || {} : {}, b = u.status === "fulfilled" ? u.value?.data || {} : {}, S = Number(l.at || 0), $ = l.reply != null ? Number(l.reply || 0) : Math.max(0, Number(l.recv_reply || 0) - S), c = {
          reply: Math.max(Number(p.reply || 0), $),
          at: Math.max(Number(p.at || 0), S),
          like: Math.max(
            Number(p.like || p.praise || 0),
            Number(l.like || l.recv_like || 0)
          ),
          system: Math.max(Number(p.sys_msg || p.system || 0), Number(l.sys_msg || 0)),
          private: Number(
            p.chat || l.chat || Number(b.follow_unread || 0) + Number(b.unfollow_unread || 0) + Number(b.dustbin_push_msg || 0)
          )
        };
        this.applyBiliProfile(n, c), await St({ [fn]: { profile: n, unread: c, savedAt: Date.now() } }), this.checkAndNotifyBiliInteractions(c);
      } catch {
        this.applyBiliProfile(null, {});
      } finally {
        this.isBiliRefreshing = !1;
      }
    }
  }
  checkAndNotifyBiliInteractions(t) {
    if (!t || typeof t != "object") return;
    const o = {
      like: Number(t.like || 0),
      private: Number(t.private || 0),
      reply: Number(t.reply || 0),
      at: Number(t.at || 0),
      system: Number(t.system || 0)
    };
    if (this.biliToastKnownCounts === null) {
      this.biliToastKnownCounts = { ...o }, St({ [hi]: this.biliToastKnownCounts }).catch(() => {
      });
      return;
    }
    const n = o.private - Number(this.biliToastKnownCounts.private || 0);
    o.like - Number(this.biliToastKnownCounts.like || 0);
    const r = o.reply - Number(this.biliToastKnownCounts.reply || 0), a = o.at - Number(this.biliToastKnownCounts.at || 0);
    o.system - Number(this.biliToastKnownCounts.system || 0), this.biliToastKnownCounts = { ...o }, St({ [hi]: this.biliToastKnownCounts }).catch(() => {
    }), n > 0 && fe.show({
      appType: "bili",
      appName: "哔哩哔哩",
      icon: "assets/bilibili.svg",
      title: n > 1 ? `收到 ${n} 条新私信` : "收到新的私信",
      subtitle: "B站私信消息",
      message: "有人给你发送了私信，点击查看对话",
      target: { type: "bili-messages" },
      actionLabel: "查看私信",
      showActions: !0,
      onClick: () => {
        Rt.openPanel();
      }
    }), r > 0 && fe.show({
      appType: "bili",
      appName: "哔哩哔哩",
      icon: "assets/bilibili.svg",
      title: r > 1 ? `收到 ${r} 条新回复` : "收到新的评论回复",
      subtitle: "评论回复通知",
      message: "有人在评论区回复了你",
      target: { type: "bili-messages" },
      actionLabel: "查看回复",
      showActions: !0,
      onClick: () => {
        Rt.openPanel();
      }
    }), a > 0 && fe.show({
      appType: "bili",
      appName: "哔哩哔哩",
      icon: "assets/bilibili.svg",
      title: a > 1 ? `收到 ${a} 次新提及` : "有人 @了你",
      subtitle: "提到我的通知",
      message: "有人在动态或评论中 @了你",
      target: { type: "bili-messages" },
      actionLabel: "查看提及",
      showActions: !0,
      onClick: () => {
        Rt.openPanel();
      }
    });
  }
  init() {
    this.initialized || (this.initialized = !0, uo.setActions({
      onAction: async (t) => {
        if (t === "messages")
          no.open();
        else if (t === "tabs")
          Xi.open();
        else if (t === "refresh")
          await this.refreshBiliProfile();
        else if (t === "switch")
          typeof chrome < "u" && chrome?.tabs?.create ? chrome.tabs.create({ url: "https://passport.bilibili.com/login?gourl=https%3A%2F%2Fwww.bilibili.com%2F", active: !0 }) : window.open("https://passport.bilibili.com/login?gourl=https%3A%2F%2Fwww.bilibili.com%2F", "_blank");
        else if (t === "web") {
          const o = this.profile?.mid, n = o ? `https://space.bilibili.com/${o}` : "https://www.bilibili.com/";
          typeof chrome < "u" && chrome?.tabs?.create ? chrome.tabs.create({ url: n, active: !0 }) : window.open(n, "_blank");
        }
      }
    }), or() && (Tn([
      fn,
      mt,
      _o,
      Yt,
      Co
    ]).then((t) => {
      this.customAvatar = t[Co] || "", this.locallyKnownIds = t[mt] && typeof t[mt] == "object" ? t[mt] : {}, this.userCache = t[_o] && typeof t[_o] == "object" ? t[_o] : {}, this.githubKnownVersions = t[Yt] && typeof t[Yt] == "object" ? t[Yt] : {};
      const o = t[fn];
      o?.profile ? this.applyBiliProfile(o.profile, o.unread || {}) : this.applyBiliProfile(null, {});
    }).catch(() => {
    }), chrome.storage.onChanged && chrome.storage.onChanged.addListener((t, o) => {
      o === "local" && (t[Co] && (this.customAvatar = t[Co].newValue || "", this.applyBiliProfile(this.profile, this.unread)), t[mt] && (this.locallyKnownIds = t[mt].newValue || {}, this.applyBiliProfile(this.profile, this.unread)));
    })), Rt.onAction((t, o) => {
      t === "mark-known" ? this.markKnown(o.kind, o.id, o.talkerId) : t === "mark-all-known" && this.markAllKnown(o.kind, o.ids);
    }), this.refreshBiliProfile(), setTimeout(() => {
      this.loadGitHubUpdates();
    }, 3500));
  }
}
const Ur = new Gr(), st = ge({ open: !1, loading: !1, error: "", mid: "", name: "", face: "", sign: "", followed: !1, submitting: !1, left: 12, top: 12, videos: [] });
let So = null;
const qr = {
  state: st,
  open(e, t) {
    So = t, Object.assign(st, { open: !0, loading: !0, error: "", submitting: !1, videos: [] }, e);
  },
  update(e) {
    Object.assign(st, e);
  },
  close() {
    st.submitting || (st.open = !1, So = null);
  },
  async toggleFollow() {
    if (!(!So || st.submitting)) {
      st.submitting = !0;
      try {
        const e = !st.followed;
        await So(e) && (st.followed = e);
      } finally {
        st.submitting = !1;
      }
    }
  }
}, Zi = {}, mi = /* @__PURE__ */ new Set();
function Ji() {
  return new Proxy(Zi, {
    get(e, t) {
      return t === "get" ? (o) => e[o] : t === "list" ? () => {
        const o = {};
        for (const [n, r] of Object.entries(e))
          o[n] = r?.state ?? r;
        return o;
      } : t === "snapshot" ? () => {
        const o = {};
        for (const [n, r] of Object.entries(e)) {
          const a = r?.history || [];
          o[n] = {
            state: r?.state ?? r,
            historyLength: a.length,
            lastTransition: a.length ? a[a.length - 1] : void 0
          };
        }
        return o;
      } : t === "exportTrace" ? () => {
        const o = {
          version: 1,
          exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
          machinesCount: Object.keys(e).length,
          machines: {}
        };
        for (const [n, r] of Object.entries(e)) {
          const a = r?.history || [];
          o.machines[n] = {
            state: r?.state ?? r,
            historyCount: a.length,
            history: [...a]
          };
        }
        return o;
      } : t === "subscribeAll" ? (o) => (mi.add(o), () => {
        mi.delete(o);
      }) : e[t];
    }
  });
}
function fi(e, t) {
  Zi[e] = t, typeof window < "u" && (window.__TAB_MACHINES__ = Ji());
}
function Yr() {
  return Ji();
}
const Bn = () => ({
  icon: "🧭",
  title: "快捷轮盘",
  desc: "移动鼠标选择",
  active: !1
}), Un = () => ({
  visible: !1,
  wedgePath: "",
  arcPath: "",
  line1: { x1: 0, y1: 0, x2: 0, y2: 0 },
  line2: { x1: 0, y1: 0, x2: 0, y2: 0 }
}), q = ge({
  mounted: !1,
  isOpen: !1,
  isExpanded: !1,
  mode: "main",
  ballPosition: { x: 0, y: 0 },
  hub: Bn(),
  activeSectorId: null,
  sectors: [],
  beam: Un()
});
let gi = null;
function Xr(e, t) {
  if (typeof e != "number" || !t)
    return Un();
  const o = 160, n = 160, r = 26, a = 154, u = 360 / t, p = e - u / 2, l = e + u / 2, b = p * Math.PI / 180, S = l * Math.PI / 180, $ = o + r * Math.cos(b), c = n + r * Math.sin(b), f = o + a * Math.cos(b), v = n + a * Math.sin(b), k = o + r * Math.cos(S), y = n + r * Math.sin(S), M = o + a * Math.cos(S), P = n + a * Math.sin(S), x = u > 180 ? 1 : 0, B = `M ${$.toFixed(1)} ${c.toFixed(1)} L ${f.toFixed(1)} ${v.toFixed(1)} A ${a} ${a} 0 ${x} 1 ${M.toFixed(1)} ${P.toFixed(1)} L ${k.toFixed(1)} ${y.toFixed(1)} A ${r} ${r} 0 ${x} 0 ${$.toFixed(1)} ${c.toFixed(1)} Z`, C = `M ${f.toFixed(1)} ${v.toFixed(1)} A ${a} ${a} 0 ${x} 1 ${M.toFixed(1)} ${P.toFixed(1)}`;
  return {
    visible: !0,
    wedgePath: B,
    arcPath: C,
    line1: {
      x1: parseFloat($.toFixed(1)),
      y1: parseFloat(c.toFixed(1)),
      x2: parseFloat(f.toFixed(1)),
      y2: parseFloat(v.toFixed(1))
    },
    line2: {
      x1: parseFloat(k.toFixed(1)),
      y1: parseFloat(y.toFixed(1)),
      x2: parseFloat(M.toFixed(1)),
      y2: parseFloat(P.toFixed(1))
    }
  };
}
const Me = {
  get state() {
    return q;
  },
  getSnapshot() {
    return Kt(q);
  },
  setMounted(e) {
    q.mounted = e;
  },
  setBallPosition(e, t) {
    q.ballPosition.x = e, q.ballPosition.y = t;
  },
  setVisibility(e) {
    q.isOpen = e;
  },
  setHub(e) {
    e ? q.hub = {
      icon: e.icon || "🧭",
      title: e.title || "快捷轮盘",
      desc: e.desc || "移动鼠标选择",
      active: !!e.active
    } : q.hub = Bn();
  },
  setBeam(e, t) {
    q.beam = Xr(e, t);
  },
  setActiveSector(e) {
    q.activeSectorId = e;
  },
  setSectors(e) {
    q.sectors = [...e];
  },
  expand(e, t, o = "main") {
    q.isOpen = !0, q.isExpanded = !0, q.mode = o, typeof e == "number" && typeof t == "number" && this.setBallPosition(e, t);
  },
  collapse() {
    q.isExpanded = !1, q.mode = "main", q.activeSectorId = null, q.beam = Un(), q.hub = Bn();
  },
  setWheelMode(e) {
    q.mode = e;
  },
  setActionHandler(e) {
    gi = e;
  },
  dispatch(e, t) {
    gi?.(e, t);
  }
}, Qi = [
  { id: "daily-bilibili", title: "b站插件", desc: "B站收藏夹与追番视频", icon: "assets/bilibili.svg" },
  { id: "daily-aihot", title: "ai hot插件", desc: "全网 AI 与前沿科技资讯", icon: "assets/nav-aihot.svg" },
  { id: "folder", title: "快捷书签", desc: "点击展开快捷书签子轮盘", icon: "assets/nav-folder.svg", mode: "shortcuts" },
  { id: "card-github", title: "github插件", desc: "GitHub 趋势与星标项目", icon: "assets/nav-github.svg" },
  { id: "launcher", title: "首页", desc: "返回主屏常用应用台", icon: "assets/nav-home.svg" }
];
function Zr() {
  return Qi.filter((e) => e.mode || e.id === "launcher" || Wo(e.id));
}
function Jr() {
  return js.filter((e) => e.kind === "module" && Wo(e.id)).map((e) => ({
    id: e.id,
    title: e.title,
    desc: e.isDev ? "已启用的实验性组件" : e.categoryLabel,
    icon: e.icon || e.emoji || "🧩",
    tool: e.id
  }));
}
function vi() {
  q.isExpanded && it();
}
let On = [], oo = Qi, ft = { x: 400, y: 300 }, es = !1, Xt = !1, gn = null, Zt = null, nt = !1;
const Qr = ge(/* @__PURE__ */ new Set()), ea = /* @__PURE__ */ new Map();
function _t() {
  return globalThis.chrome?.storage;
}
function ts(e, t) {
  const o = q.isExpanded ? 160 : 24;
  Me.setBallPosition(
    Math.max(o + 8, Math.min(window.innerWidth - o - 8, e)),
    Math.max(o + 8, Math.min(window.innerHeight - o - 8, t))
  );
}
function it() {
  const e = q.mode;
  let t = [];
  e === "shortcuts" && (t = [...On], t.push({
    id: "toggle-edit-shortcuts",
    title: nt ? g("navwheel.finishEdit") : g("navwheel.editSites"),
    desc: nt ? g("navwheel.finishEditDesc") : g("navwheel.editSitesDesc"),
    icon: nt ? "✅" : "✏️"
  })), oo = e === "tools" ? Jr() : e === "shortcuts" ? [
    ...t,
    { id: "back-to-main", title: g("navwheel.back"), desc: g("navwheel.backDesc"), icon: "🔙", mode: "main" }
  ] : Zr();
  const o = oo.length, n = o > 12 ? 118 : o > 9 ? 114 : 110, r = o > 12 ? 46 : o > 9 ? 50 : 56;
  Me.setSectors(oo.map((a, u) => {
    const p = -90 + 360 / o * u, l = p * Math.PI / 180;
    return {
      id: a.id,
      title: a.title,
      desc: a.desc,
      icon: a.icon,
      angleDeg: p,
      x: Math.round(160 + Math.cos(l) * n),
      y: Math.round(160 + Math.sin(l) * n),
      size: r,
      isShortcut: !!a.url
    };
  })), Me.setWheelMode(e), Me.setActiveSector(null), Me.setBeam(null, 0), Me.setHub(e === "shortcuts" ? nt ? { icon: "✏️", title: g("navwheel.editing") } : { icon: "🔙", title: g("navwheel.shortcuts") } : e === "tools" ? { icon: "🧰", title: g("navwheel.tools") } : null);
}
function zo(e) {
  q.mode = e, it();
}
function Lt() {
  Me.collapse(), ts(q.ballPosition.x, q.ballPosition.y), Me.setVisibility(es);
}
function Dt(e = q.ballPosition.x, t = q.ballPosition.y, o = "main") {
  Me.expand(void 0, void 0, o), ts(e, t), it(), Me.setVisibility(!0);
}
function ta(e) {
  if (e.id === "toggle-edit-shortcuts") {
    os();
    return;
  }
  if (nt && e.url) {
    fe.show({
      appName: g("navwheel.appName"),
      title: g("navwheel.editingNotice"),
      message: g("navwheel.editingHint"),
      duration: 2500
    });
    return;
  }
  if (!(e.tool && !Wo(e.tool) || !e.url && !e.mode && e.id !== "launcher" && !Wo(e.id))) {
    if (e.mode) {
      zo(e.mode);
      return;
    }
    if (Lt(), e.url) {
      window.open(e.url, "_blank");
      return;
    }
    if (e.tool) {
      window.triggerToolShortcut?.(e.tool);
      return;
    }
    e.id === "launcher" ? (typeof window < "u" && window.scrollTo({ top: 0, left: 0, behavior: "instant" }), so.exit(), document.body && (document.body.dataset.page = "home")) : so.enter(e.id);
  }
}
function os() {
  nt = !nt, nt ? (fe.show({
    appName: g("navwheel.appName"),
    title: g("navwheel.enterEditMode"),
    message: g("navwheel.editModeDesc"),
    duration: 5e3
  }), it()) : (fe.show({
    appName: g("navwheel.appName"),
    title: g("navwheel.editDone"),
    message: g("navwheel.editSaved"),
    duration: 2e3
  }), it());
}
async function oa(e) {
  if (!nt || !e || !e.url) return !1;
  try {
    const t = await _t()?.local?.get(["siteShelfLinks", "logicweaverNavWheelShortcutsV1"]), o = Array.isArray(t?.siteShelfLinks) ? t.siteShelfLinks : Array.isArray(t?.logicweaverNavWheelShortcutsV1) ? t.logicweaverNavWheelShortcutsV1 : [], n = o.findIndex((u) => u.url === e.url);
    if (n >= 0) {
      const u = o.filter((p, l) => l !== n);
      return await _t()?.local?.set({ siteShelfLinks: u, logicweaverNavWheelShortcutsV1: u }), await dt.loadShortcuts(), it(), fe.show({
        appName: g("navwheel.appName"),
        title: g("navwheel.removedNotice"),
        message: g("navwheel.removedSite", { name: e.title || e.url }),
        duration: 2e3
      }), !0;
    }
    if (o.length >= 12)
      return fe.show({
        appName: g("navwheel.appName"),
        title: g("navwheel.limitTitle"),
        message: g("navwheel.maxLimitNotice"),
        duration: 2500
      }), !0;
    const r = {
      id: String(e.id || `wheel-${Date.now()}`),
      title: e.title || g("navwheel.site"),
      url: e.url,
      icon: e.icon || "",
      customIcon: e.customIcon || ""
    }, a = [...o, r];
    return await _t()?.local?.set({ siteShelfLinks: a, logicweaverNavWheelShortcutsV1: a }), await dt.loadShortcuts(), it(), fe.show({
      appName: g("navwheel.appName"),
      title: g("navwheel.addedTitle"),
      message: g("navwheel.addedNotice", { name: r.title }),
      duration: 2500
    }), !0;
  } catch (t) {
    return console.warn("[NavWheel] 即时处理快捷方式失败", t), !1;
  }
}
async function na(e) {
  try {
    const t = await _t()?.local?.get(["siteShelfLinks", "logicweaverNavWheelShortcutsV1"]), o = Array.isArray(t?.siteShelfLinks) ? t.siteShelfLinks : Array.isArray(t?.logicweaverNavWheelShortcutsV1) ? t.logicweaverNavWheelShortcutsV1 : [], n = o.find((a) => String(a.id) === String(e)), r = o.filter((a) => String(a.id) !== String(e));
    await _t()?.local?.set({ siteShelfLinks: r, logicweaverNavWheelShortcutsV1: r }), await dt.loadShortcuts(), it(), n && fe.show({
      appName: g("navwheel.appName"),
      title: g("navwheel.removedNotice"),
      message: g("navwheel.removedSite", { name: n.title || g("navwheel.site") }),
      duration: 2500
    });
  } catch (t) {
    console.warn("[NavWheel] 删除快捷方式失败", t);
  }
}
function wi(e) {
  ft = { x: e.clientX, y: e.clientY };
}
function yi(e) {
  e.button === 1 && (e.preventDefault(), e.stopPropagation(), ft = { x: e.clientX, y: e.clientY }, q.isExpanded ? Lt() : Dt(e.clientX, e.clientY));
}
function bi(e) {
  e.button === 1 && e.preventDefault();
}
function ki(e) {
  if (e.key === "Escape") {
    if (nt) {
      e.preventDefault(), e.stopPropagation(), nt = !1, Qr.clear(), ea.clear(), it(), fe.show({
        appName: g("navwheel.appName"),
        title: g("navwheel.exitedEditing"),
        duration: 1500
      });
      return;
    }
    if (!q.isExpanded || zn.active) return;
    e.preventDefault(), e.stopPropagation(), q.mode === "shortcuts" ? zo("main") : Lt();
  }
}
function ia(e) {
  try {
    const t = globalThis.chrome;
    if (typeof t?.runtime?.getURL == "function")
      return t.runtime.getURL("_favicon/?pageUrl=" + encodeURIComponent(e) + "&size=64");
  } catch {
  }
  return "";
}
function sa(e) {
  const t = e.customIcon || e.icon;
  if (t && typeof t == "string" && !/google\.com\/s2\/favicons|icons\.duckduckgo/i.test(t))
    return t;
  if (e.url) {
    const o = ir(e.url);
    if (o) return o;
    const n = ia(e.url);
    if (n) return n;
  }
  return e.icon || "🔗";
}
const dt = {
  async start() {
    if (!Xt) {
      Xt = !0, gn = Fe(ot, () => {
        q.isExpanded && it();
      }), ft = { x: Math.round(window.innerWidth / 2), y: Math.round(window.innerHeight / 2) }, Me.setActionHandler((e, t) => {
        if (e === "hub:click")
          q.isExpanded ? q.mode === "shortcuts" ? zo("main") : Lt() : Dt();
        else if (e === "sector:click" || e === "container:click") {
          const o = oo.find((n) => n.id === t?.id || e === "container:click" && n.id === q.activeSectorId);
          o && ta(o);
        } else if (e === "sector:hover") {
          const o = q.sectors.find((n) => n.id === t?.id);
          o && (Me.setHub({ icon: o.icon, title: o.title, desc: o.desc, active: !0 }), Me.setActiveSector(o.id), Me.setBeam(o.angleDeg, oo.length));
        } else e === "sector:leave" && (Me.setActiveSector(null), Me.setBeam(null, 0), Me.setHub(q.mode === "shortcuts" ? { icon: "🔙", title: g("navwheel.shortcuts") } : q.mode === "tools" ? { icon: "🧰", title: g("navwheel.tools") } : null));
      }), window.addEventListener("logicweaver:dock-modules-changed", vi), window.addEventListener("pointermove", wi, { passive: !0 }), window.addEventListener("mousedown", yi, !0), window.addEventListener("auxclick", bi, !0), window.addEventListener("keydown", ki, !0), Zt = (e, t) => {
        t === "local" && (e.siteShelfLinks || e.logicweaverNavWheelShortcutsV1) && this.loadShortcuts();
      }, _t()?.onChanged?.addListener(Zt);
      try {
        if (!Xt) return;
        es = !1, Me.setVisibility(!1);
      } catch {
      }
      await this.loadShortcuts(), it();
    }
  },
  stop() {
    Xt = !1, gn?.(), gn = null, Me.setActionHandler(null), window.removeEventListener("logicweaver:dock-modules-changed", vi), window.removeEventListener("pointermove", wi), window.removeEventListener("mousedown", yi, !0), window.removeEventListener("auxclick", bi, !0), window.removeEventListener("keydown", ki, !0), Zt && _t()?.onChanged?.removeListener(Zt), Zt = null;
  },
  async loadShortcuts() {
    try {
      const e = await _t()?.local?.get(["siteShelfLinks", "logicweaverNavWheelShortcutsV1"]);
      if (!Xt) return;
      const t = e?.siteShelfLinks?.length ? e.siteShelfLinks : e?.logicweaverNavWheelShortcutsV1;
      On = (Array.isArray(t) ? t : []).map((o, n) => ({
        id: String(o.id || `wheel-${n}`),
        title: String(o.title || o.url || g("navwheel.site")),
        desc: String(o.url || ""),
        url: String(o.url || ""),
        icon: sa(o)
      })), q.mode === "shortcuts" && it();
    } catch (e) {
      console.warn("[NavWheel] 读取快捷方式失败", e);
    }
  },
  open(e, t) {
    Dt(e ?? ft.x, t ?? ft.y);
  },
  close: Lt,
  get isEditingShortcuts() {
    return nt;
  },
  isLinkInWheel(e) {
    return e ? On.some((t) => t.url === e) : !1;
  },
  toggleEditingShortcuts: os,
  handleLinkSelection: oa,
  removeShortcut: na,
  toggle(e = !1) {
    q.isExpanded ? Lt() : e ? Dt(ft.x, ft.y) : Dt();
  },
  toggleTools(e = !0) {
    q.isExpanded && q.mode === "tools" ? Lt() : Dt(
      e ? ft.x : q.ballPosition.x,
      e ? ft.y : q.ballPosition.y,
      "tools"
    );
  },
  setMode(e) {
    zo(e);
  }
};
class Ft {
  constructor() {
    this.activeShortcuts = { ...nn }, this.isListenerBound = !1, this.storageListenerBound = !1, this.shortcutReadVersion = 0, this.initShortcuts();
  }
  static getInstance() {
    return Ft.instance || (Ft.instance = new Ft()), Ft.instance;
  }
  getShortcuts() {
    return { ...this.activeShortcuts };
  }
  async setShortcut(t, o) {
    if (typeof t != "string" || !t || typeof o != "string")
      throw new Error("快捷键参数无效，未保存");
    if (typeof chrome > "u" || !chrome.storage?.local)
      throw new Error("快捷键存储不可用，未保存");
    const { optionsService: n, SHORTCUT_STORAGE_KEY: r } = await import("./options.service-CEqV1rLO.js").then((S) => S.d), u = (await Tn(r))[r], p = { ...u || {}, [t]: o }, l = this.shortcutReadVersion, b = await n.saveSettings(
      { [r]: p },
      { [r]: u }
    );
    l === this.shortcutReadVersion && (++this.shortcutReadVersion, this.applyShortcutOverrides(b[r]));
  }
  applyShortcutOverrides(t) {
    const o = t && typeof t == "object" && !Array.isArray(t) ? Object.entries(t).filter((n) => Object.prototype.hasOwnProperty.call(nn, n[0]) && typeof n[1] == "string") : [];
    this.activeShortcuts = { ...nn, ...Object.fromEntries(o) };
  }
  async initShortcuts() {
    if (!(typeof chrome > "u" || !chrome.storage?.local))
      try {
        !this.storageListenerBound && chrome.storage?.onChanged?.addListener && (chrome.storage.onChanged.addListener((n, r) => {
          r === "local" && Object.prototype.hasOwnProperty.call(n, "customShortcuts") && (++this.shortcutReadVersion, this.applyShortcutOverrides(n.customShortcuts.newValue));
        }), this.storageListenerBound = !0);
        const t = ++this.shortcutReadVersion, o = await Tn("customShortcuts");
        t === this.shortcutReadVersion && this.applyShortcutOverrides(o?.customShortcuts);
      } catch {
      }
  }
  /**
   * 分发触发指定工具的快捷动作
   */
  triggerToolShortcut(t) {
    if (!t || !di(t)) return !1;
    if (Ye(t))
      return Ne.handleToolClick(t), !0;
    switch (t) {
      case "bookmarks":
        return Nn.toggle(), !0;
      case "settings":
        return xt.open(), !0;
      case "nav-wheel":
        return dt.toggle(!0), !0;
      case "toolbox":
        return dt.toggleTools(!0), !0;
      case "search": {
        if (xt.state.isOpen && xt.close(), typeof document < "u") {
          const o = document.getElementById("search-input");
          if (o)
            return o.scrollIntoView({ block: "center", behavior: "auto" }), o.focus(), o.select(), !0;
        }
        return !1;
      }
      default: {
        const o = window.LogicWeaverWindowTabs;
        return o?.isOpen?.(t) ? (o.isActive?.(t) ? o.minimize(t) : o.activate(t), !0) : o?.open ? (o.open(t), !0) : !1;
      }
    }
  }
  /**
   * 绑定全局键盘监听器
   */
  bindGlobalListener() {
    this.isListenerBound || typeof window > "u" || (this.isListenerBound = !0, window.addEventListener(
      "keydown",
      (t) => {
        if (zn.active || t.defaultPrevented || t.isComposing || t.repeat || t.target && (t.target.matches("input, textarea, select") || t.target.isContentEditable) && !t.altKey && !t.ctrlKey && !t.metaKey)
          return;
        const n = zs(t);
        if (!n) return;
        const r = n.toLowerCase();
        for (const [a, u] of Object.entries(this.activeShortcuts))
          if (!(!u || !di(a)) && u.toLowerCase().replace(/^cmd\+/, "meta+") === r) {
            t.preventDefault(), t.stopPropagation(), this.triggerToolShortcut(a);
            break;
          }
      },
      !0
    ));
  }
}
const ns = Ft.getInstance();
function ra(e, t) {
  window.LogicWeaverStartupIntro = yt, window.LogicWeaverNotifications = fe, window.LogicWeaverWindowManager = Ne, window.LogicWeaverWindowTabs = Ne, window.LogicWeaverDomFreezer = Vs;
  try {
    Ur.init();
  } catch (o) {
    console.error("[ProfileService] init failed:", o);
  }
  window.LogicWeaverBookmarksService = Ri, window.LogicWeaverWeather = je, window.LogicWeaverClock = ro, window.LogicWeaverSearch = $s, Object.defineProperty(window, "LogicWeaverAiHotService", {
    configurable: !0,
    get: () => {
      import("./aihot.service-D49TXU7q.js").then((o) => o.d).then(({ aiHotService: o }) => {
        Object.defineProperty(window, "LogicWeaverAiHotService", {
          value: o,
          writable: !0,
          configurable: !0
        });
      });
    }
  }), window.LogicWeaverHomeMusic = rt, window.LogicWeaverProfileMenu = uo, window.LogicWeaverWorkspaceLaunchers = Vr, window.LogicWeaverMacDock = vt, window.enterFullscreenCard = (o) => so.enter(o), window.exitFullscreenCard = () => so.exit(), window.LogicWeaverBackgroundLibrary = pi, window.LogicWeaverNotificationCenter = no, window.LogicWeaverBookmarkMenu = Fn, window.LogicWeaverSettings = xt, window.LogicWeaverClockSettings = he, window.LogicWeaverBiliTheater = Vn, window.getBiliJct = () => Zs.getBiliJct(), window.triggerToolShortcut = (o) => ns.triggerToolShortcut(o), window.LogicWeaverTodoistTaskList = Ws, window.LogicWeaverBiliFavorites = ji, window.LogicWeaverBiliRadioTape = er, window.LogicWeaverBiliOrganizerDialogs = qs, window.LogicWeaverBiliUpGroupManager = Ys, window.LogicWeaverBiliUpPreview = qr, window.LogicWeaverAihotFeed = zi, window.LogicWeaverTodoistMainWorkspace = Ao, window.showWindowsToast = (o) => {
    if (!o) return null;
    const n = on(o.target) || ci(o.url) || (o.appType === "bili" ? Ns([o.title, o.subtitle, o.message].filter((r) => typeof r == "string").join(" ")) : void 0);
    return fe.show({
      ...o,
      target: n,
      onClick: () => {
        if (typeof o?.onClick == "function") return o.onClick();
        if (n) return no.openTarget(n);
        if (o?.url) {
          window.open(o.url, "_blank");
          return;
        }
      }
    });
  }, window.showToast = (o, n = !1, r = 3200) => window.showWindowsToast({
    appName: "系统提醒",
    icon: n ? "assets/error.svg" : "assets/logo.png",
    title: n ? "操作提醒" : "系统提醒",
    subtitle: o,
    duration: r
  }), window.showBiliToast = (o, n = 3200, r = {}) => {
    const a = typeof n == "object" && n ? n : r, u = typeof n == "number" ? n : 3200, p = a.isError || /失败|错误|异常|未获取|未找到/i.test(o), l = a.title || (p ? "B站操作未完成" : "哔哩哔哩"), b = a.subtitle || (o.length > 36 ? "" : o), S = a.message || (a.subtitle || o.length > 36 ? o : ""), $ = {
      id: a.id || `bili_toast_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      appType: "bili",
      appName: "哔哩哔哩",
      icon: "assets/bilibili.svg",
      title: l,
      subtitle: b || o,
      message: S && S !== b ? S : "",
      showActions: !!(a.showActions || a.actionLabel),
      actionLabel: a.actionLabel || "",
      onClick: a.onClick || null,
      target: on(a.target) || ci(a.url) || on({ type: "bili-video", bvid: a.bvid, aid: a.aid ? String(a.aid) : void 0 }),
      url: a.url,
      duration: Math.max(3e3, u)
    };
    return window.showWindowsToast($);
  }, window.showFetchToast = (o, n, r = "", a = "assets/logo.png", u = 3200) => window.showWindowsToast({
    appName: o,
    title: n,
    subtitle: r,
    icon: a || "assets/logo.png",
    duration: u,
    showActions: !1,
    actionLabel: "",
    appType: "fetch"
  }), window.LogicWeaverKineticDrag = sr, window.setLauncherBackground = (o) => jn.setWallpaper(o), window.backgroundDbClear = (o) => Hs(o), window.openBackgroundHistory = () => pi.openDialog(), fi("biliMiniPlayer", Js.machine), fi("neteaseAuth", rt.authMachine), window.__TAB_MACHINES__ = Yr();
}
const De = ge({
  isOpen: !1,
  query: "",
  selectedIndex: 0
});
let Mo = null;
const is = {
  get state() {
    return De;
  },
  open() {
    De.isOpen || (De.isOpen = !0, De.query = "", De.selectedIndex = 0, Mo = Ne.pushModalCloser(() => (this.close(), !0)));
  },
  close() {
    De.isOpen && (De.isOpen = !1, De.query = "", De.selectedIndex = 0, Mo && (Mo(), Mo = null));
  },
  toggle() {
    De.isOpen ? this.close() : this.open();
  },
  setQuery(e) {
    De.query = e, De.selectedIndex = 0;
  },
  selectNext(e) {
    e <= 0 || (De.selectedIndex = (De.selectedIndex + 1) % e);
  },
  selectPrev(e) {
    e <= 0 || (De.selectedIndex = (De.selectedIndex - 1 + e) % e);
  },
  async executeCommand(e) {
    this.close();
    try {
      await Kn.execute(e.id, void 0, "command-palette");
    } catch (t) {
      console.warn(`[CommandPalette] Failed to execute ${e.id}:`, t);
    }
  }
};
typeof window < "u" && window.addEventListener("keydown", (e) => {
  if (zn.active || e.defaultPrevented || e.isComposing || e.repeat) return;
  const t = (e.key || "").toLowerCase(), o = (e.ctrlKey || e.metaKey) && t === "k", n = e.altKey && (e.code === "Space" || t === " ");
  (o || n) && (e.preventDefault(), e.stopPropagation(), is.toggle());
}, !0);
function aa(e) {
  e.register({
    id: "palette.toggle",
    title: "打开全局命令中心 (Spotlight)",
    category: "界面",
    keywords: ["命令", "palette", "spotlight", "raycast", "搜索", "cmd"],
    concurrency: "drop",
    run: () => is.toggle()
  }), e.register({
    id: "intro.skip",
    title: "跳过开屏动画",
    category: "界面",
    keywords: ["开屏", "启动", "skip"],
    concurrency: "drop",
    enabled: () => yt.enabled && !yt.finished,
    run: () => yt.skip("COMMAND SKIP")
  }), e.register({
    id: "notifications.clear",
    title: "关闭当前 Toast",
    category: "通知",
    keywords: ["toast", "关闭"],
    description: "只关闭浮动提示，不删除通知中心历史",
    concurrency: "drop",
    enabled: () => fe.size > 0,
    run: () => fe.clear()
  }), e.register({
    id: "weather.refresh",
    title: "刷新天气数据",
    category: "天气",
    description: "重新拉取当前城市的气象预报",
    keywords: ["天气", "weather", "气温", "预报"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverWeather?.refresh == "function",
    run: () => window.LogicWeaverWeather?.refresh()
  }), e.register({
    id: "weather.change-location",
    title: "切换天气城市",
    category: "天气",
    description: "弹出城市搜索选择气象城市",
    keywords: ["天气", "城市", "地点", "location"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverWeather?.changeLocation == "function",
    run: () => window.LogicWeaverWeather?.changeLocation()
  }), e.register({
    id: "clock.open-settings",
    title: "时钟个性化设置",
    category: "时钟",
    description: "弹出时钟字体、颜色与时区设置菜单",
    keywords: ["时钟", "clock", "字体", "时区", "颜色"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverClock?.openSettings == "function",
    run: () => window.LogicWeaverClock?.openSettings()
  }), e.register({
    id: "search.focus",
    title: "聚焦搜索框",
    category: "搜索",
    description: "聚焦首屏中央搜索框并全选内容",
    keywords: ["搜索", "search", "输入", "查找"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverSearch?.focus == "function",
    run: () => window.LogicWeaverSearch?.focus()
  }), e.register({
    id: "search.cycle-mode",
    title: "切换搜索模式",
    category: "搜索",
    description: "在网页、B站、GitHub、网易云等搜索模式之间切换",
    keywords: ["搜索模式", "bilibili", "github", "netease"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverSearch?.cycleMode == "function",
    run: () => window.LogicWeaverSearch?.cycleMode()
  }), e.register({
    id: "music.toggle-play",
    title: "播放 / 暂停音乐",
    category: "音乐",
    description: "切换音乐播放或暂停状态",
    keywords: ["播放", "暂停", "play", "pause", "music", "塞壬唱片"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverHomeMusic?.togglePlay == "function",
    run: () => window.LogicWeaverHomeMusic?.togglePlay()
  }), e.register({
    id: "music.next",
    title: "播放下一首音乐",
    category: "音乐",
    description: "切换到下一首曲目",
    keywords: ["下一首", "next", "切歌"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverHomeMusic?.next == "function",
    run: () => window.LogicWeaverHomeMusic?.next()
  }), e.register({
    id: "music.prev",
    title: "播放上一首音乐",
    category: "音乐",
    description: "切换到上一首曲目",
    keywords: ["上一首", "prev"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverHomeMusic?.prev == "function",
    run: () => window.LogicWeaverHomeMusic?.prev()
  }), e.register({
    id: "music.open-siren",
    title: "打开塞壬唱片模块",
    category: "音乐",
    description: "打开明日方舟塞壬唱片官方原声模块",
    keywords: ["塞壬", "唱片", "原声", "siren"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverHomeMusic?.togglePicker == "function",
    run: () => window.LogicWeaverHomeMusic?.togglePicker()
  }), e.register({
    id: "music.open-netease",
    title: "打开网易云模块",
    category: "音乐",
    description: "打开网易云音乐工作区",
    keywords: ["网易云", "音乐", "netease"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverHomeMusic?.openPanel == "function",
    run: () => window.LogicWeaverHomeMusic?.openPanel()
  }), e.register({
    id: "github.refresh",
    title: "刷新 GitHub Star",
    category: "GitHub",
    keywords: ["仓库", "收藏", "repository", "star"],
    concurrency: "drop",
    enabled: () => !!(document.getElementById("vue-spa-root") || document.getElementById("vue-github-workspace-root")),
    run: () => {
      import("./github.service-Dkf5mQVW.js").then((t) => t.p).then(({ gitHubService: t }) => t.refreshRepositories());
    }
  }), e.register({
    id: "todoist.open",
    title: "打开 Todoist",
    category: "Todoist",
    keywords: ["任务", "待办", "todo"],
    concurrency: "drop",
    enabled: () => !!document.getElementById("vue-spa-root"),
    run: () => Ao.open()
  }), e.register({
    id: "todoist.refresh",
    title: "刷新 Todoist",
    category: "Todoist",
    keywords: ["任务", "同步", "待办"],
    concurrency: "drop",
    enabled: () => !!document.getElementById("vue-spa-root"),
    run: () => Ao.refresh()
  }), e.register({
    id: "todoist.quick-add",
    title: "快速添加 Todoist 任务",
    category: "Todoist",
    keywords: ["新建", "任务", "quick add"],
    concurrency: "drop",
    enabled: () => !!document.getElementById("vue-spa-root"),
    run: () => {
      Ao.open(), window.setTimeout(() => {
        document.querySelector(".todoist-column-add")?.click();
      }, 80);
    }
  }), e.register({
    id: "notifications.open-history",
    title: "打开通知中心",
    category: "通知",
    description: "查看保留的重要通知和未读记录",
    keywords: ["通知", "未读", "toast", "历史"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverProfileMenu?.trigger == "function",
    run: () => window.LogicWeaverProfileMenu?.trigger("messages")
  }), e.register({
    id: "profile.refresh",
    title: "刷新 B站账号信息",
    category: "账号",
    description: "重新读取B站用户和消息信息",
    keywords: ["刷新", "账号", "bilibili"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverProfileMenu?.trigger == "function",
    run: () => window.LogicWeaverProfileMenu?.trigger("refresh")
  }), e.register({
    id: "workspace.open-ai",
    title: "打开 AI 助手",
    category: "工作区",
    description: "展开侧边或悬浮 AI 对话助手",
    keywords: ["ai", "助手", "chat", "llm"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverWorkspaceLaunchers?.openWorkspace == "function",
    run: () => window.LogicWeaverWorkspaceLaunchers?.openWorkspace("ai")
  }), e.register({
    id: "workspace.open-todoist",
    title: "打开 Todoist 工作区",
    category: "工作区",
    description: "打开常驻 Todoist 任务工作区",
    keywords: ["todoist", "任务", "待办"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverWorkspaceLaunchers?.openWorkspace == "function",
    run: () => window.LogicWeaverWorkspaceLaunchers?.openWorkspace("todoist")
  }), e.register({
    id: "dock.go-home",
    title: "回到主页视窗",
    category: "Dock",
    description: "退出全屏卡片并平滑滚动回首屏主页",
    keywords: ["主页", "home", "dock"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverMacDock?.triggerItem == "function",
    run: () => window.LogicWeaverMacDock?.triggerItem("home", "home-launcher")
  }), e.register({
    id: "dock.open-bilibili",
    title: "打开 B站全屏收藏",
    category: "Dock",
    description: "展开 B站收藏卡片或切换全屏",
    keywords: ["bilibili", "b站", "收藏"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverMacDock?.triggerItem == "function",
    run: () => window.LogicWeaverMacDock?.triggerItem("target", "daily-bilibili")
  }), e.register({
    id: "dock.open-github",
    title: "打开 GitHub 卡片",
    category: "Dock",
    description: "展开 GitHub 仓库卡片或切换全屏",
    keywords: ["github", "仓库"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverMacDock?.triggerItem == "function",
    run: () => window.LogicWeaverMacDock?.triggerItem("target", "card-github")
  }), e.register({
    id: "wallpaper.open-dialog",
    title: "打开壁纸库",
    category: "壁纸",
    description: "打开壁纸历史与导入视窗",
    keywords: ["壁纸", "wallpaper", "背景"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverBackgroundLibrary?.openDialog == "function",
    run: () => window.LogicWeaverBackgroundLibrary?.openDialog()
  }), e.register({
    id: "wallpaper.close-dialog",
    title: "关闭壁纸库",
    category: "壁纸",
    description: "关闭壁纸历史视窗",
    keywords: ["关闭壁纸", "close wallpaper"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverBackgroundLibrary?.closeDialog == "function",
    run: () => window.LogicWeaverBackgroundLibrary?.closeDialog()
  }), e.register({
    id: "wallpaper.reset",
    title: "恢复默认壁纸",
    category: "壁纸",
    description: "重置为默认纯色主题壁纸",
    keywords: ["重置壁纸", "reset wallpaper"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverBackgroundLibrary?.resetDefault == "function",
    run: () => window.LogicWeaverBackgroundLibrary?.resetDefault()
  }), e.register({
    id: "notifications.close-history",
    title: "关闭通知中心",
    category: "通知",
    keywords: ["关闭通知"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverNotificationCenter?.close == "function",
    run: () => window.LogicWeaverNotificationCenter?.close()
  }), e.register({
    id: "browser-tabs.open",
    title: "标签页管理",
    category: "浏览器",
    keywords: ["标签页", "tabs"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverProfileMenu?.trigger == "function",
    run: () => window.LogicWeaverProfileMenu?.trigger("tabs")
  }), e.register({
    id: "bookmark.close-menu",
    title: "关闭书签操作菜单",
    category: "书签",
    description: "关闭书签右键操作与备注编辑菜单",
    keywords: ["书签菜单", "close bookmark menu"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverBookmarkMenu?.closeMenu == "function",
    run: () => window.LogicWeaverBookmarkMenu?.closeMenu()
  }), e.register({
    id: "settings.open",
    title: "打开设置中心",
    category: "设置",
    description: "打开全局新标签页偏好设置对话框",
    keywords: ["偏好设置", "options", "settings"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverSettings?.open == "function",
    run: () => window.LogicWeaverSettings?.open()
  }), e.register({
    id: "settings.close",
    title: "关闭设置中心",
    category: "设置",
    description: "关闭并释放新标签页设置对话框",
    keywords: ["关闭设置", "close settings"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverSettings?.close == "function",
    run: () => window.LogicWeaverSettings?.close()
  }), e.register({
    id: "clock.open-settings-menu",
    title: "打开时钟个性化设置",
    category: "时钟",
    description: "呼出中央时钟字体、颜色与时区偏好配置菜单",
    keywords: ["时钟字体", "时钟颜色", "时钟时区", "clock settings"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverClockSettings?.open == "function",
    run: () => window.LogicWeaverClockSettings?.open()
  }), e.register({
    id: "clock.close-settings-menu",
    title: "关闭时钟设置菜单",
    category: "时钟",
    description: "关闭中央时钟偏好配置右键菜单",
    keywords: ["关闭时钟菜单", "close clock settings"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverClockSettings?.close == "function",
    run: () => window.LogicWeaverClockSettings?.close()
  }), e.register({
    id: "bilibili.open-theater",
    title: "打开B站视频剧场",
    category: "Bilibili",
    description: "打开B站沉浸视频播放与评论区弹窗",
    keywords: ["B站播放", "bilibili theater", "视频评论"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverBiliTheater?.open == "function",
    run: () => window.LogicWeaverBiliTheater?.open()
  }), e.register({
    id: "bilibili.close-theater",
    title: "关闭B站视频剧场",
    category: "Bilibili",
    description: "关闭B站沉浸视频播放弹窗并停止播放",
    keywords: ["关闭B站", "close bilibili theater"],
    concurrency: "drop",
    enabled: () => typeof window.LogicWeaverBiliTheater?.close == "function",
    run: () => window.LogicWeaverBiliTheater?.close()
  });
}
const xi = "lw-icon-sprite", ss = {
  bell: '<symbol id="lw-icon-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></symbol>',
  bookmark: '<symbol id="lw-icon-bookmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18l-6-4-6 4z"/></symbol>',
  calendar: '<symbol id="lw-icon-calendar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></symbol>',
  check: '<symbol id="lw-icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></symbol>',
  close: '<symbol id="lw-icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></symbol>',
  copy: '<symbol id="lw-icon-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></symbol>',
  download: '<symbol id="lw-icon-download" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></symbol>',
  edit: '<symbol id="lw-icon-edit" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></symbol>',
  "external-link": '<symbol id="lw-icon-external-link" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></symbol>',
  folder: '<symbol id="lw-icon-folder" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></symbol>',
  headphones: '<symbol id="lw-icon-headphones" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></symbol>',
  heart: '<symbol id="lw-icon-heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12.57 12 20l-7.5-7.43A5 5 0 1 1 12 6.01a5 5 0 1 1 7.5 6.56Z" fill="var(--lw-heart-fill, none)"/></symbol>',
  history: '<symbol id="lw-icon-history" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></symbol>',
  home: '<symbol id="lw-icon-home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></symbol>',
  inbox: '<symbol id="lw-icon-inbox" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></symbol>',
  "map-pin": '<symbol id="lw-icon-map-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></symbol>',
  minus: '<symbol id="lw-icon-minus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></symbol>',
  music: '<symbol id="lw-icon-music" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></symbol>',
  pause: '<symbol id="lw-icon-pause" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></symbol>',
  play: '<symbol id="lw-icon-play" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></symbol>',
  plus: '<symbol id="lw-icon-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></symbol>',
  refresh: '<symbol id="lw-icon-refresh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></symbol>',
  "repeat-one": '<symbol id="lw-icon-repeat-one" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 2 21 6 17 10"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 22 3 18 7 14"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/><path d="M11 10h1v5"/><path d="M10.5 15h3"/></symbol>',
  repeat: '<symbol id="lw-icon-repeat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></symbol>',
  search: '<symbol id="lw-icon-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></symbol>',
  settings: '<symbol id="lw-icon-settings" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></symbol>',
  shuffle: '<symbol id="lw-icon-shuffle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></symbol>',
  "skip-back": '<symbol id="lw-icon-skip-back" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="19 20 9 12 19 4 19 20"/><path d="M5 19V5"/></symbol>',
  "skip-forward": '<symbol id="lw-icon-skip-forward" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><path d="M19 5v14"/></symbol>',
  star: '<symbol id="lw-icon-star" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></symbol>',
  trash: '<symbol id="lw-icon-trash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></symbol>',
  upload: '<symbol id="lw-icon-upload" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M5 21h14"/></symbol>',
  "cloud-lightning": '<symbol id="lw-icon-cloud-lightning" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 16H8a4.8 4.8 0 1 1 .85-9.52A5.8 5.8 0 0 1 20 8.3 3.9 3.9 0 0 1 17.5 16Z" fill="var(--lw-wx-cloud, #94a3b8)" stroke="var(--lw-wx-cloud-stroke, var(--lw-wx-cloud, #64748b))" stroke-width="1.75"/><path d="m13 11.5-2.5 4.5h3.5l-2 4.5" stroke="var(--lw-wx-bolt, #f59e0b)" stroke-width="1.85"/></symbol>',
  "cloud-rain": '<symbol id="lw-icon-cloud-rain" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 16.5H8a4.8 4.8 0 1 1 .85-9.52A5.8 5.8 0 0 1 20 8.8a3.9 3.9 0 0 1-2.5 7.7Z" fill="var(--lw-wx-cloud, #94a3b8)" stroke="var(--lw-wx-cloud-stroke, var(--lw-wx-cloud, #64748b))" stroke-width="1.75"/><path d="M8.5 19.5v2M12 18.5v2.5M15.5 19.5v2" stroke="var(--lw-wx-rain, #3b82f6)" stroke-width="1.85"/></symbol>',
  "cloud-sun": '<symbol id="lw-icon-cloud-sun" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="15.5" cy="8.5" r="3" fill="var(--lw-wx-sun, #f59e0b)" stroke="var(--lw-wx-sun, #f59e0b)" stroke-width="1.4"/><path d="M15.5 3v1.2M21 8.5h-1.2M19.4 4.6l-.85.85M11.6 4.6l.85.85" stroke="var(--lw-wx-sun, #f59e0b)" stroke-width="1.5"/><path d="M16 19H7.5a4.5 4.5 0 1 1 .8-8.93A5.5 5.5 0 0 1 18.8 11.5 3.8 3.8 0 0 1 16 19Z" fill="var(--lw-wx-cloud, #94a3b8)" stroke="var(--lw-wx-cloud-stroke, var(--lw-wx-cloud, #64748b))" stroke-width="1.75"/></symbol>',
  cloud: '<symbol id="lw-icon-cloud" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H8a5 5 0 1 1 .9-9.92A6 6 0 0 1 20.4 11a4 4 0 0 1-2.9 8Z" fill="var(--lw-wx-cloud, #94a3b8)" stroke="var(--lw-wx-cloud-stroke, var(--lw-wx-cloud, #64748b))" stroke-width="1.75"/></symbol>',
  moon: '<symbol id="lw-icon-moon" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.8 6.8 0 0 0 9.7 9.7Z" fill="var(--lw-wx-moon, #818cf8)" stroke="var(--lw-wx-moon, #6366f1)" stroke-width="1.75"/></symbol>',
  snowflake: '<symbol id="lw-icon-snowflake" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12" stroke="var(--lw-wx-snow, #38bdf8)" stroke-width="1.75"/><line x1="12" y1="3" x2="12" y2="21" stroke="var(--lw-wx-snow, #38bdf8)" stroke-width="1.75"/><path d="m19 15-3-3 3-3M5 9l3 3-3 3M15 5l-3 3-3-3M9 19l3-3 3 3" stroke="var(--lw-wx-snow, #38bdf8)" stroke-width="1.6"/></symbol>',
  sun: '<symbol id="lw-icon-sun" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2" fill="var(--lw-wx-sun, #f59e0b)" stroke="var(--lw-wx-sun, #f59e0b)" stroke-width="1.5"/><path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" stroke="var(--lw-wx-sun, #f59e0b)" stroke-width="1.8"/></symbol>',
  umbrella: '<symbol id="lw-icon-umbrella" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9.05 9.05 0 0 0-18 0Z" fill="var(--lw-wx-rain, #3b82f6)" stroke="var(--lw-wx-rain, #3b82f6)" stroke-width="1.75"/><path d="M12 12v7.5a2 2 0 0 0 4 0M12 2.5v1" stroke="var(--lw-wx-rain, #3b82f6)" stroke-width="1.75"/></symbol>',
  flame: '<symbol id="lw-icon-flame" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.75"/></symbol>',
  newspaper: '<symbol id="lw-icon-newspaper" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" stroke="currentColor" stroke-width="1.75"/><path d="M18 14h-8M15 18h-5" stroke="currentColor" stroke-width="1.75"/><rect x="10" y="6" width="8" height="4" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.5"/></symbol>',
  sparkles: '<symbol id="lw-icon-sparkles" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.75"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" stroke="currentColor" stroke-width="1.6"/></symbol>',
  trophy: '<symbol id="lw-icon-trophy" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" stroke="currentColor" stroke-width="1.75"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.75"/></symbol>',
  zap: '<symbol id="lw-icon-zap" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.75"/></symbol>'
}, _i = {
  "☀️": "sun",
  "☀": "sun",
  "🌤️": "cloud-sun",
  "🌤": "cloud-sun",
  "⛅": "cloud-sun",
  "☁️": "cloud",
  "☁": "cloud",
  "🌧️": "cloud-rain",
  "🌧": "cloud-rain",
  "🌦️": "cloud-rain",
  "⛈️": "cloud-lightning",
  "⛈": "cloud-lightning",
  "❄️": "snowflake",
  "❄": "snowflake",
  "🌫️": "cloud",
  "🌫": "cloud",
  "☂️": "umbrella",
  "☂": "umbrella",
  "🌙": "moon",
  "🔍": "search",
  "⭐": "star",
  "🌟": "star",
  "📁": "folder",
  "📥": "inbox",
  "📅": "calendar",
  "📆": "calendar",
  "🔔": "bell",
  "⚙": "settings",
  "⚙️": "settings",
  "⚡": "zap",
  "🔥": "flame",
  "🏆": "trophy",
  "📰": "newspaper",
  "✨": "sparkles",
  "✏️": "edit",
  "✏": "edit",
  "🗑️": "trash",
  "🗑": "trash"
};
function Pn(e) {
  return typeof e == "string" && Object.prototype.hasOwnProperty.call(ss, e);
}
function vn(e, t) {
  if (Pn(e)) return e;
  if (typeof e == "string") {
    const o = e.trim();
    if (Pn(o)) return o;
    if (Object.prototype.hasOwnProperty.call(_i, o))
      return _i[o];
  }
  return t ?? null;
}
function Rn(e = typeof document < "u" ? document : void 0) {
  if (!e || e.getElementById(xi)) return;
  const t = e.body || e.documentElement;
  if (!t) return;
  const o = e.createElementNS("http://www.w3.org/2000/svg", "svg");
  o.id = xi, o.setAttribute("aria-hidden", "true"), o.style.position = "absolute", o.style.width = "0", o.style.height = "0", o.style.overflow = "hidden", o.style.pointerEvents = "none";
  const n = e.createElementNS("http://www.w3.org/2000/svg", "defs");
  n.innerHTML = Object.values(ss).join(""), o.appendChild(n), t.prepend(o);
}
const la = ["width", "height"], ca = ["href"], da = /* @__PURE__ */ ce({
  __name: "AppIcon",
  props: {
    name: {},
    size: { default: 16 },
    spin: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e;
    Rn(), ze(() => Rn());
    const o = W(() => Pn(t.name) ? `#lw-icon-${t.name}` : "");
    return (n, r) => (d(), m("svg", {
      class: V(["lw-app-icon", { "is-spin": e.spin }]),
      width: e.size,
      height: e.size,
      "aria-hidden": "true"
    }, [
      i("use", { href: o.value }, null, 8, ca)
    ], 10, la));
  }
}), Ue = /* @__PURE__ */ Ae(da, [["__scopeId", "data-v-e6e459c6"]]), Ci = [
  { name: "深圳", admin: "广东", pinyin: "shenzhen" },
  { name: "武汉", admin: "湖北", pinyin: "wuhan" },
  { name: "北京", admin: "北京", pinyin: "beijing" },
  { name: "上海", admin: "上海", pinyin: "shanghai" },
  { name: "广州", admin: "广东", pinyin: "guangzhou" },
  { name: "成都", admin: "四川", pinyin: "chengdu" },
  { name: "杭州", admin: "浙江", pinyin: "hangzhou" },
  { name: "重庆", admin: "重庆", pinyin: "chongqing" },
  { name: "南京", admin: "江苏", pinyin: "nanjing" },
  { name: "西安", admin: "陕西", pinyin: "xian" },
  { name: "苏州", admin: "江苏", pinyin: "suzhou" },
  { name: "天津", admin: "天津", pinyin: "tianjin" },
  { name: "郑州", admin: "河南", pinyin: "zhengzhou" },
  { name: "长沙", admin: "湖南", pinyin: "changsha" },
  { name: "东莞", admin: "广东", pinyin: "dongguan" },
  { name: "佛山", admin: "广东", pinyin: "foshan" },
  { name: "宁波", admin: "浙江", pinyin: "ningbo" },
  { name: "青岛", admin: "山东", pinyin: "qingdao" },
  { name: "合肥", admin: "安徽", pinyin: "hefei" },
  { name: "福州", admin: "福建", pinyin: "fuzhou" },
  { name: "厦门", admin: "福建", pinyin: "xiamen" },
  { name: "济南", admin: "山东", pinyin: "jinan" },
  { name: "沈阳", admin: "辽宁", pinyin: "shenyang" },
  { name: "大连", admin: "辽宁", pinyin: "dalian" },
  { name: "哈尔滨", admin: "黑龙江", pinyin: "haerbin" },
  { name: "长春", admin: "吉林", pinyin: "changchun" },
  { name: "昆明", admin: "云南", pinyin: "kunming" },
  { name: "贵阳", admin: "贵州", pinyin: "guiyang" },
  { name: "南宁", admin: "广西", pinyin: "nanning" },
  { name: "乌鲁木齐", admin: "新疆", pinyin: "wulumuqi" },
  { name: "兰州", admin: "甘肃", pinyin: "lanzhou" },
  { name: "海口", admin: "海南", pinyin: "haikou" },
  { name: "三亚", admin: "海南", pinyin: "sanya" },
  { name: "银川", admin: "宁夏", pinyin: "yinchuan" },
  { name: "西宁", admin: "青海", pinyin: "xining" },
  { name: "呼和浩特", admin: "内蒙古", pinyin: "huhehaote" },
  { name: "拉萨", admin: "西藏", pinyin: "lasa" },
  { name: "石家庄", admin: "河北", pinyin: "shijiazhuang" },
  { name: "太原", admin: "山西", pinyin: "taiyuan" },
  { name: "南昌", admin: "江西", pinyin: "nanchang" },
  { name: "无锡", admin: "江苏", pinyin: "wuxi" },
  { name: "香港", admin: "中国香港", pinyin: "xianggang" },
  { name: "澳门", admin: "中国澳门", pinyin: "aomen" },
  { name: "台北", admin: "中国台湾", pinyin: "taibei" },
  { name: "Tokyo", admin: "日本", pinyin: "tokyo" },
  { name: "London", admin: "英国", pinyin: "london" },
  { name: "New York", admin: "美国", pinyin: "newyork" }
];
function $o(e) {
  return e === 0 ? { emoji: "☀️", label: g("weather.condition.clear") } : e <= 2 ? { emoji: "🌤️", label: g("weather.condition.mainlyClear") } : e === 3 ? { emoji: "☁️", label: g("weather.condition.cloudy") } : e === 45 || e === 48 ? { emoji: "🌫️", label: g("weather.condition.fog") } : e >= 51 && e <= 57 ? { emoji: "🌦️", label: g("weather.condition.drizzle") } : e >= 61 && e <= 67 ? { emoji: "🌧️", label: g("weather.condition.rain") } : e >= 71 && e <= 77 ? { emoji: "🌨️", label: g("weather.condition.snow") } : e >= 80 && e <= 82 ? { emoji: "🌧️", label: g("weather.condition.rainShower") } : e >= 85 && e <= 86 ? { emoji: "🌨️", label: g("weather.condition.snowShower") } : e >= 95 ? { emoji: "⛈️", label: g("weather.condition.thunderstorm") } : { emoji: "🌡️", label: g("weather.condition.unknown") };
}
class Wt {
  constructor() {
    this.currentCity = "武汉", this.isRefreshing = !1, this.activeRequestId = 0, this.lastRawForecastData = null, this.initStorage();
  }
  static getInstance() {
    return Wt.instance || (Wt.instance = new Wt()), Wt.instance;
  }
  cancel() {
    this.activeRequestId++, this.isRefreshing = !1;
  }
  async initStorage() {
    if (typeof chrome < "u" && chrome.storage?.local)
      try {
        const t = await chrome.storage.local.get(["city"]);
        t.city && (this.currentCity = t.city);
      } catch {
      }
    else if (typeof localStorage < "u") {
      const t = localStorage.getItem("weatherCity");
      t && (this.currentCity = t);
    }
  }
  getCurrentCity() {
    return this.currentCity;
  }
  async changeCity(t) {
    const o = t.trim();
    o && (this.currentCity = o, typeof chrome < "u" && chrome.storage?.local ? await chrome.storage.local.set({ city: o }).catch(() => {
    }) : typeof localStorage < "u" && localStorage.setItem("weatherCity", o), await this.loadWeather(o));
  }
  reformatCurrentWeather() {
    if (!this.lastRawForecastData) return;
    const { city: t, loc: o, d: n } = this.lastRawForecastData;
    this.applyForecastPayload(t, o, n);
  }
  applyForecastPayload(t, o, n) {
    const r = $o(n.current?.weather_code ?? 0), a = Math.round(n.current?.temperature_2m ?? 0), u = n.hourly?.time || [], p = Date.now();
    let l = u.findIndex((x) => new Date(x).getTime() >= p);
    l < 0 && (l = 0);
    const b = [];
    for (let x = l; x < Math.min(l + 12, u.length); x++) {
      const B = x === l ? g("weather.now") : g("weather.hourSuffix", { hour: new Date(u[x]).getHours() }), C = $o(n.hourly.weather_code[x]), _ = Math.round(n.hourly.temperature_2m[x]);
      b.push({ time: B, emoji: C.emoji, temp: _ });
    }
    let S = g("weather.noRain12h");
    for (let x = l; x < Math.min(l + 12, u.length); x++) {
      const B = n.hourly.weather_code[x], C = n.hourly.precipitation_probability?.[x] || 0;
      if (B >= 51 || C >= 60) {
        const _ = new Date(u[x]).getHours(), h = B >= 71 && B <= 77 || B === 85 || B === 86 ? g("weather.snow") : g("weather.rain"), O = C ? ` (${C}%)` : "";
        S = g("weather.expectPrecip", { time: `${_}:00`, type: h, prob: O });
        break;
      }
    }
    const $ = [g("weather.today"), g("weather.tomorrow"), g("weather.afterTomorrow")], c = [], f = n.daily?.time?.length || 0;
    for (let x = 1; x < Math.min(3, f); x++) {
      const B = $[x] || g("weather.plusDays", { count: x }), C = $o(n.daily.weather_code[x]), _ = `${Math.round(n.daily.temperature_2m_max[x])}°/${Math.round(n.daily.temperature_2m_min[x])}°`;
      c.push({ label: B, emoji: C.emoji, tempRange: _ });
    }
    const v = Math.round(n.daily?.temperature_2m_max?.[0] ?? a), k = Math.round(n.daily?.temperature_2m_min?.[0] ?? a), y = g("weather.tempRange", { cond: r.label, max: v, min: k }), M = {
      cityName: o.name || t,
      currentEmoji: r.emoji,
      currentTemp: a,
      subText: y,
      rainText: S,
      hours: b,
      days: c
    };
    if (je.ready(M, t), n.daily?.time) {
      const x = [
        g("weather.weekday.sun"),
        g("weather.weekday.mon"),
        g("weather.weekday.tue"),
        g("weather.weekday.wed"),
        g("weather.weekday.thu"),
        g("weather.weekday.fri"),
        g("weather.weekday.sat")
      ], B = [];
      for (let C = 0; C < n.daily.time.length; C++) {
        const _ = new Date(n.daily.time[C]), I = C === 0 ? g("weather.today") : C === 1 ? g("weather.tomorrow") : C === 2 ? g("weather.afterTomorrow") : x[_.getDay()], h = $o(n.daily.weather_code[C]);
        B.push({
          date: `${_.getMonth() + 1}/${_.getDate()}`,
          dayName: I,
          emoji: h.emoji,
          condition: h.label,
          highTemp: Math.round(n.daily.temperature_2m_max[C]),
          lowTemp: Math.round(n.daily.temperature_2m_min[C]),
          rainProb: n.daily.precipitation_probability_max?.[C] || 0
        });
      }
      je.setForecastDays(B);
    }
    const P = {
      humidity: n.current?.relative_humidity_2m ? `${n.current.relative_humidity_2m}%` : "60%",
      wind: n.current?.wind_speed_10m ? `${Math.round(n.current.wind_speed_10m)} km/h` : g("weather.detail.windLight"),
      uvIndex: g("weather.detail.uvNormal"),
      airQuality: g("weather.detail.airGood")
    };
    je.setDetailInfo(P);
  }
  filterCities(t, o = 8) {
    const n = t.trim().toLowerCase();
    if (!n) return Ci.slice(0, o);
    const r = [];
    for (const a of Ci) {
      const u = a.name.toLowerCase(), p = a.pinyin.toLowerCase(), l = a.admin.toLowerCase();
      if ((u.startsWith(n) || p.startsWith(n) || u.includes(n) || p.includes(n) || l.includes(n)) && r.push(a), r.length >= o) break;
    }
    return r;
  }
  async loadWeather(t) {
    const o = (t || this.currentCity || "").trim();
    if (!o) {
      je.unconfigured();
      return;
    }
    if (this.isRefreshing) return;
    this.isRefreshing = !0;
    const n = ++this.activeRequestId;
    je.loading(o);
    try {
      const r = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(o)}&count=1&language=zh&format=json`, a = await fetch(r);
      if (n !== this.activeRequestId || z.state === "unconfigured") {
        this.isRefreshing = !1;
        return;
      }
      const p = (await a.json()).results?.[0];
      if (!p) {
        n === this.activeRequestId && z.state !== "unconfigured" && je.notFound(o), this.isRefreshing = !1;
        return;
      }
      const l = `https://api.open-meteo.com/v1/forecast?latitude=${p.latitude}&longitude=${p.longitude}&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max&forecast_days=7&timezone=auto`, b = await fetch(l);
      if (n !== this.activeRequestId || z.state === "unconfigured") {
        this.isRefreshing = !1;
        return;
      }
      const S = await b.json();
      this.lastRawForecastData = { city: o, loc: p, d: S }, n === this.activeRequestId && z.state !== "unconfigured" && this.applyForecastPayload(o, p, S);
    } catch (r) {
      n === this.activeRequestId && z.state !== "unconfigured" && je.error(r?.message || "天气加载失败，右键此处可重新选择地点。", o);
    } finally {
      n === this.activeRequestId && (this.isRefreshing = !1);
    }
  }
}
const Jt = Wt.getInstance();
function ua(e) {
  if (e !== void 0)
    return typeof e == "number" ? `${e}px` : e;
}
function At(e = {}) {
  const t = ["lw-glass-surface"];
  e.hover && t.push("lw-glass-hover"), e.active && t.push("is-glass-active"), e.dense && t.push("lw-glass-dense");
  const o = {};
  e.blur !== void 0 && (o["--lw-glass-blur"] = `${e.blur}px`), e.saturate !== void 0 && (o["--lw-glass-saturate"] = `${e.saturate}%`);
  const n = ua(e.radius);
  return n !== void 0 && (o["--lw-glass-radius"] = n), { class: t, style: o };
}
function pa(e, t = 140) {
  let o = !1, n = null;
  function r(b) {
    o !== b && (o = b, e?.(b));
  }
  function a() {
    n !== null && (clearTimeout(n), n = null);
  }
  function u() {
    a(), r(!0);
  }
  function p() {
    if (a(), t <= 0) {
      r(!1);
      return;
    }
    n = setTimeout(() => {
      n = null, r(!1);
    }, t);
  }
  function l() {
    a();
  }
  return {
    get active() {
      return o;
    },
    onEnter: u,
    onLeave: p,
    dispose: l
  };
}
const ha = {
  key: 0,
  class: "notice weather-compact-notice"
}, ma = {
  key: 1,
  class: "muted small weather-compact-notice"
}, fa = {
  key: 2,
  class: "notice weather-compact-notice"
}, ga = {
  key: 3,
  class: "notice weather-compact-notice"
}, va = { class: "weather-hero-summary" }, wa = { class: "weather-hero-top" }, ya = { class: "weather-hero-icon" }, ba = { class: "weather-hero-main" }, ka = { class: "weather-hero-temp-row" }, xa = { class: "weather-hero-temp" }, _a = { class: "weather-hero-city" }, Ca = { class: "weather-hero-sub" }, Sa = { class: "weather-hero-rain" }, Ma = ["aria-hidden"], $a = { class: "weather-chart-box" }, Ta = ["viewBox"], Ia = ["x1", "y1", "x2", "y2"], La = ["x", "y"], Ea = ["x1", "x2", "y2"], Aa = ["points"], Ba = ["x", "y"], Oa = ["href", "x", "y"], Pa = ["x", "y"], Ra = { class: "weather-forecast-shell" }, Da = { class: "weather-forecast-head" }, Na = { class: "weather-forecast-section-label" }, Fa = { class: "weather-forecast-actions" }, Wa = ["title"], Ha = {
  key: 0,
  class: "weather-inline-location"
}, ja = { class: "weather-input-wrapper" }, za = { class: "weather-input-icon" }, Va = ["placeholder"], Ka = {
  type: "submit",
  class: "weather-location-submit"
}, Ga = {
  key: 0,
  class: "weather-suggestions-wrap"
}, Ua = {
  key: 0,
  class: "weather-suggestions-list"
}, qa = ["onClick"], Ya = { class: "weather-suggestion-name" }, Xa = { class: "weather-suggestion-sub" }, Za = {
  key: 1,
  class: "weather-suggestion-empty"
}, Ja = { key: 1 }, Qa = { class: "weather-section-subtitle" }, el = { class: "weather-quick-chips-grid" }, tl = ["onClick"], ol = {
  key: 1,
  class: "weather-metrics-grid"
}, nl = { class: "weather-metric-item" }, il = { class: "metric-label" }, sl = {
  class: "metric-val",
  id: "weather-forecast-humidity"
}, rl = { class: "weather-metric-item" }, al = { class: "metric-label" }, ll = {
  class: "metric-val",
  id: "weather-forecast-wind"
}, cl = { class: "weather-metric-item" }, dl = { class: "metric-label" }, ul = {
  class: "metric-val",
  id: "weather-forecast-uv"
}, pl = { class: "weather-metric-item" }, hl = { class: "metric-label" }, ml = {
  class: "metric-val",
  id: "weather-forecast-aqi"
}, fl = {
  class: "weather-forecast-list",
  id: "weather-forecast-days-list"
}, gl = { class: "day-date-col" }, vl = { class: "day-name" }, wl = { class: "day-date small muted" }, yl = { class: "day-weather-col" }, bl = { class: "day-emoji" }, kl = { class: "day-cond" }, xl = { class: "day-rain-col" }, _l = {
  key: 0,
  class: "rain-tag"
}, Cl = {
  key: 1,
  class: "rain-tag empty"
}, Sl = { class: "day-temp-bar-col" }, Ml = { class: "low-temp" }, $l = { class: "temp-track" }, Tl = { class: "high-temp" }, Il = /* @__PURE__ */ ce({
  __name: "WeatherWidget",
  setup(e) {
    Rn();
    const t = H(!1), o = H(null), n = H(null), r = H(void 0), a = H(void 0), {
      onEnter: u,
      onLeave: p,
      dispose: l
    } = pa((h) => {
      t.value = h;
    }, 140), b = W(
      () => At({
        active: t.value || z.forecastModalOpen,
        dense: z.forecastModalOpen,
        radius: 18
      })
    ), S = W(() => ({
      ...b.value.style,
      fontFamily: G.side.fontFamily,
      ...G.side.isCustomColor ? { color: G.side.colorHex } : {}
    }));
    ct(() => {
      l();
    });
    const $ = W(() => {
      const h = z.data?.hours || [];
      if (!h.length) return null;
      const O = h.map((Te) => Number(Te.temp) || 0), E = Math.min(...O), R = Math.max(...O), N = Math.max(2, R - E), A = h.length, j = 26, ae = 14, Q = 20, le = 22, ve = A > 1 ? Math.max(24, Math.min(30, 270 / (A - 1))) : 32, We = Math.max(200, Math.round(j + ae + Math.max(0, A - 1) * ve)), Ce = 112, ue = Ce - Q - le, we = Ce - le, Ve = h.map((Te, bt) => {
        const po = Number(Te.temp) || 0, Uo = (po - E) / N, Gt = j + bt * ve, qo = Q + (1 - Uo) * ue;
        return {
          x: Math.round(Gt * 10) / 10,
          y: Math.round(qo * 10) / 10,
          temp: po,
          time: Te.time,
          icon: vn(Te.emoji, "sun") || "sun"
        };
      }), Se = Ve.map((Te) => `${Te.x},${Te.y}`).join(" "), pe = Ve[0], Ke = Ve[Ve.length - 1], $e = Ve.length > 1 ? `M ${pe.x} ${we} L ${Ve.map((Te) => `${Te.x} ${Te.y}`).join(" L ")} L ${Ke.x} ${we} Z` : "", Ge = Math.round((E + R) / 2), Bt = [
        { temp: R, y: Q },
        { temp: Ge, y: Q + ue / 2 },
        { temp: E, y: we }
      ];
      return {
        width: We,
        height: Ce,
        padLeft: j,
        padRight: ae,
        baseLineY: we,
        minTemp: E,
        maxTemp: R,
        count: A,
        nodes: Ve,
        polyline: Se,
        areaPath: $e,
        yTicks: Bt
      };
    }), c = H(!1), f = H(""), v = H(null), k = ["深圳", "武汉", "北京", "上海", "广州", "成都", "杭州", "南京", "西安", "重庆", "苏州", "天津"], y = W(() => {
      const h = f.value.trim();
      return h ? Jt.filterCities(h, 6) : [];
    });
    function M() {
      c.value = !c.value, f.value = "", c.value && at(() => {
        v.value?.focus();
      });
    }
    async function P(h) {
      const O = h.trim();
      O && (c.value = !1, f.value = "", await Jt.changeCity(O));
    }
    function x() {
      const h = f.value.trim();
      h && P(h);
    }
    ze(() => {
      je.setRefreshAction(() => {
        Jt.loadWeather();
      }), je.setChangeLocationAction(() => {
        je.openForecastModal(), c.value = !0, at(() => {
          v.value?.focus();
        });
      }), Jt.loadWeather(), Fe(ot, () => {
        Jt.reformatCurrentWeather();
      }), window.addEventListener("keydown", B);
    }), ct(() => {
      window.removeEventListener("keydown", B);
    });
    function B(h) {
      h.key === "Escape" && z.forecastModalOpen && I();
    }
    function C(h) {
      if (h) {
        const O = n.value?.offsetHeight || o.value?.offsetHeight, E = n.value?.offsetWidth;
        r.value = O ? `${O}px` : void 0, a.value = E ? `${E}px` : void 0;
      } else
        r.value = void 0, a.value = void 0;
    }
    Fe(
      () => z.forecastModalOpen,
      (h) => {
        C(h);
      }
    );
    function _(h) {
      h.target?.closest("a, button, input, .weather-forecast-inline") || (c.value = !1, z.forecastModalOpen ? je.closeForecastModal() : (C(!0), je.openForecastModal()));
    }
    function I() {
      c.value = !1, je.closeForecastModal();
    }
    return (h, O) => (d(), m("div", {
      ref_key: "containerRef",
      ref: o,
      class: "weather-widget-container weather-hero-merged",
      style: ee(r.value ? { height: r.value } : void 0),
      onClick: _,
      onMouseenter: O[4] || (O[4] = //@ts-ignore
      (...E) => s(u) && s(u)(...E)),
      onMouseleave: O[5] || (O[5] = //@ts-ignore
      (...E) => s(p) && s(p)(...E))
    }, [
      s(z).state === "unconfigured" ? (d(), m("p", ha, w(s(g)("weather.noCitySet")), 1)) : s(z).state === "loading" ? (d(), m("p", ma, w(s(g)("common.loading")), 1)) : s(z).state === "not_found" ? (d(), m("p", fa, w(s(g)("weather.cityNotFound", { city: s(z).city })), 1)) : s(z).state === "error" ? (d(), m("p", ga, w(s(z).errorMessage || s(g)("weather.loadFailed")), 1)) : s(z).state === "ready" && s(z).data ? (d(), m("div", {
        key: 4,
        class: V(["weather-hero-card", [
          ...b.value.class,
          {
            "is-expanded": t.value || s(z).forecastModalOpen,
            "is-forecast-open": s(z).forecastModalOpen
          }
        ]]),
        style: ee([S.value, a.value ? { width: a.value } : void 0])
      }, [
        i("div", {
          ref_key: "topRowRef",
          ref: n,
          class: "weather-hero-top-row"
        }, [
          i("div", va, [
            i("div", wa, [
              i("span", ya, [
                Y(Ue, {
                  name: s(vn)(s(z).data.currentEmoji, "sun"),
                  size: 30
                }, null, 8, ["name"])
              ]),
              i("div", ba, [
                i("div", ka, [
                  i("span", xa, w(s(z).data.currentTemp) + "°", 1),
                  i("span", _a, w(s(z).data.cityName), 1)
                ]),
                i("p", Ca, w(s(z).data.subText), 1)
              ])
            ]),
            i("p", Sa, [
              Y(Ue, {
                name: "umbrella",
                size: 13
              }),
              i("span", null, w(s(z).data.rainText), 1)
            ])
          ]),
          $.value ? (d(), m("div", {
            key: 0,
            class: "weather-hourly-expand",
            "aria-hidden": !t.value && !s(z).forecastModalOpen
          }, [
            i("div", $a, [
              (d(), m("svg", {
                class: "weather-chart-svg",
                viewBox: `0 0 ${$.value.width} ${$.value.height}`,
                style: ee({ maxWidth: `${$.value.width}px` })
              }, [
                (d(!0), m(ne, null, me($.value.yTicks, (E) => (d(), m("g", {
                  key: E.temp
                }, [
                  i("line", {
                    class: "wx-grid-line",
                    x1: $.value.padLeft,
                    y1: E.y,
                    x2: $.value.width - $.value.padRight,
                    y2: E.y
                  }, null, 8, Ia),
                  i("text", {
                    class: "wx-axis-y-text",
                    x: $.value.padLeft - 4,
                    y: E.y + 3,
                    "text-anchor": "end"
                  }, w(E.temp) + "° ", 9, La)
                ]))), 128)),
                i("line", {
                  class: "wx-axis-line",
                  x1: $.value.padLeft,
                  y1: 12,
                  x2: $.value.padLeft,
                  y2: $.value.baseLineY
                }, null, 8, Ea),
                i("polyline", {
                  class: "wx-temp-line",
                  points: $.value.polyline,
                  fill: "none"
                }, null, 8, Aa),
                (d(!0), m(ne, null, me($.value.nodes, (E, R) => (d(), m("g", {
                  key: R,
                  class: "wx-chart-node"
                }, [
                  i("text", {
                    class: "wx-node-temp",
                    x: E.x,
                    y: E.y - 9,
                    "text-anchor": "middle"
                  }, w(E.temp) + "° ", 9, Ba),
                  i("use", {
                    href: `#lw-icon-${E.icon}`,
                    x: E.x - 7,
                    y: E.y - 7,
                    width: "14",
                    height: "14"
                  }, null, 8, Oa),
                  i("text", {
                    class: "wx-axis-x-text",
                    x: E.x,
                    y: $.value.baseLineY + 15,
                    "text-anchor": "middle"
                  }, w(E.time), 9, Pa)
                ]))), 128))
              ], 12, Ta))
            ])
          ], 8, Ma)) : D("", !0)
        ], 512),
        s(z).forecastModalOpen ? (d(), m("div", {
          key: 0,
          id: "weather-forecast-dialog",
          class: "weather-forecast-inline",
          onClick: O[3] || (O[3] = Z(() => {
          }, ["stop"]))
        }, [
          i("div", Ra, [
            i("header", Da, [
              i("span", Na, w(s(g)("weather.forecastTitle")), 1),
              i("div", Fa, [
                i("button", {
                  type: "button",
                  class: V(["weather-forecast-btn", { active: c.value }]),
                  onClick: M
                }, [
                  Y(Ue, {
                    name: "map-pin",
                    size: 14
                  }),
                  i("span", null, w(s(g)("weather.menu.changeLocation")), 1)
                ], 2),
                i("button", {
                  id: "weather-forecast-close-btn",
                  type: "button",
                  class: "weather-forecast-close",
                  title: s(g)("common.close"),
                  onClick: I
                }, " ✕ ", 8, Wa)
              ])
            ]),
            c.value ? (d(), m("div", Ha, [
              i("form", {
                class: "weather-location-form",
                onSubmit: Z(x, ["prevent"])
              }, [
                i("div", ja, [
                  i("span", za, [
                    Y(Ue, {
                      name: "search",
                      size: 14
                    })
                  ]),
                  co(i("input", {
                    ref_key: "inputRef",
                    ref: v,
                    class: "weather-location-input",
                    placeholder: s(g)("weather.menu.inputPlaceholder"),
                    "onUpdate:modelValue": O[0] || (O[0] = (E) => f.value = E),
                    onKeydown: O[1] || (O[1] = (E) => s(Fi)(E, x)),
                    autocomplete: "off"
                  }, null, 40, Va), [
                    [Ko, f.value]
                  ]),
                  f.value ? (d(), m("button", {
                    key: 0,
                    type: "button",
                    class: "weather-input-clear",
                    onClick: O[2] || (O[2] = (E) => {
                      f.value = "", v.value?.focus();
                    })
                  }, "✕")) : D("", !0)
                ]),
                i("button", Ka, w(s(g)("common.confirm")), 1)
              ], 32),
              f.value.trim() ? (d(), m("div", Ga, [
                y.value.length ? (d(), m("div", Ua, [
                  (d(!0), m(ne, null, me(y.value, (E) => (d(), m("button", {
                    key: E.name + E.admin,
                    type: "button",
                    class: "weather-suggestion-item",
                    onClick: (R) => P(E.name)
                  }, [
                    i("span", Ya, w(E.name), 1),
                    i("span", Xa, w(E.admin), 1)
                  ], 8, qa))), 128))
                ])) : (d(), m("div", Za, w(s(g)("weather.menu.emptySuggestion")), 1))
              ])) : (d(), m("div", Ja, [
                i("div", Qa, w(s(g)("weather.menu.commonCities")), 1),
                i("div", el, [
                  (d(), m(ne, null, me(k, (E) => i("button", {
                    key: E,
                    type: "button",
                    class: V(["weather-quick-chip", { active: s(z).city === E }]),
                    onClick: (R) => P(E)
                  }, w(E), 11, tl)), 64))
                ])
              ]))
            ])) : D("", !0),
            s(z).detailInfo ? (d(), m("div", ol, [
              i("div", nl, [
                i("span", il, w(s(g)("weather.metric.humidity")), 1),
                i("span", sl, w(s(z).detailInfo.humidity || "50%"), 1)
              ]),
              i("div", rl, [
                i("span", al, w(s(g)("weather.metric.wind")), 1),
                i("span", ll, w(s(z).detailInfo.wind || (s(ot) === "en" ? "Breeze" : "微风")), 1)
              ]),
              i("div", cl, [
                i("span", dl, w(s(g)("weather.metric.uv")), 1),
                i("span", ul, w(s(z).detailInfo.uvIndex || (s(ot) === "en" ? "Moderate" : "中等")), 1)
              ]),
              i("div", pl, [
                i("span", hl, w(s(g)("weather.metric.aqi")), 1),
                i("span", ml, w(s(z).detailInfo.airQuality || (s(ot) === "en" ? "Good" : "良")), 1)
              ])
            ])) : D("", !0),
            i("div", fl, [
              (d(!0), m(ne, null, me(s(z).forecastDays, (E, R) => (d(), m("div", {
                key: R,
                class: "weather-forecast-day-row forecast-day-item"
              }, [
                i("div", gl, [
                  i("span", vl, w(E.dayName), 1),
                  i("span", wl, w(E.date), 1)
                ]),
                i("div", yl, [
                  i("span", bl, [
                    Y(Ue, {
                      name: s(vn)(E.emoji, "sun"),
                      size: 18
                    }, null, 8, ["name"])
                  ]),
                  i("span", kl, w(E.condition), 1)
                ]),
                i("div", xl, [
                  E.rainProb > 0 ? (d(), m("span", _l, [
                    Y(Ue, {
                      name: "umbrella",
                      size: 12
                    }),
                    Xe(" " + w(E.rainProb) + "%", 1)
                  ])) : (d(), m("span", Cl, w(s(g)("weather.metric.noRain")), 1))
                ]),
                i("div", Sl, [
                  i("span", Ml, w(E.lowTemp) + "°", 1),
                  i("div", $l, [
                    i("div", {
                      class: "temp-range-fill",
                      style: ee({
                        left: `${Math.max(0, Math.min(100, (E.lowTemp + 10) * 2))}%`,
                        width: `${Math.max(20, Math.min(80, (E.highTemp - E.lowTemp) * 6))}%`
                      })
                    }, null, 4)
                  ]),
                  i("span", Tl, w(E.highTemp) + "°", 1)
                ])
              ]))), 128))
            ])
          ])
        ])) : D("", !0)
      ], 6)) : D("", !0)
    ], 36));
  }
}), rs = /* @__PURE__ */ Ae(Il, [["__scopeId", "data-v-50090fac"]]), Dn = "heroCustomMottoV1";
function Ll() {
  try {
    if (typeof localStorage < "u") {
      const e = localStorage.getItem(Dn);
      if (e) {
        const t = JSON.parse(e);
        return {
          customText: typeof t?.customText == "string" ? t.customText : null,
          history: Array.isArray(t?.history) ? t.history : []
        };
      }
    }
  } catch {
  }
  return { customText: null, history: [] };
}
const Pt = Ll(), K = ge({
  loaded: !1,
  customText: Pt.customText,
  history: Pt.history,
  currentIndex: Pt.customText && Pt.history.length ? Pt.history.findIndex((e) => e.text === Pt.customText) : -1,
  menuOpen: !1,
  menuPos: { x: 0, y: 0 }
});
function El(e) {
  return new Promise((t) => {
    typeof chrome < "u" && chrome?.storage?.local?.get ? chrome.storage.local.get([e], (o) => t(o?.[e])) : t(null);
  });
}
function Al(e, t) {
  try {
    typeof localStorage < "u" && localStorage.setItem(e, JSON.stringify(t));
  } catch {
  }
  return new Promise((o) => {
    typeof chrome < "u" && chrome?.storage?.local?.set ? chrome.storage.local.set({ [e]: t }, () => o()) : o();
  });
}
function Bl(e) {
  const t = (r) => String(r).padStart(2, "0"), o = `${e.getFullYear()}-${t(e.getMonth() + 1)}-${t(e.getDate())}`, n = `${t(e.getHours())}:${t(e.getMinutes())}`;
  return { date: o, time: n };
}
const et = {
  async init() {
    try {
      const e = await El(Dn);
      if (e && typeof e == "object") {
        const t = Array.isArray(e.history) ? e.history : [];
        t.length >= K.history.length && (K.history = t, e.customText !== void 0 && (K.customText = e.customText));
      }
    } catch (e) {
      console.warn("[HeroMotto] Sync chrome.storage failed:", e);
    } finally {
      K.loaded = !0, K.customText && K.history.length && (K.currentIndex = K.history.findIndex(
        (e) => e.text === K.customText
      ));
    }
  },
  async persist() {
    const e = {
      customText: K.customText,
      history: K.history
    };
    await Al(Dn, e);
  },
  setCustomMotto(e) {
    const t = e.trim();
    if (!t) {
      this.resetToSystem();
      return;
    }
    const { date: o, time: n } = Bl(/* @__PURE__ */ new Date());
    K.customText = t;
    const r = K.history.findIndex((a) => a.text === t);
    if (r !== -1) {
      const a = K.history.splice(r, 1)[0];
      a.date = o, a.time = n, K.history.unshift(a);
    } else
      K.history.unshift({
        id: `motto_${Date.now()}`,
        date: o,
        time: n,
        text: t,
        createdAt: Date.now()
      });
    K.history.length > 50 && (K.history = K.history.slice(0, 50)), K.currentIndex = 0, this.persist();
  },
  selectHistory(e) {
    K.customText = e.text, K.currentIndex = K.history.findIndex((t) => t.id === e.id), this.closeMenu(), this.persist();
  },
  resetToSystem() {
    K.customText = null, K.currentIndex = -1, this.closeMenu(), this.persist();
  },
  deleteEntry(e) {
    const t = K.history.findIndex((o) => o.id === e);
    t !== -1 && (K.history.splice(t, 1), K.currentIndex === t && (K.history.length > 0 ? this.selectHistory(K.history[0]) : this.resetToSystem()), this.persist());
  },
  clearHistory() {
    K.history = [], this.resetToSystem();
  },
  stepHistory(e) {
    if (!K.history.length) return;
    let t = K.currentIndex + e;
    if (t < 0) {
      this.resetToSystem();
      return;
    }
    t >= K.history.length && (t = 0), this.selectHistory(K.history[t]);
  },
  openMenu(e, t) {
    K.menuPos = { x: e, y: t }, K.menuOpen = !0;
  },
  closeMenu() {
    K.menuOpen = !1;
  }
}, Ol = ["placeholder"], Pl = { class: "motto-content" }, Rl = ["title"], Dl = /* @__PURE__ */ ce({
  __name: "HeroMotto",
  setup(e) {
    const t = H(!1), o = H(""), n = H(null), r = {
      夜深了: "clock.greeting.lateNight",
      早上好: "clock.greeting.morning",
      上午好: "clock.greeting.forenoon",
      中午好: "clock.greeting.noon",
      下午好: "clock.greeting.afternoon",
      晚上好: "clock.greeting.evening",
      你好: "clock.greeting.hello"
    };
    function a(f) {
      const v = r[f];
      return v ? g(v) : f;
    }
    const u = W(() => K.customText ? a(K.customText) : G.greetingText);
    function p() {
      et.closeMenu(), o.value = K.customText || G.greetingText, t.value = !0, at(() => {
        n.value?.focus(), n.value?.select();
      });
    }
    function l() {
      if (!t.value) return;
      t.value = !1;
      const f = o.value.trim();
      et.setCustomMotto(f), f && fe.fetch(g("motto.appName"), g("motto.updated", { text: f }));
    }
    function b() {
      t.value = !1;
    }
    function S(f) {
      Wn(f) || (f.key === "Enter" ? (f.preventDefault(), l()) : f.key === "Escape" && (f.preventDefault(), b()));
    }
    function $(f) {
      t.value || (f.preventDefault(), f.stopPropagation(), et.stepHistory(f.deltaY > 0 ? 1 : -1));
    }
    function c(f) {
      if (f.preventDefault(), f.stopPropagation(), he.state.isOpen) {
        he.close();
        return;
      }
      he.open({ clientX: f.clientX, clientY: f.clientY });
    }
    return ze(() => {
      et.init();
    }), (f, v) => (d(), m("div", {
      class: "hero-motto-wrapper",
      onWheel: $,
      onContextmenu: c
    }, [
      t.value ? co((d(), m("input", {
        key: 0,
        ref_key: "mottoInputRef",
        ref: n,
        "onUpdate:modelValue": v[0] || (v[0] = (k) => o.value = k),
        class: "hero-motto-input",
        type: "text",
        placeholder: s(g)("motto.placeholder"),
        maxlength: "60",
        onBlur: l,
        onKeydown: S
      }, null, 40, Ol)), [
        [Ko, o.value]
      ]) : (d(), m("p", {
        key: 1,
        id: "greeting",
        class: "hero-motto-text",
        style: ee({
          fontFamily: s(G).fontFamily,
          ...s(G).isCustomColor ? {
            color: s(G).greetColor,
            textShadow: s(G).greetColor === "#0f172a" ? "none" : "0 1px 8px rgba(0, 0, 0, 0.35)"
          } : {}
        }),
        onClick: p
      }, [
        i("span", Pl, w(u.value), 1),
        s(K).history.length > 1 ? (d(), m("span", {
          key: 0,
          class: "motto-scroll-hint",
          title: s(g)("motto.scrollHint")
        }, "⇕", 8, Rl)) : D("", !0)
      ], 4))
    ], 32));
  }
}), Nl = /* @__PURE__ */ Ae(Dl, [["__scopeId", "data-v-201154ae"]]), Fl = { class: "clock-menu-head" }, Wl = { class: "clock-menu-title" }, Hl = ["title"], jl = { class: "clock-settings-grid" }, zl = { class: "clock-settings-col" }, Vl = { class: "clock-settings-group-title" }, Kl = { class: "clock-menu-section-title" }, Gl = { class: "clock-select-box" }, Ul = ["data-font", "onClick"], ql = { class: "clock-menu-font-preview" }, Yl = { class: "clock-menu-section-title" }, Xl = { class: "clock-menu-color-row" }, Zl = ["data-color", "title", "onClick"], Jl = { class: "clock-menu-section-title" }, Ql = { class: "clock-select-box" }, ec = { class: "clock-select-label" }, tc = { class: "clock-select-meta" }, oc = ["data-tz", "onClick"], nc = { class: "clock-menu-tz-offset" }, ic = { class: "clock-settings-group-title" }, sc = { class: "clock-menu-section-title" }, rc = { class: "clock-select-box" }, ac = ["onClick"], lc = ["data-font", "onClick"], cc = { class: "clock-menu-font-preview" }, dc = { class: "clock-menu-section-title" }, uc = ["onClick"], pc = { class: "clock-menu-color-row" }, hc = ["data-color", "title", "onClick"], mc = { class: "clock-settings-col" }, fc = { class: "clock-settings-group-title clock-motto-section-head" }, gc = ["placeholder"], vc = {
  type: "submit",
  class: "clock-motto-save-btn"
}, wc = {
  key: 0,
  class: "clock-motto-history"
}, yc = ["onClick"], bc = { class: "clock-motto-date" }, kc = ["title"], xc = ["title", "onClick"], _c = {
  key: 1,
  class: "clock-motto-empty"
}, Cc = { class: "clock-motto-actions" }, Sc = /* @__PURE__ */ ce({
  __name: "ClockSettingsMenu",
  setup(e) {
    const t = At({ active: !0, dense: !0, radius: 10 }), o = he.state, n = H(null), r = H(""), a = H(null);
    function u(x) {
      return to.find((B) => B.id === x) || to[0];
    }
    const p = W(() => u(o.font)), l = W(
      () => hn.find((x) => x.id === o.timezone) || hn[0]
    ), b = W(() => [
      {
        id: "side",
        title: g("clock.moduleSide"),
        fontId: o.sideFont,
        colorId: o.sideColor,
        font: u(o.sideFont)
      },
      {
        id: "bottom",
        title: g("clock.moduleBottom"),
        fontId: o.bottomFont,
        colorId: o.bottomColor,
        font: u(o.bottomFont)
      }
    ]);
    function S(x) {
      a.value = a.value === x ? null : x;
    }
    Fe(
      () => o.isOpen,
      (x) => {
        x ? (et.init(), r.value = K.customText || G.greetingText) : a.value = null;
      },
      { immediate: !0 }
    );
    function $() {
      const x = r.value.trim();
      et.setCustomMotto(x), x && fe.fetch(g("motto.appName"), g("motto.updated", { text: x }));
    }
    function c(x) {
      Wn(x) || x.key === "Enter" && (x.preventDefault(), $());
    }
    function f() {
      he.close();
    }
    function v(x, B) {
      he.setModuleFont(x, B), a.value = null;
    }
    function k(x, B) {
      he.setModuleColor(x, B);
    }
    function y(x) {
      he.setTimezone(x), a.value = null;
    }
    function M(x) {
      const B = x.target;
      a.value && !B?.closest(".clock-select-box") && (a.value = null), o.isOpen && n.value && !n.value.contains(B) && !B?.closest(".hero-clock-card") && he.close();
    }
    function P(x) {
      if (x.key === "Escape" && o.isOpen) {
        if (a.value) {
          a.value = null;
          return;
        }
        he.close();
      }
    }
    return ze(() => {
      he.setMounted(!0), document.addEventListener("pointerdown", M, !0), document.addEventListener("keydown", P, !0);
    }), ct(() => {
      he.setMounted(!1), document.removeEventListener("pointerdown", M, !0), document.removeEventListener("keydown", P, !0);
    }), (x, B) => s(o).isOpen ? (d(), m("div", {
      key: 0,
      ref_key: "menuRef",
      ref: n,
      class: "clock-settings-inline",
      onClick: B[6] || (B[6] = Z(() => {
      }, ["stop"]))
    }, [
      i("div", Fl, [
        i("span", Wl, w(s(g)("clock.menuTitle")), 1),
        i("button", {
          class: "clock-menu-close",
          type: "button",
          title: s(g)("common.close"),
          onClick: f
        }, "✕", 8, Hl)
      ]),
      i("div", jl, [
        i("div", zl, [
          i("div", Vl, w(s(g)("clock.moduleClock")), 1),
          i("div", Kl, w(s(g)("clock.fontStyle")), 1),
          i("div", Gl, [
            i("button", {
              type: "button",
              class: V(["clock-select-trigger", { open: a.value === "clock-font" }]),
              onClick: B[0] || (B[0] = (C) => S("clock-font"))
            }, [
              i("span", {
                class: "clock-select-label",
                style: ee({ fontFamily: p.value.font })
              }, w(p.value.label), 5),
              i("span", {
                class: "clock-select-meta",
                style: ee({ fontFamily: p.value.font })
              }, w(p.value.sample), 5),
              B[7] || (B[7] = i("span", {
                class: "clock-select-arrow",
                "aria-hidden": "true"
              }, "▾", -1))
            ], 2),
            a.value === "clock-font" ? (d(), m("div", {
              key: 0,
              class: V(["clock-select-dropdown", s(t).class]),
              style: ee(s(t).style)
            }, [
              (d(!0), m(ne, null, me(s(to), (C) => (d(), m("button", {
                key: C.id,
                type: "button",
                class: V(["clock-menu-font-btn", { active: s(o).font === C.id }]),
                "data-font": C.id,
                style: ee({ fontFamily: C.font }),
                onClick: (_) => v("clock", C.id)
              }, [
                i("span", null, w(C.label), 1),
                i("span", ql, w(C.sample), 1)
              ], 14, Ul))), 128))
            ], 6)) : D("", !0)
          ]),
          i("div", Yl, w(s(g)("clock.clockColor")), 1),
          i("button", {
            type: "button",
            class: V(["clock-menu-auto-color-btn", { active: s(o).color === "auto" }]),
            "data-color": "auto",
            onClick: B[1] || (B[1] = (C) => k("clock", "auto"))
          }, [
            B[8] || (B[8] = i("span", { class: "clock-menu-auto-swatch" }, null, -1)),
            i("span", null, w(s(g)("clock.followTheme")), 1)
          ], 2),
          i("div", Xl, [
            (d(!0), m(ne, null, me(s(An), (C) => (d(), m("button", {
              key: C.id,
              type: "button",
              class: V(["clock-menu-color-chip", { active: s(o).color === C.id }]),
              "data-color": C.id,
              title: C.label,
              style: ee({ background: C.hex, borderColor: C.id === "white" ? "#cbd5e1" : void 0 }),
              onClick: (_) => k("clock", C.id)
            }, null, 14, Zl))), 128))
          ]),
          i("div", Jl, w(s(g)("clock.timezone")), 1),
          i("div", Ql, [
            i("button", {
              type: "button",
              class: V(["clock-select-trigger", { open: a.value === "clock-tz" }]),
              onClick: B[2] || (B[2] = (C) => S("clock-tz"))
            }, [
              i("span", ec, w(l.value.label), 1),
              i("span", tc, w(l.value.offset), 1),
              B[9] || (B[9] = i("span", {
                class: "clock-select-arrow",
                "aria-hidden": "true"
              }, "▾", -1))
            ], 2),
            a.value === "clock-tz" ? (d(), m("div", {
              key: 0,
              class: V(["clock-select-dropdown", s(t).class]),
              style: ee(s(t).style)
            }, [
              (d(!0), m(ne, null, me(s(hn), (C) => (d(), m("button", {
                key: C.id,
                type: "button",
                class: V(["clock-menu-tz-btn", { active: s(o).timezone === C.id }]),
                "data-tz": C.id,
                onClick: (_) => y(C.id)
              }, [
                i("span", null, w(C.label), 1),
                i("span", nc, w(C.offset), 1)
              ], 10, oc))), 128))
            ], 6)) : D("", !0)
          ])
        ]),
        (d(!0), m(ne, null, me(b.value, (C) => (d(), m("div", {
          key: C.id,
          class: "clock-settings-col"
        }, [
          i("div", ic, w(C.title), 1),
          i("div", sc, w(s(g)("clock.fontStyle")), 1),
          i("div", rc, [
            i("button", {
              type: "button",
              class: V(["clock-select-trigger", { open: a.value === `${C.id}-font` }]),
              onClick: (_) => S(`${C.id}-font`)
            }, [
              i("span", {
                class: "clock-select-label",
                style: ee({ fontFamily: C.font.font })
              }, w(C.font.label), 5),
              i("span", {
                class: "clock-select-meta",
                style: ee({ fontFamily: C.font.font })
              }, w(C.font.sample), 5),
              B[10] || (B[10] = i("span", {
                class: "clock-select-arrow",
                "aria-hidden": "true"
              }, "▾", -1))
            ], 10, ac),
            a.value === `${C.id}-font` ? (d(), m("div", {
              key: 0,
              class: V(["clock-select-dropdown", s(t).class]),
              style: ee(s(t).style)
            }, [
              (d(!0), m(ne, null, me(s(to), (_) => (d(), m("button", {
                key: _.id,
                type: "button",
                class: V(["clock-menu-font-btn", { active: C.fontId === _.id }]),
                "data-font": _.id,
                style: ee({ fontFamily: _.font }),
                onClick: (I) => v(C.id, _.id)
              }, [
                i("span", null, w(_.label), 1),
                i("span", cc, w(_.sample), 1)
              ], 14, lc))), 128))
            ], 6)) : D("", !0)
          ]),
          i("div", dc, w(s(g)("clock.clockColor")), 1),
          i("button", {
            type: "button",
            class: V(["clock-menu-auto-color-btn", { active: C.colorId === "auto" }]),
            "data-color": "auto",
            onClick: (_) => k(C.id, "auto")
          }, [
            B[11] || (B[11] = i("span", { class: "clock-menu-auto-swatch" }, null, -1)),
            i("span", null, w(s(g)("clock.followTheme")), 1)
          ], 10, uc),
          i("div", pc, [
            (d(!0), m(ne, null, me(s(An), (_) => (d(), m("button", {
              key: _.id,
              type: "button",
              class: V(["clock-menu-color-chip", { active: C.colorId === _.id }]),
              "data-color": _.id,
              title: _.label,
              style: ee({ background: _.hex, borderColor: _.id === "white" ? "#cbd5e1" : void 0 }),
              onClick: (I) => k(C.id, _.id)
            }, null, 14, hc))), 128))
          ])
        ]))), 128)),
        i("div", mc, [
          i("div", fc, [
            i("span", null, w(s(g)("motto.customTitle")), 1),
            i("small", null, w(s(g)("motto.recordsCount", { count: s(K).history.length })), 1)
          ]),
          i("form", {
            class: "clock-motto-form",
            onSubmit: Z($, ["prevent"])
          }, [
            co(i("input", {
              "onUpdate:modelValue": B[3] || (B[3] = (C) => r.value = C),
              type: "text",
              class: "clock-motto-input",
              placeholder: s(g)("motto.placeholder"),
              maxlength: "60",
              onKeydown: c
            }, null, 40, gc), [
              [Ko, r.value]
            ]),
            i("button", vc, w(s(g)("common.save")), 1)
          ], 32),
          s(K).history.length ? (d(), m("div", wc, [
            (d(!0), m(ne, null, me(s(K).history, (C) => (d(), m("div", {
              key: C.id,
              class: V(["clock-motto-history-item", { active: s(K).customText === C.text }]),
              onClick: (_) => s(et).selectHistory(C)
            }, [
              i("span", bc, w(C.date), 1),
              i("span", {
                class: "clock-motto-text",
                title: C.text
              }, w(C.text), 9, kc),
              i("button", {
                type: "button",
                class: "clock-motto-del",
                title: s(g)("motto.deleteEntry"),
                onClick: Z((_) => s(et).deleteEntry(C.id), ["stop"])
              }, "×", 8, xc)
            ], 10, yc))), 128))
          ])) : (d(), m("div", _c, w(s(g)("motto.historyEmpty")), 1)),
          i("div", Cc, [
            i("button", {
              type: "button",
              class: "clock-motto-action-btn",
              onClick: B[4] || (B[4] = //@ts-ignore
              (...C) => s(et).resetToSystem && s(et).resetToSystem(...C))
            }, w(s(g)("motto.resetGreeting")), 1),
            s(K).history.length ? (d(), m("button", {
              key: 0,
              type: "button",
              class: "clock-motto-action-btn danger",
              onClick: B[5] || (B[5] = //@ts-ignore
              (...C) => s(et).clearHistory && s(et).clearHistory(...C))
            }, w(s(g)("motto.clearAll")), 1)) : D("", !0)
          ])
        ])
      ])
    ], 512)) : D("", !0);
  }
}), as = /* @__PURE__ */ Ae(Sc, [["__scopeId", "data-v-418b3a38"]]), Mc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: as
}, Symbol.toStringTag, { value: "Module" })), $c = { class: "hero-clock-face" }, Tc = { class: "clock-time-slot" }, Ic = { class: "clock-value" }, Lc = { class: "clock-secs-value" }, Ec = /* @__PURE__ */ ce({
  __name: "HeroClock",
  setup(e) {
    const t = H(null), o = H(void 0), n = H(void 0), r = W(() => he.state.isOpen), a = W(
      () => At({
        hover: !0,
        active: r.value,
        dense: r.value,
        radius: 18
      })
    );
    function u(v) {
      if (v) {
        const k = t.value?.offsetWidth, y = t.value?.offsetHeight;
        o.value = k ? `${k}px` : void 0, n.value = y ? `${y}px` : void 0;
      } else
        o.value = void 0, n.value = void 0;
    }
    Fe(r, (v) => {
      u(v);
    });
    const p = [
      "clock.weekday.sun",
      "clock.weekday.mon",
      "clock.weekday.tue",
      "clock.weekday.wed",
      "clock.weekday.thu",
      "clock.weekday.fri",
      "clock.weekday.sat"
    ];
    function l(v) {
      return v < 5 ? g("clock.greeting.lateNight") : v < 9 ? g("clock.greeting.morning") : v < 12 ? g("clock.greeting.forenoon") : v < 14 ? g("clock.greeting.noon") : v < 18 ? g("clock.greeting.afternoon") : v < 23 ? g("clock.greeting.evening") : g("clock.greeting.lateNight");
    }
    function b() {
      const v = he.state.timezone;
      if (!v || v === "local") return /* @__PURE__ */ new Date();
      try {
        const k = (/* @__PURE__ */ new Date()).toLocaleString("en-US", { timeZone: v });
        return new Date(k);
      } catch {
        return /* @__PURE__ */ new Date();
      }
    }
    function S() {
      const v = (N) => String(N).padStart(2, "0"), k = b(), y = k.getHours(), M = k.getMinutes(), P = k.getSeconds(), x = k.getFullYear(), B = k.getMonth() + 1, C = k.getDate(), _ = k.getDay(), I = `${v(y)}:${v(M)}`, h = `:${v(P)}`, O = l(y), E = g(p[_]), R = g("clock.datePattern", {
        year: x,
        month: B,
        day: C,
        week: E
      });
      ro.updateTime(I, h, O, R);
    }
    function $(v) {
      if (!v.target?.closest(".clock-settings-inline")) {
        if (he.state.isOpen) {
          he.close();
          return;
        }
        u(!0), he.open({ clientX: v.clientX, clientY: v.clientY });
      }
    }
    function c() {
      document.hidden ? f && (clearInterval(f), f = null) : (S(), f || (f = setInterval(S, 1e3)));
    }
    let f = null;
    return he.initPreferences(), S(), ze(() => {
      he.initPreferences(), Fe(ot, () => {
        S();
      }), wt.activeId || (S(), f = setInterval(S, 1e3)), document.addEventListener("visibilitychange", c);
    }), Fe(
      () => wt.activeId,
      (v) => {
        v ? f && (clearInterval(f), f = null) : document.hidden || (S(), f || (f = setInterval(S, 1e3)));
      }
    ), ct(() => {
      f && (clearInterval(f), f = null), document.removeEventListener("visibilitychange", c);
    }), (v, k) => (d(), m("div", {
      class: V(["hero-clock-slot", { "is-settings-open": r.value }]),
      style: ee(o.value && n.value ? { width: o.value, height: n.value } : void 0)
    }, [
      i("div", {
        ref_key: "cardRef",
        ref: t,
        class: V(["hero-clock-vue-container hero-clock-card", [...a.value.class, { "is-settings-open": r.value }]]),
        style: ee(a.value.style),
        onClick: $
      }, [
        i("div", $c, [
          i("p", {
            id: "clock",
            class: "clock",
            style: ee({
              fontFamily: s(G).fontFamily,
              ...s(G).isCustomColor ? {
                color: s(G).colorHex,
                textShadow: s(G).colorHex === "#0f172a" ? "none" : "0 2px 14px rgba(0, 0, 0, 0.45)"
              } : {}
            })
          }, [
            i("span", Tc, [
              k[0] || (k[0] = i("span", {
                class: "clock-sizer",
                "aria-hidden": "true"
              }, "88:88", -1)),
              i("span", Ic, w(s(G).timeText), 1)
            ]),
            i("span", {
              id: "secs",
              style: ee(s(G).isCustomColor ? { color: s(G).colorHex } : void 0)
            }, [
              k[1] || (k[1] = i("span", {
                class: "clock-sizer",
                "aria-hidden": "true"
              }, ":88", -1)),
              i("span", Lc, w(s(G).secsText), 1)
            ], 4)
          ], 4),
          i("p", {
            id: "date",
            class: "date",
            style: ee(
              s(G).isCustomColor ? {
                color: s(G).dateColor,
                textShadow: s(G).dateColor === "#0f172a" ? "none" : "0 1px 8px rgba(0, 0, 0, 0.35)"
              } : void 0
            )
          }, w(s(G).dateText), 5)
        ]),
        Y(as)
      ], 6)
    ], 6));
  }
}), ls = /* @__PURE__ */ Ae(Ec, [["__scopeId", "data-v-69c99043"]]), Ac = {
  key: 0,
  class: "home-music-degraded-box"
}, Bc = { class: "degraded-badge-row" }, Oc = { class: "degraded-icon" }, Pc = { class: "degraded-status" }, Rc = { class: "degraded-host-tag" }, Dc = { class: "degraded-title-row" }, Nc = { class: "degraded-track-title" }, Fc = { class: "degraded-track-artist" }, Wc = { class: "degraded-progress-bar-wrap" }, Hc = { class: "degraded-actions" }, jc = { class: "degraded-time" }, zc = { class: "hero-music-top" }, Vc = { class: "hero-music-cover-wrap" }, Kc = ["src", "alt"], Gc = {
  key: 1,
  class: "hero-music-cover-fallback"
}, Uc = { class: "hero-music-meta" }, qc = {
  id: "home-music-title",
  class: "hero-music-title"
}, Yc = {
  id: "home-music-artist",
  class: "hero-music-artist"
}, Xc = { class: "hero-music-seek-row" }, Zc = {
  id: "home-music-cur",
  class: "hero-music-time"
}, Jc = ["value"], Qc = {
  id: "home-music-dur",
  class: "hero-music-time"
}, ed = { class: "hero-music-controls" }, td = ["aria-label"], od = ["aria-label"], nd = ["aria-label"], id = ["aria-label"], sd = ["aria-label"], rd = /* @__PURE__ */ ce({
  __name: "HomeMusicCard",
  setup(e) {
    const t = At({ hover: !0, radius: 18 }), o = W(() => ({
      ...t.style,
      fontFamily: G.side.fontFamily,
      ...G.side.isCustomColor ? { color: G.side.colorHex } : {}
    }));
    ze(() => {
      setTimeout(() => {
        Fs();
      }, 200);
    });
    const n = W(() => Ts.visible || Is.visible), r = W(() => !se.title || se.title === "点击播放" ? g("home.music.defaultTitle") : se.title), a = W(() => !se.artist || se.artist === "作者" ? g("home.music.defaultArtist") : se.artist), u = W(() => se.mode === "shuffle" ? "shuffle" : se.mode === "one" ? "repeat-one" : "repeat"), p = W(() => {
      const k = ot.value === "en";
      return se.isBiliRadio ? k ? "Bilibili" : "B站" : se.isNetease ? k ? "NetEase" : "网易云" : k ? "Local" : "本地";
    }), l = W(() => se.isBiliRadio ? "bili" : se.isNetease ? "netease" : "local"), b = H(null);
    let S = null;
    const $ = W(() => {
      const k = b.value ?? se.progressPercent;
      return Math.max(0, Math.min(100, Number(k) || 0));
    });
    function c(k) {
      const y = k.target, M = Number(y.value);
      S && (clearTimeout(S), S = null), b.value = M, rt.seek(M);
    }
    function f() {
      S && clearTimeout(S), S = setTimeout(() => {
        S = null, b.value = null;
      }, 220);
    }
    ct(() => {
      S && (clearTimeout(S), S = null);
    });
    function v() {
      rt.update({ coverUrl: "" });
    }
    return (k, y) => (d(), m("div", {
      id: "home-music-player-view",
      class: V(["hero-music-card", [...s(t).class, { "is-degraded": n.value }]]),
      style: ee(o.value)
    }, [
      n.value ? (d(), m("div", Ac, [
        i("div", Bc, [
          i("span", Oc, [
            Y(Ue, {
              name: "headphones",
              size: 14
            })
          ]),
          i("strong", Pc, w(s(g)("home.music.backgroundListening")), 1),
          i("span", Rc, w(s(g)("home.music.workspaceReady")), 1)
        ]),
        i("div", Dc, [
          i("h3", Nc, w(r.value || s(g)("home.music.standby")), 1),
          i("p", Fc, w(a.value), 1)
        ]),
        i("div", Wc, [
          i("div", {
            class: "degraded-progress-bar-fill",
            style: ee({ width: s(se).progressPercent + "%" })
          }, null, 4)
        ]),
        i("div", Hc, [
          i("button", {
            type: "button",
            class: "degraded-btn",
            onClick: y[0] || (y[0] = (M) => s(rt).togglePlay())
          }, w(s(se).playing ? s(g)("home.music.pause") : s(g)("home.music.play")), 1),
          i("span", jc, w(s(se).formattedCurrent) + " / " + w(s(se).formattedDuration), 1)
        ])
      ])) : (d(), m(ne, { key: 1 }, [
        i("div", zc, [
          i("div", Vc, [
            s(se).coverUrl ? (d(), m("img", {
              key: 0,
              id: "home-music-cover",
              class: "hero-music-cover",
              referrerpolicy: "no-referrer",
              src: s(se).coverUrl,
              alt: s(g)("home.music.coverAlt"),
              onError: v
            }, null, 40, Kc)) : (d(), m("div", Gc, [
              Y(Ue, {
                name: "music",
                size: 20
              })
            ]))
          ]),
          i("div", Uc, [
            i("h3", qc, w(r.value), 1),
            i("p", Yc, w(a.value), 1)
          ]),
          i("span", {
            class: V(["hero-music-source", `is-${l.value}`])
          }, [
            Y(Ue, {
              name: "music",
              size: 11
            }),
            i("span", null, w(p.value), 1)
          ], 2)
        ]),
        i("div", Xc, [
          i("span", Zc, w(s(se).formattedCurrent), 1),
          i("input", {
            id: "home-music-seek",
            class: "hero-music-seek-bar",
            type: "range",
            min: "0",
            max: "100",
            step: "0.1",
            value: $.value,
            style: ee({ "--seek-progress": `${$.value}%` }),
            onInput: c,
            onChange: f
          }, null, 44, Jc),
          i("span", Qc, w(s(se).formattedDuration), 1)
        ]),
        i("div", ed, [
          i("button", {
            id: "home-music-mode",
            class: "hero-music-icon-btn",
            type: "button",
            "aria-label": s(g)("home.music.playMode"),
            onClick: y[1] || (y[1] = (M) => s(rt).cycleMode())
          }, [
            Y(Ue, {
              name: u.value,
              size: 15
            }, null, 8, ["name"])
          ], 8, td),
          i("button", {
            id: "home-music-prev",
            class: "hero-music-icon-btn",
            type: "button",
            "aria-label": s(g)("home.music.prevTrack"),
            onClick: y[2] || (y[2] = (M) => s(rt).prev())
          }, [
            Y(Ue, {
              name: "skip-back",
              size: 16
            })
          ], 8, od),
          i("button", {
            id: "home-music-play",
            class: "hero-music-icon-btn is-play",
            type: "button",
            "aria-label": s(g)("home.music.togglePlay"),
            onClick: y[3] || (y[3] = (M) => s(rt).togglePlay())
          }, [
            Y(Ue, {
              name: s(se).playing ? "pause" : "play",
              size: 18
            }, null, 8, ["name"])
          ], 8, nd),
          i("button", {
            id: "home-music-next",
            class: "hero-music-icon-btn",
            type: "button",
            "aria-label": s(g)("home.music.nextTrack"),
            onClick: y[4] || (y[4] = (M) => s(rt).next())
          }, [
            Y(Ue, {
              name: "skip-forward",
              size: 16
            })
          ], 8, id),
          i("button", {
            id: "home-music-like",
            class: V(["hero-music-icon-btn", { "is-liked": s(se).liked }]),
            type: "button",
            "aria-label": s(g)("home.music.favorite"),
            onClick: y[5] || (y[5] = (M) => s(rt).toggleLike())
          }, [
            Y(Ue, {
              name: "heart",
              size: 15
            })
          ], 10, sd)
        ])
      ], 64))
    ], 6));
  }
}), cs = /* @__PURE__ */ Ae(rd, [["__scopeId", "data-v-b69f4aef"]]), ad = ["href", "title", "data-bookmark-node", "onPointerdown", "onClick", "onContextmenu"], ld = ["data-bookmark-node", "title", "onPointerdown", "onClick", "onKeydown", "onContextmenu"], cd = /* @__PURE__ */ ce({
  __name: "BookmarkTiles",
  props: {
    items: {},
    folderId: {},
    busy: { type: Boolean },
    draggedId: {},
    overFolder: {},
    sizes: {},
    ghost: { type: Boolean, default: !1 }
  },
  emits: ["pointerDown", "activate", "menu"],
  setup(e, { emit: t }) {
    const o = t;
    function n(r) {
      try {
        const a = new URL(r);
        return ["http:", "https:", "ftp:", "file:"].includes(a.protocol) ? r : void 0;
      } catch {
        return;
      }
    }
    return (r, a) => (d(), te(Fo, {
      key: e.folderId,
      tag: "div",
      class: "launcher-items launcher-site-items bookmark-tiles",
      "data-bookmark-grid": e.folderId,
      name: e.draggedId ? "launcher-grid" : "",
      css: !!e.draggedId
    }, {
      default: io(() => [
        (d(!0), m(ne, null, me(e.items, (u) => (d(), m(ne, {
          key: u.id
        }, [
          u.kind === "link" ? (d(), m("a", {
            key: 0,
            class: V(["launcher-link", {
              "is-dragging": !e.ghost && e.draggedId === u.id,
              "is-wheel-picked": !e.ghost && s(dt).isEditingShortcuts && s(dt).isLinkInWheel(u.url)
            }]),
            href: n(u.url),
            title: `${u.title}
${u.url}`,
            target: "_blank",
            rel: "noopener noreferrer",
            "data-bookmark-node": u.id,
            draggable: "false",
            onDragstart: a[0] || (a[0] = Z(() => {
            }, ["prevent"])),
            onPointerdown: (p) => o("pointerDown", u, p),
            onClick: (p) => o("activate", u, p),
            onContextmenu: Z((p) => o("menu", u, p), ["prevent", "stop"])
          }, [
            Y(Ho, { link: u }, null, 8, ["link"])
          ], 42, ad)) : (d(), m("div", {
            key: 1,
            role: "button",
            tabindex: "0",
            class: V(["launcher-folder", [`size-${e.sizes[u.id] || "small"}`, { "is-dragging": !e.ghost && e.draggedId === u.id, "drop-target": e.overFolder === u.id }]]),
            "data-bookmark-node": u.id,
            title: `${u.path}
${u.count} 个书签；拖动排序，右键管理`,
            draggable: "false",
            onDragstart: a[1] || (a[1] = Z(() => {
            }, ["prevent"])),
            onPointerdown: (p) => o("pointerDown", u, p),
            onClick: (p) => o("activate", u, p),
            onKeydown: [
              li(Z((p) => o("activate", u, p), ["prevent"]), ["enter"]),
              li(Z((p) => o("activate", u, p), ["prevent"]), ["space"])
            ],
            onContextmenu: Z((p) => o("menu", u, p), ["prevent", "stop"])
          }, [
            Y(Ho, {
              folder: u,
              size: e.sizes[u.id] || "small"
            }, null, 8, ["folder", "size"])
          ], 42, ld))
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["data-bookmark-grid", "name", "css"]));
  }
}), Si = /* @__PURE__ */ Ae(cd, [["__scopeId", "data-v-076646ba"]]);
function dd(e) {
  const t = H(""), o = H(""), n = jt({}), r = jt(null);
  let a = null, u = null, p = 0, l = 0, b = 0, S = 0, $ = 0, c = 0, f = !1, v = 0, k = "", y = 0, M = null, P = !1, x = null;
  function B() {
    window.removeEventListener("pointermove", O), window.removeEventListener("pointerup", E), window.removeEventListener("pointercancel", C), window.removeEventListener("blur", C), window.removeEventListener("keydown", _, !0), window.removeEventListener("pagehide", C), document.removeEventListener("visibilitychange", I);
    try {
      x && u !== null && x.releasePointerCapture(u);
    } catch {
    }
    x = null;
  }
  function C() {
    f && (v = Date.now() + 600), B(), a = null, u = null, f = !1, M = null, t.value = "", o.value = "", n.value = {}, r.value = null, k = "", y = 0;
  }
  function _(N) {
    N.key === "Escape" && (N.preventDefault(), N.stopImmediatePropagation(), C());
  }
  function I() {
    document.hidden && C();
  }
  function h(N, A) {
    if (A.button !== 0 || !A.isPrimary || !e.enabled() || e.beforeStart?.() === !1) return;
    C(), a = N, u = A.pointerId, p = A.clientX, l = A.clientY, x = A.currentTarget;
    const j = x.getBoundingClientRect();
    b = A.clientX - j.left, S = A.clientY - j.top, $ = j.width, c = j.height;
    try {
      x.setPointerCapture(A.pointerId);
    } catch {
    }
    window.addEventListener("pointermove", O, { passive: !1 }), window.addEventListener("pointerup", E), window.addEventListener("pointercancel", C), window.addEventListener("blur", C), window.addEventListener("keydown", _, !0), window.addEventListener("pagehide", C), document.addEventListener("visibilitychange", I);
  }
  function O(N) {
    if (!a || N.pointerId !== u) return;
    if (!e.enabled()) {
      C();
      return;
    }
    if (!f && Math.hypot(N.clientX - p, N.clientY - l) <= lr) return;
    N.preventDefault(), f = !0, t.value = a.id, r.value = { item: a, x: N.clientX - b, y: N.clientY - S, width: $, height: c };
    const A = e.hit(N.clientX, N.clientY);
    if (!A) {
      M = null, o.value = "";
      return;
    }
    const j = A.element.getBoundingClientRect(), ae = cr(j, N.clientX, N.clientY), Q = A.item && A.item.id !== a.id && e.isFolder(A.item) && ae && e.accepts(a, A.item.id);
    if (A.container || Q) {
      const ue = Q ? A.item.id : A.parentId;
      if (!e.accepts(a, ue)) {
        M = null, o.value = "";
        return;
      }
      M = ue, P = !0, o.value = ue;
      return;
    }
    if (!e.accepts(a, A.parentId)) {
      M = null, o.value = "";
      return;
    }
    o.value = "", M = A.parentId, P = !1;
    const le = e.parentOf(a), ve = [...n.value[A.parentId] || e.items(A.parentId)], We = ve.findIndex((ue) => ue.id === a.id), Ce = A.item ? ve.findIndex((ue) => ue.id === A.item.id) : -1;
    if (A.item && A.item.id !== a.id) {
      if (!dr(j, N.clientX, N.clientY)) return;
      const ue = A.parentId + ":" + A.item.id, we = Date.now();
      if (ue === k && we - y < ur || Ce < 0 || We === Ce) return;
      We >= 0 && ve.splice(We, 1), ve.splice(Ce, 0, a), k = ue, y = we;
    } else if (We < 0) ve.push(a);
    else return;
    n.value = {
      ...le === A.parentId ? {} : { [le]: e.items(le).filter((ue) => ue.id !== a.id) },
      [A.parentId]: ve
    };
  }
  async function E(N) {
    if (N.pointerId !== u) return;
    f && O(N);
    const A = a, j = M, ae = f && !!A && !!j && e.enabled(), Q = j && !P ? n.value[j] : void 0, le = A && Q ? Q.findIndex((we) => we.id === A.id) + 1 : 0, ve = Q && le > 0 ? Q[le]?.id : void 0, We = P ? j !== (A && e.parentOf(A)) : !!Q, Ce = n.value, ue = !P && !ve;
    if (C(), ae && We) {
      n.value = Ce;
      try {
        await e.commit(A, j, ve, ue);
      } finally {
        n.value = {};
      }
    } else
      n.value = {};
  }
  function R() {
    return f || Date.now() < v;
  }
  return Et(C), { start: h, cancel: C, activeId: t, overFolder: o, previews: n, ghost: r, suppressClick: R };
}
function qn(e) {
  return "bookmarkBoardIcon:" + e;
}
function ud(e) {
  try {
    return localStorage.getItem(qn(e)) || "";
  } catch {
    return "";
  }
}
function ds(e) {
  try {
    localStorage.removeItem(qn(e));
  } catch {
  }
}
function pd(e) {
  if (!e || e.length > 2 * 1024 * 1024) throw new Error("头像为空或超过2MiB。");
  if (/^data:image\/(?:png|jpeg|gif|webp|svg\+xml);base64,[A-Za-z0-9+/=\s]+$/.test(e)) return e;
  try {
    const t = new URL(e);
    if (["https:", "http:"].includes(t.protocol) && !t.username && !t.password) return e;
  } catch {
  }
  throw new Error("请使用图片文件或不含账号密码的HTTP(S)图片地址。");
}
function us(e) {
  const t = (e.title || "").replace(/[\s_-]/g, "").toLowerCase();
  return /^(?:工作区|工作區|工作空间|工作空間|(?:microsoft)?edge工作区|(?:microsoft)?edgeworkspaces?|workspaces?)$/.test(t);
}
function wn(e) {
  return e.title ? e.title : e.id === "1" ? "书签栏" : e.id === "2" ? "其他书签" : e.id === "3" ? "移动设备书签" : "未命名文件夹";
}
function hd(e) {
  const t = /* @__PURE__ */ new Map();
  function o(r, a) {
    const u = r.title || "未命名文件夹", p = [...a, u], l = {
      kind: "folder",
      id: r.id,
      parentId: r.parentId,
      title: u,
      path: p.join(" / "),
      items: [],
      preview: [],
      count: 0
    };
    t.set(r.id, l);
    for (const b of r.children || [])
      if (b.url) {
        const S = {
          kind: "link",
          id: b.id,
          parentId: r.id,
          title: b.title || b.url,
          url: b.url,
          customIcon: ud(b.id)
        };
        l.items.push(S), l.count++, l.preview.length < 9 && l.preview.push(S);
      } else {
        const S = o(b, p);
        l.items.push(S), l.count += S.count, l.preview.push(...S.preview.slice(0, 9 - l.preview.length));
      }
    return l;
  }
  const n = [];
  for (const r of e) for (const a of r.children || []) {
    if (a.url || us(a)) continue;
    const u = o(a, []);
    if (!u.items.length) continue;
    const p = u.items.filter((b) => b.kind === "folder"), l = u.items.filter((b) => b.kind === "link");
    if (l.length) {
      const b = { ...u, title: p.length ? "未分组书签" : u.title, items: l };
      t.set(u.id, b), p.unshift(b);
    }
    n.push({ id: a.id, title: u.title, sections: p });
  }
  return { sources: n, folders: t };
}
function Ee(e) {
  return new Promise((t, o) => {
    const n = setTimeout(() => o(new Error("书签操作结果未确认，请刷新核对，不要重复提交。")), 1e4);
    try {
      e((r) => {
        const a = !!chrome.runtime?.lastError;
        clearTimeout(n), a ? o(new Error("浏览器书签操作失败，请刷新核对。")) : t(r);
      });
    } catch {
      clearTimeout(n), o(new Error("浏览器书签接口不可用。"));
    }
  });
}
function md() {
  return typeof chrome > "u" || !chrome.bookmarks?.getTree ? Promise.reject(new Error("当前页面无法读取浏览器书签，请在扩展新标签页打开。")) : Ee((e) => chrome.bookmarks.getTree(e));
}
function fd() {
  return new Promise((e) => {
    let t = !1;
    const o = () => {
      t || (t = !0, e());
    }, n = setTimeout(o, 32);
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => {
      clearTimeout(n), o();
    });
  });
}
async function gd(e, t) {
  if (typeof chrome > "u" || !chrome.bookmarks?.getChildren && !chrome.bookmarks?.getTree)
    return Promise.reject(new Error("当前页面无法读取浏览器书签，请在扩展新标签页打开。"));
  if (e?.({ phase: "roots", currentFolder: "根目录", scannedFolders: 0, totalFolders: 0, scannedBookmarks: 0 }), typeof chrome.bookmarks?.getChildren != "function") {
    const $ = await md();
    let c = 0, f = 0;
    const v = (k) => {
      for (const y of k)
        y.url ? f++ : (y.id !== "0" && c++, y.children && v(y.children));
    };
    return v($), e?.({
      phase: "projecting",
      currentFolder: wn($[0]?.children?.[0] || { id: "1" }),
      scannedFolders: c,
      totalFolders: c,
      scannedBookmarks: f
    }), $;
  }
  const o = await Ee(($) => chrome.bookmarks.getChildren("0", $)) || [];
  if (t?.()) return [];
  const n = [], r = [];
  for (const $ of o) {
    if (t?.()) return [];
    if ($.url) {
      n.push($);
      continue;
    }
    const c = { ...$, children: [] };
    n.push(c), us(c) || r.push({ node: c, path: wn(c) });
  }
  let a = 0, u = r.length, p = 0, l = Date.now();
  const b = async ($, c = "folders", f = !1) => {
    e?.({
      phase: c,
      currentFolder: $,
      scannedFolders: a,
      totalFolders: Math.max(u, a),
      scannedBookmarks: p
    }), (f || Date.now() - l >= 16) && (l = Date.now(), await fd());
  };
  await b(r[0]?.path || "书签根目录", "folders", !0);
  let S = r;
  for (; S.length > 0; ) {
    if (t?.()) return [];
    const $ = [];
    let c = 0;
    const f = Math.min(6, S.length);
    async function v() {
      for (; c < S.length; ) {
        if (t?.()) return;
        const k = S[c++];
        let y = [];
        try {
          y = await Ee((P) => chrome.bookmarks.getChildren(k.node.id, P)) || [];
        } catch (P) {
          const x = P instanceof Error ? P.message : "";
          if (!/未确认|不可用/.test(x)) y = [];
          else throw P;
        }
        if (t?.()) return;
        const M = [];
        for (const P of y)
          if (P.url)
            p++, M.push(P);
          else {
            const x = { ...P, children: [] };
            M.push(x), $.push({ node: x, path: `${k.path} / ${wn(x)}` }), u++;
          }
        k.node.children = M, a++, await b(k.path, "folders");
      }
    }
    await Promise.all(Array.from({ length: f }, () => v())), S = $;
  }
  return t?.() ? [] : (await b("正在整理书签视图…", "projecting", !0), [{ id: "0", title: "", children: n }]);
}
async function vd(e, t, o, n = !1, r) {
  const a = await Ee((c) => chrome.bookmarks.get(e, c)), u = await Ee((c) => chrome.bookmarks.get(t, c)), p = a[0];
  if (!p?.parentId || p.parentId === "0" || !u[0] || u[0].url || t === "0") throw new Error("书签或目标文件夹已变化，或是浏览器固定目录，请刷新后再移动。");
  if (r && p.parentId !== r) throw new Error("该节点已被其他页面移动，请刷新核对后再操作。");
  if (!p.url) {
    let c = u[0];
    const f = /* @__PURE__ */ new Set();
    for (; c; ) {
      if (c.id === e) throw new Error("不能把文件夹移入自身或子文件夹。");
      if (!c.parentId) break;
      if (f.has(c.id)) throw new Error("目录结构异常，请刷新核对。");
      f.add(c.id), c = (await Ee((v) => chrome.bookmarks.get(c.parentId, v)))[0];
    }
  }
  let l;
  if (o) {
    if (o === e) return;
    const c = (await Ee((f) => chrome.bookmarks.get(o, f)))[0];
    if (!c || c.parentId !== t || c.index === void 0) throw new Error("目标书签已变化，请刷新后再移动。");
    l = c.index, p.parentId === t && p.index !== void 0 && p.index < l && l--;
  } else if (p.parentId === t) {
    if (!n) return;
    const c = await Ee((f) => chrome.bookmarks.getChildren(t, f));
    if (l = Math.max(0, c.length - 1), p.index === l) return;
  }
  const b = await Ee((c) => chrome.bookmarks.move(e, { parentId: t, ...l === void 0 ? {} : { index: l } }, c));
  if (b?.id !== e || b.parentId !== t) throw new Error("移动结果未确认，请刷新核对，不要重复提交。");
  const S = await Ee((c) => chrome.bookmarks.getChildren(t, c)), $ = S.findIndex((c) => c.id === e);
  if ($ < 0 || (o ? S[$ + 1]?.id !== o : $ !== S.length - 1))
    throw new Error("书签排列结果未确认，请刷新核对，不要重复提交。");
}
function wd(e) {
  if (typeof chrome > "u" || !chrome.bookmarks) return () => {
  };
  const t = [
    chrome.bookmarks.onCreated,
    chrome.bookmarks.onRemoved,
    chrome.bookmarks.onChanged,
    chrome.bookmarks.onMoved,
    chrome.bookmarks.onChildrenReordered,
    chrome.bookmarks.onImportEnded
  ];
  for (const o of t) o?.addListener(e);
  return () => {
    for (const o of t) o?.removeListener(e);
  };
}
function ao(e) {
  const t = e.trim();
  if (!t || t.length > 100) throw new Error("名称不能为空，且最多100个字符。");
  return t;
}
function Yn(e) {
  const t = e.trim();
  try {
    const o = new URL(t);
    if (!["http:", "https:"].includes(o.protocol) || o.username || o.password) throw new Error();
  } catch {
    throw new Error("请填写不含账号密码的 HTTP(S) 网址。");
  }
  return t;
}
async function Xn(e) {
  const t = (await Ee((o) => chrome.bookmarks.get(e, o)))[0];
  if (!t?.parentId || t.parentId === "0") throw new Error("浏览器固定目录不能修改。");
  return t;
}
async function yd(e, t, o) {
  const n = t === "title" ? ao(o) : Yn(o), r = await Xn(e.id), a = t === "title" ? r.title || r.url || "未命名文件夹" : r.url, u = t === "title" ? e.title : e.kind === "link" ? e.url : void 0;
  if (a !== u || t === "url" && !r.url) throw new Error("该字段已在其他页面修改，请刷新核对后再编辑。");
  const p = await Ee((l) => chrome.bookmarks.update(e.id, { [t]: n }, l));
  if (p?.id !== e.id || p[t] !== n) throw new Error("保存结果未确认，请刷新核对，不要重复提交。");
  return n;
}
async function uf(e, t) {
  const o = pd(t);
  if ((await Xn(e.id)).url !== e.url) throw new Error("网站网址已变化，请刷新后重新选择头像。");
  const r = qn(e.id);
  if ((localStorage.getItem(r) || "") !== (e.customIcon || "")) throw new Error("头像已在其他页面修改，请刷新核对。");
  if (localStorage.setItem(r, o), localStorage.getItem(r) !== o) throw new Error("头像保存未确认，请刷新核对，不要重复提交。");
}
function ps(e) {
  return JSON.stringify(e.kind === "link" ? [e.id, e.title, e.url] : [e.id, e.title, e.items.map(ps)]);
}
function hs(e) {
  return JSON.stringify(e.url ? [e.id, e.title || e.url, e.url] : [e.id, e.title || "未命名文件夹", (e.children || []).map(hs)]);
}
async function bd(e) {
  const t = await Xn(e.id), o = (await Ee((r) => chrome.bookmarks.getSubTree(e.id, r)))[0];
  if (!o || ps(e) !== hs(o)) throw new Error("书签内容已变化，已拒绝删除，请刷新核对后重新确认。");
  if (await Ee((r) => e.kind === "folder" ? chrome.bookmarks.removeTree(e.id, r) : chrome.bookmarks.remove(e.id, r)), (await Ee((r) => chrome.bookmarks.getChildren(t.parentId, r))).some((r) => r.id === e.id)) throw new Error("删除结果未确认，请刷新核对，不要重复提交。");
  e.kind === "link" && ds(e.id);
}
async function kd(e, t) {
  const o = ao(t), n = (await Ee((a) => chrome.bookmarks.get(e, a)))[0];
  if (!n || n.url || e === "0") throw new Error("无法在该位置创建文件夹，请刷新核对。");
  const r = await Ee((a) => chrome.bookmarks.create({ parentId: e, title: o }, a));
  if (!r?.id || r.parentId !== e || r.title !== o) throw new Error("创建结果未确认，请刷新核对，不要重复提交。");
  return r;
}
async function pf(e, t, o) {
  const n = ao(t), r = Yn(o), a = (await Ee((p) => chrome.bookmarks.get(e, p)))[0];
  if (!a || a.url || e === "0") throw new Error("无法在该分类下添加网站，请刷新核对。");
  const u = await Ee((p) => chrome.bookmarks.create({ parentId: e, title: n, url: r }, p));
  if (!u?.id || u.parentId !== e || u.url !== r) throw new Error("添加结果未确认，请刷新核对，不要重复提交。");
  return u;
}
const Vo = "bookmarkBoardFolderSize:", Mt = "bookmarkFolderSizesV1", xd = /^(?:书签栏|收藏夹栏|bookmarks bar|favorites bar|书签|bookmarks|其他书签|其他收藏夹|other bookmarks|移动设备书签|mobile bookmarks)\s*\/\s*/i;
function lo(e) {
  return e ? e.split("/").map((t) => t.trim()).filter(Boolean).join(" / ") : "";
}
function Mi(e) {
  return e.replace(xd, "").trim();
}
function _d(e, t) {
  if (!t || typeof t != "object") return null;
  const o = lo(e.path);
  if (o) {
    const n = t[o];
    if (n === "large" || n === "small") return n;
    const r = Mi(o).toLowerCase();
    for (const [a, u] of Object.entries(t)) {
      if (u !== "large" && u !== "small") continue;
      const p = lo(a);
      if (p === o || r && Mi(p).toLowerCase() === r) return u;
    }
  }
  return null;
}
function yn(e, t, o) {
  const n = {};
  if (e && typeof e == "object")
    for (const [a, u] of Object.entries(e)) {
      const p = lo(a);
      p && (u === "large" || u === "small") && (n[p] = u);
    }
  const r = lo(t);
  return r && (o === "large" ? n[r] = "large" : delete n[r]), n;
}
function Cd(e, t) {
  if (!e) return null;
  try {
    const o = e.getItem(`${Vo}${t}`);
    if (o === "large" || o === "small") return o;
  } catch {
  }
  return null;
}
function $i(e, t, o) {
  if (!e) throw new Error("Storage unavailable");
  e.setItem(`${Vo}${t}`, o);
}
function Ti(e, t, o, n) {
  const r = {};
  for (const [a, u] of e) {
    const p = Cd(t, a);
    if (p === "large") {
      r[a] = "large";
      continue;
    }
    if (p === "small") continue;
    const l = _d(u, n);
    if (l === "large") {
      r[a] = "large";
      continue;
    }
    l !== "small" && o?.[u.title] === "large" && (r[a] = "large");
  }
  return r;
}
function bn(e) {
  const t = { group: "", positions: /* @__PURE__ */ Object.create(null) };
  try {
    const o = JSON.parse(e || "null");
    if (!o || typeof o != "object") return t;
    typeof o.group == "string" && (t.group = o.group);
    for (const [n, r] of Object.entries(o.positions || {})) {
      const a = r;
      !a || !Number.isFinite(a.top) || a.top < 0 || (t.positions[n] = {
        top: a.top,
        ...typeof a.anchor == "string" ? { anchor: a.anchor } : {},
        ...Number.isFinite(a.offset) ? { offset: a.offset } : {}
      });
    }
  } catch {
  }
  return t;
}
function Sd(e) {
  const t = /* @__PURE__ */ new Map();
  for (const o of e)
    o.group && t.set(o.group, (t.get(o.group) || 0) + 1);
  return [...t].map(([o, n]) => ({ name: o, count: n }));
}
function Md(e, t) {
  return Math.max(0, t !== void 0 && e.offset !== void 0 ? t - e.offset : e.top);
}
const $d = ["disabled", "aria-expanded"], Td = {
  key: 0,
  class: "lw-select-icon"
}, Id = {
  key: 0,
  class: "lw-select-groups",
  role: "group",
  "aria-label": "按厂商浏览"
}, Ld = ["aria-pressed"], Ed = ["aria-pressed", "onClick"], Ad = {
  key: 0,
  class: "lw-select-empty"
}, Bd = ["disabled", "data-select-value", "title", "aria-selected", "onClick"], Od = { class: "lw-item-content" }, Pd = {
  key: 0,
  class: "lw-item-icon"
}, Rd = { class: "lw-item-text" }, Dd = {
  key: 0,
  class: "lw-item-check"
}, Nd = /* @__PURE__ */ ce({
  __name: "CustomSelect",
  props: {
    modelValue: {},
    options: {},
    placeholder: { default: "请选择…" },
    disabled: { type: Boolean, default: !1 },
    size: { default: "md" },
    grouped: { type: Boolean },
    memoryKey: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: t }) {
    const o = e, n = t, r = H(!1), a = H(null), u = H(null), p = H("");
    let l = bn(null), b = !1;
    function S() {
      try {
        l = bn(o.memoryKey ? localStorage.getItem(o.memoryKey) : null);
      } catch {
        l = bn(null);
      }
      p.value = l.group;
    }
    S();
    function $(h = o.memoryKey) {
      const O = u.value;
      if (!O || !b) return;
      const E = [...O.querySelectorAll("[data-select-value]")], R = O.getBoundingClientRect().top, N = E.find((A) => A.getBoundingClientRect().bottom > R);
      if (l.group = p.value, l.positions[p.value] = {
        top: O.scrollTop,
        anchor: N?.dataset.selectValue,
        offset: N ? N.getBoundingClientRect().top - R : void 0
      }, h)
        try {
          localStorage.setItem(h, JSON.stringify(l));
        } catch {
        }
    }
    async function c() {
      b = !1, await at();
      const h = u.value;
      if (!r.value || !h) return;
      const O = [...h.querySelectorAll("[data-select-value]")], E = l.positions[p.value], R = O.find((A) => A.dataset.selectValue === (E?.anchor ?? String(o.modelValue))), N = R ? R.getBoundingClientRect().top - h.getBoundingClientRect().top + h.scrollTop : void 0;
      h.scrollTop = E ? Md(E, N) : Math.max(0, (N ?? 0) - h.clientHeight / 2), b = M.value.length > 0;
    }
    function f() {
      $(), r.value = !1;
    }
    async function v(h) {
      h !== p.value && ($(), p.value = h, await c(), $());
    }
    const k = W(() => o.options.map((h) => typeof h == "object" && h !== null ? h : { value: h, label: String(h) })), y = W(() => o.grouped ? Sd(k.value) : []), M = W(() => p.value && o.grouped ? k.value.filter((h) => h.group === p.value) : k.value);
    Fe(() => o.memoryKey, (h, O) => {
      $(O), S(), r.value && c();
    }), Fe(k, () => {
      p.value && y.value.length && !y.value.some((h) => h.name === p.value) && (p.value = ""), r.value && c();
    }, { flush: "post" }), Et(() => $());
    const P = W(() => k.value.find((h) => String(h.value) === String(o.modelValue))), x = W(() => P.value?.label ?? o.placeholder);
    function B() {
      if (!o.disabled) {
        if (r.value) {
          f();
          return;
        }
        k.value.length && p.value && !y.value.some((h) => h.name === p.value) && (p.value = ""), r.value = !0, c();
      }
    }
    function C(h) {
      h.disabled || o.disabled || (f(), String(h.value) !== String(o.modelValue) && (n("update:modelValue", h.value), n("change", h.value)));
    }
    function _(h) {
      !r.value || !a.value || a.value.contains(h.target) || f();
    }
    function I(h) {
      r.value && h.key === "Escape" && f();
    }
    return ze(() => {
      document.addEventListener("pointerdown", _, !0), window.addEventListener("keydown", I);
    }), ct(() => {
      document.removeEventListener("pointerdown", _, !0), window.removeEventListener("keydown", I);
    }), (h, O) => (d(), m("div", {
      ref_key: "containerRef",
      ref: a,
      class: V(["lw-custom-select", [`size-${e.size}`, { "is-open": r.value, "is-disabled": e.disabled }]])
    }, [
      i("button", {
        type: "button",
        class: "lw-select-trigger",
        disabled: e.disabled,
        "aria-expanded": r.value,
        onClick: B
      }, [
        P.value?.icon ? (d(), m("span", Td, w(P.value.icon), 1)) : D("", !0),
        i("span", {
          class: V(["lw-select-label", { "is-placeholder": !P.value }])
        }, w(x.value), 3),
        O[2] || (O[2] = i("span", {
          class: "lw-select-chevron",
          "aria-hidden": "true"
        }, "▾", -1))
      ], 8, $d),
      r.value ? (d(), m("div", {
        key: 0,
        class: V(["lw-select-dropdown", { "is-grouped": e.grouped }])
      }, [
        y.value.length ? (d(), m("div", Id, [
          i("button", {
            type: "button",
            "aria-pressed": !p.value,
            onClick: O[0] || (O[0] = (E) => v(""))
          }, "全部 · " + w(k.value.length), 9, Ld),
          (d(!0), m(ne, null, me(y.value, (E) => (d(), m("button", {
            key: E.name,
            type: "button",
            "aria-pressed": p.value === E.name,
            onClick: (R) => v(E.name)
          }, w(E.name) + " · " + w(E.count), 9, Ed))), 128))
        ])) : D("", !0),
        i("div", {
          ref_key: "listRef",
          ref: u,
          class: "lw-select-list",
          role: "listbox",
          onScrollPassive: O[1] || (O[1] = (E) => $())
        }, [
          M.value.length ? D("", !0) : (d(), m("div", Ad, " 暂无可用选项 ")),
          (d(!0), m(ne, null, me(M.value, (E) => (d(), m("button", {
            key: String(E.value),
            type: "button",
            class: V(["lw-select-item", {
              "is-active": String(E.value) === String(e.modelValue),
              "is-disabled": E.disabled
            }]),
            disabled: E.disabled,
            "data-select-value": String(E.value),
            title: E.label,
            role: "option",
            "aria-selected": String(E.value) === String(e.modelValue),
            onClick: (R) => C(E)
          }, [
            i("span", Od, [
              E.icon ? (d(), m("span", Pd, w(E.icon), 1)) : D("", !0),
              i("span", Rd, w(E.label), 1)
            ]),
            String(E.value) === String(e.modelValue) ? (d(), m("span", Dd, "✓")) : D("", !0)
          ], 10, Bd))), 128))
        ], 544)
      ], 2)) : D("", !0)
    ], 2));
  }
}), ms = /* @__PURE__ */ Ae(Nd, [["__scopeId", "data-v-c00762f0"]]), Fd = {
  class: "launcher-page-tabs bookmark-section-tabs",
  "aria-label": "书签板块",
  role: "tablist"
}, Wd = ["data-bookmark-section", "aria-selected", "disabled", "title", "onClick", "onContextmenu"], Hd = {
  key: 0,
  class: "bookmark-board-tools"
}, jd = {
  key: 1,
  class: "bookmark-board-status",
  role: "status"
}, zd = ["data-bookmark-drop", "aria-busy"], Vd = {
  key: 0,
  class: "bookmark-board-progress-center",
  role: "status",
  "aria-live": "polite"
}, Kd = { class: "bookmark-progress-card" }, Gd = { class: "bookmark-progress-head" }, Ud = { class: "bookmark-progress-pct" }, qd = ["aria-valuenow", "aria-label"], Yd = ["title"], Xd = { class: "bookmark-progress-counts" }, Zd = {
  key: 1,
  class: "bookmark-board-empty"
}, Jd = ["data-bookmark-drop"], Qd = {
  key: 1,
  class: "bookmark-board-empty"
}, eu = {
  key: 1,
  class: "launcher-link"
}, tu = /* @__PURE__ */ ce({
  __name: "BookmarkBoard",
  props: {
    headerTarget: {}
  },
  emits: ["busy"],
  setup(e, { emit: t }) {
    const o = oe(() => import("./BookmarkFolderDialog-DWRbT1Hh.js")), n = oe(() => import("./BookmarkBoardMenu-DsmwZYh4.js")), r = e, a = t, u = H(null);
    function p() {
      if (!O || u.value || typeof document > "u") return;
      const T = r.headerTarget ? document.querySelector(r.headerTarget) : null;
      T && (u.value = T);
    }
    const l = jt({ sources: [], folders: /* @__PURE__ */ new Map() }), b = H(""), S = H(""), $ = H(""), c = H(60), f = H(60), v = H(!1), k = H(!1), y = H(!1), M = H(""), P = H(""), x = H({
      phase: "roots",
      currentFolder: "",
      scannedFolders: 0,
      totalFolders: 0,
      scannedBookmarks: 0
    }), B = W(() => {
      const { phase: T, scannedFolders: L, totalFolders: F } = x.value;
      return T === "projecting" ? 100 : F <= 0 ? T === "roots" ? 5 : 15 : Math.max(8, Math.min(99, Math.round(L / F * 100)));
    }), C = jt({}), _ = jt(null), I = H(null);
    let h = 0, O = !0, E = !1, R, N = () => {
    };
    const A = W(() => l.value.sources.map((T) => ({
      value: T.id,
      label: T.title,
      icon: "🔖"
    }))), j = W(() => l.value.sources.find((T) => T.id === b.value)), ae = W(() => j.value?.sections || []), Q = W(() => ae.value.find((T) => T.id === S.value)), le = W(() => l.value.folders.get($.value)), ve = W(() => M.value || (k.value && l.value.sources.length ? "正在同步最新书签…" : P.value)), We = W(() => y.value || k.value || v.value);
    function Ce(T, L) {
      if (!L || L === "0" || !l.value.folders.has(L) || !T.parentId || T.parentId === "0") return !1;
      if (T.kind === "link") return !0;
      const F = /* @__PURE__ */ new Set();
      for (let U = l.value.folders.get(L); U; U = U.parentId ? l.value.folders.get(U.parentId) : void 0) {
        if (U.id === T.id || F.has(U.id)) return !1;
        F.add(U.id);
      }
      return !0;
    }
    const ue = W(() => {
      const T = new Map(l.value.folders);
      for (const L of l.value.folders.values()) for (const F of L.items) T.set(F.id, F);
      return T;
    });
    function we(T) {
      return ue.value.get(T);
    }
    function Ve(T, L) {
      const F = document.elementsFromPoint(T, L);
      if (F.some((Pe) => Pe.closest(".bookmark-board-menu"))) return null;
      const U = F.map((Pe) => Pe.closest("[data-bookmark-section]")).find(Boolean);
      if (U) return { parentId: U.dataset.bookmarkSection, element: U, container: !0 };
      const Be = F.map((Pe) => Pe.closest("[data-bookmark-node]")).find(Boolean), Oe = Be?.closest("[data-bookmark-grid]") || F.map((Pe) => Pe.closest("[data-bookmark-grid], [data-bookmark-drop]")).find(Boolean);
      return Oe ? { parentId: Oe.dataset.bookmarkGrid || Oe.dataset.bookmarkDrop, element: Be || Oe, item: Be ? we(Be.dataset.bookmarkNode) : void 0 } : null;
    }
    function Se() {
      return y.value || _.value && I.value?.canDismiss === !1 ? !1 : (_.value = null, !0);
    }
    const pe = dd({
      enabled: () => !We.value,
      parentOf: (T) => T.parentId || "",
      items: (T) => l.value.folders.get(T)?.items || [],
      isFolder: (T) => T.kind === "folder",
      accepts: Ce,
      hit: Ve,
      beforeStart: Se,
      commit: async (T, L, F, U) => {
        try {
          await ni(T, L, F, U);
        } catch {
        }
      }
    }), Ke = pe.activeId, $e = pe.overFolder, Ge = pe.ghost, Bt = pe.previews, Te = W(() => Q.value ? Bt.value[Q.value.id] || Q.value.items : []), bt = W(() => le.value ? Bt.value[le.value.id] || le.value.items : []), po = W(() => {
      const T = _.value?.item;
      return T ? ae.value.filter((L) => L.id !== T.parentId && Ce(T, L.id)).map((L) => ({ id: L.id, title: L.title, disabled: !1 })) : [];
    }), Uo = W(() => {
      const T = _.value?.item?.parentId ? l.value.folders.get(_.value.item.parentId) : void 0;
      return T?.parentId && T.parentId !== "0" ? T.parentId : void 0;
    });
    function Gt(T) {
      y.value || !Se() || (pe.cancel(), S.value = T, $.value = "", c.value = 60);
    }
    function qo() {
      Gt(j.value?.sections[0]?.id || ae.value[0]?.id || "");
    }
    function Yo(T) {
      y.value || !Se() || (pe.cancel(), $.value = T.id, f.value = 60);
    }
    function Xo() {
      !y.value && !_.value && (pe.cancel(), $.value = "");
    }
    function ks() {
      const T = le.value?.parentId, L = T ? l.value.folders.get(T) : void 0;
      !L || L.id === S.value ? Xo() : Yo(L);
    }
    function Jn(T, L) {
      if (pe.suppressClick() || y.value) {
        L.preventDefault();
        return;
      }
      if (T.kind === "folder") {
        Yo(T);
        return;
      }
      if (dt.isEditingShortcuts) {
        L.preventDefault(), dt.handleLinkSelection({ id: T.id, title: T.title, url: T.url });
        return;
      }
      try {
        if (["http:", "https:", "ftp:", "file:"].includes(new URL(T.url).protocol)) return;
      } catch {
      }
      L.preventDefault(), P.value = "该书签网址无效，请右键编辑。";
    }
    function Zo(T, L, F, U = !1) {
      F.preventDefault(), F.stopPropagation(), !(y.value || !Se()) && (pe.cancel(), !(T && (!T.parentId || T.parentId === "0")) && (_.value = { item: T, parentId: L, x: F.clientX, y: F.clientY, section: U }));
    }
    function Qn(T, L) {
      L.target.closest("[data-bookmark-node], button, input, .launcher-folder-title-box") || !T || T === "0" || !l.value.folders.has(T) || Zo(void 0, T, L);
    }
    function ei(T, L) {
      Zo(T, T.parentId || "", L);
    }
    let ho = {};
    function ti(T) {
      ho = T;
      try {
        typeof localStorage < "u" && localStorage.setItem(Mt, JSON.stringify(T));
      } catch {
      }
      try {
        typeof chrome < "u" && chrome.storage?.local?.set && chrome.storage.local.set({ [Mt]: T });
      } catch {
      }
    }
    function oi(T, L) {
      if (!T) return;
      const F = yn(ho, T, L);
      ti(F);
    }
    function xs(T) {
      const L = C.value[T] === "large" ? "small" : "large";
      try {
        $i(localStorage, T, L), C.value = { ...C.value, [T]: L }, oi(l.value.folders.get(T)?.path, L);
      } catch {
        P.value = "文件夹大小保存失败。";
      }
    }
    async function _s() {
      let T;
      try {
        const L = typeof localStorage < "u" ? localStorage.getItem(Mt) : null;
        if (L) {
          const F = JSON.parse(L);
          F && typeof F == "object" && !Array.isArray(F) && (T = F);
        }
      } catch {
      }
      try {
        if (typeof chrome > "u" || !chrome.storage?.local?.get) return { syncedFolderSizes: T };
        const L = await Promise.race([
          new Promise((U) => {
            try {
              chrome.storage.local.get(["quickLinkGroupSizes", Mt], (Be) => U(Be));
            } catch {
              U(void 0);
            }
          }),
          new Promise((U) => setTimeout(() => U(void 0), 300))
        ]), F = L?.[Mt];
        return {
          quickLinkGroupSizes: L?.quickLinkGroupSizes,
          syncedFolderSizes: F && typeof F == "object" && !Array.isArray(F) ? F : T
        };
      } catch {
        return { syncedFolderSizes: T };
      }
    }
    async function Jo() {
      await Qo();
    }
    async function Qo(T = !1) {
      if (y.value) return;
      if (k.value && l.value.sources.length) {
        E = !0;
        return;
      }
      T || pe.cancel();
      const L = ++h;
      E = !1, k.value = !0, M.value = "", x.value = { phase: "roots", currentFolder: "根目录", scannedFolders: 0, totalFolders: 0, scannedBookmarks: 0 };
      try {
        const [F, U] = await Promise.all([
          gd(
            (Be) => {
              O && L === h && (x.value = Be);
            },
            () => !O || L !== h
          ),
          _s()
        ]);
        if (O && L === h) {
          l.value = hd(F), l.value.sources.some((be) => be.id === b.value) || (b.value = l.value.sources.find((be) => be.id === "1")?.id || l.value.sources[0]?.id || ""), ae.value.some((be) => be.id === S.value) || (S.value = ae.value[0]?.id || "", $.value = ""), l.value.folders.has($.value) || ($.value = "");
          const Be = new Set(l.value.folders.keys()), Oe = Ti(
            l.value.folders.entries(),
            typeof localStorage > "u" ? void 0 : localStorage,
            U.quickLinkGroupSizes,
            U.syncedFolderSizes
          );
          C.value = Oe;
          const Pe = yn(U.syncedFolderSizes, "", "small");
          let ye = !1;
          for (const [be, Ie] of Object.entries(Oe))
            if (Ie === "large") {
              const Le = lo(l.value.folders.get(be)?.path);
              Le && Pe[Le] !== "large" && (Pe[Le] = "large", ye = !0);
            }
          ho = Pe, ye && ti(Pe), v.value = !1;
          try {
            const be = new Set(Be);
            for (const Ie of l.value.folders.values())
              for (const Le of Ie.items) be.add(Le.id);
            for (let Ie = localStorage.length - 1; Ie >= 0; Ie--) {
              const Le = localStorage.key(Ie);
              if (Le?.startsWith(Vo)) {
                const tn = Le.slice(Vo.length);
                Be.has(tn) || localStorage.removeItem(Le);
              } else if (Le?.startsWith("bookmarkBoardIcon:")) {
                const tn = Le.slice(18);
                be.has(tn) || localStorage.removeItem(Le);
              }
            }
          } catch {
          }
        }
      } catch (F) {
        O && L === h && (M.value = F instanceof Error ? F.message : "书签读取失败。", T && (v.value = !0));
      } finally {
        O && L === h && (k.value = !1, E && !y.value && !v.value && (E = !1, en()));
      }
    }
    function en() {
      if (!(y.value || v.value)) {
        if (k.value) {
          E = !0;
          return;
        }
        clearTimeout(R), R = setTimeout(() => {
          Ke.value || k.value ? en() : Jo();
        }, 180);
      }
    }
    async function mo(T, L = !1) {
      if (We.value) throw new Error("正在操作或结果未确认，请刷新核对后再操作。");
      L || pe.cancel(), clearTimeout(R), ++h, k.value = !1, y.value = !0, a("busy", !0), M.value = "", P.value = "";
      try {
        return await T();
      } catch (F) {
        throw O && (v.value = !0, P.value = "", M.value = F instanceof Error ? F.message : "保存失败，请刷新核对。"), F;
      } finally {
        y.value = !1, a("busy", !1), O && !v.value && await Qo(L);
      }
    }
    function ni(T, L, F, U) {
      return Ce(T, L) ? mo(() => vd(T.id, L, F, U, T.parentId), !0) : Promise.reject(new Error("不能移入自身、子文件夹或浏览器固定根目录。"));
    }
    function Cs(T, L, F) {
      try {
        F = L === "title" ? ao(F) : Yn(F);
      } catch (U) {
        return Promise.reject(U);
      }
      return mo(() => yd(T, L, F));
    }
    function ii(T) {
      for (const L of T.items)
        L.kind === "link" ? ds(L.id) : ii(L);
    }
    function Ss(T, L, F = "small") {
      try {
        L = ao(L);
      } catch (U) {
        return Promise.reject(U);
      }
      return mo(async () => {
        const U = await kd(T, L);
        if (F === "large") {
          try {
            $i(localStorage, U.id, "large");
          } catch {
          }
          const Be = l.value.folders.get(T)?.path, Oe = Be ? `${Be} / ${U.title || L}` : U.title || L;
          oi(Oe, "large");
        }
        return U.title || L;
      });
    }
    function Ms(T) {
      return mo(async () => {
        await bd(T), T.kind === "folder" && ii(T);
      });
    }
    async function si(T, L) {
      l.value.sources.length || await Qo();
      let F, U = "";
      for (const [ye, be] of l.value.folders.entries()) {
        const Ie = be.items.find(
          (Le) => T && String(Le.id) === String(T) || L && Le.kind === "link" && Le.url === L
        );
        if (Ie) {
          F = Ie, U = ye;
          break;
        }
      }
      if (!F && T && l.value.folders.has(T) && (F = l.value.folders.get(T), U = F?.parentId || ""), !F) return !1;
      let Be = U, Oe = "", Pe = "";
      for (const ye of l.value.sources) {
        const be = ye.sections.find((Ie) => Ie.id === Be);
        if (be) {
          Oe = be.id, Pe = ye.id;
          break;
        }
      }
      if (!Oe && Be) {
        let ye = l.value.folders.get(Be);
        for (; ye && ye.parentId && ye.parentId !== "0"; ) {
          for (const be of l.value.sources) {
            const Ie = be.sections.find((Le) => Le.id === ye.id);
            if (Ie) {
              Oe = Ie.id, Pe = be.id;
              break;
            }
          }
          if (Oe) break;
          ye = l.value.folders.get(ye.parentId);
        }
      }
      return Pe && b.value !== Pe && (b.value = Pe), Oe && S.value !== Oe && Gt(Oe), U && U !== Oe && l.value.folders.has(U) ? Yo(l.value.folders.get(U)) : Xo(), setTimeout(() => {
        let ye = null;
        if (F?.id) {
          const be = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(String(F.id)) : String(F.id);
          ye = document.querySelector(`[data-bookmark-node="${be}"]`);
        }
        if (!ye && L) {
          const be = document.querySelectorAll(".bookmark-board a[href]");
          for (const Ie of Array.from(be))
            if (Ie.getAttribute("href") === L || Ie.href === L) {
              ye = Ie;
              break;
            }
        }
        ye && (ye.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" }), ye.classList.remove("launcher-locate-highlight"), ye.offsetWidth, ye.classList.add("launcher-locate-highlight"), setTimeout(() => {
          ye?.classList.remove("launcher-locate-highlight");
        }, 3200));
      }, 140), !0;
    }
    function ri(T) {
      const L = T;
      si(L.detail?.nodeId, L.detail?.url);
    }
    function ai(T) {
      const L = T.detail;
      if (L && Object.hasOwn(L, Mt) && l.value.folders.size) {
        const F = L[Mt];
        ho = yn(F, "", "small"), C.value = Ti(
          l.value.folders.entries(),
          typeof localStorage > "u" ? void 0 : localStorage,
          void 0,
          F
        );
      }
    }
    return ze(() => {
      p(), u.value || at(p), N = wd(en), window.addEventListener("logicweaver:locate-bookmark", ri), window.addEventListener("logicweaver:sync-restored", ai), Jo().then(() => {
        if (p(), fo.timestamp && Date.now() - fo.timestamp < 4e3) {
          const { nodeId: T, url: L } = fo;
          fo.timestamp = 0, si(T, L);
        }
      });
    }), ct(() => {
      O = !1, ++h, N(), window.removeEventListener("logicweaver:locate-bookmark", ri), window.removeEventListener("logicweaver:sync-restored", ai), clearTimeout(R), pe.cancel();
    }), (T, L) => (d(), m("div", {
      class: "bookmark-board",
      onPointerdown: L[8] || (L[8] = Z(() => {
      }, ["stop"])),
      onContextmenu: L[9] || (L[9] = Z(() => {
      }, ["stop"])),
      onWheel: L[10] || (L[10] = Z(() => {
      }, ["stop"]))
    }, [
      u.value ? (d(), te(zt, {
        key: 0,
        to: u.value
      }, [
        i("div", {
          class: "bookmark-board-head",
          onPointerdown: L[1] || (L[1] = Z(() => {
          }, ["stop"])),
          onContextmenu: L[2] || (L[2] = Z(() => {
          }, ["stop"]))
        }, [
          i("nav", Fd, [
            (d(!0), m(ne, null, me(ae.value, (F) => (d(), m("button", {
              key: F.id,
              "data-bookmark-section": F.id,
              type: "button",
              role: "tab",
              class: V(["launcher-page-tab", { active: S.value === F.id, "drop-target": s($e) === F.id }]),
              "aria-selected": S.value === F.id,
              "aria-controls": "bookmark-section-panel",
              disabled: y.value,
              title: F.title,
              onClick: (U) => Gt(F.id),
              onContextmenu: Z((U) => Zo(F, F.parentId || "", U, !0), ["prevent"])
            }, w(F.title), 43, Wd))), 128))
          ]),
          l.value.sources.length > 1 ? (d(), m("div", Hd, [
            Y(ms, {
              modelValue: b.value,
              "onUpdate:modelValue": L[0] || (L[0] = (F) => b.value = F),
              options: A.value,
              disabled: y.value || !!_.value,
              size: "xs",
              style: { width: "110px" },
              onChange: qo
            }, null, 8, ["modelValue", "options", "disabled"])
          ])) : D("", !0)
        ], 32)
      ], 8, ["to"])) : D("", !0),
      ve.value ? (d(), m("span", jd, w(ve.value), 1)) : D("", !0),
      i("div", {
        id: "bookmark-section-panel",
        class: "launcher-page-panel bookmark-board-content",
        role: "tabpanel",
        "data-bookmark-drop": Q.value?.id,
        "aria-busy": k.value || y.value,
        onContextmenu: L[4] || (L[4] = (F) => Q.value && Qn(Q.value.id, F))
      }, [
        k.value && !l.value.sources.length ? (d(), m("div", Vd, [
          i("div", Kd, [
            i("div", Gd, [
              L[11] || (L[11] = i("span", { class: "bookmark-progress-title" }, "正在读取书签…", -1)),
              i("span", Ud, w(B.value) + "%", 1)
            ]),
            i("div", {
              class: "bookmark-progress-track",
              role: "progressbar",
              "aria-valuenow": B.value,
              "aria-valuemin": "0",
              "aria-valuemax": "100",
              "aria-label": `正在读取书签：${x.value.currentFolder || "根目录"}`
            }, [
              i("div", {
                class: "bookmark-progress-fill",
                style: ee({ width: `${B.value}%` })
              }, null, 4)
            ], 8, qd),
            i("p", {
              class: "bookmark-progress-folder",
              title: x.value.currentFolder
            }, [
              L[12] || (L[12] = Xe(" 正在扫描：", -1)),
              i("span", null, w(x.value.currentFolder || "书签根目录"), 1)
            ], 8, Yd),
            i("p", Xd, [
              Xe(" 已读取 " + w(x.value.scannedFolders), 1),
              x.value.totalFolders ? (d(), m(ne, { key: 0 }, [
                Xe(" / " + w(x.value.totalFolders), 1)
              ], 64)) : D("", !0),
              Xe(" 个文件夹 · " + w(x.value.scannedBookmarks) + " 个书签 ", 1)
            ])
          ])
        ])) : (d(), m(ne, { key: 1 }, [
          Y(Si, {
            items: Te.value.slice(0, c.value),
            "folder-id": Q.value?.id || "",
            busy: y.value,
            "dragged-id": s(Ke),
            "over-folder": s($e),
            sizes: C.value,
            onPointerDown: s(pe).start,
            onActivate: Jn,
            onMenu: ei
          }, null, 8, ["items", "folder-id", "busy", "dragged-id", "over-folder", "sizes", "onPointerDown"]),
          Te.value.length > c.value ? (d(), m("button", {
            key: 0,
            class: "bookmark-board-more",
            type: "button",
            onClick: L[3] || (L[3] = (F) => c.value += 60)
          }, "显示更多（剩余 " + w(Te.value.length - c.value) + "）", 1)) : D("", !0),
          !k.value && !Te.value.length ? (d(), m("p", Zd, w(M.value ? "书签读取失败，请刷新核对" : "暂无书签，右键创建文件夹或拖入网站"), 1)) : D("", !0)
        ], 64))
      ], 40, zd),
      le.value ? (d(), te(s(o), {
        key: 2,
        folder: le.value,
        busy: y.value || !!_.value,
        status: ve.value,
        onClose: Xo,
        onUp: ks
      }, {
        default: io(() => [
          i("div", {
            class: "bookmark-folder-drop-area",
            "data-bookmark-drop": le.value.id,
            onContextmenu: L[6] || (L[6] = (F) => Qn(le.value.id, F))
          }, [
            Y(Si, {
              items: bt.value.slice(0, f.value),
              "folder-id": le.value.id,
              busy: y.value,
              "dragged-id": s(Ke),
              "over-folder": s($e),
              sizes: C.value,
              onPointerDown: s(pe).start,
              onActivate: Jn,
              onMenu: ei
            }, null, 8, ["items", "folder-id", "busy", "dragged-id", "over-folder", "sizes", "onPointerDown"]),
            bt.value.length > f.value ? (d(), m("button", {
              key: 0,
              class: "bookmark-board-more",
              type: "button",
              onClick: L[5] || (L[5] = (F) => f.value += 60)
            }, "显示更多")) : D("", !0),
            bt.value.length ? D("", !0) : (d(), m("p", Qd, "暂无书签，可从首页拖入网站"))
          ], 40, Jd)
        ]),
        _: 1
      }, 8, ["folder", "busy", "status"])) : D("", !0),
      _.value ? (d(), te(s(n), {
        key: `${_.value.item?.id || _.value.parentId}:${_.value.x}:${_.value.y}`,
        ref_key: "menuRef",
        ref: I,
        target: _.value,
        busy: y.value,
        blocked: k.value || v.value,
        size: C.value[_.value.item?.id || ""] || "small",
        "outer-parent-id": Uo.value,
        destinations: po.value,
        "save-text": Cs,
        "create-folder": Ss,
        remove: Ms,
        move: ni,
        onClose: L[7] || (L[7] = (F) => _.value = null),
        onToggleSize: xs,
        onRefresh: Jo
      }, null, 8, ["target", "busy", "blocked", "size", "outer-parent-id", "destinations"])) : D("", !0),
      (d(), te(zt, { to: "body" }, [
        s(Ge) ? (d(), m("div", {
          key: 0,
          class: "launcher-drag-ghost bookmark-drag-ghost",
          style: ee({ left: s(Ge).x + "px", top: s(Ge).y + "px", width: s(Ge).width + "px", height: s(Ge).height + "px" }),
          "aria-hidden": "true"
        }, [
          s(Ge).item.kind === "folder" ? (d(), m("div", {
            key: 0,
            class: V(["launcher-folder", "size-" + (C.value[s(Ge).item.id] || "small")])
          }, [
            Y(Ho, {
              folder: s(Ge).item,
              size: C.value[s(Ge).item.id] || "small"
            }, null, 8, ["folder", "size"])
          ], 2)) : (d(), m("div", eu, [
            Y(Ho, {
              link: s(Ge).item
            }, null, 8, ["link"])
          ]))
        ], 4)) : D("", !0)
      ]))
    ], 32));
  }
}), ou = /* @__PURE__ */ Ae(tu, [["__scopeId", "data-v-2ad08eee"]]), nu = { class: "card-head aihot-home-head" }, iu = { class: "title" }, su = {
  class: "aihot-home-body",
  id: "aihot-home-body"
}, ru = {
  key: 0,
  class: "muted small"
}, au = {
  key: 1,
  class: "notice small"
}, lu = {
  key: 2,
  class: "muted small aihot-home-empty"
}, cu = {
  key: 3,
  class: "aihot-home-rich-list"
}, du = ["href", "title", "onClick"], uu = { class: "aihot-home-rich-main" }, pu = { class: "aihot-home-rich-title" }, hu = {
  key: 0,
  class: "aihot-home-rich-summary"
}, mu = { class: "aihot-home-rich-meta" }, fu = { class: "aihot-home-rich-meta-left" }, gu = {
  key: 0,
  class: "aihot-home-rich-tag"
}, vu = { class: "aihot-home-rich-source" }, wu = { class: "aihot-home-rich-time" }, yu = 6, bu = /* @__PURE__ */ ce({
  __name: "LauncherAiHotCard",
  setup(e) {
    const t = At({ active: !0, blur: 22, saturate: 165, radius: 18 }), o = W(() => ({
      ...t.style,
      fontFamily: G.bottom.fontFamily,
      ...G.bottom.isCustomColor ? { color: G.bottom.colorHex } : {}
    })), n = {
      "ai-models": "aihot.card.cat.models",
      "ai-products": "aihot.card.cat.products",
      industry: "aihot.card.cat.industry",
      paper: "aihot.card.cat.paper",
      tip: "aihot.card.cat.tip",
      code: "aihot.card.cat.code",
      hardware: "aihot.card.cat.hardware",
      robot: "aihot.card.cat.robot"
    }, r = H([]), a = H(0), u = H(!0), p = H("");
    function l(M) {
      return ot.value === "en" && M.originalTitle ? M.originalTitle : M.title;
    }
    function b(M) {
      const P = M.source?.name || M.sourceName || "AI HOT";
      return ot.value === "en" && P.includes("：") ? P.split("：")[0].trim() : P;
    }
    function S(M) {
      if (!M.category) return "";
      const P = n[M.category];
      if (P)
        try {
          return g(P);
        } catch {
        }
      return M.category;
    }
    const $ = W(() => ot.value !== "en" ? r.value : [...r.value].sort((M, P) => {
      const x = !!(M.originalTitle && /[a-zA-Z]{3,}/.test(M.originalTitle)), B = !!(P.originalTitle && /[a-zA-Z]{3,}/.test(P.originalTitle));
      return x && !B ? -1 : !x && B ? 1 : 0;
    }));
    function c(M) {
      const P = M.publishedAt || M.published || "";
      if (!P) return ot.value === "en" ? "Latest" : "最新";
      const x = Number(P), B = Number.isFinite(x) && x > 0 ? new Date(x > 1e12 ? x : x * 1e3) : new Date(P);
      if (isNaN(B.getTime())) return String(P).slice(0, 16) || (ot.value === "en" ? "Latest" : "最新");
      const C = (R) => String(R).padStart(2, "0"), _ = B.getFullYear(), I = C(B.getMonth() + 1), h = C(B.getDate()), O = C(B.getHours()), E = C(B.getMinutes());
      return `${_}-${I}-${h} ${O}:${E}`;
    }
    const f = [
      {
        id: "fb-1",
        title: "DeepSeek 发布新一代推理与开源模型架构，算力能效与推理表现获全球瞩目",
        originalTitle: "DeepSeek Unveils Next-Generation Open Reasoning Architecture",
        summary: "新一代模型在长文本理解、复杂数学推导与代码生成领域实现大幅跃升，全面革新开源生态格局与部署成本。",
        category: "ai-models",
        sourceName: "AI Research",
        publishedAt: new Date(Date.now() - 36e5).toISOString(),
        links: { original: "https://aihot.news" },
        url: "https://aihot.news"
      },
      {
        id: "fb-2",
        title: "Anthropic 正式推出 Claude 3.7 Sonnet 混合推理模型与交互演进",
        originalTitle: "Anthropic Releases Claude 3.7 Sonnet with Hybrid Reasoning",
        summary: "业界首创结合瞬时直答与长思维链展开模式，兼顾极速响应与深层次逻辑推理，编码能力刷新多项基准。",
        category: "ai-models",
        sourceName: "Anthropic Blog",
        publishedAt: new Date(Date.now() - 72e5).toISOString(),
        links: { original: "https://aihot.news" },
        url: "https://aihot.news"
      },
      {
        id: "fb-3",
        title: "OpenAI 发布 GPT-4.5 预研与多模态感知前沿技术进展报告",
        originalTitle: "OpenAI Frontier Multimodal & System Progress Technical Brief",
        summary: "更大规模的世界知识储备与常识对齐，进一步缩减幻觉率，带来更自然的上下文情感感知与工具调用精度。",
        category: "industry",
        sourceName: "OpenAI Research",
        publishedAt: new Date(Date.now() - 108e5).toISOString(),
        links: { original: "https://aihot.news" },
        url: "https://aihot.news"
      },
      {
        id: "fb-4",
        title: "具身智能开源机器人开源框架发布，多模态大模型进入物理现实交互新阶段",
        originalTitle: "End-to-End Embodied AI Framework Advances Dexterous Manipulation",
        summary: "从视觉语言感知到肢体灵巧操作的端到端神经驱动方案，大幅降低机器人动作泛化与仿真学习门槛。",
        category: "robot",
        sourceName: "Robotics Weekly",
        publishedAt: new Date(Date.now() - 144e5).toISOString(),
        links: { original: "https://aihot.news" },
        url: "https://aihot.news"
      },
      {
        id: "fb-5",
        title: "AI 编程智能体大规模落地开发团队，软件工程流水线迈向全面自动化",
        originalTitle: "Autonomous Coding Agents Reshape Modern Software Engineering Pipelines",
        summary: "代码检索、自动修复测试用例、全景架构审查及一键重构工具已无缝嵌入主流 IDE 与 Git 工作流。",
        category: "code",
        sourceName: "Hacker News",
        publishedAt: new Date(Date.now() - 18e6).toISOString(),
        links: { original: "https://aihot.news" },
        url: "https://aihot.news"
      },
      {
        id: "fb-6",
        title: "多模态大模型芯片与集群能效优化报告：端侧低功耗推理成为新焦点",
        originalTitle: "Edge LLM Acceleration & Speculative Decoding Efficiency Report",
        summary: "混合量化与投机解码技术走向成熟，在普通消费级终端与嵌入式边缘硬件上实现高质量全尺寸模型流畅运行。",
        category: "hardware",
        sourceName: "Semiconductor Insights",
        publishedAt: new Date(Date.now() - 216e5).toISOString(),
        links: { original: "https://aihot.news" },
        url: "https://aihot.news"
      }
    ];
    function v() {
      const P = (typeof window < "u" ? window : null)?.LogicWeaverAihotFeed?.getState?.()?.feedArticles;
      if (Array.isArray(P) && P.length)
        return P;
      const x = [
        "newtab_aihot_items_v2",
        "lw-aihot-cached-feed-all-24h-v1",
        "lw-aihot-cached-feed-v1"
      ];
      for (const B of x)
        try {
          const C = localStorage.getItem(B);
          if (C) {
            const _ = JSON.parse(C);
            if (Array.isArray(_) && _.length) return _;
            if (_ && Array.isArray(_.items) && _.items.length) return _.items;
          }
        } catch {
        }
      return [];
    }
    async function k(M = !1) {
      if (!M && r.value.length > 0) return;
      const P = v();
      P.length ? (r.value = P, u.value = !1) : r.value.length || (r.value = [...f], u.value = !1);
      try {
        const x = await nr.fetchQuickSelectedItems(24, AbortSignal.timeout(5e3));
        if (x.length) {
          r.value = x, a.value = 0, p.value = "";
          try {
            localStorage.setItem("newtab_aihot_items_v2", JSON.stringify(x.slice(0, 30)));
          } catch {
          }
        }
      } catch {
        r.value.length || (r.value = [...f]);
      } finally {
        u.value = !1;
      }
    }
    function y(M, P) {
      if (P.ctrlKey || P.metaKey || P.shiftKey || P.button === 1) return;
      P.preventDefault();
      const x = M.links?.original || M.links?.aihot || M.url || "#";
      Vi.openArticle(
        {
          id: M.id,
          title: l(M),
          summary: M.summary,
          sourceName: b(M),
          published: c(M),
          url: x
        },
        ""
      );
    }
    return ze(() => {
      k();
    }), (M, P) => (d(), m("section", {
      class: V(["launcher-group launcher-aihot launcher-todoist size-large", s(t).class]),
      style: ee(o.value),
      id: "launcher-todoist"
    }, [
      i("header", nu, [
        P[0] || (P[0] = i("span", { class: "bar cyan" }, null, -1)),
        i("strong", iu, w(s(g)("aihot.card.title")), 1)
      ]),
      i("div", su, [
        u.value && !$.value.length ? (d(), m("p", ru, w(s(g)("aihot.card.loading")), 1)) : p.value && !$.value.length ? (d(), m("p", au, w(p.value), 1)) : $.value.length ? (d(), m("div", cu, [
          (d(!0), m(ne, null, me($.value.slice(a.value, a.value + yu), (x, B) => (d(), m("a", {
            key: x.id || x.title,
            class: "aihot-home-rich-card",
            href: x.links?.original || x.links?.aihot || x.url || "#",
            target: "_blank",
            rel: "noreferrer",
            title: `${l(x)}
${x.summary || ""}
${s(g)("aihot.card.viewInReader")}`,
            onClick: (C) => y(x, C)
          }, [
            i("span", {
              class: V(["aihot-home-rich-rank", { top: a.value + B < 3 }])
            }, w(a.value + B + 1), 3),
            i("div", uu, [
              i("h3", pu, w(l(x)), 1),
              x.summary ? (d(), m("p", hu, w(x.summary), 1)) : D("", !0),
              i("div", mu, [
                i("div", fu, [
                  S(x) ? (d(), m("span", gu, w(S(x)), 1)) : D("", !0),
                  i("span", vu, w(b(x)), 1)
                ]),
                i("time", wu, w(c(x)), 1)
              ])
            ])
          ], 8, du))), 128))
        ])) : (d(), m("p", lu, w(s(g)("aihot.card.empty")), 1))
      ])
    ], 6));
  }
}), ku = /* @__PURE__ */ Ae(bu, [["__scopeId", "data-v-84f02bb2"]]), fs = ["sites", "media", "todo"];
function gs(e) {
  const t = [];
  if (Array.isArray(e))
    for (const o of e)
      (o === "sites" || o === "media" || o === "todo") && !t.includes(o) && t.push(o);
  for (const o of fs)
    t.includes(o) || t.push(o);
  return t;
}
const de = ge({
  experimentalHome: !0,
  showWeather: !0,
  showSites: !0,
  showHomeNews: !0,
  showHomePlayer: !0,
  showBili: !0,
  showTodo: !0,
  showBookmarkPanel: !0,
  bottomOrder: [...fs]
}), xu = ["aria-hidden", "inert"], _u = { class: "launcher-sites-actions" }, Cu = ["aria-expanded"], Su = /* @__PURE__ */ ce({
  __name: "HomeBookmarksSection",
  setup(e) {
    const t = At({ active: !0, blur: 22, saturate: 165, radius: 18 }), o = W(() => ({
      ...t.style,
      fontFamily: G.bottom.fontFamily,
      ...G.bottom.isCustomColor ? { color: G.bottom.colorHex } : {}
    })), n = oe(() => import("./BookmarkLauncherDialog-fUZ-wrYi.js")), r = oe(() => import("./HomeTodoistCard-D9hjNmf4.js")), a = W(() => lt.isInstalled("daily-aihot") && de.showHomeNews), u = W(() => lt.isInstalled("todoist") && de.showTodo), p = W(
      () => gs(de.bottomOrder).filter((y) => y === "sites" ? de.showSites : y === "media" ? a.value : u.value)
    );
    function l(y) {
      if (p.value.length < 2) return {};
      const M = p.value.indexOf(y) + 1;
      return M <= 0 ? {} : { gridColumn: String(M), gridRow: "1" };
    }
    const b = W(() => ({
      ...o.value,
      ...l("sites")
    })), S = H(!1), $ = H(!1);
    function c() {
      S.value = !0;
    }
    function f() {
      S.value = !1;
    }
    function v() {
      $.value = !$.value;
    }
    function k() {
      $.value = !1;
    }
    return (y, M) => (d(), m(ne, null, [
      i("section", {
        class: V(["launcher-group launcher-sites size-large", [s(t).class, { "home-module-hidden": !s(de).showSites }]]),
        style: ee(b.value),
        "aria-hidden": !s(de).showSites,
        inert: !s(de).showSites
      }, [
        i("header", {
          class: "launcher-group-head launcher-sites-head",
          onPointerdown: M[0] || (M[0] = Z(() => {
          }, ["stop"]))
        }, [
          M[2] || (M[2] = i("div", {
            id: "bookmark-board-header",
            class: "launcher-page-tabs"
          }, null, -1)),
          i("div", _u, [
            i("button", {
              class: V(["launcher-page-launch", { active: $.value }]),
              type: "button",
              title: "分类启动台：分类管理与添加网站",
              "aria-label": "打开分类启动台",
              "aria-expanded": $.value,
              onClick: v
            }, [...M[1] || (M[1] = [
              eo('<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true" data-v-fe733aaf><rect x="2" y="2" width="5" height="5" rx="1.2" data-v-fe733aaf></rect><rect x="9" y="2" width="5" height="5" rx="1.2" data-v-fe733aaf></rect><rect x="2" y="9" width="5" height="5" rx="1.2" data-v-fe733aaf></rect><rect x="9" y="9" width="5" height="5" rx="1.2" data-v-fe733aaf></rect></svg>', 1)
            ])], 10, Cu),
            i("button", {
              class: "launcher-page-help",
              type: "button",
              title: "使用指南：如何创建文件夹与整理书签",
              "aria-label": "使用指南与技巧",
              onClick: c
            }, " ? ")
          ])
        ], 32),
        Y(ou, { "header-target": "#bookmark-board-header" })
      ], 14, xu),
      a.value ? (d(), m("div", {
        key: 0,
        class: "launcher-media-stack",
        style: ee(l("media"))
      }, [
        Y(ku)
      ], 4)) : D("", !0),
      u.value ? (d(), te(s(r), {
        key: 1,
        style: ee(l("todo"))
      }, null, 8, ["style"])) : D("", !0),
      Y(wr, {
        open: S.value,
        onClose: f
      }, null, 8, ["open"]),
      $.value ? (d(), te(s(n), {
        key: 2,
        open: $.value,
        onClose: k
      }, null, 8, ["open"])) : D("", !0)
    ], 64));
  }
}), vs = /* @__PURE__ */ Ae(Su, [["__scopeId", "data-v-fe733aaf"]]), Do = Object.keys(de);
let To = !1, kn = 0, Qt, xn, _n;
function Ii(e) {
  for (const t of Do)
    Object.prototype.hasOwnProperty.call(e, t) && (t === "bottomOrder" ? de.bottomOrder = gs(e.bottomOrder) : de[t] = e[t] !== !1);
}
function Mu() {
  const e = de;
  document.body.classList.toggle("legacy-home", !e.experimentalHome), document.body.classList.toggle("hide-weather", !e.showWeather), document.body.classList.toggle("hide-sites", !e.showSites), document.body.classList.toggle("hide-bili", !e.showBili), document.body.classList.toggle("hide-todo", !e.showTodo), document.body.classList.toggle("hide-bookmarks", !e.showBookmarkPanel), e.showBookmarkPanel || Nn.close();
}
const Li = {
  start() {
    if (To) return;
    To = !0;
    const e = ++kn;
    xn = Fe(() => Do.map((o) => de[o]), Mu, { immediate: !0, flush: "sync" }), _n = Fe(
      () => de.experimentalHome,
      () => {
        he.close(), je.closeForecastModal();
      }
    );
    const t = globalThis.chrome;
    Qt = (o, n) => {
      if (n !== "local") return;
      const r = {};
      for (const a of Do) o[a] && (r[a] = o[a].newValue);
      Ii(r);
    }, t?.storage?.onChanged?.addListener(Qt), t?.storage?.local && t.storage.local.get(Do).then((o) => {
      To && kn === e && Ii(o || {});
    }).catch((o) => console.warn("[HomePrefs] 读取首页设置失败", o));
  },
  stop() {
    To = !1, kn++, xn?.(), xn = void 0, _n?.(), _n = void 0, Qt && globalThis.chrome?.storage?.onChanged?.removeListener(Qt), Qt = void 0;
  }
}, $u = { class: "launcher-inner" }, Tu = { class: "launcher-overview" }, Iu = { class: "launcher-center" }, Lu = { class: "hero-clock-weather-row" }, Eu = ["aria-hidden", "inert"], Au = ["aria-hidden", "inert"], Bu = /* @__PURE__ */ ce({
  __name: "AppLauncher",
  setup(e) {
    const t = At({ active: !0, blur: 22, saturate: 165, radius: 16 }), o = W(() => lt.isInstalled("daily-aihot") && de.showHomeNews), n = W(() => lt.isInstalled("todoist") && de.showTodo), r = ge({ sitesTransparency: 6, weatherTransparency: 6, newsTransparency: 6, playerTransparency: 6 }), a = Object.keys(r);
    function u(l, b) {
      r[l] = typeof b == "number" && Number.isFinite(b) ? Math.max(0, Math.min(80, b)) : 6;
    }
    function p(l, b) {
      if (b === "local")
        for (const S of a) l[S] && u(S, l[S].newValue);
    }
    return ze(() => {
      jn.initWallpaper(), typeof chrome < "u" && chrome.storage?.local && (chrome.storage.local.get(a).then((l) => {
        for (const b of a) u(b, l[b]);
      }), chrome.storage.onChanged.addListener(p));
    }), ct(() => {
      typeof chrome < "u" && chrome.storage?.onChanged && chrome.storage.onChanged.removeListener(p);
    }), (l, b) => (d(), m("section", {
      id: "launcher",
      class: "launcher",
      "aria-label": "快捷入口",
      style: ee({
        "--sites-opacity": (100 - r.sitesTransparency) / 100,
        "--weather-opacity": (100 - r.weatherTransparency) / 100,
        "--news-opacity": (100 - r.newsTransparency) / 100,
        "--player-opacity": (100 - r.playerTransparency) / 100
      })
    }, [
      b[2] || (b[2] = i("div", {
        id: "hero-background-media",
        class: "hero-background-media",
        "aria-hidden": "true"
      }, null, -1)),
      i("div", $u, [
        i("div", Tu, [
          i("div", Iu, [
            i("div", {
              class: V(["hero-clock", { "is-clock-focused": s(he).state.isOpen }]),
              id: "hero-clock"
            }, [
              Y(Nl),
              i("div", Lu, [
                i("div", {
                  id: "task-thread-home",
                  class: V(["hero-music-slot", { "home-module-hidden": !s(de).showHomePlayer }]),
                  "aria-hidden": !s(de).showHomePlayer,
                  inert: !s(de).showHomePlayer,
                  "data-home-module": "taskThreads"
                }, [
                  s(de).showHomePlayer ? (d(), te(cs, { key: 0 })) : D("", !0)
                ], 10, Eu),
                Y(ls),
                i("div", {
                  id: "weather-body",
                  class: V(["hero-weather-slot", {
                    "home-module-hidden": !s(de).showWeather,
                    "is-weather-focused": s(z).forecastModalOpen
                  }]),
                  "aria-hidden": !s(de).showWeather,
                  inert: !s(de).showWeather,
                  "data-home-module": "weather"
                }, [
                  s(de).showWeather ? (d(), te(rs, { key: 0 })) : D("", !0)
                ], 10, Au)
              ])
            ], 2),
            i("form", {
              id: "search",
              class: V(["search", s(t).class]),
              style: ee(s(t).style),
              onSubmit: b[0] || (b[0] = Z(() => {
              }, ["prevent"]))
            }, [
              Y(Di)
            ], 38)
          ])
        ]),
        i("div", {
          id: "launcher-groups",
          class: V(["launcher-groups", {
            "has-sites": s(de).showSites,
            "has-media": o.value,
            "has-todo": n.value
          }])
        }, [
          Y(vs)
        ], 2)
      ]),
      s(z).forecastModalOpen || s(he).state.isOpen ? (d(), m("div", {
        key: 0,
        class: "weather-focus-backdrop",
        onClick: b[1] || (b[1] = (S) => {
          s(je).closeForecastModal(), s(he).close();
        })
      })) : D("", !0),
      b[3] || (b[3] = i("input", {
        id: "background-input",
        type: "file",
        accept: "image/*,video/mp4,video/webm,.gif,.mp4,.webm",
        multiple: "",
        hidden: ""
      }, null, -1))
    ], 4));
  }
}), Ou = /* @__PURE__ */ Ae(Bu, [["__scopeId", "data-v-ffe9a482"]]), Ht = ge(/* @__PURE__ */ new Set()), $t = ge({}), qe = ge({});
function Cn(e) {
  const t = Ye(e);
  if (!t?.lifecycle.canUnmount || t.lifecycle.canUnmount()) return { ok: !0 };
  const o = t.lifecycle.unmountBlockedMessage || "模块操作尚未结束，不能退出或重载。";
  return fe.show({ appName: t.title, title: "操作进行中", message: o, showActions: !1 }), { ok: !1, error: o };
}
const Re = {
  // 检查应用是否处于运行显示状态（驱动 Dock 上的小圆点：关闭即熄灭，不保留 macOS 风格后台悬浮绿点）
  isRunning(e) {
    return this.isVisible(e);
  },
  // 检查应用当前是否在屏幕上可见（窗口是否打开）
  isVisible(e) {
    const t = Ye(e);
    return t ? t.lifecycle.isVisible() : Gs(e);
  },
  // 标记应用启动
  markRunning(e) {
    Ht.add(e), (e in qe || Ye(e)) && (qe[e] = !0);
  },
  // 获取组件当前的 render key
  getRenderKey(e) {
    return $t[e] || 0;
  },
  // 打开 / 显示应用窗口
  openApp(e) {
    const t = Ye(e);
    if (t) {
      Ne.open(e), t.lifecycle.isVisible() && this.markRunning(e);
      return;
    }
    this.markRunning(e), Ne.open(e);
  },
  // 隐藏/关闭窗口：立即退出可见运行态并熄灭 Dock 指示绿点
  hideApp(e) {
    if (Ht.delete(e), Ye(e)) {
      Ne.close(e);
      return;
    }
    Ne.close(e);
  },
  // 真正的关闭（Quit / 彻底从内存与 DOM 中卸载销毁，熄灭小圆点）
  async quitApp(e) {
    if (Ye(e)) {
      const r = Cn(e);
      if (!r.ok) return r;
      const a = Ye(e)?.lifecycle.beforeQuit;
      if (a) {
        const l = Ct(e);
        try {
          await a();
        } catch {
          const S = "后台停止未确认，窗口保留；未自动重试，请检查后台状态。";
          return fe.show({ appName: Ye(e).title, title: "未退出", message: S, showActions: !1 }), { ok: !1, error: S };
        }
        if (Ct(e) !== l) return { ok: !1, error: "窗口已有后续操作，未卸载。" };
        const b = Cn(e);
        if (!b.ok) return b;
      }
      const u = Ne.close(e), p = Ct(e);
      return Ht.delete(e), qe[e] = !1, vt.removeActiveTool(e), await u, await at(), Ct(e) === p ? { ok: !0 } : { ok: !1, error: "模块已有后续操作，退出状态已变化。" };
    }
    this.hideApp(e), Ht.delete(e), vt.removeActiveTool(e), e in qe && (qe[e] = !1);
    const t = Ks;
    t.activeId === e && (t.activeId = "");
    const o = t.openOrder.indexOf(e);
    o >= 0 && t.openOrder.splice(o, 1);
    const n = t.activeTools.indexOf(e);
    n >= 0 && t.activeTools.splice(n, 1), Ne.render();
  },
  // 重新加载（Reload / 单应用热重启，重新初始化组件）
  async reloadApp(e) {
    const t = Ye(e);
    if (t) {
      if (t.lifecycle.canOpen && !t.lifecycle.canOpen()) return { ok: !1, error: "模块当前不能打开，未重载窗口。" };
      const o = Cn(e);
      if (!o.ok) return o;
      const n = Ne.close(e), r = Ct(e);
      return await n, Ct(e) !== r ? { ok: !1, error: "模块已有后续操作，重载已取消。" } : (qe[e] = !1, await at(), Ct(e) !== r ? { ok: !1, error: "模块已有后续操作，未重新打开。" } : ($t[e] = ($t[e] || 0) + 1, Ne.open(e), t.lifecycle.isVisible() ? (this.markRunning(e), { ok: !0 }) : { ok: !1, error: "模块当前不能打开，未重新显示窗口。" }));
    }
    this.hideApp(e), e in qe ? (qe[e] = !1, await at(), $t[e] = ($t[e] || 0) + 1, qe[e] = !0) : $t[e] = ($t[e] || 0) + 1, await at(), this.openApp(e);
  }
}, Io = /* @__PURE__ */ ce({
  __name: "DockCardModuleHost",
  props: {
    id: {}
  },
  setup(e) {
    const o = Ye(e.id);
    if (!o || o.presentation !== "card") throw new Error("Unknown registered workspace card");
    const n = o;
    n.mountPolicy === "workspace-ready" && Re.markRunning(n.id), Fe(n.lifecycle.isVisible, (b) => {
      b && Re.markRunning(n.id);
    }, { immediate: !0, flush: "sync" });
    const r = W(() => !!qe[n.id]);
    function a() {
      try {
        n.lifecycle.hide();
      } catch {
      }
      (wt.activeId === n.id || wt.activeId === n.rootId) && (wt.activeId = null), Re.hideApp(n.id), Ni(wt.activeId);
    }
    function u() {
      Re.reloadApp(n.id);
    }
    function p() {
      typeof window < "u" && window.location.reload();
    }
    const l = oe({
      loader: n.loadView,
      onError(b, S, $, c) {
        c <= 2 ? S() : $();
      },
      errorComponent: ce({
        setup: () => () => n.lifecycle.isVisible() ? He("section", { class: "card wide card-fullscreen", role: "alert" }, [
          He("h2", n.title),
          He("p", "工作区切片加载受阻（可能因插件重载或切片更新）。可点击「重新加载模块」，或返回首页。"),
          He("div", { style: "display: flex; gap: 10px; margin-top: 14px;" }, [
            He("button", {
              type: "button",
              style: "padding: 6px 14px; border-radius: 999px; border: 1px solid var(--border); background: var(--primary, #3b82f6); color: #fff; cursor: pointer; font-size: 12px; font-weight: 500;",
              onClick: p
            }, "⟳ 刷新标签页 (加载最新版)"),
            He("button", {
              type: "button",
              style: "padding: 6px 14px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); color: var(--text); cursor: pointer; font-size: 12px;",
              onClick: u
            }, "↻ 重新加载模块"),
            He("button", {
              type: "button",
              style: "padding: 6px 14px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); color: var(--text); cursor: pointer; font-size: 12px;",
              onClick: a
            }, "返回首页")
          ])
        ]) : null
      })
    });
    return Et(() => {
      a(), Ht.delete(n.id), delete qe[n.id];
    }), (b, S) => r.value ? (d(), te(Wi(s(l)), {
      key: s(Re).getRenderKey(s(n).id)
    })) : D("", !0);
  }
}), Pu = { class: "logicweaver-workspaces-layer" }, Ru = {
  key: 0,
  id: "daily-section",
  class: "wrap"
}, Du = { id: "vue-bili-favorites-root" }, Nu = { id: "vue-aihot-root" }, Fu = ["hidden"], Wu = /* @__PURE__ */ ce({
  __name: "AppWorkspaces",
  setup(e) {
    const t = H(!!wt.activeId);
    return ze(() => {
      t.value || (typeof window < "u" && "requestIdleCallback" in window ? window.requestIdleCallback(() => {
        t.value = !0;
      }, { timeout: 80 }) : setTimeout(() => {
        t.value = !0;
      }, 40));
    }), (o, n) => (d(), m("div", Pu, [
      t.value ? (d(), m("main", Ru, [
        i("div", Du, [
          Y(Io, { id: "daily-bilibili" })
        ]),
        i("div", Nu, [
          Y(Io, { id: "daily-aihot" })
        ]),
        i("div", {
          id: "vue-multica-root",
          hidden: s(wt).activeId !== "multica"
        }, [
          Y(Io, { id: "multica" })
        ], 8, Fu),
        Y(Io, { id: "card-github" })
      ])) : D("", !0)
    ]));
  }
}), Hu = /* @__PURE__ */ Ae(Wu, [["__scopeId", "data-v-390267ea"]]), ju = ["aria-label"], zu = { class: "dock-menu-head" }, Vu = { class: "dock-menu-title" }, Ku = ["src", "alt"], Gu = {
  key: 1,
  class: "dock-menu-emoji"
}, Uu = { class: "dock-menu-text" }, qu = { class: "dock-menu-text" }, Yu = { class: "dock-menu-text" }, Xu = /* @__PURE__ */ ce({
  __name: "DockContextMenu",
  props: {
    target: {}
  },
  emits: ["close", "action"],
  setup(e, { emit: t }) {
    const o = e, n = t, r = W(() => !o.target || o.target.type !== "tool" ? !1 : Re.isRunning(o.target.id)), a = W(() => !o.target || o.target.type !== "tool" ? !1 : Re.isVisible(o.target.id)), { menuRef: u, style: p } = Ls({
      visible: () => !!o.target,
      anchor: () => o.target || { x: 0, y: 0 },
      placement: Nt.position === "top" ? "below" : "above",
      align: "center",
      gap: 12,
      dismiss: () => n("close")
    });
    function l() {
      o.target && (Re.openApp(o.target.id), n("close"));
    }
    function b() {
      o.target && (Re.hideApp(o.target.id), n("close"));
    }
    async function S() {
      o.target && (await Re.reloadApp(o.target.id), n("close"));
    }
    async function $() {
      if (!o.target) return;
      const v = o.target;
      if ((await Re.quitApp(v.id))?.ok === !1) {
        n("close");
        return;
      }
      fe.show({
        appName: v.title,
        title: g("dock.quitDone"),
        subtitle: g("dock.quitSubtitle"),
        icon: v.icon || "assets/logo.png",
        duration: 2800
      }), n("close");
    }
    async function c() {
      if (!o.target) return;
      const v = o.target, k = lt.uninstall(v.id);
      n("close"), await k || fe.show({
        appName: v.title,
        title: "入口停用未确认",
        subtitle: lt.state.errorMessage || "请打开模块管理核对当前启用状态",
        icon: v.icon || "assets/logo.png",
        duration: 4e3
      });
    }
    function f() {
      if (!o.target) return;
      const k = {
        "daily-bilibili": "https://www.bilibili.com",
        "card-github": "https://github.com",
        "daily-aihot": "https://aihot.news"
      }[o.target.id] || "https://www.bilibili.com";
      window.open(k, "_blank"), n("close");
    }
    return (v, k) => (d(), te(zt, { to: "body" }, [
      e.target ? (d(), m("div", {
        key: 0,
        ref_key: "menuRef",
        ref: u,
        role: "group",
        "aria-label": `${e.target.title}操作`,
        class: "dock-context-menu",
        style: ee(s(p)),
        onClick: k[1] || (k[1] = Z(() => {
        }, ["stop"])),
        onContextmenu: k[2] || (k[2] = Z(() => {
        }, ["prevent"]))
      }, [
        i("div", zu, [
          i("div", Vu, [
            e.target.icon ? (d(), m("img", {
              key: 0,
              class: "dock-menu-icon",
              src: e.target.icon,
              alt: e.target.title
            }, null, 8, Ku)) : e.target.emoji ? (d(), m("span", Gu, w(e.target.emoji), 1)) : D("", !0),
            i("strong", null, w(e.target.title), 1)
          ]),
          e.target.type === "tool" ? (d(), m("span", {
            key: 0,
            class: V(["dock-status-tag", { "is-running": r.value }])
          }, [
            k[3] || (k[3] = i("span", { class: "dock-status-dot" }, null, -1)),
            Xe(" " + w(r.value ? s(g)("dock.menu.running") : s(g)("dock.menu.notStarted")), 1)
          ], 2)) : D("", !0)
        ]),
        k[12] || (k[12] = i("div", { class: "dock-menu-divider" }, null, -1)),
        e.target.type === "tool" ? (d(), m(ne, { key: 0 }, [
          a.value ? (d(), m("button", {
            key: 1,
            type: "button",
            class: "dock-menu-item",
            onClick: b
          }, [
            k[5] || (k[5] = i("span", { class: "dock-menu-symbol" }, "−", -1)),
            i("span", null, w(s(g)("dock.menu.hideWindow")), 1)
          ])) : (d(), m("button", {
            key: 0,
            type: "button",
            class: "dock-menu-item",
            onClick: l
          }, [
            k[4] || (k[4] = i("span", { class: "dock-menu-symbol" }, "↗", -1)),
            i("span", null, w(s(g)("dock.menu.openWindow")), 1)
          ])),
          i("button", {
            type: "button",
            class: "dock-menu-item",
            onClick: S
          }, [
            k[6] || (k[6] = i("span", { class: "dock-menu-symbol" }, "⟲", -1)),
            i("div", Uu, [
              i("span", null, w(s(g)("dock.menu.reloadApp")), 1),
              i("small", null, w(s(g)("dock.menu.reloadSub")), 1)
            ])
          ]),
          k[9] || (k[9] = i("div", { class: "dock-menu-divider" }, null, -1)),
          i("button", {
            type: "button",
            class: "dock-menu-item",
            onClick: c
          }, [
            k[7] || (k[7] = i("span", { class: "dock-menu-symbol" }, "📌", -1)),
            i("div", qu, [
              i("span", null, w(s(g)("dock.menu.removeFromDock")), 1),
              i("small", null, w(s(g)("dock.menu.removeSub")), 1)
            ])
          ]),
          i("button", {
            type: "button",
            class: "dock-menu-item item-danger",
            onClick: $
          }, [
            k[8] || (k[8] = i("span", { class: "dock-menu-symbol" }, "✕", -1)),
            i("div", Yu, [
              i("span", null, w(s(g)("dock.menu.quitApp")), 1),
              i("small", null, w(s(g)("dock.menu.quitSub")), 1)
            ])
          ])
        ], 64)) : e.target.type === "card" ? (d(), m("button", {
          key: 1,
          type: "button",
          class: "dock-menu-item",
          onClick: f
        }, [
          k[10] || (k[10] = i("span", { class: "dock-menu-symbol" }, "↗", -1)),
          i("span", null, w(s(g)("dock.menu.openOfficial")), 1)
        ])) : (d(), m("button", {
          key: 2,
          type: "button",
          class: "dock-menu-item",
          onClick: k[0] || (k[0] = (y) => n("close"))
        }, [...k[11] || (k[11] = [
          i("span", { class: "dock-menu-symbol" }, "🏠", -1),
          i("span", null, "返回常用主页", -1)
        ])]))
      ], 44, ju)) : D("", !0)
    ]));
  }
}), Zu = /* @__PURE__ */ Ae(Xu, [["__scopeId", "data-v-c097f824"]]), Ju = { class: "mac-dock-shelf" }, Qu = ["data-dock-target", "title", "onPointerdown", "onClick", "onContextmenu"], ep = ["src", "alt"], tp = {
  key: 0,
  class: "mac-dock-dot",
  "aria-hidden": "true"
}, op = ["title"], np = ["alt"], ip = ["data-dock-tool", "title", "onPointerdown", "onClick", "onContextmenu"], sp = ["src", "alt"], rp = {
  key: 1,
  class: "mac-dock-emoji",
  "aria-hidden": "true"
}, ap = {
  key: 2,
  class: "mac-dock-dot",
  "aria-hidden": "true"
}, lp = {
  key: 3,
  class: "mac-dock-badge"
}, cp = ["title"], dp = ["src"], up = {
  key: 1,
  class: "mac-dock-emoji"
}, pp = /* @__PURE__ */ ce({
  __name: "MacDock",
  setup(e) {
    const t = W(() => Nt), o = H(null), n = W(() => Object.fromEntries(Nt.tools.map((R) => {
      const N = Ye(R.id)?.badgeCount?.() || 0;
      return [R.id, Number.isFinite(N) ? Math.max(0, Math.floor(N)) : 0];
    })));
    function r(R) {
      R.stopPropagation(), o.value = null, $(R.currentTarget), lt.state.isOpen ? lt.close() : lt.open();
    }
    function a(R, N) {
      N.stopPropagation(), o.value = null, $(N.currentTarget), vt.triggerItem("target", R);
    }
    function u(R, N) {
      const j = N.currentTarget.getBoundingClientRect(), ae = Nt.position, Q = ae === "left" || ae === "right";
      o.value = {
        type: "card",
        id: R.id,
        title: R.title,
        icon: R.icon,
        x: Q ? ae === "left" ? j.right + 8 : j.left - 8 : j.left + j.width / 2,
        y: Q ? j.top + j.height / 2 : ae === "top" ? j.bottom + 8 : j.top
      };
    }
    function p(R) {
      R.stopPropagation(), o.value = null, $(R.currentTarget), vt.triggerItem("home", "home-launcher");
    }
    function l(R, N) {
      N.stopPropagation(), o.value = null, $(N.currentTarget), Ye(R) || Re.markRunning(R), vt.triggerItem("tool", R);
    }
    function b(R, N) {
      const j = N.currentTarget.getBoundingClientRect(), ae = Nt.position, Q = ae === "left" || ae === "right";
      o.value = {
        type: "tool",
        id: R.id,
        title: R.title,
        icon: R.icon,
        emoji: R.emoji,
        x: Q ? ae === "left" ? j.right + 8 : j.left - 8 : j.left + j.width / 2,
        y: Q ? j.top + j.height / 2 : ae === "top" ? j.bottom + 8 : j.top
      };
    }
    const S = /* @__PURE__ */ new Map();
    function $(R) {
      if (!R || (S.get(R)?.cancel(), window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
      const N = R.animate([
        { translate: "0 0", offset: 0 },
        { translate: "0 -8px", offset: 0.35 },
        { translate: "0 0", offset: 0.65 },
        { translate: "0 -2px", offset: 0.85 },
        { translate: "0 0", offset: 1 }
      ], { duration: 350, easing: "ease" });
      S.set(R, N);
      const A = () => {
        S.get(R) === N && S.delete(R);
      };
      N.onfinish = A, N.oncancel = A;
    }
    const c = H(null), f = ge({
      visible: !1,
      x: 0,
      y: 0,
      width: 40,
      height: 40,
      item: null,
      type: "tool"
    }), v = H(null), k = H(null), y = W(() => v.value || t.value.cards), M = W(() => k.value || t.value.tools);
    let P = "", x = 0, B = !1, C = 0;
    function _(R, N, A) {
      if (A.button !== 0 || A.target.closest(".mac-dock-market-btn")) return;
      const Q = A.currentTarget.getBoundingClientRect();
      B = !1, c.value = {
        type: R,
        id: N.id,
        item: N,
        startX: A.clientX,
        startY: A.clientY,
        initialLeft: Q.left,
        initialTop: Q.top,
        width: Q.width,
        height: Q.height
      }, window.addEventListener("pointermove", I), window.addEventListener("pointerup", h), window.addEventListener("pointercancel", h);
    }
    function I(R) {
      if (!c.value) return;
      const N = R.clientX - c.value.startX, A = R.clientY - c.value.startY, j = Math.hypot(N, A);
      if (!B && j > 5 && (B = !0, f.visible = !0, f.item = c.value.item, f.type = c.value.type, f.width = c.value.width, f.height = c.value.height, c.value.type === "card" ? v.value = [...t.value.cards] : k.value = [...t.value.tools]), !B) return;
      f.x = R.clientX - f.width / 2, f.y = R.clientY - f.height / 2;
      const Q = document.elementsFromPoint(R.clientX, R.clientY).find(
        (we) => we.classList.contains("mac-dock-item") && !we.classList.contains("mac-dock-market-btn")
      );
      if (!Q) return;
      const le = Q.getAttribute("data-dock-target"), ve = Q.getAttribute("data-dock-tool"), We = c.value.type, Ce = c.value.id, ue = Date.now();
      if (We === "card" && le && le !== Ce && le !== "home-launcher") {
        const we = Q.getBoundingClientRect(), Ve = we.left + we.width / 2;
        if (Math.abs(R.clientX - Ve) > we.width * 0.55 || le === P && ue - x < 180) return;
        const Se = [...v.value || t.value.cards], pe = Se.findIndex(($e) => $e.id === Ce), Ke = Se.findIndex(($e) => $e.id === le);
        if (pe >= 0 && Ke >= 0 && pe !== Ke) {
          const $e = Se.splice(pe, 1)[0];
          Se.splice(Ke, 0, $e), v.value = Se, P = le, x = ue;
        }
      } else if (We === "tool" && ve && ve !== Ce) {
        const we = Q.getBoundingClientRect(), Ve = we.left + we.width / 2;
        if (Math.abs(R.clientX - Ve) > we.width * 0.55 || ve === P && ue - x < 180) return;
        const Se = [...k.value || t.value.tools], pe = Se.findIndex(($e) => $e.id === Ce), Ke = Se.findIndex(($e) => $e.id === ve);
        if (pe >= 0 && Ke >= 0 && pe !== Ke) {
          const $e = Se.splice(pe, 1)[0];
          Se.splice(Ke, 0, $e), k.value = Se, P = ve, x = ue;
        }
      }
    }
    function h() {
      window.removeEventListener("pointermove", I), window.removeEventListener("pointerup", h), window.removeEventListener("pointercancel", h), B && c.value && (C = Date.now() + 250, c.value.type === "card" && v.value ? vt.reorderCards(v.value.map((R) => R.id)) : c.value.type === "tool" && k.value && vt.reorderTools(k.value.map((R) => R.id))), f.visible = !1, f.item = null, v.value = null, k.value = null, c.value = null, B = !1, P = "";
    }
    function O(R, N) {
      Date.now() < C || a(R, N);
    }
    function E(R, N) {
      Date.now() < C || l(R, N);
    }
    return Et(() => {
      for (const R of S.values()) R.cancel();
      S.clear(), window.removeEventListener("pointermove", I), window.removeEventListener("pointerup", h), window.removeEventListener("pointercancel", h);
    }), (R, N) => (d(), m(ne, null, [
      i("div", Ju, [
        Y(Fo, {
          tag: "div",
          class: "mac-dock-group mac-dock-cards-group",
          name: "dock-item-motion"
        }, {
          default: io(() => [
            (d(!0), m(ne, null, me(y.value, (A) => (d(), m("button", {
              key: A.id,
              class: V(["mac-dock-item", {
                "is-active": t.value.activeTargetId === A.id,
                "is-drag-origin": c.value && c.value.id === A.id
              }]),
              type: "button",
              "data-dock-target": A.id,
              title: A.title,
              onPointerdown: (j) => _("card", A, j),
              onClick: Z((j) => O(A.id, j), ["stop"]),
              onContextmenu: Z((j) => u(A, j), ["prevent"])
            }, [
              i("img", {
                class: "mac-dock-icon",
                src: A.icon,
                alt: A.title
              }, null, 8, ep),
              t.value.activeTargetId === A.id ? (d(), m("span", tp)) : D("", !0)
            ], 42, Qu))), 128))
          ]),
          _: 1
        }),
        N[6] || (N[6] = i("div", {
          class: "mac-dock-divider",
          "aria-hidden": "true"
        }, null, -1)),
        i("button", {
          class: "mac-dock-item",
          type: "button",
          "data-dock-target": "home-launcher",
          title: s(g)("dock.home"),
          onClick: N[0] || (N[0] = Z((A) => p(A), ["stop"]))
        }, [
          i("img", {
            class: "mac-dock-icon",
            src: "assets/nav-home.svg",
            alt: s(g)("dock.home")
          }, null, 8, np)
        ], 8, op),
        N[7] || (N[7] = i("div", {
          class: "mac-dock-divider mac-dock-divider-dark",
          "aria-hidden": "true"
        }, null, -1)),
        Y(Fo, {
          tag: "div",
          class: "mac-dock-group mac-dock-tools-group",
          name: "dock-item-motion"
        }, {
          default: io(() => [
            (d(!0), m(ne, null, me(M.value, (A) => (d(), m("button", {
              key: A.id,
              class: V(["mac-dock-item", {
                "is-active": s(Re).isRunning(A.id),
                "is-drag-origin": c.value && c.value.id === A.id
              }]),
              type: "button",
              "data-dock-tool": A.id,
              title: A.title,
              onPointerdown: (j) => _("tool", A, j),
              onClick: Z((j) => E(A.id, j), ["stop"]),
              onContextmenu: Z((j) => b(A, j), ["prevent"])
            }, [
              A.icon ? (d(), m("img", {
                key: 0,
                class: "mac-dock-icon",
                src: A.icon,
                alt: A.title
              }, null, 8, sp)) : A.emoji ? (d(), m("span", rp, w(A.emoji), 1)) : D("", !0),
              s(Re).isRunning(A.id) ? (d(), m("span", ap)) : D("", !0),
              n.value[A.id] > 0 ? (d(), m("span", lp, w(n.value[A.id] > 99 ? "99+" : n.value[A.id]), 1)) : D("", !0)
            ], 42, ip))), 128))
          ]),
          _: 1
        }),
        i("button", {
          class: "mac-dock-item",
          type: "button",
          title: "设置",
          "aria-label": "设置",
          onClick: N[1] || (N[1] = Z((A) => s(xt).toggle(), ["stop"]))
        }, [...N[4] || (N[4] = [
          i("span", {
            class: "mac-dock-emoji",
            "aria-hidden": "true"
          }, "⚙️", -1)
        ])]),
        i("button", {
          class: V(["mac-dock-item mac-dock-market-btn", { "is-active": s(lt).state.isOpen }]),
          type: "button",
          title: s(g)("dock.market"),
          onClick: N[2] || (N[2] = Z((A) => r(A), ["stop"]))
        }, [...N[5] || (N[5] = [
          i("span", {
            class: "mac-dock-market-icon",
            "aria-hidden": "true"
          }, "🧩", -1)
        ])], 10, cp)
      ]),
      (d(), te(zt, { to: "body" }, [
        f.visible && f.item ? (d(), m("div", {
          key: 0,
          class: "mac-dock-drag-ghost",
          style: ee({
            width: f.width + "px",
            height: f.height + "px",
            transform: "translate3d(" + f.x + "px," + f.y + "px, 0)"
          }),
          "aria-hidden": "true"
        }, [
          f.item.icon ? (d(), m("img", {
            key: 0,
            class: "mac-dock-icon",
            src: f.item.icon,
            alt: ""
          }, null, 8, dp)) : f.item.emoji ? (d(), m("span", up, w(f.item.emoji), 1)) : D("", !0)
        ], 4)) : D("", !0)
      ])),
      Y(Zu, {
        target: o.value,
        onClose: N[3] || (N[3] = (A) => o.value = null)
      }, null, 8, ["target"])
    ], 64));
  }
}), ws = /* @__PURE__ */ Ae(pp, [["__scopeId", "data-v-0e7bd59f"]]);
function hp(e, t) {
  if (document.getElementById(e)) return;
  const o = document.createElement("style");
  o.id = e, o.textContent = t, document.head.appendChild(o);
}
const mp = {
  id: "win-toast-container",
  class: "win-toast-container",
  "aria-live": "polite",
  "aria-relevant": "additions"
}, fp = ["data-toast-fingerprint", "onMouseenter", "onMouseleave"], gp = { class: "win-toast-head" }, vp = ["src"], wp = { class: "win-toast-app" }, yp = { class: "win-toast-time" }, bp = ["title", "aria-label", "onClick"], kp = ["onClick"], xp = { class: "win-toast-title" }, _p = {
  key: 0,
  class: "win-toast-subtitle"
}, Cp = {
  key: 1,
  class: "win-toast-snippet"
}, Sp = {
  key: 0,
  class: "win-toast-actions"
}, Mp = ["onClick"], $p = ["onClick"], Tp = /* @__PURE__ */ ce({
  __name: "NotificationHost",
  setup(e) {
    const t = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = H({}), a = H({});
    let u = null;
    function p(v) {
      const k = t.get(v);
      k !== void 0 && clearTimeout(k), t.delete(v);
    }
    function l(v, k = v.duration) {
      p(v.id), n.set(v.id, k), o.set(v.id, Date.now()), a.value[v.id] = !1, r.value[v.id] = Math.max(0, Math.min(100, k / v.duration * 100)), at(() => requestAnimationFrame(() => {
        r.value[v.id] = 0;
      })), t.set(v.id, window.setTimeout(() => {
        t.delete(v.id), fe.close(v.id);
      }, k));
    }
    function b(v) {
      p(v.id);
      const k = Date.now() - (o.get(v.id) || Date.now()), y = Math.max(0, (n.get(v.id) ?? v.duration) - k);
      n.set(v.id, y), a.value[v.id] = !0, r.value[v.id] = Math.max(0, Math.min(100, y / v.duration * 100));
    }
    function S(v) {
      l(v, Math.max(1500, n.get(v.id) ?? v.duration));
    }
    function $(v) {
      p(v.id), fe.close(v.id);
    }
    function c(v) {
      if (no.markRead(v.historyId || v.id), $(v), !v.onClick) {
        v.target && no.openTarget(v.target);
        return;
      }
      try {
        Promise.resolve(v.onClick()).catch((k) => console.warn("Notification action failed", k));
      } catch (k) {
        console.warn("Notification action failed", k);
      }
    }
    function f(v) {
      const k = Math.max(500, n.get(v.id) ?? v.duration);
      return {
        width: `${r.value[v.id] ?? 100}%`,
        transition: a.value[v.id] ? "none" : `width ${k}ms linear`
      };
    }
    return ze(() => {
      u = new MutationObserver(() => {
        const k = new Set(vo.map((y) => y.id));
        for (const y of vo)
          !y.closing && !t.has(y.id) && !n.has(y.id) && l(y);
        for (const y of n.keys())
          k.has(y) || (p(y), n.delete(y), o.delete(y), delete r.value[y], delete a.value[y]);
      });
      const v = document.getElementById("win-toast-container");
      v && u.observe(v, { childList: !0 });
      for (const k of vo) l(k);
    }), Et(() => {
      u?.disconnect(), u = null;
      for (const v of t.values()) clearTimeout(v);
      t.clear();
    }), (v, k) => (d(), te(zt, { to: "body" }, [
      i("div", mp, [
        Y(Fo, { name: "win-toast" }, {
          default: io(() => [
            (d(!0), m(ne, null, me(s(vo), (y) => (d(), m("article", {
              key: y.id,
              class: V(["win-toast-card", [y.appType, { closing: y.closing }]]),
              "data-toast-fingerprint": y.fingerprint,
              onMouseenter: (M) => b(y),
              onMouseleave: (M) => S(y)
            }, [
              i("header", gp, [
                i("img", {
                  src: y.icon,
                  class: "win-toast-icon",
                  alt: ""
                }, null, 8, vp),
                i("span", wp, w(y.appName), 1),
                i("span", yp, w(s(g)("notifications.justNow")), 1),
                i("button", {
                  type: "button",
                  class: "win-toast-close",
                  title: s(g)("common.close"),
                  "aria-label": s(g)("common.close"),
                  onClick: (M) => $(y)
                }, "✕", 8, bp)
              ]),
              i("button", {
                type: "button",
                class: "win-toast-body win-toast-body-button",
                onClick: (M) => c(y)
              }, [
                i("span", xp, w(y.title), 1),
                y.subtitle ? (d(), m("span", _p, w(y.subtitle), 1)) : D("", !0),
                y.message ? (d(), m("span", Cp, w(y.message), 1)) : D("", !0)
              ], 8, kp),
              y.showActions && y.actionLabel ? (d(), m("footer", Sp, [
                i("button", {
                  type: "button",
                  class: "win-toast-btn primary",
                  onClick: (M) => c(y)
                }, w(y.actionLabel), 9, Mp),
                i("button", {
                  type: "button",
                  class: "win-toast-btn",
                  onClick: (M) => $(y)
                }, w(s(g)("common.close")), 9, $p)
              ])) : D("", !0),
              i("div", {
                class: "win-toast-progress",
                style: ee(f(y))
              }, null, 4)
            ], 42, fp))), 128))
          ]),
          _: 1
        })
      ])
    ]));
  }
}), ys = /* @__PURE__ */ Ae(Tp, [["__scopeId", "data-v-6c051a08"]]), Ip = ["id"], Lp = /* @__PURE__ */ ce({
  __name: "DockModuleHost",
  setup(e) {
    const t = Hi().filter((o) => o.presentation !== "card").map((o) => {
      Fe(o.lifecycle.isVisible, (r) => {
        r && Re.markRunning(o.id);
      }, { immediate: !0, flush: "sync" });
      const n = ce({
        setup: () => () => He("section", { class: "dock-module-load-error", role: "alert" }, [
          He("div", { style: "display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;" }, [
            He("strong", { style: "font-size: 13px; color: var(--heading);" }, `${o.title} 加载受阻`),
            He("span", { style: "font-size: 11px; padding: 2px 6px; border-radius: 4px; background: var(--surface); color: var(--muted); border: 1px solid var(--border);" }, "代码可能已更新")
          ]),
          He("p", { style: "font-size: 12px; line-height: 1.5; color: var(--muted); margin: 0 0 12px 0;" }, "模块分块代码未就绪。若刚才在终端编写或重新构建了扩展，点击「刷新标签页」即可立即同步最新切片。"),
          He("div", { style: "display: flex; gap: 8px;" }, [
            He("button", {
              type: "button",
              style: "padding: 5px 12px; border-radius: 6px; border: 1px solid var(--border); background: var(--primary, #3b82f6); color: #fff; cursor: pointer; font-size: 12px; font-weight: 500;",
              onClick: () => {
                typeof window < "u" && window.location.reload();
              }
            }, "⟳ 刷新标签页"),
            He("button", {
              type: "button",
              style: "padding: 5px 10px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface); color: var(--text); cursor: pointer; font-size: 12px;",
              onClick: () => {
                Re.reloadApp(o.id);
              }
            }, "↻ 重试"),
            He("button", {
              type: "button",
              style: "padding: 5px 10px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface); color: var(--text); cursor: pointer; font-size: 12px;",
              onClick: () => {
                Re.hideApp(o.id);
              }
            }, "隐藏")
          ])
        ])
      });
      return {
        definition: o,
        mounted: W(() => !!qe[o.id]),
        view: oe({
          loader: o.loadView,
          onError(r, a, u, p) {
            p <= 2 ? a() : u();
          },
          errorComponent: n
        })
      };
    });
    return Et(() => {
      for (const { definition: o } of t)
        Ne.close(o.id), Ht.delete(o.id), qe[o.id] = !1;
    }), (o, n) => (d(!0), m(ne, null, me(s(t), (r) => co((d(), m("div", {
      id: r.definition.rootId,
      key: r.definition.id
    }, [
      r.mounted.value ? (d(), te(Wi(r.view), {
        key: s(Re).getRenderKey(r.definition.id)
      })) : D("", !0)
    ], 8, Ip)), [
      [Ds, r.definition.lifecycle.isVisible()]
    ])), 128));
  }
}), Ep = /* @__PURE__ */ Ae(Lp, [["__scopeId", "data-v-3f131313"]]);
function Ei(e) {
  const t = String(e || "").trim();
  if (!t) return "";
  const o = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(t) ? t : `https://${t}`;
  try {
    const n = new URL(o);
    return n.protocol !== "http:" && n.protocol !== "https:" ? "" : n.href;
  } catch {
    return "";
  }
}
function Ap(e, t) {
  const o = String(e || "").trim();
  if (o)
    try {
      const n = new URL(o, t);
      return n.protocol !== "http:" && n.protocol !== "https:" ? void 0 : n.href;
    } catch {
      return;
    }
}
function bs(e) {
  return e.replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'").replace(/&#(\d+);/g, (t, o) => {
    const n = Number(o);
    return Number.isFinite(n) ? String.fromCodePoint(n) : "";
  }).replace(/&#x([0-9a-f]+);/gi, (t, o) => {
    const n = parseInt(o, 16);
    return Number.isFinite(n) ? String.fromCodePoint(n) : "";
  }).replace(/\s+/g, " ").trim();
}
function Lo(e, t) {
  const o = /<meta\b[^>]*>/gi;
  let n;
  for (; (n = o.exec(e)) !== null; ) {
    const r = n[0], a = r.match(/\b(?:property|name)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i), u = (a?.[1] ?? a?.[2] ?? a?.[3] ?? "").toLowerCase();
    if (!u || !t.includes(u)) continue;
    const p = r.match(/\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i), l = p?.[1] ?? p?.[2] ?? p?.[3];
    if (l && l.trim())
      return bs(l);
  }
}
function Bp(e, t) {
  const o = String(e || "").slice(0, 12e4), n = o.match(/<title[^>]*>([\s\S]*?)<\/title>/i), r = Lo(o, ["og:title", "twitter:title"]), a = n ? bs(n[1]) : void 0, u = Lo(o, ["og:description", "twitter:description", "description"]), p = Lo(o, ["og:image", "twitter:image", "twitter:image:src"]), l = Lo(o, ["og:site_name", "application-name"]);
  return {
    title: r || a || void 0,
    description: u,
    imageUrl: Ap(p, t),
    siteName: l
  };
}
const ke = ge({
  isOpen: !1,
  target: null,
  metaLoading: !1,
  meta: null
}), Eo = /* @__PURE__ */ new Map();
let gt, Tt = 0;
async function Ai(e, t = !1, o = !0) {
  if (!e) return;
  if (!t && Eo.has(e)) {
    ke.meta = Eo.get(e), ke.metaLoading = !1;
    return;
  }
  gt?.abort();
  const n = new AbortController();
  gt = n;
  const r = ++Tt;
  ke.metaLoading = !0, ke.meta = null;
  const a = await rr(e, { request: o, label: "站点预览" });
  if (r !== Tt || n.signal.aborted) {
    gt === n && (gt = void 0), r === Tt && (ke.metaLoading = !1);
    return;
  }
  if (!a) {
    gt = void 0, ke.metaLoading = !1, ke.meta = {
      fetchedAt: Date.now(),
      error: "未授予该站点预览/元信息读取权限；可切换“站点名片”或点击刷新重试授权。"
    };
    return;
  }
  const u = setTimeout(() => n.abort(), 8e3);
  try {
    const p = await fetch(e, {
      method: "GET",
      signal: n.signal,
      credentials: "omit",
      redirect: "follow"
    });
    if (r !== Tt || n.signal.aborted) return;
    if (!p.ok)
      throw new Error(`HTTP ${p.status}`);
    const l = p.headers.get("content-type") || "";
    if (l && !/html|xml|text/i.test(l)) {
      const c = {
        siteName: new URL(e).hostname,
        fetchedAt: Date.now()
      };
      Eo.set(e, c), ke.meta = c;
      return;
    }
    const b = await p.text();
    if (r !== Tt || n.signal.aborted) return;
    const $ = { ...Bp(b, p.url || e), fetchedAt: Date.now() };
    Eo.set(e, $), ke.meta = $;
  } catch (p) {
    if (r !== Tt || n.signal.aborted) return;
    ke.meta = {
      fetchedAt: Date.now(),
      error: p?.message || "未能读取站点元信息"
    };
  } finally {
    clearTimeout(u), gt === n && (gt = void 0), r === Tt && (ke.metaLoading = !1);
  }
}
const hf = {
  open(e) {
    const t = Ei(e.url);
    ke.target = {
      ...e,
      url: t || e.url
    }, ke.isOpen = !0, t ? Ai(t) : (ke.metaLoading = !1, ke.meta = { fetchedAt: Date.now(), error: "仅支持预览 HTTP/HTTPS 网址" });
  },
  refreshMeta() {
    const e = Ei(ke.target?.url || "");
    e && Ai(e, !0, !0);
  },
  updateNote(e) {
    ke.target && (ke.target = { ...ke.target, note: e });
  },
  close() {
    gt?.abort(), gt = void 0, ke.isOpen = !1, ke.metaLoading = !1;
  }
}, No = ge({
  isOpen: !1,
  target: null
}), mf = {
  open(e) {
    No.target = { ...e }, No.isOpen = !0;
  },
  close() {
    No.isOpen = !1;
  }
}, Op = { class: "logicweaver-overlays-layer" }, Pp = { id: "vue-notification-root" }, Rp = {
  id: "bili-profile-menu",
  class: "bili-profile-menu",
  hidden: ""
}, Dp = { id: "vue-bili-message-panel-root" }, Np = { id: "vue-tab-manager-root" }, Fp = { id: "vue-bookmark-menu-root" }, Wp = { id: "vue-bookmark-panel-root" }, Hp = { id: "vue-settings-dialog-root" }, jp = { id: "vue-clock-settings-root" }, zp = { id: "vue-bili-theater-root" }, Vp = { id: "vue-bili-mini-player-root" }, Kp = { id: "vue-aihot-viewer-root" }, Gp = { id: "vue-nav-wheel-root" }, Up = { id: "vue-github-detail-root" }, qp = { id: "vue-bili-subtitle-modal-root" }, Yp = { id: "vue-bili-video-task-modal-root" }, Xp = { id: "vue-github-task-modal-root" }, Zp = { id: "vue-web-task-modal-root" }, Jp = { id: "vue-web-preview-modal-root" }, Qp = { id: "vue-floating-image-viewer-root" }, eh = { id: "vue-command-palette-root" }, th = /* @__PURE__ */ ce({
  __name: "AppOverlays",
  setup(e) {
    const t = xe(() => lt.state.isOpen), o = xe(() => Ro.isOpen), n = xe(() => !de.experimentalHome && he.state.isOpen), r = xe(() => vr.open), a = xe(() => xt.state.isOpen), u = xe(() => q.isOpen || q.isExpanded), p = xe(() => Xs.isOpen), l = xe(() => kr.isOpen), b = xe(() => pr.isOpen), S = xe(() => No.isOpen), $ = xe(() => xr.isOpen), c = xe(() => st.open), f = xe(() => _r.isOpen), v = xe(() => Vn.state.isOpen), k = xe(() => Qs.isOpen), y = xe(() => tr.isOpen), M = xe(() => yr.isOpen), P = xe(() => De.isOpen), x = xe(() => Es.isOpen);
    let B;
    ze(() => {
      B = As();
    }), ct(() => {
      B?.();
    });
    const C = xe(() => Fn.state.isOpen), _ = xe(() => ke.isOpen), I = oe(() => import("./ProfileMenu-Cvf8mhsH.js")), h = oe(() => import("./BookmarkNoteMenu-BfnTWNHF.js")), O = pt(() => import("./BookmarkPanel-BeuFCie6.js")), E = oe(() => import("./ClockSettingsMenuLegacy-CrSTibJJ.js")), R = pt(() => import("./TabManagerPanel-DJlsvYyg.js")), N = pt(() => import("./SettingsDialog-BH_8nbf1.js")), A = oe(() => import("./BiliMiniPlayer-ajf83orh.js")), j = pt(() => import("./BiliTheaterDialog-gIGhPEcg.js")), ae = oe(() => import("./BiliMessagePanel-65unk8ES.js")), Q = pt(() => import("./AihotViewer-OrfbhTAZ.js")), le = oe(() => import("./NavWheelOverlay-BzLXfkia.js")), ve = pt(() => import("./GitHubRepoDetailDrawer-CyPn2ecr.js")), We = pt(() => import("./InPageSideDrawer-BFIGsToa.js")), Ce = oe(() => import("./BiliSubtitleModal-CWj3FSVW.js")), ue = oe(() => import("./BiliVideoTaskModal-CY7K2xUc.js")), we = oe(() => import("./GitHubTaskModal-3DFrObup.js")), Ve = oe(() => import("./WebSiteTaskModal-Dd8WEgEy.js")), Se = oe(() => import("./WebSitePreviewModal-C0fkIs_m.js")), pe = oe(() => import("./FloatingImageViewer-BSNm6FFT.js")), Ke = pt(() => import("./CommandPalette-0421UAUp.js")), $e = oe(() => import("./BiliUpPreview-Bv_fAeDt.js")), Ge = oe(() => import("./AppPromptModal-HMD6rVP7.js")), Bt = pt(async () => {
      const [Te, bt] = await Promise.all([
        import("./PluginMarketDialog-Ck2ZGtje.js"),
        import("./plugin-market-CuHj6DVO.js")
      ]);
      return hp("logicweaver-market-styles", bt.default), Te.default;
    });
    return (Te, bt) => (d(), m("div", Op, [
      i("div", Pp, [
        Y(ys)
      ]),
      i("div", Rp, [
        Y(s(I))
      ]),
      i("div", Dp, [
        s(y) ? (d(), te(s(ae), { key: 0 })) : D("", !0)
      ]),
      i("div", Np, [
        s(o) ? (d(), te(s(R), { key: 0 })) : D("", !0)
      ]),
      i("div", Fp, [
        s(C) ? (d(), te(s(h), { key: 0 })) : D("", !0)
      ]),
      i("div", Wp, [
        Y(s(O))
      ]),
      i("div", Hp, [
        s(a) ? (d(), te(s(N), { key: 0 })) : D("", !0)
      ]),
      i("div", jp, [
        s(n) && !s(de).experimentalHome ? (d(), te(s(E), { key: 0 })) : D("", !0)
      ]),
      i("div", zp, [
        s(v) ? (d(), te(s(j), { key: 0 })) : D("", !0)
      ]),
      i("div", Vp, [
        s(k) ? (d(), te(s(A), { key: 0 })) : D("", !0)
      ]),
      i("div", Kp, [
        s(r) ? (d(), te(s(Q), { key: 0 })) : D("", !0)
      ]),
      i("div", Gp, [
        s(u) ? (d(), te(s(le), { key: 0 })) : D("", !0)
      ]),
      Y(Ep),
      i("div", Up, [
        s(M) ? (d(), te(s(ve), { key: 0 })) : D("", !0)
      ]),
      i("div", qp, [
        s(p) ? (d(), te(s(Ce), { key: 0 })) : D("", !0)
      ]),
      i("div", Yp, [
        s(l) ? (d(), te(s(ue), { key: 0 })) : D("", !0)
      ]),
      i("div", Xp, [
        s(b) ? (d(), te(s(we), { key: 0 })) : D("", !0)
      ]),
      i("div", Zp, [
        s(S) ? (d(), te(s(Ve), { key: 0 })) : D("", !0)
      ]),
      i("div", Jp, [
        s(_) ? (d(), te(s(Se), { key: 0 })) : D("", !0)
      ]),
      i("div", Qp, [
        s($) ? (d(), te(s(pe), { key: 0 })) : D("", !0)
      ]),
      i("div", eh, [
        s(P) ? (d(), te(s(Ke), { key: 0 })) : D("", !0)
      ]),
      s(x) ? (d(), te(s(We), { key: 0 })) : D("", !0),
      s(c) ? (d(), te(s($e), { key: 1 })) : D("", !0),
      s(f) ? (d(), te(s(Ge), { key: 2 })) : D("", !0),
      s(t) ? (d(), te(s(Bt), { key: 3 })) : D("", !0)
    ]));
  }
});
let Sn = !1;
function oh(e = 1800) {
  if (Sn || typeof window > "u") return;
  const t = () => {
    if (Sn) return;
    Sn = !0;
    const o = Hi();
    for (const n of o)
      if (typeof n.loadView == "function")
        try {
          n.loadView().catch(() => {
          });
        } catch {
        }
  };
  "requestIdleCallback" in window ? setTimeout(() => {
    window.requestIdleCallback(t, { timeout: 4e3 });
  }, e) : setTimeout(t, e);
}
const nh = ["data-active-workspace"], ih = /* @__PURE__ */ ce({
  __name: "App",
  setup(e, { expose: t }) {
    const o = oe(() => import("./AppLauncherLegacy-CEGwZkao.js")), n = typeof document > "u" ? "" : document.title, r = {
      workbench: {
        title: "工作台 · 聚焦",
        icon: "assets/nav-workbench.svg",
        iconType: "image/svg+xml"
      },
      "daily-bilibili": {
        title: "哔哩哔哩 · 收藏夹",
        icon: "assets/bilibili.svg",
        iconType: "image/svg+xml"
      },
      "card-github": {
        title: "GitHub · 工作区",
        icon: "assets/nav-github.svg",
        iconType: "image/svg+xml"
      },
      multica: {
        title: "AI 工作区",
        icon: "assets/nav-ai.svg",
        iconType: "image/svg+xml"
      },
      "daily-aihot": {
        title: "AI Hot · 今日热榜",
        icon: "assets/nav-aihot.svg",
        iconType: "image/svg+xml"
      },
      todoist: {
        title: "Todoist · 任务",
        icon: "assets/nav-todoist.svg",
        iconType: "image/svg+xml"
      },
      wallpaper: {
        title: "壁纸工坊",
        icon: "assets/icon-32.png",
        iconType: "image/png"
      },
      home: {
        title: "新标签页",
        icon: "assets/icon-32.png",
        iconType: "image/png"
      }
    };
    let a = "", u, p;
    function l(c) {
      c.target === "github" && c.githubRule && Us(c.githubRule), Os(c.target, c.keyword), c.target === "netease" ? Ne.open("music") : so.enter(c.target === "github" ? "card-github" : "daily-bilibili");
    }
    function b(c, f = "image/svg+xml") {
      if (typeof document > "u") return;
      const v = typeof chrome < "u" && chrome.runtime?.getURL ? chrome.runtime.getURL(c) : c;
      if (a === v) return;
      a = v;
      const k = document.querySelectorAll("link[rel*='icon']");
      if (k.length > 0)
        k.forEach((y) => {
          y.type = f, y.href = v;
        });
      else {
        const y = document.createElement("link");
        y.rel = "icon", y.type = f, y.href = v, document.head.appendChild(y);
      }
    }
    function S() {
      if (typeof document > "u") return;
      const c = r[go.value] || r.home;
      if (b(c.icon, c.iconType), se.playing && se.title) {
        const f = se.artist ? ` - ${se.artist}` : "";
        document.title = `▶ ${se.title}${f}`;
        return;
      }
      if (Ut.playing && Ut.title) {
        document.title = `▶ ${Ut.title} · 电台`;
        return;
      }
      document.title = c.title;
    }
    Fe(
      [
        () => go.value,
        () => se.playing,
        () => se.title,
        () => se.artist,
        () => Ut.playing,
        () => Ut.title
      ],
      () => {
        S();
      },
      { immediate: !0 }
    );
    const $ = W(() => go.value === "home" ? "" : go.value);
    return Fe(() => wt.activeId, Ni, { immediate: !0, flush: "sync" }), ze(() => {
      typeof chrome < "u" && chrome.runtime?.onMessage && (p = Bs(l)), typeof document < "u" && (document.body.dataset.spa = "1");
      try {
        ns.bindGlobalListener(), dt.start(), Li.start(), oh(), u = setTimeout(() => {
          import("./webdav-auto-sync-Dn601_vh.js").then(async (c) => {
            const f = await c.runWebDavAutoSync();
            f.status === "error" || f.status === "conflict" ? fe.show({ appType: "sync", appName: "WebDAV 同步", title: "自动同步已暂停", message: f.message || "请检查同步设置。", level: "warning", history: !0, target: { type: "module", moduleId: "sync" }, actionLabel: "查看设置", showActions: !0, duration: 12e3, onClick: () => xt.open("sync") }) : f.status === "downloaded" && fe.show({ appType: "sync", appName: "WebDAV 同步", title: "已恢复云端更新", message: "请刷新已打开的页面以查看同步后的配置。", level: "info", showActions: !1, duration: 6e3 });
          }).catch(() => {
          });
        }, 8e3), setTimeout(() => {
          ar({ type: "cleanupNativeTabs" });
        }, 400);
      } catch (c) {
        console.warn("[App] Runtime start error:", c);
      }
    }), ct(() => {
      p?.(), u && clearTimeout(u), dt.stop(), Li.stop(), document.body.classList.remove("has-card-fullscreen"), typeof document < "u" && n && (document.title = n);
    }), t({
      activeWorkspaceId: $,
      windowManagerController: Ne
    }), (c, f) => (d(), m("div", {
      id: "logicweaver-spa-root",
      class: "logicweaver-spa-root",
      "data-active-workspace": $.value || ""
    }, [
      s(de).experimentalHome ? (d(), te(Ou, { key: 0 })) : (d(), te(s(o), { key: 1 })),
      Y(Hu),
      i("nav", {
        id: "mac-dock",
        class: V(["mac-dock", "dock-" + s(Nt).position]),
        "aria-label": "快捷应用栏"
      }, [
        Y(ws)
      ], 2),
      Y(th)
    ], 8, nh));
  }
}), sh = /* @__PURE__ */ Ae(ih, [["__scopeId", "data-v-e3a034d1"]]), rh = {
  class: "endfield-stage",
  "aria-hidden": "true"
}, ah = {
  class: "rhinelab-stage",
  "aria-hidden": "true"
}, lh = { class: "rhine-scaler" }, ch = { class: "rhine-center-group" }, dh = { class: "rhine-auth-status" }, uh = { class: "rhine-auth-text" }, ph = ["hidden"], hh = { class: "rhine-cinema-caption" }, mh = /* @__PURE__ */ ce({
  __name: "IntroAnimation",
  setup(e) {
    const t = H(window.innerHeight), o = H(window.innerWidth), n = H(!1), r = H(!1), a = H(10), u = H(1), p = H(0), l = /* @__PURE__ */ new Set();
    let b = 0, S = () => {
    };
    const $ = W(() => `${String(Math.round(Je.renderedProgress)).padStart(2, "0")}%`), c = W(() => {
      const I = Je.renderedProgress / 100 * t.value + 10;
      return `${Math.min(I, Math.max(0, t.value - 102)).toFixed(1)}px`;
    }), f = W(() => Je.renderedProgress >= 75 ? "START PROCESSING..." : Je.renderedProgress >= 35 ? "REQUEST RECEIVED" : "ID CONFIRMED : JOYCE MOORE"), v = W(() => Je.finished ? "身份验证通过 · 欢迎进入终端" : Je.status ? `身份信息确认 · ${Je.status.replace(/^.*?\/\s*/, "")}` : "身份信息确认：JOYCE MOORE"), k = W(() => String(Math.max(0.35, Math.min(o.value / 1920, t.value / 1080))));
    function y(I, h) {
      const O = window.setTimeout(() => {
        l.delete(O), I();
      }, h);
      l.add(O);
    }
    function M() {
      window.dispatchEvent(new CustomEvent("logicweaver:intro-complete"));
    }
    function P(I) {
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        M();
        return;
      }
      const h = I ? 180 : 260, O = I ? 200 : 280, E = performance.now(), R = (N) => {
        const A = N - E, j = Math.min(1, A / h), ae = 1 - Math.pow(1 - j, 3);
        if (a.value = 10 + ae * Math.max(0, o.value - 10), A > h && (u.value = Math.max(0, 1 - (A - h) / O)), A >= h + O) {
          M();
          return;
        }
        b = requestAnimationFrame(R);
      };
      y(() => {
        b = requestAnimationFrame(R);
      }, I ? 60 : 120);
    }
    function x(I) {
      I || (n.value = !0), y(() => {
        r.value = !0, p.value = 6, u.value = 0, y(M, 380);
      }, I ? 40 : 420);
    }
    function B(I) {
      Je.style === "rhinelab" ? x(I) : P(I);
    }
    function C() {
      o.value = window.innerWidth, t.value = window.innerHeight;
    }
    function _(I) {
      Je.finished || (I.key === "Enter" || I.key === " " || I.key === "Escape") && (I.preventDefault(), yt.skip("KEYBOARD SKIP"));
    }
    return ze(() => {
      document.documentElement.dataset.startupStyle = Je.style, document.documentElement.style.setProperty("--rhine-scale", k.value), window.addEventListener("resize", C, { passive: !0 }), window.addEventListener("keydown", _, !0), S = Dr(B), Ui();
    }), Et(() => {
      S(), window.removeEventListener("resize", C), window.removeEventListener("keydown", _, !0), cancelAnimationFrame(b);
      for (const I of l) clearTimeout(I);
      l.clear();
    }), (I, h) => (d(), m("div", {
      class: "intro-vue-content",
      style: ee({ "--rhine-scale": k.value, opacity: u.value, filter: `blur(${p.value}px)` })
    }, [
      i("div", rh, [
        h[2] || (h[2] = i("div", { class: "endfield-loader-texture" }, null, -1)),
        h[3] || (h[3] = i("div", { class: "endfield-loader-rail" }, null, -1)),
        i("div", {
          class: "endfield-loader-fill",
          style: ee({ height: `${s(Je).renderedProgress}%` })
        }, null, 4),
        i("div", {
          class: "endfield-loader-meter",
          style: ee({ top: c.value })
        }, [
          h[1] || (h[1] = i("span", { class: "endfield-loader-tick" }, null, -1)),
          i("b", null, w($.value), 1),
          i("small", null, w(s(Je).status), 1)
        ], 4),
        h[4] || (h[4] = eo('<section class="endfield-loader-brand"><span class="endfield-loader-kicker">DEEPSEEK HARNESS</span><strong>END</strong><strong>FIELD</strong><span class="endfield-loader-detail"><i class="endfield-loader-chevron"></i><span>EDGE INTELLIGENCE THEME</span><small>TERRA RESEARCH COMMISSION / BOOT SEQUENCE</small><span class="endfield-loader-squares"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i><i></i><i class="on"></i><i class="on"></i><i></i><i></i><i></i><i></i></span></span><em>OVER THE FRONTIER / INTO THE FRONT</em></section>', 1)),
        i("div", {
          class: "endfield-loader-wipe",
          style: ee({ width: `${a.value}px`, opacity: a.value > 10 ? 1 : 0 })
        }, null, 4)
      ]),
      i("div", ah, [
        h[12] || (h[12] = eo('<div class="rhine-background"><svg viewBox="0 0 1920 1080" preserveAspectRatio="none"><g fill="none" stroke="#ffffff" stroke-width="2.5"><path class="rhine-drift-path1" d="M-210 705C-45 705 182 704 247 567C337 377 99 306 4 435S27 680 169 631C309 584 227 314 279 111S568-113 568-113"></path><path class="rhine-drift-path2" d="M1560-80C1374 114 1671 168 1601 323S1371 367 1431 480S1692 666 1559 787S1329 886 1498 1130"></path><circle class="rhine-drift-circle" cx="1450" cy="648" r="346"></circle><circle class="rhine-drift-circle2" cx="1450" cy="648" r="348"></circle></g></svg></div>', 1)),
        i("div", lh, [
          h[10] || (h[10] = eo('<header class="rhine-brand"><h1>RHINE LAB</h1><div class="rhine-brand-sub">SYNTHESIZE INFORMATION</div><p class="rhine-brand-os"><span class="rhine-brand-analysis"><span style="left:2px;">A</span><span style="left:28px;">N</span><span style="left:55px;">A</span><span style="left:81px;">L</span><span style="left:103px;">Y</span><span style="left:129px;">S</span><span style="left:154px;">I</span><span style="left:166px;">S</span></span><b>OS</b></p></header>', 1)),
          i("button", {
            class: "rhine-skip",
            type: "button",
            title: "点击进入系统 (或按 Enter)",
            onClick: h[0] || (h[0] = (O) => s(yt).skip("ENTER SYSTEM"))
          }, [...h[5] || (h[5] = [
            Xe("ENTER SYSTEM ", -1),
            i("span", null, "↗", -1)
          ])]),
          i("div", ch, [
            h[8] || (h[8] = i("div", { class: "rhine-logo-box" }, [
              i("svg", {
                class: "rhine-logo-svg",
                viewBox: "0 0 310 185",
                "aria-label": "Rhine Lab",
                role: "img"
              }, [
                i("path", {
                  class: "rhine-logo-contour",
                  d: "M295 73C295 41 273 15 240 15C221 15 207 23 192 38C186 43 181 47 176 52C127 96 103 128 70 128C38 128 15 101 15 70C15 39 37 15 70 15C103 15 127 48 156 75C182 99 208 128 240 128C273 128 295 105 295 73Z",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "26",
                  pathLength: "1"
                }),
                i("path", {
                  class: "rhine-logo-plus",
                  d: "M44 70h50M69 45v50",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "15"
                }),
                i("path", {
                  class: "rhine-logo-minus",
                  d: "M219 70h44",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "15"
                }),
                i("text", {
                  class: "rhine-logo-text",
                  x: "165",
                  y: "174",
                  "text-anchor": "middle",
                  "font-size": "16",
                  "font-weight": "700",
                  "letter-spacing": "22"
                }, "RHINE·LAB")
              ])
            ], -1)),
            i("div", dh, [
              h[6] || (h[6] = i("span", { class: "rhine-auth-dot" }, "·", -1)),
              i("span", uh, w(f.value), 1),
              h[7] || (h[7] = i("i", {
                class: "rhine-cursor",
                "aria-hidden": "true"
              }, null, -1))
            ])
          ]),
          i("div", {
            class: V(["rhine-scan", { active: n.value }]),
            hidden: !n.value
          }, [...h[9] || (h[9] = [
            eo('<svg viewBox="0 0 1920 1080" aria-hidden="true"><g fill="none" stroke="#080a08" stroke-linecap="round"><circle class="rhine-scan-circle ring-outer" cx="960" cy="540" r="280" stroke-width="2.5"></circle><circle class="rhine-scan-circle ring-white" cx="960" cy="540" r="260" stroke="#fff" stroke-width="3.5"></circle><circle class="rhine-scan-circle ring-inner" cx="960" cy="540" r="220" stroke-width="2"></circle><circle class="rhine-orbit-dot dot-1" cx="960" cy="260" r="8" fill="#ed821b" stroke="none"></circle><circle class="rhine-orbit-dot dot-2" cx="960" cy="820" r="8" fill="#ed821b" stroke="none"></circle><circle class="rhine-scan-core" cx="960" cy="540" r="6" fill="#080a08" stroke="none"></circle></g></svg><span class="rhine-scan-label">PERMISSION AUTHORIZED</span>', 2)
          ])], 10, ph),
          i("div", hh, w(v.value), 1),
          h[11] || (h[11] = i("div", { class: "rhine-powered" }, [
            Xe("POWERED BY "),
            i("b", null, "RHINE LAB"),
            i("i")
          ], -1))
        ]),
        i("div", {
          class: V(["rhine-white", { flash: r.value }]),
          "aria-hidden": "true"
        }, null, 2)
      ])
    ], 4));
  }
}), fh = /* @__PURE__ */ ce({
  __name: "ProfileMenu",
  setup(e) {
    function t(o) {
      uo.trigger(o);
    }
    return (o, n) => (d(), m(ne, null, [
      i("button", {
        type: "button",
        "data-action": "messages",
        onClick: n[0] || (n[0] = Z((r) => t("messages"), ["stop"]))
      }, w(s(g)("profile.menu.notifications")), 1),
      i("button", {
        type: "button",
        "data-action": "tabs",
        onClick: n[1] || (n[1] = Z((r) => t("tabs"), ["stop"]))
      }, w(s(g)("profile.menu.tabs")), 1),
      i("button", {
        type: "button",
        "data-action": "refresh",
        onClick: n[2] || (n[2] = Z((r) => t("refresh"), ["stop"]))
      }, w(s(g)("profile.menu.refreshBili")), 1),
      i("button", {
        type: "button",
        "data-action": "switch",
        onClick: n[3] || (n[3] = Z((r) => t("switch"), ["stop"]))
      }, w(s(g)("profile.menu.switchUser")), 1),
      i("button", {
        type: "button",
        "data-action": "web",
        onClick: n[4] || (n[4] = Z((r) => t("web"), ["stop"]))
      }, w(s(g)("profile.menu.biliCenter")), 1)
    ], 64));
  }
}), gh = {
  key: 0,
  "aria-label": "AI 分析任务"
}, vh = { role: "status" }, wh = ["disabled"], yh = ["disabled"], bh = /* @__PURE__ */ ce({
  __name: "GitHubStatus",
  setup(e) {
    return (t, o) => s(Ze).message || s(Ze).busy ? (d(), m("section", gh, [
      i("p", vh, w(s(Ze).repo ? `原任务仓库：${s(Ze).repo}。 ` : "") + w(s(Ze).message), 1),
      s(Ze).busy ? (d(), m("button", {
        key: 0,
        type: "button",
        onClick: o[0] || (o[0] = (n) => s(tt).stopAiAnalysis())
      }, "停止后续分析 / 中断等待")) : D("", !0),
      s(Ze).uncertain ? (d(), m(ne, { key: 1 }, [
        o[5] || (o[5] = i("p", null, "AI 结果未确认，已阻止本页再次提交。请到供应商核对请求和计费；本页记录在整页关闭或重载后会丢失。", -1)),
        s(Ze).unlockConfirmation ? (d(), m(ne, { key: 1 }, [
          o[4] || (o[4] = i("p", null, "扩展不能验证供应商任务；确认只解除本页限制，不代表成功，也不会重发请求。", -1)),
          i("button", {
            type: "button",
            disabled: s(Ze).busy,
            onClick: o[2] || (o[2] = (n) => s(tt).acknowledgeAiChecked())
          }, "确认解除本页限制", 8, yh),
          i("button", {
            type: "button",
            onClick: o[3] || (o[3] = (n) => s(Ze).unlockConfirmation = !1)
          }, "保持限制")
        ], 64)) : (d(), m("button", {
          key: 0,
          type: "button",
          disabled: s(Ze).busy,
          onClick: o[1] || (o[1] = (n) => s(Ze).unlockConfirmation = !0)
        }, "我已核对供应商记录", 8, wh))
      ], 64)) : D("", !0)
    ])) : D("", !0);
  }
}), J = ge({ repo: "", text: "", baseline: "", busy: !1, message: "", storedValue: null });
function Bi(e, t = !1) {
  if (!e || J.busy) return;
  if (J.repo && J.text !== J.baseline) {
    J.message = "请先保存或明确取消当前草稿，再编辑或清除其它备注。";
    return;
  }
  const o = tt.remarks[e]?.userRemark, n = typeof o == "string" ? o : "";
  Object.assign(J, {
    repo: e,
    baseline: n,
    text: t ? "" : n,
    storedValue: null,
    message: t ? "清除已准备；点击保存才会清除手写备注，AI 简介不变。" : "仅点击保存或 Enter 才写入；草稿只保留在本页内存。"
  });
}
function Mn() {
  J.busy || Object.assign(J, { repo: "", text: "", baseline: "", storedValue: null, message: "" });
}
async function $n() {
  if (J.busy || !J.repo) return;
  const { repo: e, text: t, baseline: o } = J;
  J.busy = !0;
  try {
    await tt.updateRepoRemark(e, { userRemark: t.trim() }, o), Object.assign(J, { repo: "", text: "", baseline: "", storedValue: null, message: `${e} 的备注已保存并回读核对。` });
  } catch (n) {
    J.message = n instanceof Error ? n.message : "保存未确认，草稿保留，请先读取已保存值核对。";
  } finally {
    J.busy = !1;
  }
}
async function Oi() {
  if (J.busy || !J.repo) return;
  const e = J.repo;
  J.busy = !0;
  try {
    const o = (await tt.reloadRepoRemarks())[e]?.userRemark;
    if (o !== void 0 && typeof o != "string") throw new Error("保存值格式异常，未变更草稿或覆盖基准。");
    J.storedValue = o ?? "", J.baseline = o ?? "", J.message = "已读取保存值，草稿没有替换。请对比下方保存值；再次点击保存将以草稿替换它。";
  } catch (t) {
    J.message = t instanceof Error ? t.message : "读取失败，草稿保留。";
  } finally {
    J.busy = !1;
  }
}
const kh = ["disabled"], xh = ["disabled"], _h = ["disabled"], Ch = ["disabled"], Sh = {
  key: 0,
  style: { width: "100%", "white-space": "pre-wrap", "overflow-wrap": "anywhere" }
}, Pi = /* @__PURE__ */ ce({
  __name: "GitHubRemarkEditor",
  props: {
    active: { type: Boolean }
  },
  setup(e) {
    const t = e, o = H(null);
    function n(r) {
      if (!(Wn(r) || !t.active)) {
        if (r.key === "Escape") {
          r.preventDefault(), r.stopPropagation(), Mn();
          return;
        }
        Fi(r, $n);
      }
    }
    return ze(() => {
      at(() => {
        t.active && !J.busy && o.value?.focus();
      });
    }), (r, a) => (d(), m("div", {
      class: "gh-inline-remark-box",
      style: { "flex-wrap": "wrap", "max-width": "100%" },
      onClick: a[4] || (a[4] = Z(() => {
      }, ["stop"]))
    }, [
      co(i("input", {
        ref_key: "input",
        ref: o,
        "onUpdate:modelValue": a[0] || (a[0] = (u) => s(J).text = u),
        class: "gh-inline-remark-input",
        type: "text",
        maxlength: "100",
        "aria-label": "手写仓库备注",
        placeholder: "备注说明…",
        disabled: s(J).busy || !e.active,
        onKeydown: n
      }, null, 40, kh), [
        [Ko, s(J).text]
      ]),
      i("button", {
        type: "button",
        class: "gh-inline-remark-btn save",
        title: "保存备注",
        disabled: s(J).busy || !e.active,
        onClick: a[1] || (a[1] = //@ts-ignore
        (...u) => s($n) && s($n)(...u))
      }, "✓", 8, xh),
      i("button", {
        type: "button",
        class: "gh-inline-remark-btn cancel",
        title: "取消草稿",
        disabled: s(J).busy || !e.active,
        onClick: a[2] || (a[2] = //@ts-ignore
        (...u) => s(Mn) && s(Mn)(...u))
      }, "✕", 8, _h),
      i("button", {
        type: "button",
        disabled: s(J).busy || !e.active,
        onClick: a[3] || (a[3] = //@ts-ignore
        (...u) => s(Oi) && s(Oi)(...u))
      }, "读取已保存值", 8, Ch),
      s(J).storedValue !== null ? (d(), m("p", Sh, "已保存值：" + w(s(J).storedValue || "（空）"), 1)) : D("", !0)
    ]));
  }
}), Mh = {
  key: 0,
  role: "status"
}, $h = {
  key: 1,
  "aria-label": "未显示仓库的备注草稿"
}, Th = {
  key: 2,
  class: "gh-search-options",
  style: { margin: "0 0 10px" }
}, Ih = { style: { "font-size": "12px", color: "var(--dim)" } }, Lh = {
  key: 3,
  class: "gh-repos-loading"
}, Eh = {
  key: 4,
  class: "muted small",
  style: { "text-align": "center", padding: "40px 0", "font-size": "13px" }
}, Ah = ["data-repo-name", "onClick", "onContextmenu", "onDragstart"], Bh = ["onClick"], Oh = { class: "gh-card-head" }, Ph = ["checked", "onChange"], Rh = ["src"], Dh = ["href", "title"], Nh = { class: "owner" }, Fh = { class: "gh-card-body" }, Wh = { class: "gh-card-badges" }, Hh = ["title", "onClick"], jh = ["onClick"], zh = ["title", "onClick"], Vh = { class: "gh-badge-remark-text" }, Kh = {
  key: 0,
  class: "desc gh-desc-analyzing",
  title: "正在使用 AI 分析仓库…"
}, Gh = {
  key: 1,
  class: "desc gh-desc-ai",
  title: "AI 中文简介（点击可直接修改，右键可重新分析）"
}, Uh = ["title"], qh = {
  key: 3,
  class: "desc dim"
}, Yh = { class: "meta" }, Xh = { class: "gh-stars" }, Zh = {
  key: 0,
  class: "gh-lang"
}, Jh = {
  key: 1,
  class: "gh-updated"
}, Qh = {
  key: 6,
  class: "gh-pager"
}, em = ["disabled"], tm = { class: "gh-page-info" }, om = ["disabled"], nm = ["onClick"], im = /* @__PURE__ */ ce({
  __name: "GitHubRepositories",
  props: {
    active: { type: Boolean, default: !0 }
  },
  setup(e) {
    const t = e, o = W(() => !!J.repo && !_e.cards.some((_) => _.fullName === J.repo)), n = ge({
      visible: !1,
      x: 0,
      y: 0,
      fullName: "",
      folders: [],
      hasRemark: !1,
      url: ""
    }), r = H(null), a = H(!1);
    function u(_, I) {
      const h = _.target;
      if (h instanceof Element) {
        if (_e.batchMode) {
          if (h.closest(".fo-card-more,.gh-badge-folder,.gh-badge-remark,.gh-inline-remark-box")) return;
          _.preventDefault(), _.stopPropagation(), It.toggleSelection(I.fullName);
          return;
        }
        h.closest("a,button,.gh-badge-folder,.gh-badge-remark,.fo-card-more,.gh-card-hole,.gh-card-checkbox,.gh-inline-remark-box") || (_.preventDefault(), _.stopPropagation(), br.open(I.fullName, void 0, I));
      }
    }
    function p(_, I) {
      if (!t.active) return;
      _.preventDefault(), _.stopPropagation();
      const h = 12, O = 160, E = 280, R = Math.min(window.innerWidth - O - h, Math.max(h, _.clientX)), N = Math.min(window.innerHeight - E - h, Math.max(h, _.clientY));
      n.x = R, n.y = N, n.fullName = I.fullName, n.folders = [...I.folders || (I.folder ? [I.folder] : [])], n.hasRemark = !!I.customRemark, n.url = I.url, n.visible = !0, r.value = null, a.value = R > window.innerWidth - 380;
    }
    function l(_, I) {
      p(I, _), r.value = "folder";
    }
    function b() {
      n.visible = !1, r.value = null;
    }
    function S(_) {
      n.folders.includes(_) ? n.folders = n.folders.filter((I) => I !== _) : n.folders.push(_), tt.toggleRepoList(n.fullName, _);
    }
    function $() {
      n.folders = [], tt.clearRepoLists(n.fullName), b();
    }
    function c(_) {
      if (!t.active) return;
      const I = typeof _ == "string" ? _ : _?.fullName || n.fullName;
      b(), Bi(I);
    }
    function f() {
      if (!t.active) return;
      const _ = n.fullName;
      b(), Bi(_, !0);
    }
    async function v() {
      const _ = n.url;
      if (b(), _ && t.active)
        try {
          await navigator.clipboard.writeText(_);
        } catch {
        }
    }
    function k() {
      const _ = tt.findRepository(n.fullName);
      b(), _ && hr.open({
        fullName: _.full_name,
        description: _.description || "",
        stars: _.stargazers_count,
        language: _.language || void 0,
        updated: _.updated_at
      });
    }
    function y() {
      n.url && window.open(n.url, "_blank", "noreferrer"), b();
    }
    async function M() {
      const _ = tt.findRepository(n.fullName);
      if (!_) {
        b();
        return;
      }
      b(), await tt.confirmUnstarRepository(_);
    }
    function P(_) {
      const I = _.target;
      I?.closest(".gh-repo-context-menu") || I?.closest(".gh-inline-remark-box") || b();
    }
    function x(_) {
      _.key === "Escape" && n.visible && b();
    }
    Fe(() => t.active, (_) => {
      window.removeEventListener("pointerdown", P), window.removeEventListener("keydown", x), b(), _ && (window.addEventListener("pointerdown", P), window.addEventListener("keydown", x));
    }, { immediate: !0 }), ct(() => {
      window.removeEventListener("pointerdown", P), window.removeEventListener("keydown", x);
    });
    function B(_, I) {
      const h = _.target;
      if (h instanceof Element && h.closest("button,a,input,textarea,select,[contenteditable='true']")) {
        _.preventDefault();
        return;
      }
      It.startDrag(I, _);
    }
    const C = W(() => {
      if (_e.cards.length > 0) return !1;
      const _ = Cr.actionText || "";
      return !!(_.includes("正在读取") || _.includes("正在加载") || _.includes("正在统计") || _.includes("正在同步"));
    });
    return (_, I) => (d(), m(ne, null, [
      s(J).message ? (d(), m("p", Mh, w(s(J).repo ? `${s(J).repo}：` : "") + w(s(J).message), 1)) : D("", !0),
      o.value ? (d(), m("section", $h, [
        i("p", null, "备注草稿：" + w(s(J).repo) + "（仓库不在当前列表中，草稿仍保留）", 1),
        Y(Pi, {
          active: t.active
        }, null, 8, ["active"])
      ])) : D("", !0),
      s(_e).searchMessage ? (d(), m("div", Th, [
        i("span", Ih, w(s(_e).searchMessage), 1),
        i("button", {
          type: "button",
          class: "gh-tab",
          style: { padding: "2px 8px", "font-size": "11px", "margin-left": "8px" },
          onClick: I[0] || (I[0] = (h) => s(It).resetSearch())
        }, "清空搜索")
      ])) : D("", !0),
      C.value ? (d(), m("div", Lh, [...I[16] || (I[16] = [
        i("div", {
          class: "gh-spinner",
          "aria-hidden": "true"
        }, null, -1),
        i("span", { class: "gh-loading-label" }, "正在读取 GitHub 仓库列表中…", -1)
      ])])) : s(_e).emptyMessage ? (d(), m("p", Eh, w(s(_e).emptyMessage), 1)) : D("", !0),
      s(_e).cards.length ? (d(), m("div", {
        key: 5,
        class: V(["repos gh-grid", { "gh-batch-active": s(_e).batchMode }])
      }, [
        (d(!0), m(ne, null, me(s(_e).cards, (h) => (d(), m("article", {
          key: h.fullName,
          class: V(["repo gh-card", { selected: h.selected }]),
          "data-repo-name": h.fullName,
          draggable: "true",
          onClick: (O) => u(O, h),
          onContextmenu: (O) => p(O, h),
          onDragstart: (O) => B(O, h.fullName)
        }, [
          i("button", {
            class: "fo-card-more",
            type: "button",
            "aria-label": "更多操作",
            title: "更多操作",
            onClick: Z((O) => p(O, h), ["stop"])
          }, "⋮", 8, Bh),
          i("div", Oh, [
            i("label", {
              class: "gh-card-hole",
              title: "点击勾选此仓库",
              onClick: I[1] || (I[1] = Z(() => {
              }, ["stop"]))
            }, [
              i("input", {
                class: "gh-card-checkbox",
                type: "checkbox",
                checked: h.selected,
                onChange: (O) => s(It).setSelection(h.fullName, O.target.checked)
              }, null, 40, Ph),
              I[17] || (I[17] = i("span", { class: "gh-hole-inner" }, null, -1))
            ]),
            i("img", {
              class: "gh-owner-avatar",
              src: h.avatarUrl || "assets/github-star.svg",
              alt: "",
              loading: "lazy",
              referrerpolicy: "no-referrer",
              onError: I[2] || (I[2] = (O) => O.target.src = "assets/github-star.svg")
            }, null, 40, Rh),
            i("a", {
              href: h.url,
              target: "_blank",
              rel: "noreferrer",
              class: "name",
              title: h.fullName
            }, [
              i("span", Nh, w(h.owner) + "/", 1),
              Xe(w(h.name), 1)
            ], 8, Dh)
          ]),
          i("div", Fh, [
            i("div", Wh, [
              h.folders && h.folders.length ? (d(!0), m(ne, { key: 0 }, me(h.folders, (O) => (d(), m("span", {
                key: O,
                class: "gh-badge-folder",
                title: `本地分组：${O}（点击管理所属列表）`,
                onClick: Z((E) => l(h, E), ["stop"])
              }, " 📁 " + w(O), 9, Hh))), 128)) : (d(), m("span", {
                key: 1,
                class: "gh-badge-folder uncat",
                title: "未分类（点击加入 本地分组）",
                onClick: Z((O) => l(h, O), ["stop"])
              }, " ＋ 未分类 ", 8, jh)),
              s(J).repo === h.fullName ? (d(), te(Pi, {
                key: 2,
                active: t.active
              }, null, 8, ["active"])) : h.customRemark ? (d(), m("span", {
                key: 3,
                class: "gh-badge-remark",
                title: `备注：${h.customRemark}（点击就地修改）`,
                onClick: Z((O) => c(h), ["stop"])
              }, [
                I[18] || (I[18] = i("span", { class: "gh-badge-remark-icon" }, "💬", -1)),
                i("span", Vh, w(h.customRemark), 1)
              ], 8, zh)) : D("", !0)
            ]),
            h.descriptionKind === "analyzing" ? (d(), m("p", Kh, [...I[19] || (I[19] = [
              i("span", { class: "gh-ai-sparkle" }, "✨", -1),
              Xe(" 正在使用 AI 分析仓库并提炼中文介绍…", -1)
            ])])) : h.descriptionKind === "ai" ? (d(), m("p", Gh, [
              I[20] || (I[20] = i("span", { class: "gh-ai-tag-flag" }, "🤖", -1)),
              Xe(w(h.description), 1)
            ])) : h.descriptionKind === "plain" ? (d(), m("p", {
              key: 2,
              class: "desc",
              title: h.description
            }, w(h.description), 9, Uh)) : (d(), m("p", qh, "暂无描述"))
          ]),
          i("div", Yh, [
            i("span", Xh, "★ " + w(h.stars), 1),
            h.language ? (d(), m("span", Zh, w(h.language), 1)) : D("", !0),
            h.updated ? (d(), m("span", Jh, "更新 " + w(h.updated), 1)) : D("", !0)
          ])
        ], 42, Ah))), 128))
      ], 2)) : D("", !0),
      s(_e).totalPages > 1 ? (d(), m("div", Qh, [
        i("button", {
          class: "gh-page-btn",
          type: "button",
          disabled: s(_e).page <= 1,
          onClick: I[3] || (I[3] = (h) => s(It).changePage(s(_e).page - 1))
        }, "‹ 上一页", 8, em),
        i("span", tm, w(s(_e).page) + " / " + w(s(_e).totalPages) + " · 共 " + w(s(_e).totalItems) + " 个" + w(s(_e).serverPaged ? ` · 已加载 ${s(_e).loadedItems}` : ""), 1),
        i("button", {
          class: "gh-page-btn",
          type: "button",
          disabled: s(_e).page >= s(_e).totalPages,
          onClick: I[4] || (I[4] = (h) => s(It).changePage(s(_e).page + 1))
        }, "下一页 ›", 8, om)
      ])) : D("", !0),
      (d(), te(zt, { to: "body" }, [
        t.active && n.visible ? (d(), m("div", {
          key: 0,
          class: "fo-cover-context-menu gh-repo-context-menu",
          style: ee({ left: `${n.x}px`, top: `${n.y}px` }),
          onClick: I[14] || (I[14] = Z(() => {
          }, ["stop"])),
          onContextmenu: I[15] || (I[15] = Z(() => {
          }, ["prevent"]))
        }, [
          i("div", {
            class: V(["gh-menu-has-sub", { "is-active": r.value === "folder" }]),
            onMouseenter: I[6] || (I[6] = (h) => r.value = "folder")
          }, [
            I[21] || (I[21] = i("button", {
              class: "fo-cover-menu-item with-sub-arrow",
              type: "button"
            }, [
              i("span", null, "📁 所属 本地分组"),
              i("span", { class: "sub-arrow" }, "›")
            ], -1)),
            i("div", {
              class: V(["gh-sub-flyout", { "flyout-left": a.value }]),
              onClick: I[5] || (I[5] = Z(() => {
              }, ["stop"]))
            }, [
              i("button", {
                class: V(["fo-cover-menu-item", { primary: n.folders.length === 0 }]),
                type: "button",
                onClick: $
              }, w(n.folders.length === 0 ? "✓ " : "  ") + "＋ 设为未分类（清空列表） ", 3),
              (d(!0), m(ne, null, me(s(tt).cats, (h) => (d(), m("button", {
                key: h,
                class: V(["fo-cover-menu-item", { primary: n.folders.includes(h) }]),
                type: "button",
                onClick: (O) => S(h)
              }, w(n.folders.includes(h) ? "✓ " : "  ") + "📁 " + w(h), 11, nm))), 128))
            ], 2)
          ], 34),
          i("button", {
            class: "fo-cover-menu-item",
            type: "button",
            onMouseenter: I[7] || (I[7] = (h) => r.value = null),
            onClick: I[8] || (I[8] = (h) => c())
          }, " ✏️ 编辑备注… ", 32),
          i("button", {
            class: "fo-cover-menu-item",
            type: "button",
            onMouseenter: I[9] || (I[9] = (h) => r.value = null),
            onClick: k
          }, " 创建任务 ", 32),
          n.hasRemark ? (d(), m("button", {
            key: 0,
            class: "fo-cover-menu-item",
            type: "button",
            onMouseenter: I[10] || (I[10] = (h) => r.value = null),
            onClick: f
          }, " 🗑️ 清除备注 ", 32)) : D("", !0),
          i("button", {
            class: "fo-cover-menu-item",
            type: "button",
            onMouseenter: I[11] || (I[11] = (h) => r.value = null),
            onClick: v
          }, " 📋 复制仓库链接 ", 32),
          i("button", {
            class: "fo-cover-menu-item",
            type: "button",
            onMouseenter: I[12] || (I[12] = (h) => r.value = null),
            onClick: y
          }, " ↗ 在 GitHub 打开 ", 32),
          i("button", {
            class: "fo-cover-menu-item danger",
            type: "button",
            onMouseenter: I[13] || (I[13] = (h) => r.value = null),
            onClick: M
          }, " ⭐ 取消 Star ", 32)
        ], 36)) : D("", !0)
      ]))
    ], 64));
  }
}), sm = /* @__PURE__ */ Ae(im, [["__scopeId", "data-v-6bbb2e13"]]), rm = { class: "gh-batch-bar-left" }, am = { class: "gh-batch-count-tip" }, lm = { id: "gh-batch-selected-count" }, cm = {
  key: 0,
  "aria-label": "批量归属列表确认"
}, dm = ["disabled"], um = ["disabled"], pm = { class: "gh-batch-bar-right" }, hm = ["disabled"], mm = ["disabled"], fm = ["disabled"], gm = /* @__PURE__ */ ce({
  __name: "GitHubBatchBar",
  props: {
    active: { type: Boolean, default: !0 }
  },
  setup(e) {
    const t = e, o = jt(), n = H(null), r = W(() => {
      const p = [
        { value: "", label: "未分类（清空所选仓库的所有列表所属）", icon: "🌐" }
      ];
      return Sr.folders.filter((l) => l.kind === "custom").forEach((l) => {
        p.push({ value: l.title, label: l.title, icon: "📁" });
      }), p;
    });
    function a() {
      t.active && (o.value = tt.prepareBatchMove(), n.value = null);
    }
    async function u() {
      const p = o.value, l = n.value;
      if (!t.active || !p || l === null || qt.busy) return;
      await p.submit(l) && o.value === p && (o.value = void 0);
    }
    return Fe(() => t.active && Ot.active, (p) => {
      p || (o.value = void 0);
    }), (p, l) => (d(), m(ne, null, [
      i("div", rm, [
        i("button", {
          type: "button",
          class: "gh-batch-action-btn",
          id: "gh-batch-select-all-btn",
          onClick: l[0] || (l[0] = (b) => s(Bo).toggleSelectAll())
        }, w(s(Ot).allSelected ? "取消全选" : "全选"), 1),
        i("span", am, [
          l[5] || (l[5] = Xe("已选择 ", -1)),
          i("b", lm, w(s(Ot).selectedCount), 1),
          l[6] || (l[6] = Xe(" 项", -1))
        ])
      ]),
      o.value ? (d(), m("section", cm, [
        i("p", null, "仅操作打开选择器时的 " + w(o.value.names.length) + " 个仓库；后来勾选的仓库不加入。", 1),
        i("details", null, [
          l[7] || (l[7] = i("summary", null, "查看本次仓库清单", -1)),
          i("ul", null, [
            (d(!0), m(ne, null, me(o.value.names, (b) => (d(), m("li", { key: b }, w(b), 1))), 128))
          ])
        ]),
        Y(ms, {
          "model-value": n.value ?? "",
          options: r.value,
          disabled: s(qt).busy,
          placeholder: "请选择目标列表",
          size: "sm",
          style: { "max-width": "260px" },
          "onUpdate:modelValue": l[1] || (l[1] = (b) => n.value = String(b))
        }, null, 8, ["model-value", "options", "disabled"]),
        i("button", {
          type: "button",
          disabled: !t.active || s(qt).busy || n.value === null,
          onClick: u
        }, "确认加入列表", 8, dm),
        i("button", {
          type: "button",
          disabled: s(qt).busy,
          onClick: l[2] || (l[2] = (b) => o.value = void 0)
        }, "取消", 8, um)
      ])) : D("", !0),
      i("div", pm, [
        i("button", {
          type: "button",
          class: "gh-batch-action-btn",
          id: "gh-batch-move-btn",
          disabled: !t.active || s(qt).busy || s(Ot).selectedCount === 0,
          title: "固定当前选择，批量加入所选本地分组",
          onClick: a
        }, " 📁 归入本地分组 ", 8, hm),
        i("button", {
          type: "button",
          class: "gh-batch-action-btn",
          id: "gh-batch-ai-btn",
          disabled: s(Ot).selectedCount === 0,
          title: "批量使用 AI 生成中文介绍",
          onClick: l[3] || (l[3] = (b) => s(Bo).analyzeAi())
        }, " ✨ 批量 AI 分析 ", 8, mm),
        i("button", {
          type: "button",
          class: "gh-batch-action-btn danger",
          id: "gh-batch-unstar-btn",
          disabled: s(Ot).selectedCount === 0,
          title: "从 GitHub 批量取消 Star 收藏",
          onClick: l[4] || (l[4] = (b) => s(Bo).unstar())
        }, " 🗑 取消收藏 ", 8, fm)
      ])
    ], 64));
  }
}), vm = oe(() => import("./GitHubWorkspaceCard-CaD-Vac1.js")), wm = oe(() => import("./TabManagerPanel-DJlsvYyg.js")), ym = oe(() => import("./BookmarkNoteMenu-BfnTWNHF.js")), bm = oe(() => import("./BookmarkPanel-BeuFCie6.js")), km = oe(() => import("./SettingsDialog-BH_8nbf1.js")), xm = oe(() => import("./SettingsView-DVBYfADC.js").then((e) => e.S)), _m = oe(() => Promise.resolve().then(() => Mc)), Cm = oe(() => import("./BiliTheaterDialog-gIGhPEcg.js")), Sm = oe(() => import("./BiliMiniPlayer-ajf83orh.js")), Mm = oe(() => import("./BiliMessagePanel-65unk8ES.js")), $m = oe(() => import("./BilibiliWorkspace-B5gP6SO5.js")), Tm = oe(() => import("./AihotFeed-BT9Imx6i.js")), Im = oe(() => import("./GitHubTrending-D95oeKBt.js")), Lm = oe(() => import("./AihotViewer-OrfbhTAZ.js")), Em = oe(() => import("./NavWheelOverlay-BzLXfkia.js")), Am = oe(() => import("./StandaloneHost-_q0oNxeW.js"));
function re(e, t, o, n) {
  t.spaOwned && document.getElementById("vue-spa-root") || t.id !== "github-workspace" && t.id.startsWith("github-") && document.getElementById("vue-github-workspace-root") || e.register({
    id: t.id,
    title: t.title,
    order: t.order,
    eager: !0,
    roots: [t.root],
    capabilities: t.capabilities,
    mount: ({ getRoot: r }) => {
      const a = r(t.root);
      if (!a) return;
      if (document.getElementById("vue-spa-root") && t.id !== "spa-app")
        return n?.setMounted?.(!0), () => {
          n?.setMounted?.(!1);
        };
      const u = a.innerHTML, p = Hn(o);
      p.config.errorHandler = (l, b, S) => {
        console.error(`LogicWeaver Vue feature failed: ${t.id} (${S})`, l), a.dataset.vueError = "1";
      };
      try {
        p.mount(a), n?.setMounted?.(!0);
      } catch (l) {
        throw n?.setMounted?.(!1), a.innerHTML = u, l;
      }
      return () => {
        n?.setMounted?.(!1), p.unmount();
      };
    }
  });
}
function Bm(e) {
  e.register({
    id: "intro",
    title: "启动动画",
    order: 10,
    eager: !0,
    roots: ["endfield-loader"],
    capabilities: ["ui:intro", "boot:progress"],
    mount: () => {
      const t = document.getElementById("endfield-loader");
      if (!yt.enabled) {
        t?.remove(), document.body.classList.remove("is-starting");
        return;
      }
      if (!t) return;
      const o = Hn(mh);
      let n = !1;
      const r = () => {
        e.stop("intro");
      };
      window.addEventListener("logicweaver:intro-complete", r, { once: !0 }), o.mount(t);
      const a = window.setTimeout(() => {
        yt.finish("基础界面已就绪，在线服务继续后台加载", !0), window.setTimeout(() => {
          n || (r(), t?.remove(), document.body.classList.remove("is-starting"));
        }, 600);
      }, 8e3);
      return () => {
        n || (n = !0, clearTimeout(a), window.removeEventListener("logicweaver:intro-complete", r), o.unmount(), t.remove(), document.body.classList.remove("is-starting"));
      };
    }
  }), re(e, { id: "spa-app", title: "纯血 SPA 单根调度器", order: 15, root: "vue-spa-root", capabilities: ["ui:spa-root", "workspace:keepalive"] }, sh), document.getElementById("vue-spa-root") || re(e, { id: "bili-companions", title: "b站伴随窗口", order: 19, root: "vue-bili-companions-root", capabilities: ["ui:dock-companion"] }, Am), re(e, { id: "notifications", title: "通知中心", order: 20, root: "vue-notification-root", capabilities: ["ui:toast", "notification:dedupe"] }, ys), re(e, { id: "profile-menu", title: "头像右键菜单", order: 21, root: "bili-profile-menu", capabilities: ["ui:profile-menu", "profile:actions"] }, fh, uo), re(e, { id: "mac-dock", title: "底部快捷应用 Dock 栏", order: 23, root: "mac-dock", capabilities: ["ui:mac-dock", "dock:navigate"] }, ws, vt), re(e, { id: "hero-clock", title: "首屏中央时钟", order: 26, root: "hero-clock", capabilities: ["ui:hero-clock", "clock:read"] }, ls), re(e, { id: "search-box", title: "首屏搜索框", order: 27, root: "search", capabilities: ["ui:search-box", "search:actions"] }, Di), re(e, { id: "home-music", title: "首屏音乐播放器", order: 28, root: "task-thread-home", capabilities: ["ui:home-music", "music:playback"] }, cs, rt), re(e, { id: "launcher-groups", title: "首页书签看板", order: 29, root: "launcher-groups", capabilities: ["ui:launcher-groups", "launcher:navigate"] }, vs), re(e, { id: "weather-widget", title: "首屏天气小部件", order: 39, root: "weather-body", capabilities: ["ui:weather-widget", "weather:read"] }, rs), re(e, { id: "github-workspace", title: "GitHub 独立页 Vue 工作台", order: 49, root: "vue-github-workspace-root", capabilities: ["ui:github-workspace"] }, vm), re(e, { id: "github-status", title: "GitHub 同步状态", order: 50, root: "vue-github-status-root", capabilities: ["ui:github-status", "github:sync-read"] }, bh, Mr), re(e, { id: "github-folders", title: "GitHub 文件夹导航", order: 55, root: "gh-folder-list", capabilities: ["ui:github-folders", "github:categorize-drop"] }, mr, $r), re(e, { id: "github-hero", title: "GitHub 分类摘要", order: 56, root: "gh-hero", capabilities: ["ui:github-summary", "github:actions"] }, fr, Tr), re(e, { id: "github-repositories", title: "GitHub 仓库列表", order: 57, root: "vue-github-repositories-root", capabilities: ["ui:github-repositories", "github:repository-actions", "github:paging"] }, sm, It), re(e, { id: "github-batch-bar", title: "GitHub Star 批量操作工具栏", order: 58, root: "gh-batch-bar", capabilities: ["ui:github-batch-bar", "github:batch-actions"] }, gm, Bo), re(e, { id: "tab-manager", spaOwned: !0, title: "独立标签页管理", order: 71, root: "vue-tab-manager-root", capabilities: ["ui:tab-manager", "tabs:explicit"] }, wm, Xi), re(e, { id: "bookmark-menu", title: "书签上下文操作与备注菜单", order: 72, root: "vue-bookmark-menu-root", capabilities: ["ui:bookmark-menu", "bookmark:edit"] }, ym, Fn), re(e, { id: "bookmark-panel", title: "浏览器书签侧边滑动视窗", order: 77, root: "vue-bookmark-panel-root", capabilities: ["ui:bookmark-panel", "bookmarks:panel"] }, bm, Nn), re(e, { id: "settings-page", title: "独立设置页 Vue 工作台", order: 79, root: "vue-options-root", capabilities: ["ui:settings-page"] }, xm), re(e, { id: "settings-dialog", title: "全局设置中心视窗", order: 80, root: "vue-settings-dialog-root", capabilities: ["ui:settings-dialog", "settings:manage"] }, km, xt), re(e, { id: "clock-settings-menu", spaOwned: !0, title: "中央时钟偏好配置菜单", order: 82, root: "vue-clock-settings-root", capabilities: ["ui:clock-settings", "clock:preference-edit"] }, _m, he), re(e, { id: "bili-theater-dialog", title: "Bilibili 沉浸剧场与评论区弹窗", order: 85, root: "vue-bili-theater-root", capabilities: ["ui:bili-theater", "bili:playback"] }, Cm, Vn), re(e, { id: "bili-mini-player", title: "Bilibili 悬浮迷你播放器", order: 85, root: "vue-bili-mini-player-root", capabilities: ["ui:bili-mini-player", "bili:playback"] }, Sm), re(e, { id: "aihot-viewer", spaOwned: !0, title: "AI HOT 资讯文章阅读器", order: 88, root: "vue-aihot-viewer-root", capabilities: ["ui:aihot-viewer", "viewer:aihot"] }, Lm, Vi), re(e, { id: "nav-wheel", title: "辐射状快捷动作轮盘与悬浮球", order: 95, root: "vue-nav-wheel-root", capabilities: ["ui:nav-wheel", "nav:radial-menu"] }, Em, Me), re(e, { id: "bili-message-panel", spaOwned: !0, title: "Bilibili 消息与互动通知中心", order: 102, root: "vue-bili-message-panel-root", capabilities: ["ui:bili-message-panel", "bili:messages"] }, Mm, Rt), re(e, { id: "bili-favorites", spaOwned: !0, title: "b站插件 Vue 外壳", order: 110, root: "vue-bili-favorites-root", capabilities: ["ui:bili-favorites-shell", "bilibili:favorites"] }, $m, ji), re(e, { id: "aihot-feed", spaOwned: !0, title: "AI HOT 资讯流全功能聚合看板", order: 112, root: "vue-aihot-root", capabilities: ["ui:aihot-feed", "aihot:aggregate"] }, Tm, zi), re(e, { id: "github-trending", spaOwned: !0, title: "GitHub 趋势榜与热门流", order: 114, root: "vue-github-trending-root", capabilities: ["ui:github-trending", "github:trending"] }, Im, gr);
}
Ps();
Rs();
const Zn = Ar(Kn);
ra();
aa(Kn);
Bm(Zn);
(async () => {
  document.getElementById("vue-bili-favorites-root") && !document.getElementById("vue-spa-root") && await import("./bilibili-channel.service-Dou6rYou.js"), await Rr(), await Zn.startEager(), yt.notifyBootReady(), setTimeout(() => {
    Ri.loadBookmarks();
  }, 60);
})().catch((e) => console.error("[LogicWeaver] 页面启动失败", e));
window.addEventListener("pagehide", () => {
  Zn.stopAll();
}, { once: !0 });
export {
  pf as A,
  Mt as B,
  ms as C,
  fs as D,
  uf as E,
  yd as F,
  ds as G,
  vd as H,
  bd as I,
  kd as J,
  At as K,
  fh as L,
  to as M,
  An as N,
  hn as O,
  No as P,
  ke as Q,
  hf as R,
  Ei as S,
  De as T,
  is as U,
  Kn as V,
  st as W,
  qr as X,
  mh as _,
  Xi as a,
  q as b,
  dt as c,
  Me as d,
  hp as e,
  Ep as f,
  je as g,
  Jt as h,
  z as i,
  G as j,
  K as k,
  he as l,
  et as m,
  gs as n,
  ro as o,
  de as p,
  ou as q,
  pd as r,
  xt as s,
  Ro as t,
  Yn as u,
  ao as v,
  mf as w,
  wd as x,
  gd as y,
  hd as z
};
