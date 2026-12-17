// 嘉园漫游 · © liminxing · 仅供非商业阅读交流，禁止商用。详见 ../NOTICE.md。
let ctx,
  vol,
  wind,
  last = 0
export function audio(enable) {
  if (!enable && !ctx) return
  if (!ctx) {
    ctx = new AudioContext()
    vol = ctx.createGain()
    vol.gain.value = 0.124
    vol.connect(ctx.destination)
    let buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate),
      a = buf.getChannelData(0)
    for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1
    let src = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter()
    src.buffer = buf
    src.loop = true
    wind = filter
    filter.frequency.value = 440
    src.connect(filter).connect(vol)
    src.start()
  }
  if (enable) ctx.resume()
  else ctx.suspend()
}
export function tone(freq = 680, length = 0.13, amp = 0.17, end = 440) {
  if (!ctx || ctx.state !== 'running') return
  let osc = ctx.createOscillator(),
    g = ctx.createGain(),
    t = ctx.currentTime
  osc.frequency.setValueAtTime(freq, t)
  osc.frequency.exponentialRampToValueAtTime(end, t + length)
  g.gain.setValueAtTime(0.001, t)
  g.gain.linearRampToValueAtTime(amp, t + 0.013)
  g.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(g).connect(vol)
  osc.start()
  osc.stop(t + length)
}
export function ambiance(weather, h, inside) {
  if (!ctx || ctx.state !== 'running') return
  wind.frequency.setTargetAtTime(
    inside ? 60 : weather === 2 ? 3800 : 280 + Math.sin(ctx.currentTime * 0.83) * 95,
    ctx.currentTime,
    0.55,
  )
  if (ctx.currentTime > last && !inside && h > 6 && h < 19 && weather < 2) {
    tone(1650, 0.33, 0.07, 2600)
    setTimeout(() => tone(2250, 0.18, 0.042, 1760), 220)
    last = ctx.currentTime + 4 + Math.random() * 9
  }
}
