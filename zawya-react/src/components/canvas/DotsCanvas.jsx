import { useEffect, useRef } from 'react'

export function DotsCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Port of dots.js
    const ctx = canvas.getContext('2d')
    let W, H, dots = [], animId

    const DOT_COUNT = 80
    const MAX_DIST = 120
    const DOT_COLOR = 'rgba(139,92,246,'
    const LINE_COLOR = 'rgba(139,92,246,'

    function resize() {
      W = canvas.width = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
    }

    function randomDot() {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
      }
    }

    function init() {
      resize()
      dots = Array.from({ length: DOT_COUNT }, randomDot)
    }

    function draw() {
      ctx.clearRect(0, 0, W, H)

      // Lines
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x
          const dy = dots[i].y - dots[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.25
            ctx.beginPath()
            ctx.strokeStyle = LINE_COLOR + alpha + ')'
            ctx.lineWidth = 0.5
            ctx.moveTo(dots[i].x, dots[i].y)
            ctx.lineTo(dots[j].x, dots[j].y)
            ctx.stroke()
          }
        }
      }

      // Dots
      dots.forEach(d => {
        ctx.beginPath()
        ctx.fillStyle = DOT_COLOR + '0.5)'
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    function update() {
      dots.forEach(d => {
        d.x += d.vx
        d.y += d.vy
        if (d.x < 0 || d.x > W) d.vx *= -1
        if (d.y < 0 || d.y > H) d.vy *= -1
      })
    }

    function loop() {
      update()
      draw()
      animId = requestAnimationFrame(loop)
    }

    init()
    loop()

    const ro = new ResizeObserver(() => { resize() })
    ro.observe(canvas)

    return () => {
      cancelAnimationFrame(animId)
      ro.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}
