/** Hộp nhạc tự tổng hợp bằng Web Audio, giai điệu ngũ cung gốc từ bản thiết kế. */

const MELODY = [
  69, 74, 76, 78, 81, 0, 78, 76, 74, 76, 78, 81, 83, 0, 81, 0, 86, 83, 81, 78,
  76, 0, 78, 81, 78, 76, 74, 71, 74, 0, 0, 0, 81, 0, 78, 81, 83, 81, 78, 76, 74,
  0, 71, 74, 76, 0, 78, 0, 76, 78, 81, 0, 83, 81, 78, 76, 74, 0, 69, 0, 74, 0,
  0, 0,
]
const BASS = [50, 47, 43, 45, 50, 47, 43, 50]
const EIGHTH = 60 / 76 / 2
const SILENT = 0.0001

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

export class MusicBox {
  private ac?: AudioContext
  private master?: GainNode
  private echo?: GainNode
  private timer?: ReturnType<typeof setInterval>
  private step = 0
  private nextAt = 0

  start(): boolean {
    if (typeof AudioContext === "undefined") return false
    if (!this.ac) this.setup()
    const ac = this.ac!
    void ac.resume()
    this.fade(0.5, 1.6)
    this.nextAt = ac.currentTime + 0.12
    clearInterval(this.timer)
    this.timer = setInterval(() => this.schedule(), 90)
    return true
  }

  stop() {
    clearInterval(this.timer)
    if (this.ac) this.fade(SILENT, 0.6)
  }

  dispose() {
    clearInterval(this.timer)
    void this.ac?.close()
    this.ac = undefined
  }

  private setup() {
    const ac = new AudioContext()
    const master = ac.createGain()
    master.gain.value = SILENT
    master.connect(ac.createDynamicsCompressor()).connect(ac.destination)

    const echo = ac.createGain()
    echo.gain.value = 0.3
    const delay = ac.createDelay(1.5)
    delay.delayTime.value = 0.42
    const feedback = ac.createGain()
    feedback.gain.value = 0.32
    const soften = ac.createBiquadFilter()
    soften.frequency.value = 2200
    echo.connect(delay).connect(soften).connect(feedback).connect(delay)
    soften.connect(master)

    this.ac = ac
    this.master = master
    this.echo = echo
  }

  private fade(to: number, seconds: number) {
    const now = this.ac!.currentTime
    const gain = this.master!.gain
    const from = Math.max(gain.value, SILENT)
    gain.cancelScheduledValues(now)
    gain.setValueAtTime(from, now)
    gain.exponentialRampToValueAtTime(to, now + seconds)
  }

  private schedule() {
    const now = this.ac!.currentTime
    if (this.nextAt < now) this.nextAt = now + 0.05
    while (this.nextAt < now + 0.3) {
      const i = this.step % MELODY.length
      const note = MELODY[i]
      if (note) this.pluck(note, this.nextAt, i % 8 === 0 ? 0.2 : 0.14)
      if (i % 8 === 0) {
        const root = BASS[(i / 8) % BASS.length]
        this.hum(root, this.nextAt, 0.09)
        this.hum(root + 7, this.nextAt + EIGHTH * 2, 0.045)
      }
      this.step++
      this.nextAt += EIGHTH
    }
  }

  private envelope(at: number, peak: number, attack: number, length: number) {
    const g = this.ac!.createGain()
    g.gain.setValueAtTime(SILENT, at)
    g.gain.exponentialRampToValueAtTime(peak, at + attack)
    g.gain.exponentialRampToValueAtTime(SILENT, at + length)
    g.connect(this.master!)
    return g
  }

  private tone(type: OscillatorType, freq: number, at: number, length: number) {
    const osc = this.ac!.createOscillator()
    osc.type = type
    osc.frequency.value = freq
    osc.start(at)
    osc.stop(at + length)
    return osc
  }

  private pluck(midi: number, at: number, volume: number) {
    const ac = this.ac!
    const out = this.envelope(at, volume, 0.012, 1.9)
    out.connect(this.echo!)
    const filter = ac.createBiquadFilter()
    filter.frequency.setValueAtTime(4200, at)
    filter.frequency.exponentialRampToValueAtTime(900, at + 1.2)
    filter.connect(out)
    const shimmer = ac.createGain()
    shimmer.gain.value = 0.28
    shimmer.connect(filter)
    this.tone("triangle", hz(midi), at, 2).connect(filter)
    this.tone("sine", hz(midi) * 2, at, 2).connect(shimmer)
  }

  private hum(midi: number, at: number, volume: number) {
    this.tone("sine", hz(midi), at, 3.3).connect(
      this.envelope(at, volume, 0.08, 3.2)
    )
  }
}
