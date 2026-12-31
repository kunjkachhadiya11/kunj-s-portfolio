import { palettes, type Palette } from '../theme'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'

type Vec3 = [number, number, number]
const TAU = Math.PI * 2
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0],
]
const unit = (v: Vec3): Vec3 => {
  const d = Math.hypot(...v) || 1
  return [v[0] / d, v[1] / d, v[2] / d]
}

function curve(t: number): Vec3 {
  const r = 2 + 0.76 * Math.cos(3 * t)
  return [r * Math.cos(2 * t), r * Math.sin(2 * t), 0.76 * Math.sin(3 * t)]
}

function makeGeometry() {
  const rings = 240
  const sides = 32
  const positions: number[] = []
  const normals: number[] = []
  const uv: number[] = []
  const indices: number[] = []
  for (let i = 0; i <= rings; i++) {
    const t = (i / rings) * TAU
    const p = curve(t)
    const tangent = unit(sub(curve(t + 0.001), curve(t - 0.001)))
    const u = unit(cross(tangent, [0, 0, 1]))
    const v = unit(cross(tangent, u))
    for (let j = 0; j <= sides; j++) {
      const a = (j / sides) * TAU
      const n: Vec3 = [
        u[0] * Math.cos(a) + v[0] * Math.sin(a),
        u[1] * Math.cos(a) + v[1] * Math.sin(a),
        u[2] * Math.cos(a) + v[2] * Math.sin(a),
      ]
      positions.push(p[0] + n[0] * 0.43, p[1] + n[1] * 0.43, p[2] + n[2] * 0.43)
      normals.push(...n)
      uv.push(i / rings, j / sides)
      if (i < rings && j < sides) {
        const k = i * (sides + 1) + j
        indices.push(k, k + sides + 1, k + 1, k + 1, k + sides + 1, k + sides + 2)
      }
    }
  }
  return { positions: new Float32Array(positions), normals: new Float32Array(normals),
    uv: new Float32Array(uv), indices: new Uint16Array(indices) }
}

