import { useEffect, useRef } from 'react'

export default function Fireworks() {
  const sky = useRef(null)
  useEffect(() => {
    const canvas = sky.current
    const ctx = canvas.getContext('2d')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let width, height, frame, last = -Infinity
    function resize() {
      width = innerWidth
      height = innerHeight
      const scale = Math.min(devicePixelRatio, 2)
      canvas.width = width * scale
      canvas.height = height * scale
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
    }
    function draw(now) {
      frame = requestAnimationFrame(draw)
      if (now - last < 32) return
      last = now
      ctx.clearRect(0, 0, width, height)
      ctx.lineCap = 'round'
      for (let i = 0; i < 6; i++) {
        const age = ((now / 1000 + 1.6 + i * 1.35) % 8.1) - .85
        if (age > 2.65) continue
        const x = width * [.115,.88,.07,.91,.14,.94][i]
        const y = height * [.29,.39,.68,.24,.44,.72][i]
        const radius = Math.min(240, width * .17, height * .26) * (1 - (i%3)*.12)
        if (age < 0) {
          const top = y + age * age * height
          const trail = ctx.createLinearGradient(x,top,x,top+90)
          trail.addColorStop(0,'#ffe9ae')
          trail.addColorStop(1,'#ffd27a00')
          ctx.fillStyle = trail
          ctx.globalAlpha = .68
          ctx.fillRect(x,top,1.6,90)
          continue
        }
        for (let j = 0; j < 72; j++) {
          const a = j * 2.4 + i
          const r = radius * (.55 + .45 * Math.sin(j * 37)**2)
          const end = 1 - Math.exp(-2 * age)
          const start = 1 - Math.exp(-2 * Math.max(0, age - .26))
          const dx = Math.cos(a)*r, dy = Math.sin(a)*r
          const fall = radius * .06 * age**2
          const px = x + dx*end, py = y + dy*end + fall
          ctx.globalAlpha = Math.max(0,1-age/(1.9+.75*(j%4)/3)) * (.78+.22*Math.cos(j+age*14))
          ctx.strokeStyle = j%3 ? '#ffd27a' : '#fff0bf'
          ctx.lineWidth = 1.25
          ctx.beginPath()
          ctx.moveTo(x+dx*start,y+dy*start+fall*.76)
          ctx.lineTo(px,py)
          ctx.stroke()
          ctx.fillStyle = '#fff2bb'
          ctx.beginPath()
          ctx.arc(px,py,j%5 ? 1 : 2,0,Math.PI*2)
          ctx.fill()
        }
      }
    }
    function restart() {
      cancelAnimationFrame(frame)
      resize()
      if (!reduced.matches && !document.hidden) frame = requestAnimationFrame(draw)
    }
    restart()
    window.addEventListener('resize', resize)
    reduced.addEventListener('change', restart)
    document.addEventListener('visibilitychange', restart)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      reduced.removeEventListener('change', restart)
      document.removeEventListener('visibilitychange', restart)
    }
  }, [])
  return <canvas ref={sky} className="fireworks" aria-hidden="true" />
}
