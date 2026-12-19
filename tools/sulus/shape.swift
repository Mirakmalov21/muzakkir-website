import Foundation
import CoreText
import CoreGraphics

// Foydalanish: shape <matn> [shrift-ps-nomi] [o'lcham]
let a = CommandLine.arguments
let text = a[1]
let fontName = a.count > 2 ? a[2] : "DiwanThuluth"
let size = CGFloat(a.count > 3 ? Double(a[3])! : 200)
let base = CTFontCreateWithName(fontName as CFString, size, nil)

func svg(_ p: CGPath) -> String {
  var s = ""
  func f(_ v: CGFloat) -> String { String(format: "%.1f", v) }
  p.applyWithBlock { e in
    let el = e.pointee; let pts = el.points
    switch el.type {
    case .moveToPoint: s += "M\(f(pts[0].x)) \(f(-pts[0].y))"
    case .addLineToPoint: s += "L\(f(pts[0].x)) \(f(-pts[0].y))"
    case .addQuadCurveToPoint: s += "Q\(f(pts[0].x)) \(f(-pts[0].y)) \(f(pts[1].x)) \(f(-pts[1].y))"
    case .addCurveToPoint: s += "C\(f(pts[0].x)) \(f(-pts[0].y)) \(f(pts[1].x)) \(f(-pts[1].y)) \(f(pts[2].x)) \(f(-pts[2].y))"
    case .closeSubpath: s += "Z"
    @unknown default: break
    }
  }
  return s
}

let astr = NSAttributedString(string: text, attributes: [NSAttributedString.Key(kCTFontAttributeName as String): base])
let line = CTLineCreateWithAttributedString(astr)
var asc: CGFloat = 0, desc: CGFloat = 0, lead: CGFloat = 0
let w = CTLineGetTypographicBounds(line, &asc, &desc, &lead)
var out: [[String: Any]] = []
for run in CTLineGetGlyphRuns(line) as! [CTRun] {
  let n = CTRunGetGlyphCount(run)
  var g = [CGGlyph](repeating: 0, count: n)
  var pos = [CGPoint](repeating: .zero, count: n)
  var idx = [CFIndex](repeating: 0, count: n)
  CTRunGetGlyphs(run, CFRange(location: 0, length: 0), &g)
  CTRunGetPositions(run, CFRange(location: 0, length: 0), &pos)
  CTRunGetStringIndices(run, CFRange(location: 0, length: 0), &idx)
  let attrs = CTRunGetAttributes(run) as NSDictionary
  let rf = attrs[kCTFontAttributeName as String] as! CTFont
  let fname = CTFontCopyPostScriptName(rf) as String
  for i in 0..<n {
    var t = CGAffineTransform(translationX: pos[i].x, y: pos[i].y)
    let p = CTFontCreatePathForGlyph(rf, g[i], &t)
    let gname = (CTFontCopyNameForGlyph(rf, g[i]) as String?) ?? "?"
    out.append(["font": fname, "glyph": Int(g[i]), "name": gname, "x": pos[i].x, "y": pos[i].y, "index": idx[i], "d": p.map(svg) ?? ""])
  }
}
let res: [String: Any] = ["width": w, "ascent": asc, "descent": desc, "glyphs": out]
let data = try! JSONSerialization.data(withJSONObject: res, options: [])
print(String(data: data, encoding: .utf8)!)