const geometry = makeGeometry()
const vertexSource = `
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec2 aUv;
uniform mat3 uRotation;
uniform float uAspect;
varying vec3 vNormal;
varying vec3 vPosition;
varying vec2 vUv;
void main() {
  vec3 p = uRotation * aPosition;
  vPosition = p;
  vNormal = uRotation * aNormal;
  vUv = aUv;
  float w = 1.0 - p.z / 10.0;
  gl_Position = vec4(p.x * 0.265 / uAspect, p.y * 0.265, -p.z * 0.08, w);
}`
const fragmentSource = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vPosition;
varying vec2 vUv;
void main() {
  vec3 n = normalize(vNormal);
  vec3 view = normalize(vec3(0.0, 0.0, 10.0) - vPosition);
  vec3 light = normalize(vec3(-0.65, 0.85, 1.1));
  vec3 reflected = reflect(-view, n);
  float diffuse = max(dot(n, light), 0.0);
  float spec = pow(max(dot(n, normalize(light + view)), 0.0), 38.0);
  float rim = pow(1.0 - max(dot(n, view), 0.0), 2.6);
  float strip = pow(max(0.0, 1.0 - abs(reflected.y * 0.82 + reflected.x * 0.33 - 0.26)), 18.0);
  float strip2 = pow(max(0.0, 1.0 - abs(reflected.y + reflected.x * 0.42 + 0.64)), 28.0);
  float groove = smoothstep(0.94, 1.0, cos(vUv.x * 6.283185 * 72.0));
  vec3 color = vec3(0.12, 0.30, 0.88) * (0.19 + diffuse * 0.76);
  color += vec3(0.16, 0.89, 1.0) * strip * 0.88;
  color += vec3(0.38, 0.60, 1.0) * strip2 * 0.54;
  color += vec3(0.75, 0.94, 1.0) * spec * 1.05;
  color += vec3(0.06, 0.32, 0.95) * rim;
  color *= 1.0 - groove * 0.13;
  gl_FragColor = vec4(color, 1.0);
}`

function createRenderer(canvas: HTMLCanvasElement, palette: Palette) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false })
  if (!gl) return null
  function shader(type: number, source: string) {
    const result = gl!.createShader(type)
    if (!result) return null
    gl!.shaderSource(result, source)
    gl!.compileShader(result)
    if (!gl!.getShaderParameter(result, gl!.COMPILE_STATUS)) {
      gl!.deleteShader(result)
      return null
    }
    return result
  }
  const vertex = shader(gl.VERTEX_SHADER, vertexSource)
  const colors = palettes.find((p) => p.id === palette)!.shader
  const original = ['0.12, 0.30, 0.88', '0.16, 0.89, 1.0', '0.38, 0.60, 1.0', '0.75, 0.94, 1.0', '0.06, 0.32, 0.95']
  const source = original.reduce((s, color, i) => s.replace('vec3(' + color + ')', 'vec3(' + colors[i] + ')'), fragmentSource)
  const fragment = shader(gl.FRAGMENT_SHADER, source)
  const program = gl.createProgram()
  if (!vertex || !fragment || !program) return null
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  gl.useProgram(program)
  const buffers: WebGLBuffer[] = []
  const attribute = (name: string, data: Float32Array, size: number) => {
    const buffer = gl.createBuffer()
    if (!buffer) return
    buffers.push(buffer)
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
    const location = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0)
  }
  attribute('aPosition', geometry.positions, 3)
  attribute('aNormal', geometry.normals, 3)
  attribute('aUv', geometry.uv, 2)
  const indexBuffer = gl.createBuffer()
  if (!indexBuffer) return null
  buffers.push(indexBuffer)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geometry.indices, gl.STATIC_DRAW)
  const rotation = gl.getUniformLocation(program, 'uRotation')
  const aspect = gl.getUniformLocation(program, 'uAspect')
  gl.enable(gl.DEPTH_TEST)
  gl.clearColor(0, 0, 0, 0)
  return {
    draw(x: number, y: number, z: number) {
      const rotate = ([a, b, c]: Vec3): Vec3 => {
        const b1 = b * Math.cos(x) - c * Math.sin(x)
        const c1 = b * Math.sin(x) + c * Math.cos(x)
        const a2 = a * Math.cos(y) + c1 * Math.sin(y)
        const c2 = -a * Math.sin(y) + c1 * Math.cos(y)
        return [a2 * Math.cos(z) - b1 * Math.sin(z), a2 * Math.sin(z) + b1 * Math.cos(z), c2]
      }
      const matrix = new Float32Array([...rotate([1, 0, 0]), ...rotate([0, 1, 0]), ...rotate([0, 0, 1])])
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniformMatrix3fv(rotation, false, matrix)
      gl.uniform1f(aspect, canvas.width / canvas.height)
      gl.drawElements(gl.TRIANGLES, geometry.indices.length, gl.UNSIGNED_SHORT, 0)
    },
    dispose() {
      buffers.forEach((buffer) => gl.deleteBuffer(buffer))
      gl.deleteProgram(program)
    },
  }
}

// A depth sorted 2D fallback keeps the artwork visible when WebGL is unavailable.
function drawFallback(canvas: HTMLCanvasElement, x: number, y: number, z: number, palette: Palette) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const size = canvas.width
  ctx.clearRect(0, 0, size, size)
  const points = Array.from({ length: 241 }, (_, i) => {
    const [a, b, c] = curve(i / 240 * TAU)
    const b1 = b * Math.cos(x) - c * Math.sin(x)
    const c1 = b * Math.sin(x) + c * Math.cos(x)
    const a2 = a * Math.cos(y) + c1 * Math.sin(y)
    const c2 = -a * Math.sin(y) + c1 * Math.cos(y)
    const px = a2 * Math.cos(z) - b1 * Math.sin(z)
    const py = a2 * Math.sin(z) + b1 * Math.cos(z)
    const scale = size * 0.265 / 2 / (1 - c2 / 10)
    return { x: size / 2 + px * scale, y: size / 2 - py * scale, z: c2 }
  })
  const segments = points.slice(0, -1).map((p, i) => ({ a: p, b: points[i + 1] }))
    .sort((a, b) => (a.a.z + a.b.z) - (b.a.z + b.b.z))
  ctx.lineCap = 'round'
  const hues = { purple: [270, 190], blue: [222, 190], gold: [38, 48], green: [100, 165] }[palette]
  for (const { a, b } of segments) {
    ctx.beginPath()
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(b.x, b.y)
    ctx.lineWidth = size * 0.04 / (1 - a.z / 10)
    ctx.strokeStyle = 'hsl(' + hues[0] + ' 78% ' + Math.round(36 + a.z * 4) + '%)'
    ctx.stroke()
    ctx.lineWidth = size * 0.012 / (1 - a.z / 10)
    ctx.strokeStyle = 'hsl(' + hues[1] + ' 90% ' + Math.round(65 + a.z * 3) + '%)'
    ctx.stroke()
  }
}

export default function MotionSculpture({ palette }: { palette: Palette }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fallbackRef = useRef<HTMLCanvasElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const rotation = useRef(0)
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(true)
  const playingRef = useRef(playing)
  playingRef.current = playing

  useEffect(() => {
    const canvas = canvasRef.current
    const fallback = fallbackRef.current
    const stage = stageRef.current
    if (!canvas || !fallback || !stage) return
    const renderer = createRenderer(canvas, palette)
    canvas.hidden = !renderer
    fallback.hidden = !!renderer
    let frame = 0
    let last = 0
    let visible = true
    let tiltX = 0
    let tiltY = 0
    let targetX = 0
    let targetY = 0
    const render = () => {
      const x = 0.52 + tiltX
      const y = -0.48 + rotation.current + tiltY
      const z = -0.32
      if (renderer) renderer.draw(x, y, z)
      else drawFallback(fallback, x, y, z, palette)
    }
    const resize = () => {
      const rect = stage.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      for (const target of [canvas, fallback]) {
        target.width = Math.max(1, Math.round(rect.width * dpr))
        target.height = Math.max(1, Math.round(rect.height * dpr))
      }
      render()
    }
    const tick = (time: number) => {
      frame = 0
      if (!visible) return
      const delta = last ? Math.min(time - last, 50) : 16
      last = time
      if (!reduce && playingRef.current) rotation.current += delta * 0.00016
      tiltX += (targetX - tiltX) * 0.09
      tiltY += (targetY - tiltY) * 0.09
      render()
      if (!reduce && playingRef.current) frame = requestAnimationFrame(tick)
    }
    const start = () => { if (!frame) { last = 0; frame = requestAnimationFrame(tick) } }
    const move = (e: PointerEvent) => {
      if (reduce || !playingRef.current || e.pointerType !== 'mouse') return
      const rect = stage.getBoundingClientRect()
      targetX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.75
      targetY = ((e.clientX - rect.left) / rect.width - 0.5) * 1.1
    }
    const leave = () => { targetX = 0; targetY = 0 }
    const sizeObserver = new ResizeObserver(resize)
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !reduce && playingRef.current) start()
      else { cancelAnimationFrame(frame); frame = 0 }
    })
    sizeObserver.observe(stage)
    visibility.observe(stage)
    stage.addEventListener('pointermove', move)
    stage.addEventListener('pointerleave', leave)
    resize()
    return () => {
      sizeObserver.disconnect()
      visibility.disconnect()
      cancelAnimationFrame(frame)
      stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerleave', leave)
      renderer?.dispose()
    }
  }, [reduce, playing, palette])

  return (
    <div className="scene">
      <div className="scene-top"><span>FIG. 01</span><span>INTERACTIVE FORM</span></div>
      <div className="scene-stage" ref={stageRef} aria-hidden="true">
        <div className="scene-grid" />
        <div className="scene-halo" />
        <div className="scene-ring scene-ring-a" />
        <div className="scene-ring scene-ring-b" />
        <div className="scene-cross scene-cross-a">+</div>
        <div className="scene-cross scene-cross-b">+</div>
        <canvas ref={canvasRef} className="scene-canvas" />
        <canvas ref={fallbackRef} className="scene-canvas" hidden />
      </div>
      <div className="scene-bottom">
        <span className="scene-hint"><i /> {reduce ? 'STATIC FORM' : 'MOVE TO EXPLORE'}</span>
        {!reduce && <button type="button" className="scene-control" onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause sculpture motion' : 'Resume sculpture motion'}>
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>}
      </div>
    </div>
  )
}
