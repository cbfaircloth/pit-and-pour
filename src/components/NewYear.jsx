import { useEffect, useId, useState } from 'react'

// January 1 at midnight in New York (EST).
const midnight = Date.parse('2027-01-01T00:00:00-05:00')
const secondsLeft = () => Math.max(0, Math.ceil((midnight - Date.now()) / 1000))

export default function NewYear({ home = false }) {
  const [left, setLeft] = useState(secondsLeft)
  const clip = useId()
  useEffect(() => {
    let timer
    function update() {
      clearTimeout(timer)
      const seconds = secondsLeft()
      setLeft(seconds)
      if (seconds) timer = setTimeout(update, 1000 - Date.now() % 1000)
    }
    update()
    document.addEventListener('visibilitychange', update)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  const units = [Math.floor(left / 86400), Math.floor(left / 3600) % 24,
    Math.floor(left / 60) % 60, left % 60]
  return <>
    <svg className={home ? 'brand-logo' : 'recipe-brand-logo'} viewBox="0 -21 400 154"
      role="img" aria-label={'Pit & Pour — Smoke, Food, Bourbon' + (left ? '' : ' — Happy 2027! Fire in a top hat and a champagne toast')}>
      <clipPath id={clip}><path d="M0 55H400V134H0Z"/></clipPath>
      <image href="/images/branding/pit-and-pour-logo.png" width="400" height="133.2"
        clipPath={left ? undefined : 'url(#' + clip + ')'}/>
      {!left && <>
        <path d="M100 52 Q200 22 300 52 Q200 37 100 52" fill="#ed8834"/>
        <path fill="#ed8834" stroke="#251d26" strokeWidth="2" d="M184 55C160 51 161 32 174 20Q171 28 174 32C176 22 191 20 185 4C201 14 190 23 198 32Q196 26 199 20C199 32 216 46 188 55Z"/>
        <path fill="#ffb441" stroke="#45232a" strokeWidth="1.6" d="M185 55Q170 49 184 33L191 24C186 39 201 43 189 54Z"/>
        <path fill="#ffe39a" d="M186 54Q179 50 186 41Q186 45 190 48Q191 52 186 54"/>
        <g transform="translate(2 0) rotate(14 185 10)" stroke="#ffd47d" strokeLinejoin="round">
          <path d="M171 10L168 -13Q184 -18 201 -13L198 10Z" fill="#11141e"/>
          <path d="M172 3Q184 0 197 3V8H172Z" fill="#e89430"/>
          <path d="M161 12Q184 3 208 12Q208 17 198 14Q184 10 171 14Q161 17 161 12Z" fill="#191b24"/>
          <path d="M174 -10L175 0" stroke="#64616a" strokeWidth="3"/>
        </g>
        <g stroke="#fff1ce" strokeWidth="2" fill="#251d19">
          <path d="M213 4H232Q233 36 222.5 36Q212 36 213 4Z"/>
          <path d="M222.5 36V51M214 53Q222 49 231 53Z"/>
        </g>
        <path d="M215 13Q222 11 230 13Q229 34 222.5 34Q216 34 215 13" fill="#eca32a"/>
        <g fill="#fff3c0">{[[219,17],[224,22],[221,28],[226,15],[223,8],[219,0],[226,-5],[220,-11]].map(([x,y]) =>
          <circle key={y} cx={x} cy={y} r="1.25"/>)}</g>
      </>}
    </svg>
    {home && <div className="toast">
      <div aria-live="polite">{left ? 'Countdown to 2027 · Eastern time' : 'Happy New Year · 2027'}</div>
      {left > 0 && <div className="clock27" role="timer">
        {units.map((value,i) => <span key={i}><b>{String(value).padStart(2,'0')}</b>
          {['Days','Hours','Minutes','Seconds'][i]}</span>)}
      </div>}
    </div>}
  </>
}
