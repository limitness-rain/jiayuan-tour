// 嘉园漫游 · © liminxing · 仅供非商业阅读交流，禁止商用。详见 ../NOTICE.md。
// Both the editor and the release compiler use the same local-to-world transform.
export function basisFor(box) {
  return function basis(x, z, a) {
    const c = Math.cos(a),
      s = Math.sin(a)
    const pt = (u, v) => [x + u * c - v * s, z + u * s + v * c]
    const b = (u, y, v, w, h, d, m, t) => {
      const [X, Z] = pt(u, v)
      box(X, y, Z, w, h, d, m, a, t)
    }
    return { pt, b }
  }
}
