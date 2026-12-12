import "./interaction-DhEVBJ54.js";
function w(l, o) {
  const e = { ...o };
  return e.x = l.x + l.width * o.x, e.y = l.y + l.height * o.y, e;
}
const g = [
  { x: 0.5, y: 0 },
  { x: 1, y: 0.5 },
  { x: 0.5, y: 1 },
  { x: 0, y: 0.5 }
];
function S(l) {
  return (o) => l.map((e, i) => ({
    ...w(o, e),
    id: `${i}`
  }));
}
const a = S(g), d = S([
  { x: 0.25, y: 0 },
  { x: 0.25, y: 1 },
  { x: 0, y: 0.5 }
]), u = S([
  { x: 0.5, y: 0 },
  { x: 13 / 14, y: 0.5 },
  { x: 0.5, y: 1 },
  { x: 1 / 14, y: 0.5 }
]), m = S([
  { x: 0.5, y: 0 },
  { x: 1, y: 0.5 },
  { x: 0.5, y: 6 / 7 },
  { x: 0, y: 0.5 }
]), P = S([
  { x: 0.5, y: 0.125 },
  { x: 1, y: 0.5 },
  { x: 0.5, y: 1 },
  { x: 0, y: 0.5 }
]), b = S([
  { x: 0.5, y: 0 },
  { x: 0.5, y: 1 }
]);
function v(l, o) {
  const { x: e, y: i, width: s, ey: f } = o, y = s / 4;
  if (l.beginPath(), l.moveTo(e + y, i), l.lineTo(e, i), l.lineTo(e, f), l.lineTo(e + y, f), l.stroke(), o.fillStyles && o.fillStyles.length > 0)
    for (const n of o.fillStyles)
      l.fillStyle = n, l.fill();
}
function k(l, o) {
  const { x: e, y: i, width: s, ex: f, ey: y } = o, n = o.offsetX;
  let t = s / 7;
  if (n > 1 ? t = n : n > 0 && (t = s * n), l.beginPath(), l.moveTo(e + t, i), l.lineTo(f, i), l.lineTo(e + s - t, y), l.lineTo(e, y), l.closePath(), l.stroke(), o.fillStyles && o.fillStyles.length > 0)
    for (const r of o.fillStyles)
      l.fillStyle = r, l.fill();
}
function C(l, o) {
  const { x: e, y: i, height: s, ex: f, ey: y } = o, n = s / 7, t = i + n / 2, r = y - n / 2;
  if (l.beginPath(), l.moveTo(e, t), l.bezierCurveTo(e, i, f, i, f, t), l.lineTo(f, r), l.bezierCurveTo(f, y, e, y, e, r), l.closePath(), l.moveTo(e, r), l.bezierCurveTo(e, r - n / 2, f, r - n / 2, f, r), o.fillStyles && o.fillStyles.length > 0)
    for (const h of o.fillStyles)
      l.fillStyle = h, l.fill();
  l.stroke();
}
function M(l, o) {
  const { x: e, y: i, width: s, height: f, ex: y, ey: n } = o, t = s / 8;
  if (l.beginPath(), l.moveTo(e + t, i), l.lineTo(y - t, i), l.bezierCurveTo(y + t / 3, i, y + t / 3, n, y - t, n), l.lineTo(e + t, n), l.lineTo(e, i + f / 2), l.closePath(), l.stroke(), o.fillStyles && o.fillStyles.length > 0)
    for (const r of o.fillStyles)
      l.fillStyle = r, l.fill();
}
function F(l, o) {
  const { x: e, y: i, width: s, height: f, ex: y } = o, n = (e + y) / 2, t = i + f * 6 / 7, r = f / 6;
  if (l.beginPath(), l.moveTo(e, i), l.lineTo(y, i), l.lineTo(y, t), l.bezierCurveTo(y - 20, t - r, n + s / 5, t - r, n, t), l.bezierCurveTo(n - s / 5, t + r, e, t + r, e, t), l.closePath(), l.stroke(), o.fillStyles && o.fillStyles.length > 0)
    for (const h of o.fillStyles)
      l.fillStyle = h, l.fill();
}
function A(l, o) {
  const { x: e, y: i, width: s, ex: f, ey: y } = o, n = s / 10;
  if (l.beginPath(), l.moveTo(e + n * 2, i), l.bezierCurveTo(e - n * 2 / 3, i, e - n * 2 / 3, y, e + n * 2, y), l.lineTo(f, y), l.bezierCurveTo(f - n, y, f - n, i, f, i), l.closePath(), l.stroke(), o.fillStyles && o.fillStyles.length > 0)
    for (const t of o.fillStyles)
      l.fillStyle = t, l.fill();
}
function D(l, o) {
  const { x: e, y: i, width: s, height: f } = o;
  if (l.beginPath(), l.ellipse(e + s / 2, i + f / 2, s / 2, f / 2, 0, 0, Math.PI * 2), l.closePath(), l.stroke(), l.beginPath(), l.fillStyle = l.strokeStyle, l.ellipse(e + s / 2, i + f / 2, s / 4, f / 4, 0, 0, Math.PI * 2), l.closePath(), l.fill(), o.fillStyles && o.fillStyles.length > 0)
    for (const y of o.fillStyles)
      l.fillStyle = y, l.fill();
}
function H(l, o) {
  if (l.beginPath(), l.rect(o.x, o.y, o.width, o.height), l.closePath(), l.stroke(), o.fillStyles?.length)
    for (const e of o.fillStyles)
      l.fillStyle = e, l.fill();
}
function T(l, o) {
  if (l.beginPath(), l.rect(o.x, o.y, o.width, o.height), l.closePath(), o.fillStyles?.length)
    for (const e of o.fillStyles)
      l.fillStyle = e, l.fill();
  else
    l.fillStyle = o.background || o.color || "#555", l.fill();
  o.lineWidth !== 0 && l.stroke();
}
function X(l, o) {
  const { x: e, y: i, height: s, width: f, ex: y, ey: n } = o;
  l.beginPath(), l.moveTo(e, i), l.lineTo(y, i), l.lineTo(y, n), l.lineTo(e, n), l.closePath();
  const t = s / 7, r = f / 7;
  if (l.moveTo(e, i + t), l.lineTo(y, i + t), l.moveTo(e + r, i), l.lineTo(e + r, n), l.stroke(), o.fillStyles && o.fillStyles.length > 0)
    for (const h of o.fillStyles)
      l.fillStyle = h, l.fill();
}
function z(l, o) {
  const { x: e, y: i, width: s, height: f, ex: y } = o;
  let n = o.borderRadius || 0;
  n > 0 && n < 1 && (n *= Math.min(s, f)), n = Math.min(n, s / 2, f / 2), l.beginPath(), l.moveTo(e + n, i), l.arcTo(e + s, i, e + s, i + f, n), l.arcTo(e + s, i + f, e, i + f, n), l.arcTo(e, i + f, e, i, n), l.arcTo(e, i, e + s, i, n);
  const t = 0.2 * f;
  l.moveTo(e, i + t), l.lineTo(y, i + t);
  const r = i + t + (f - t) / 2;
  if (l.moveTo(e, r), l.lineTo(y, r), l.closePath(), o.fillStyles && o.fillStyles.length > 0)
    for (const h of o.fillStyles)
      l.fillStyle = h, l.fill();
  l.stroke();
}
function Y(l, o) {
  const e = o.headHeight ?? 50, { x: i, y: s, width: f, height: y, ey: n } = o;
  let t = o.borderRadius || 0;
  if (t < 1 && (t *= Math.min(f, y)), t = Math.min(t, f / 2, y / 2), l.beginPath(), l.moveTo(i + t, s), l.arcTo(i + f, s, i + f, s + e, t), l.arcTo(i + f, s + e, i, s + e, t), l.arcTo(i, s + e, i, s, t), l.arcTo(i, s, i + f, s, t), l.closePath(), l.stroke(), o.fillStyles && o.fillStyles.length > 0)
    for (const h of o.fillStyles)
      l.fillStyle = h, l.fill();
  const r = i + f / 2;
  l.save(), l.beginPath(), l.setLineDash([7, 7]), l.moveTo(r, s + e + 1), l.lineTo(r, n), l.stroke(), l.restore();
}
function I(l, o) {
  const { x: e, y: i, height: s, ex: f, ey: y } = o, n = s / 4;
  if (l.beginPath(), l.moveTo(e, i + n), l.lineTo(f, i), l.lineTo(f, y), l.lineTo(e, y), l.closePath(), l.stroke(), o.fillStyles && o.fillStyles.length > 0)
    for (const t of o.fillStyles)
      l.fillStyle = t, l.fill();
}
function R(l, o) {
  const { x: e, y: i, ex: s, ey: f } = o;
  if (l.beginPath(), l.moveTo(e, i), l.lineTo(s, i), l.moveTo(e, f), l.lineTo(s, f), l.stroke(), o.fillStyles && o.fillStyles.length > 0)
    for (const y of o.fillStyles)
      l.fillStyle = y, l.fill();
}
function L(l, o) {
  console.log("flowQueue", o);
  const { x: e, y: i, width: s, height: f, ex: y, ey: n } = o;
  if (l.beginPath(), l.ellipse(e + s / 2, i + f / 2, s / 2, f / 2, 0, 0, Math.PI * 2), l.moveTo(e + s / 2, n), l.lineTo(y, n), l.closePath(), l.stroke(), o.fillStyles && o.fillStyles.length > 0)
    for (const t of o.fillStyles)
      l.fillStyle = t, l.fill();
}
function Q(l, o) {
  const { x: e, y: i, width: s, height: f, ex: y } = o;
  let n = o.borderRadius || 0;
  n > 0 && n < 1 && (n *= Math.min(s, f)), n = Math.min(n, s / 2, f / 2), l.beginPath(), l.moveTo(e + n, i), l.arcTo(e + s, i, e + s, i + f, n), l.lineTo(e + s, i + f - n), l.arcTo(e + s, i + f, e, i + f, n), l.arcTo(e, i + f, e, i, n), l.arcTo(e, i, e + s, i, n);
  const t = 0.2 * f;
  if (l.moveTo(e, i + t), l.lineTo(y, i + t), l.closePath(), o.fillStyles && o.fillStyles.length > 0)
    for (const r of o.fillStyles)
      l.fillStyle = r, l.fill();
  l.stroke();
}
function V(l, o) {
  const { x: e, y: i, width: s, ex: f, ey: y } = o, n = s / 7;
  if (l.beginPath(), l.moveTo(e, i), l.lineTo(f, i), l.lineTo(f, y), l.lineTo(e, y), l.closePath(), l.moveTo(e + n, i), l.lineTo(e + n, y), l.moveTo(f - n, i), l.lineTo(f - n, y), o.fillStyles && o.fillStyles.length > 0)
    for (const t of o.fillStyles)
      l.fillStyle = t, l.fill();
  l.stroke();
}
function E(l, o) {
  const { x: e, y: i, width: s, height: f, ey: y } = o, n = o.lineLeft || 0.08;
  let t = o.borderRadius || 0;
  if (t > 0 && t < 1 && (t *= Math.min(s, f)), t = Math.min(t, s / 2, f / 2), l.beginPath(), l.moveTo(e + t, i), l.arcTo(e + s, i, e + s, i + f, t), l.arcTo(e + s, i + f, e, i + f, t), l.arcTo(e, i + f, e, i, t), l.arcTo(e, i, e + s, i, t), l.closePath(), l.moveTo(e + n * s, i), l.lineTo(e + n * s, y), o.fillStyles && o.fillStyles.length > 0)
    for (const r of o.fillStyles)
      l.fillStyle = r, l.fill();
  l.stroke();
}
function q(l, o) {
  const { x: e, y: i, width: s, height: f, ex: y } = o, n = o.lineTop || 0.08;
  let t = o.borderRadius || 0;
  if (t > 0 && t < 1 && (t *= Math.min(s, f)), t = Math.min(t, s / 2, f / 2), l.beginPath(), l.moveTo(e + t, i), l.arcTo(e + s, i, e + s, i + f, t), l.arcTo(e + s, i + f, e, i + f, t), l.arcTo(e, i + f, e, i, t), l.arcTo(e, i, e + s, i, t), l.closePath(), l.moveTo(e, i + n * f), l.lineTo(y, i + n * f), o.fillStyles && o.fillStyles.length > 0)
    for (const r of o.fillStyles)
      l.fillStyle = r, l.fill();
  l.stroke();
}
const O = [
  { type: "flowComment", draw: v, defaultAnchorFn: d },
  { type: "flowData", draw: k, defaultAnchorFn: u },
  { type: "flowDisplay", draw: M, defaultAnchorFn: a },
  { type: "flowDb", draw: C, defaultAnchorFn: a },
  { type: "flowDocument", draw: F, defaultAnchorFn: m },
  { type: "flowExternStorage", draw: A, defaultAnchorFn: a },
  { type: "flowInternalStorage", draw: X, defaultAnchorFn: a },
  { type: "flowManually", draw: I, defaultAnchorFn: P },
  { type: "flowParallel", draw: R, defaultAnchorFn: b },
  { type: "flowQueue", draw: L, defaultAnchorFn: a },
  { type: "flowSubprocess", draw: V, defaultAnchorFn: a },
  { type: "swimlaneH", draw: E, defaultAnchorFn: a },
  { type: "swimlaneV", draw: q, defaultAnchorFn: a },
  { type: "activityFinal", draw: D, defaultAnchorFn: a },
  { type: "forkV", draw: T, defaultAnchorFn: a },
  { type: "forkH", draw: T, defaultAnchorFn: a },
  { type: "lifeline", draw: Y, defaultAnchorFn: a },
  { type: "sequenceFocus", draw: H, defaultAnchorFn: a },
  { type: "interfaceClass", draw: z, defaultAnchorFn: a },
  { type: "simpleClass", draw: Q, defaultAnchorFn: a }
];
export {
  O as penDefines
};
