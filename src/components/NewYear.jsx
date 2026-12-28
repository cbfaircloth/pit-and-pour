import useNewYearTheme from '../useNewYearTheme'
import { useEffect, useId, useState } from 'react'

// January 1 at midnight in New York (EST).
const midnight = Date.parse('2027-01-01T00:00:00-05:00')
const secondsLeft = () => Math.max(0, Math.ceil((midnight - Date.now()) / 1000))

export default function NewYear({ home = false }) {
  const [left, setLeft] = useState(secondsLeft)
  const seasonal = useNewYearTheme()
  const celebrating = seasonal && left === 0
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
    <svg className={home ? 'brand-logo' : 'recipe-brand-logo'} viewBox={seasonal ? '0 -21 400 154' : '0 0 400 133'}
      role="img" aria-label={'Pit & Pour — Smoke, Food, Bourbon' + (!celebrating ? '' : ' — Happy 2027! Fire in a top hat and a champagne toast')}>
      <defs>
        <clipPath id={clip}><rect width="400" height="54.6"/></clipPath>
        <linearGradient id={clip + '-cream'} x2="0" y2="1">
          <stop stopColor="#fffdf4"/>
          <stop offset="1" stopColor="#ffe5b7"/>
        </linearGradient>
        <linearGradient id={clip + '-gold'} x2="0" y2="1">
          <stop stopColor="#ffdf82"/>
          <stop offset="1" stopColor="#ed8c23"/>
        </linearGradient>
        <path id={clip + '-P'} d="M0 0H39Q65 0 65 26Q65 53 39 53H25V71Q25 78 28 80H0Q3 78 3 71V9Q3 2 0 0ZM25 17V37H35Q43 37 43 27Q43 17 35 17Z"/>
      </defs>
      {!celebrating && <image href="/images/branding/pit-and-pour-logo.png" width="400" height="133.2"
        clipPath={'url(#' + clip + ')'}/>}
      {/* Flared lettering modeled on the holiday wordmark, without snow or lights. */}
      <g transform="translate(44 57) scale(.6 .55)" fill={'url(#' + clip + '-cream)'}
        fillRule="evenodd" stroke="#fff2d5" strokeWidth=".7" strokeLinejoin="round">
        <use href={'#' + clip + '-P'}/>
        <path d="M70 0H98Q95 2 95 9V71Q95 78 98 80H70Q73 78 73 71V9Q73 2 70 0Z"/>
        <path d="M102 0H160V20Q158 17 151 17H142V71Q142 78 145 80H117Q120 78 120 71V17H111Q104 17 102 20Z"/>
        <path fill={'url(#' + clip + '-gold)'} stroke="#ffc455"
          d="M223 73Q211 81 195 81C157 81 154 48 180 36C155 4 203 -9 218 7Q234 24 207 38L221 51Q226 44 225 37H243Q240 50 232 60Q240 68 246 65L240 80H231ZM195 26C218 15 190 6 192 20ZM190 46C171 60 194 74 211 62Z"/>
        <use href={'#' + clip + '-P'} x="253"/>
        <path d="M354 0Q385 0 385 29V52Q385 81 354 81Q323 81 323 52V29Q323 0 354 0ZM354 17Q345 17 345 27V54Q345 64 354 64Q363 64 363 54V27Q363 17 354 17Z"/>
        <path d="M390 0H418Q415 2 415 9V54Q415 64 424 64Q433 64 433 54V9Q433 2 430 0H458Q455 2 455 9V53Q455 81 424 81Q393 81 393 53V9Q393 2 390 0Z"/>
        <path d="M462 0H497Q520 0 520 25Q520 42 507 48L522 76L526 80H499L487 52V71Q487 78 490 80H462Q465 78 465 71V9Q465 2 462 0ZM487 17V35H492Q500 35 500 26Q500 17 492 17Z"/>
      </g>
      <path d="M44 107H356" stroke="#ffbf56" strokeWidth="1.4"/>
      <text x="200" y="123" textAnchor="middle" textLength="266" lengthAdjust="spacing"
        fill="#ffe7b8" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="13">SMOKE • FOOD • BOURBON</text>
      {celebrating && <>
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
    {home && seasonal && <div className="toast">
      <div aria-live="polite">{left ? 'Countdown to 2027 · Eastern time' : 'Happy New Year · 2027'}</div>
      {left > 0 && <div className="clock27" role="timer">
        {units.map((value,i) => <span key={i}><b>{String(value).padStart(2,'0')}</b>
          {['Days','Hours','Minutes','Seconds'][i]}</span>)}
      </div>}
    </div>}
  </>
}
