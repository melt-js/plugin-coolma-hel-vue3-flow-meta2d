var C;
(function(n) {
  n[n.Mirror = 0] = "Mirror", n[n.Smooth = 1] = "Smooth", n[n.Free = 2] = "Free";
})(C || (C = {}));
var l;
(function(n) {
  n[n.Both = 0] = "Both", n[n.In = 1] = "In", n[n.Out = 2] = "Out", n[n.None = 3] = "None";
})(l || (l = {}));
var b;
(function(n) {
  n[n.None = -1] = "None", n[n.Up = 0] = "Up", n[n.Right = 1] = "Right", n[n.Bottom = 2] = "Bottom", n[n.Left = 3] = "Left";
})(b || (b = {}));
function c(n) {
  const f = parseInt, R = Math.round;
  let u = n.length, a = {};
  if (u > 9) {
    const [m, P, h, t] = n = n.split(",");
    if (u = n.length, u < 3 || u > 4)
      return null;
    a.r = f(m[3] == "a" ? m.slice(5) : m.slice(4)), a.g = f(P), a.b = f(h), a.a = t ? parseFloat(t) : -1;
  } else {
    if (u == 8 || u == 6 || u < 4)
      return null;
    u < 6 && (n = "#" + n[1] + n[1] + n[2] + n[2] + n[3] + n[3] + (u > 4 ? n[4] + n[4] : "")), n = f(n.slice(1), 16), u == 9 || u == 5 ? (a.r = n >> 24 & 255, a.g = n >> 16 & 255, a.b = n >> 8 & 255, a.a = R((n & 255) / 0.255) / 1e3) : (a.r = n >> 16, a.g = n >> 8 & 255, a.b = n & 255, a.a = -1);
  }
  return a;
}
function A(n, f, R, u) {
  let a, m, P, h, t, D, d, S = Math.round, L = typeof R == "string";
  return typeof n != "number" || n < -1 || n > 1 || typeof f != "string" || f[0] != "r" && f[0] != "#" || R && !L || (d = f.length > 9, d = L ? R.length > 9 ? !0 : R == "c" ? !d : !1 : d, t = c(f), h = n < 0, D = R && R != "c" ? c(R) : h ? { r: 0, g: 0, b: 0, a: -1 } : { r: 255, g: 255, b: 255, a: -1 }, n = h ? n * -1 : n, h = 1 - n, !t || !D) ? null : (u ? (a = S(h * t.r + n * D.r), m = S(h * t.g + n * D.g), P = S(h * t.b + n * D.b)) : (a = S((h * t.r ** 2 + n * D.r ** 2) ** 0.5), m = S((h * t.g ** 2 + n * D.g ** 2) ** 0.5), P = S((h * t.b ** 2 + n * D.b ** 2) ** 0.5)), L = t.a, D = D.a, t = L >= 0 || D >= 0, L = t ? L < 0 ? D : D < 0 ? L : L * h + D * n : 0, d ? "rgb" + (t ? "a(" : "(") + a + "," + m + "," + P + (t ? "," + S(L * 1e3) / 1e3 : "") + ")" : "#" + (4294967296 + a * 16777216 + m * 65536 + P * 256 + (t ? S(L * 255) : 0)).toString(16).slice(1, t ? void 0 : -2));
}
globalThis.pSBC = A;
var B;
(function(n) {
  n[n.Node = 0] = "Node", n[n.Line = 1] = "Line", n[n.HtmlElement = 2] = "HtmlElement";
})(B || (B = {}));
var v;
(function(n) {
  n[n.None = 0] = "None", n[n.Style = 1] = "Style", n[n.Event = 2] = "Event";
})(v || (v = {}));
var U;
(function(n) {
  n[n.Both = 0] = "Both", n[n.In = 1] = "In", n[n.Out = 2] = "Out";
})(U || (U = {}));
var z;
(function(n) {
  n[n.None = 0] = "None", n[n.Active = 1] = "Active", n[n.Rect = 2] = "Rect", n[n.Index = 4] = "Index", n[n.Lock = 8] = "Lock";
})(z || (z = {}));
var F;
(function(n) {
  n[n.Center = 0] = "Center", n[n.Left = 8] = "Left", n[n.Right = 4] = "Right", n[n.Top = 2] = "Top", n[n.Bottom = 1] = "Bottom", n[n.TopLeft = 10] = "TopLeft", n[n.BottomLeft = 9] = "BottomLeft", n[n.TopRight = 6] = "TopRight", n[n.BottomRight = 5] = "BottomRight";
})(F || (F = {}));
var G;
(function(n) {
  n[n.Linear = 1] = "Linear", n[n.Radial = 2] = "Radial";
})(G || (G = {}));
var O;
(function(n) {
  n[n.Color = 0] = "Color", n[n.LinearGradient = 1] = "LinearGradient", n[n.RadialGradient = 2] = "RadialGradient";
})(O || (O = {}));
var V;
(function(n) {
  n[n.Color = 0] = "Color", n[n.LinearGradient = 1] = "LinearGradient", n[n.RadialGradient = 2] = "RadialGradient", n[n.Image = 3] = "Image";
})(V || (V = {}));
var J;
(function(n) {
  n[n.Default = 0] = "Default", n[n.Beads = 1] = "Beads", n[n.Dot = 2] = "Dot", n[n.Arrow = 3] = "Arrow", n[n.WaterDrop = 4] = "WaterDrop", n[n.Image = 5] = "Image", n[n.Icon = 6] = "Icon", n[n.Pen = 7] = "Pen", n[n.Element = 8] = "Element";
})(J || (J = {}));
var j;
(function(n) {
  n[n.None = 0] = "None", n[n.Text = 1] = "Text", n[n.Number = 2] = "Number", n[n.Custom = 3] = "Custom";
})(j || (j = {}));
var q;
(function(n) {
  n[n.Left = 1] = "Left", n[n.Center = 2] = "Center", n[n.Right = 3] = "Right";
})(q || (q = {}));
var K;
(function(n) {
  n[n.Top = 1] = "Top", n[n.Middle = 2] = "Middle", n[n.Bottom = 3] = "Bottom";
})(K || (K = {}));
var Q;
(function(n) {
  n[n.Normal = 0] = "Normal", n[n.Line = 1] = "Line", n[n.Nowrap = 2] = "Nowrap";
})(Q || (Q = {}));
var X;
(function(n) {
  n[n.None = 0] = "None", n[n.Underline = 1] = "Underline", n[n.LineThrough = 2] = "LineThrough";
})(X || (X = {}));
var Y;
(function(n) {
  n[n.Link = 0] = "Link", n[n.SetProps = 1] = "SetProps", n[n.StartAnimate = 2] = "StartAnimate", n[n.PauseAnimate = 3] = "PauseAnimate", n[n.StopAnimate = 4] = "StopAnimate", n[n.JS = 5] = "JS", n[n.GlobalFn = 6] = "GlobalFn", n[n.Emit = 7] = "Emit", n[n.StartVideo = 8] = "StartVideo", n[n.PauseVideo = 9] = "PauseVideo", n[n.StopVideo = 10] = "StopVideo", n[n.SendPropData = 11] = "SendPropData", n[n.SendVarData = 12] = "SendVarData", n[n.Navigator = 13] = "Navigator", n[n.Dialog = 14] = "Dialog", n[n.SendData = 15] = "SendData", n[n.PostMessage = 16] = "PostMessage", n[n.PostMessageToParent = 17] = "PostMessageToParent";
})(Y || (Y = {}));
var Z;
(function(n) {
  n[n.None = 0] = "None", n[n.Size = 1] = "Size", n[n.Rotate = 2] = "Rotate", n[n.Both = 3] = "Both";
})(Z || (Z = {}));
var _;
(function(n) {
  n[n.Init = 0] = "Init", n[n.Resize = 1] = "Resize", n[n.Option = 2] = "Option", n[n.RegisterPen = 3] = "RegisterPen", n[n.Data = 4] = "Data", n[n.UpdateView = 5] = "UpdateView", n[n.DragOver = 6] = "DragOver", n[n.Patch = 7] = "Patch", n[n.Pick = 8] = "Pick", n[n.PickAnchor = 9] = "PickAnchor", n[n.PickSize = 10] = "PickSize", n[n.PickRotate = 11] = "PickRotate", n[n.PickLinePosition = 12] = "PickLinePosition", n[n.Hover = 13] = "Hover", n[n.Active = 14] = "Active", n[n.ActiveAnchor = 15] = "ActiveAnchor", n[n.TranslateScale = 16] = "TranslateScale", n[n.SelectPens = 17] = "SelectPens", n[n.DragPens = 18] = "DragPens", n[n.DrawingLine = 19] = "DrawingLine", n[n.DragLineFrom = 20] = "DragLineFrom", n[n.DragLineTo = 21] = "DragLineTo", n[n.DragLineAnchor = 22] = "DragLineAnchor", n[n.DragLineAnchorCp1 = 23] = "DragLineAnchorCp1", n[n.DragLineAnchorCp2 = 24] = "DragLineAnchorCp2", n[n.DrawingPencil = 25] = "DrawingPencil", n[n.FetchImage = 26] = "FetchImage", n[n.ImageFetched = 27] = "ImageFetched", n[n.GifFetched = 28] = "GifFetched", n[n.IconFetch = 29] = "IconFetch", n[n.CalcPenBoundary = 30] = "CalcPenBoundary", n[n.TextOutside = 31] = "TextOutside", n[n.TextAutoSize = 32] = "TextAutoSize", n[n.TextInputting = 33] = "TextInputting", n[n.AddPath = 34] = "AddPath", n[n.RenderGuidelines = 35] = "RenderGuidelines", n[n.RegisterConnection = 36] = "RegisterConnection", n[n.SetConnections = 37] = "SetConnections", n[n.AddOrUpdateConnect = 38] = "AddOrUpdateConnect", n[n.StartConnect = 39] = "StartConnect", n[n.StopConnect = 40] = "StopConnect", n[n.SendData = 41] = "SendData", n[n.AddOrUpdateDataPoint = 42] = "AddOrUpdateDataPoint", n[n.DeleteDataPoints = 43] = "DeleteDataPoints", n[n.MessageCallback = 44] = "MessageCallback", n[n.StartAnimate = 45] = "StartAnimate", n[n.PauseAnimate = 46] = "PauseAnimate", n[n.StopAnimate = 47] = "StopAnimate", n[n.RenderAnimation = 48] = "RenderAnimation", n[n.UpdateAnimationElement = 49] = "UpdateAnimationElement", n[n.UpdateAnimateState = 50] = "UpdateAnimateState", n[n.NextAnimation = 51] = "NextAnimation", n[n.Magnifier = 52] = "Magnifier", n[n.ToPng = 53] = "ToPng", n[n.Esc = 54] = "Esc", n[n.Destory = 55] = "Destory", n[n.FontLoad = 56] = "FontLoad", n[n.JoinRoom = 57] = "JoinRoom", n[n.Collaborate = 58] = "Collaborate", n[n.PerfProbe = 59] = "PerfProbe", n[n.PerfReport = 60] = "PerfReport", n[n.ViewRendered = 61] = "ViewRendered", n[n.SwitchDrawingLineType = 62] = "SwitchDrawingLineType", n[n.PatchRendered = 63] = "PatchRendered", n[n.DataChunk = 64] = "DataChunk", n[n.DataChunkDone = 65] = "DataChunkDone", n[n.AnimRendered = 66] = "AnimRendered";
})(_ || (_ = {}));
var $;
(function(n) {
  n[n.Run = 0] = "Run", n[n.Edit = 1] = "Edit";
})($ || ($ = {}));
var i;
(function(n) {
  n[n.None = 0] = "None", n[n.DrawingLineReady = 1] = "DrawingLineReady", n[n.DrawingLine = 2] = "DrawingLine", n[n.DrawingLineDragFrom = 3] = "DrawingLineDragFrom", n[n.DrawingLineDragTo = 4] = "DrawingLineDragTo", n[n.DrawingLineDragAnchor = 5] = "DrawingLineDragAnchor", n[n.DrawingLineDragAnchorReady = 6] = "DrawingLineDragAnchorReady", n[n.DrawingPencil = 7] = "DrawingPencil", n[n.CanvasMouseRightDown = 9] = "CanvasMouseRightDown", n[n.CanvasTranslate = 10] = "CanvasTranslate", n[n.CanvasDragPens = 11] = "CanvasDragPens", n[n.CanvasSelectPens = 12] = "CanvasSelectPens", n[n.CanvasMagnifier = 13] = "CanvasMagnifier", n[n.TouchScaling = 15] = "TouchScaling", n[n.TouchMoving = 16] = "TouchMoving";
})(i || (i = {}));
var w;
(function(n) {
  n[n.Hidden = 0] = "Hidden", n[n.Hover = 1] = "Hover", n[n.Drawline = 2] = "Drawline", n[n.Pencil = 4] = "Pencil";
})(w || (w = {}));
var x;
(function(n) {
  n[n.None = 0] = "None", n[n.Node = 1] = "Node", n[n.Line = 2] = "Line", n[n.Resize = 3] = "Resize", n[n.Rotate = 4] = "Rotate", n[n.NodeAnchor = 5] = "NodeAnchor", n[n.LineAnchor = 6] = "LineAnchor", n[n.LineAnchorCp1 = 7] = "LineAnchorCp1", n[n.LineAnchorCp2 = 8] = "LineAnchorCp2";
})(x || (x = {}));
var H;
(function(n) {
  n[n.None = 0] = "None", n[n.Playing = 1] = "Playing", n[n.Paused = 2] = "Paused";
})(H || (H = {}));
var I;
(function(n) {
  n[n.Center = 0] = "Center", n[n.Left = 1] = "Left";
})(I || (I = {}));
var o;
(function(n) {
  n[n.Left = 0] = "Left", n[n.Center = 1] = "Center", n[n.Right = 2] = "Right", n[n.Top = 3] = "Top", n[n.Middle = 4] = "Middle", n[n.Bottom = 5] = "Bottom", n[n.HorizontalDistribute = 6] = "HorizontalDistribute", n[n.VerticalDistribute = 7] = "VerticalDistribute";
})(o || (o = {}));
var E;
(function(n) {
  n[n.Add = 0] = "Add", n[n.Remove = 1] = "Remove", n[n.Update = 2] = "Update";
})(E || (E = {}));
var N;
(function(n) {
  n[n.Simple = 0] = "Simple", n[n.Strip = 1] = "Strip";
})(N || (N = {}));
w.Hidden;
N.Simple + "", N.Strip + "";
i.None + "", i.DrawingLineReady, i.DrawingPencil, i.DrawingLineDragFrom, i.DrawingLineDragTo, i.DrawingLineDragAnchorReady, i.CanvasMouseRightDown, i.CanvasTranslate, i.CanvasDragPens, i.CanvasSelectPens, i.CanvasMagnifier, i.TouchScaling, i.TouchMoving, i.DrawingLineReady + "", i.DrawingLine, i.None, i.DrawingLine + "", i.DrawingLineDragFrom, i.DrawingLineDragTo, i.DrawingLineDragAnchor, i.DrawingLineDragAnchorReady, // 完成 / 取消画线（Enter、P、Esc、点到锚点）。原来没有这一条，transition(None) 会被拒绝，
// 各处只好直接写 state = None；finishDrawingLine 走 transition 时状态就停在画线里。
i.None, i.DrawingLineDragFrom + "", i.DrawingLine, i.None, i.DrawingLineDragTo + "", i.DrawingLine, i.None, i.DrawingLineDragAnchorReady + "", i.DrawingLineDragAnchor, i.None, i.DrawingLineDragAnchor + "", i.None, i.DrawingPencil + "", i.None, i.CanvasMouseRightDown + "", i.CanvasTranslate, i.None, i.CanvasTranslate + "", i.None, i.CanvasDragPens + "", i.None, i.CanvasSelectPens + "", i.None, i.CanvasMagnifier + "", i.None, i.TouchScaling + "", i.None, i.TouchMoving + "", i.None;
export {
  z as P
};
