// Atlas artwork. Shadow DOM keeps SVG styles and animation names local.
(()=>{
  const host=document.querySelector('.factory-art')
  const root=host.attachShadow({mode:'open'})
  root.innerHTML=`<svg class="cf-light" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1160 610" width="1160" height="610" aria-hidden="true" focusable="false">
<style>
svg{display:block;width:100%;height:auto;--blade:#142e4c;--lit:#9edaf5;--hill:#b6d2ef;--far:#d2e3f6;--halo:#ffffff;--cloud:#fff;--dash:#6397ef;--land:#d8e7f2}
.cf-dark{--blade:#91adcf;--lit:#ffe89c;--hill:#294466;--far:#203553;--halo:#648edf;--cloud:#6692cc;--dash:#7c9cff;--land:#213354}

@keyframes cf-spin{to{transform:rotate(360deg)}}
@keyframes cf-drift{0%,100%{transform:translate(-5px,4px) rotate(-1deg)}50%{transform:translate(17px,-6px) rotate(1deg)}}
@keyframes cf-send{from{transform:translateX(0)}to{transform:translateX(437px)}}
@keyframes cf-scan{0%,70%,100%{opacity:0}78%,90%{opacity:1}}
@keyframes cf-work{0%,65%,100%{transform:translateY(0)}76%{transform:translateY(-6px)}90%{transform:translateY(1px)}}
@keyframes cf-blink{0%,91%,96%,100%{transform:scaleY(1)}94%{transform:scaleY(.09)}}
@keyframes cf-roll{to{stroke-dashoffset:-24}}
@keyframes cf-trip{0%,16%{transform:translateX(0)}57%{transform:translateX(1100px)}57.01%{transform:translateX(-620px)}85%,100%{transform:translateX(0)}}
@keyframes cf-breeze{50%{transform:translateX(25px)}}
@keyframes cf-think{50%{transform:rotate(9deg)}}
.cf-spin{animation:cf-spin 1.8s linear infinite}.cf-tail{animation:cf-spin .8s linear infinite}.cf-fly{animation:cf-drift 5s ease-in-out infinite;transform-origin:267px 146px}
.cf-send{animation:cf-send 8s linear infinite}.cf-work{animation:cf-work 2s ease-in-out infinite}.cf-eyes{animation:cf-blink 4.7s linear infinite;transform-box:fill-box;transform-origin:center}
.cf-roll{animation:cf-roll 1s linear infinite}.cf-trip{animation:cf-trip 16s cubic-bezier(.38,.12,.58,.82) infinite}.cf-breeze{animation:cf-breeze 15s ease-in-out infinite}
.cf-think{animation:cf-think 3s ease-in-out infinite;transform-origin:0 -25px}.cf-scan{animation:cf-scan 2s infinite}
.cf-paused *{animation-play-state:paused!important}

</style><defs>
<linearGradient id="cf-glass" x2="0.2" y2="1"><stop stop-color="#42769a"/><stop offset="1" stop-color="#102b48"/></linearGradient>
<linearGradient id="cf-orange" x2="0.2" y2="1"><stop stop-color="#ff9234"/><stop offset="1" stop-color="#ec4814"/></linearGradient>
<linearGradient id="cf-panel" x2="0.2" y2="1"><stop stop-color="#345375"/><stop offset="1" stop-color="#152c49"/></linearGradient>
<linearGradient id="cf-floor" x2="0.2" y2="1"><stop stop-color="#eaf4ff"/><stop offset="1" stop-color="#b5cde3"/></linearGradient>
<linearGradient id="cf-tree" x2="0.2" y2="1"><stop stop-color="#53cfa8"/><stop offset="1" stop-color="#127573"/></linearGradient>
<linearGradient id="cf-fade"><stop stop-color="white" stop-opacity="0"/><stop offset=".15" stop-color="white"/><stop offset=".87" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient><mask id="cf-edges"><rect width="1160" height="610" fill="url(#cf-fade)"/></mask>
<clipPath id="cf-track"><rect width="387" height="84" x="0" y="-66"/></clipPath>
<g id="cf-pine">
<ellipse cx="3" cy="1" rx="27" ry="8" fill="#19335233" />
<rect x="-4" y="-44" width="8" height="46" rx="0" fill="#85533a" />
<ellipse cx="0" cy="-48" rx="20" ry="36" fill="url(#cf-tree)" />
<path d="M-2-82Q-24-73-19-40L-2-82" fill="#aef1ca44" />
</g>
<g id="cf-box">
<path d="M0 0v-28h32V0Z" fill="currentColor" />
<path d="M0-28l13-9h32l-13 9Z" fill="currentColor" />
<path d="M0-28l13-9h32l-13 9Z" fill="#ffffff55" />
<path d="M32 0l13-9v-28l-13 9Z" fill="currentColor" />
<path d="M32 0l13-9v-28l-13 9Z" fill="#08245242" />
<path d="M13 0v-28l13-9h7l-13 9V0Z" fill="#f7fcff" />
<rect x="2" y="-10" width="7" height="5" rx="0" fill="#f7fcff" />
</g>
<g id="cf-person">
<rect x="-19" y="-27" width="38" height="30" rx="7" fill="currentColor" />
<rect x="-13" y="-54" width="28" height="31" rx="4" fill="#f6b785" />
<path d="M-15-38v-19h30v13l-7-4h-16v10Z" fill="#10253e" />
<rect x="-6" y="-39" width="3" height="4" rx="0" fill="#10253e" />
<rect x="6" y="-39" width="3" height="4" rx="0" fill="#10253e" />
<path d="M-3-30h6" fill="none" stroke="#92472d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</g>
<g id="cf-treeLine">
<use href="#cf-pine" transform="translate(0 10) scale(0.74)"/>
<use href="#cf-pine" transform="translate(35 -10) scale(1)"/>
<use href="#cf-pine" transform="translate(70 10) scale(0.5)"/>
<use href="#cf-pine" transform="translate(105 -10) scale(0.82)"/>
<use href="#cf-pine" transform="translate(140 10) scale(0.66)"/>
</g>
</defs>
<g mask="url(#cf-edges)">
<ellipse cx="728" cy="236" rx="190" ry="190" fill="var(--halo)" opacity=".46"/>
<ellipse cx="728" cy="205" rx="122" ry="122" fill="var(--halo)" opacity=".5"/>
<g transform="translate(494 104) scale(0.7)" >
<g class="cf-breeze">
<path d="M0 0Q3-13 23-14Q45-58 78-18Q103-23 116 0Z" fill="var(--cloud)" opacity=".73"/>
</g>
</g>
<g transform="translate(873 83) scale(1)" >
<g class="cf-breeze">
<path d="M0 0Q3-13 23-14Q45-58 78-18Q103-23 116 0Z" fill="var(--cloud)" opacity=".73"/>
</g>
</g>
<g transform="translate(962 149) scale(0.56)" >
<g class="cf-breeze">
<path d="M0 0Q3-13 23-14Q45-58 78-18Q103-23 116 0Z" fill="var(--cloud)" opacity=".73"/>
</g>
</g>
<g transform="translate(55 225) scale(0.8)" >
<g class="cf-breeze">
<path d="M0 0Q3-13 23-14Q45-58 78-18Q103-23 116 0Z" fill="var(--cloud)" opacity=".73"/>
</g>
</g>
<path d="M-20 325L158 230L222 249L422 166L490 186L611 131L812 238L975 151L1165 260V460H-20Z" fill="var(--far)" />
<path d="M0 354L218 256L304 269L420 210L704 319L904 256L1010 213L1160 267V456H0Z" fill="var(--hill)" />
<path d="M0 366Q651 298 1160 329V525H0Z" fill="var(--land)" />
<path d="M15 322Q62 252 131 263T226 238M402 162 Q535 23 661 91T881 109" fill="none" stroke="var(--dash)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8 16"/>
<ellipse cx="882" cy="109" rx="11" ry="11" fill="#ff712b" stroke="white" stroke-width="5"/>
</g>
<use href="#cf-treeLine" transform="translate(61 390) scale(1)"/>
<use href="#cf-treeLine" transform="translate(983 394) scale(0.94)"/>
<ellipse cx="581" cy="530" rx="490" ry="48" fill="#22426914" />
<path d="M71 508L250 284H1108V312L938 552H71Z" fill="#132c49" />
<path d="M71 502H938V540H71Z" fill="#405e7f" />
<path d="M71 518H938V526H71Z" fill="#8097b4" />
<path d="M71 508L250 284H1108L938 508Z" fill="url(#cf-floor)" />
<path d="M938 508L1108 284V296L938 520Z" fill="#728fab" />
<path d="M303 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M356 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M409 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M462 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M515 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M568 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M621 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M674 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M727 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M780 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M833 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M886 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M939 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M992 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M1045 287l-173 218" fill="none" stroke="#a6bed4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M225 316h850" fill="none" stroke="#abbfd1" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M200 348h850" fill="none" stroke="#abbfd1" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M175 380h850" fill="none" stroke="#abbfd1" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M150 412h850" fill="none" stroke="#abbfd1" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M125 444h850" fill="none" stroke="#abbfd1" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<path d="M100 476h850" fill="none" stroke="#abbfd1" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
<rect x="307" y="221" width="778" height="80" rx="0" fill="#132c49" />
<g transform="translate(936 0) scale(1)" >
<rect x="0" y="89" width="32" height="112" rx="4" fill="#405e7f" />
<rect x="0" y="91" width="32" height="22" rx="0" fill="#ff712b" />
<rect x="0" y="130" width="32" height="18" rx="0" fill="#ff712b" />
<rect x="20" y="93" width="12" height="98" rx="0" fill="#12223f43" />
<ellipse cx="16" cy="90" rx="16" ry="5" fill="#10253e" stroke="#ff8d42" stroke-width="4"/>
</g>
<g transform="translate(1005 0) scale(1)" >
<rect x="0" y="89" width="32" height="112" rx="4" fill="#405e7f" />
<rect x="0" y="91" width="32" height="22" rx="0" fill="#ff712b" />
<rect x="0" y="130" width="32" height="18" rx="0" fill="#ff712b" />
<rect x="20" y="93" width="12" height="98" rx="0" fill="#12223f43" />
<ellipse cx="16" cy="90" rx="16" ry="5" fill="#10253e" stroke="#ff8d42" stroke-width="4"/>
</g>
<g transform="translate(322 0) scale(1)" >
<path d="M0 225L47 162L199 219L152 260H0Z" fill="#405e7f" />
<path d="M0 225L47 162L199 219L154 242Z" fill="#587ca2" />
<path d="M0 225L0 185L47 162Z" fill="#132c49" />
<path d="M0 185L153 241H0Z" fill="#132c49" />
<path d="M11 203L93 232H11Z" fill="#9ddaf3" />
<path d="M0 185l153 56" fill="none" stroke="#10253e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M2 181l150 55" fill="none" stroke="#8cb0cc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<rect x="6" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="6" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="42" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="42" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="78" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="78" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="114" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="114" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="0" y="288" width="152" height="6" rx="0" fill="#ff712b" />
</g>
<g transform="translate(474 0) scale(1)" >
<path d="M0 225L47 162L199 219L152 260H0Z" fill="#405e7f" />
<path d="M0 225L47 162L199 219L154 242Z" fill="#587ca2" />
<path d="M0 225L0 185L47 162Z" fill="#132c49" />
<path d="M0 185L153 241H0Z" fill="#132c49" />
<path d="M11 203L93 232H11Z" fill="#9ddaf3" />
<path d="M0 185l153 56" fill="none" stroke="#10253e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M2 181l150 55" fill="none" stroke="#8cb0cc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<rect x="6" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="6" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="42" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="42" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="78" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="78" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="114" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="114" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="0" y="288" width="152" height="6" rx="0" fill="#ff712b" />
</g>
<g transform="translate(626 0) scale(1)" >
<path d="M0 225L47 162L199 219L152 260H0Z" fill="#405e7f" />
<path d="M0 225L47 162L199 219L154 242Z" fill="#587ca2" />
<path d="M0 225L0 185L47 162Z" fill="#132c49" />
<path d="M0 185L153 241H0Z" fill="#132c49" />
<path d="M11 203L93 232H11Z" fill="#9ddaf3" />
<path d="M0 185l153 56" fill="none" stroke="#10253e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M2 181l150 55" fill="none" stroke="#8cb0cc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<rect x="6" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="6" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="42" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="42" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="78" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="78" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="114" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="114" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="0" y="288" width="152" height="6" rx="0" fill="#ff712b" />
</g>
<g transform="translate(778 0) scale(1)" >
<path d="M0 225L47 162L199 219L152 260H0Z" fill="#405e7f" />
<path d="M0 225L47 162L199 219L154 242Z" fill="#587ca2" />
<path d="M0 225L0 185L47 162Z" fill="#132c49" />
<path d="M0 185L153 241H0Z" fill="#132c49" />
<path d="M11 203L93 232H11Z" fill="#9ddaf3" />
<path d="M0 185l153 56" fill="none" stroke="#10253e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M2 181l150 55" fill="none" stroke="#8cb0cc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<rect x="6" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="6" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="42" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="42" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="78" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="78" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="114" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="114" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="0" y="288" width="152" height="6" rx="0" fill="#ff712b" />
</g>
<g transform="translate(930 0) scale(1)" >
<path d="M0 225L47 162L199 219L152 260H0Z" fill="#405e7f" />
<path d="M0 225L47 162L199 219L154 242Z" fill="#587ca2" />
<path d="M0 225L0 185L47 162Z" fill="#132c49" />
<path d="M0 185L153 241H0Z" fill="#132c49" />
<path d="M11 203L93 232H11Z" fill="#9ddaf3" />
<path d="M0 185l153 56" fill="none" stroke="#10253e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M2 181l150 55" fill="none" stroke="#8cb0cc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<rect x="6" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="6" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="42" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="42" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="78" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="78" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="114" y="247" width="32" height="37" rx="0" fill="url(#cf-glass)" />
<rect x="114" y="247" width="32" height="5" rx="0" fill="var(--lit)" />
<rect x="0" y="288" width="152" height="6" rx="0" fill="#ff712b" />
</g>
<rect x="518" y="194" width="316" height="84" rx="9" fill="#10253e" />
<rect x="526" y="200" width="300" height="70" rx="5" fill="url(#cf-panel)" />
<g transform="translate(543 207) scale(0.55)" >
<path d="M42 5 Q50 .5 58 5 L90 23 Q95 26 90 29 L76 37 Q72 39 68 37 L54 29 Q50 26.5 46 29 L33 36 Q29 38.5 29 43 V57 Q29 61.5 33 64 L46 71 Q50 73.5 54 71 L68 63 Q72 61 76 63 L90 71 Q95 74 90 77 L58 95 Q50 99.5 42 95 L14 79 Q7 75 7 67 V33 Q7 25 14 21 Z" fill="#7C9CFF" /><path d="M47 36Q50 34 53 36L62 41Q64 42 64 45V55Q64 58 62 59L53 64Q50 66 47 64L38 59Q36 58 36 55V45Q36 42 38 41Z" fill="#FB923C" /><path fill="#E6E8EE" d="M151.18 83.03Q144.32 83.03 138.47 80.55Q132.62 78.06 128.27 73.6Q123.92 69.14 121.49 63.13Q119.06 57.11 119.06 49.97Q119.06 42.83 121.46 36.78Q123.85 30.73 128.2 26.3Q132.55 21.87 138.4 19.42Q144.25 16.97 151.18 16.97Q158.08 16.97 163.57 19.29Q169.06 21.61 172.88 25.44Q176.7 29.28 178.32 33.9L167.35 39.14Q165.6 34.36 161.39 31.26Q157.18 28.16 151.18 28.16Q145.31 28.16 140.83 30.92Q136.36 33.69 133.88 38.57Q131.41 43.44 131.41 49.97Q131.41 56.49 133.88 61.4Q136.36 66.32 140.83 69.08Q145.31 71.84 151.18 71.84Q157.18 71.84 161.39 68.75Q165.6 65.65 167.35 60.87L178.32 66.12Q176.7 70.72 172.88 74.56Q169.06 78.39 163.57 80.71Q158.08 83.03 151.18 83.03ZM183.75 82.0V35.22H194.94V45.92L194.08 44.37Q195.64 38.84 199.17 36.77Q202.69 34.7 207.56 34.7H210.34V45.15H206.3Q201.54 45.15 198.6 48.06Q195.67 50.97 195.67 56.28V82.0ZM227.98 83.03Q223.02 83.03 219.36 81.39Q215.71 79.75 213.73 76.72Q211.76 73.69 211.76 69.55Q211.76 65.65 213.52 62.61Q215.29 59.57 218.95 57.51Q222.62 55.45 228.13 54.59L243.03 52.17V61.08L230.33 63.32Q227.24 63.88 225.67 65.29Q224.1 66.7 224.1 69.14Q224.1 71.43 225.86 72.78Q227.61 74.12 230.24 74.12Q233.65 74.12 236.22 72.65Q238.79 71.18 240.22 68.66Q241.65 66.13 241.65 63.09V50.97Q241.65 48.09 239.41 46.17Q237.17 44.25 233.38 44.25Q229.83 44.25 227.13 46.17Q224.42 48.09 223.17 51.22L213.53 46.59Q214.89 42.79 217.87 40.02Q220.84 37.25 224.96 35.72Q229.08 34.19 233.89 34.19Q239.69 34.19 244.15 36.32Q248.61 38.44 251.09 42.21Q253.57 45.98 253.57 50.97V82.0H242.38V74.2L245.01 73.9Q243.07 76.91 240.58 78.95Q238.08 80.98 234.94 82.0Q231.8 83.03 227.98 83.03ZM266.42 82.0V45.68H258.33V35.22H266.42V34.02Q266.42 28.55 268.61 24.77Q270.79 20.99 274.82 18.98Q278.86 16.97 284.43 16.97Q285.51 16.97 286.77 17.1Q288.03 17.23 288.87 17.4V27.62Q288.04 27.45 287.34 27.41Q286.64 27.36 285.99 27.36Q282.31 27.36 280.32 29.01Q278.34 30.66 278.34 34.02V35.22H288.57V45.68H278.34V82.0ZM318.65 82.52Q310.49 82.52 306.01 78.07Q301.53 73.62 301.53 65.6V45.68H293.53V35.22H294.22Q297.73 35.22 299.63 33.4Q301.53 31.58 301.53 28.07V24.57H313.45V35.22H324.31V45.68H313.45V64.87Q313.45 67.27 314.28 68.88Q315.11 70.5 316.9 71.31Q318.68 72.12 321.37 72.12Q321.99 72.12 322.79 72.04Q323.58 71.95 324.42 71.86V82.0Q323.17 82.18 321.59 82.35Q320.01 82.52 318.65 82.52ZM352.9 83.03Q346.01 83.03 340.35 79.86Q334.7 76.69 331.34 71.16Q327.99 65.63 327.99 58.6Q327.99 51.51 331.34 46.02Q334.68 40.54 340.33 37.37Q345.98 34.19 352.9 34.19Q359.82 34.19 365.43 37.36Q371.04 40.52 374.38 46.01Q377.73 51.49 377.73 58.6Q377.73 65.64 374.37 71.17Q371.0 76.7 365.39 79.87Q359.78 83.03 352.9 83.03ZM352.9 72.21Q356.59 72.21 359.38 70.47Q362.16 68.74 363.77 65.65Q365.38 62.56 365.38 58.6Q365.38 54.64 363.77 51.6Q362.16 48.56 359.38 46.79Q356.59 45.02 352.9 45.02Q349.21 45.02 346.39 46.79Q343.56 48.56 341.95 51.6Q340.34 54.64 340.34 58.6Q340.34 62.56 341.95 65.65Q343.56 68.74 346.39 70.47Q349.21 72.21 352.9 72.21ZM383.22 82.0V35.22H394.41V45.92L393.55 44.37Q395.11 38.84 398.64 36.77Q402.17 34.7 407.04 34.7H409.81V45.15H405.77Q401.01 45.15 398.08 48.06Q395.14 50.97 395.14 56.28V82.0ZM413.12 82.0V35.22H425.04V82.0ZM413.12 30.37V18.0H425.04V30.37ZM455.39 83.03Q448.49 83.03 442.84 79.86Q437.18 76.69 433.83 71.16Q430.47 65.63 430.47 58.6Q430.47 51.51 433.82 46.02Q437.17 40.54 442.82 37.37Q448.47 34.19 455.39 34.19Q462.31 34.19 467.92 37.36Q473.53 40.52 476.87 46.01Q480.21 51.49 480.21 58.6Q480.21 65.64 476.85 71.17Q473.49 76.7 467.88 79.87Q462.27 83.03 455.39 83.03ZM455.39 72.21Q459.08 72.21 461.86 70.47Q464.65 68.74 466.26 65.65Q467.86 62.56 467.86 58.6Q467.86 54.64 466.26 51.6Q464.65 48.56 461.86 46.79Q459.08 45.02 455.39 45.02Q451.7 45.02 448.87 46.79Q446.05 48.56 444.43 51.6Q442.82 54.64 442.82 58.6Q442.82 62.56 444.43 65.65Q446.05 68.74 448.87 70.47Q451.7 72.21 455.39 72.21Z"/>
</g>
<path d="M108 488L250 308H446L310 488Z" fill="#f2c995" />
<path d="M108 488H310V496H108Z" fill="#a46b46" />
<path d="M239 326h191" fill="none" stroke="#dfac74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
<path d="M217 353h191" fill="none" stroke="#dfac74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
<path d="M195 380h191" fill="none" stroke="#dfac74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
<path d="M173 407h191" fill="none" stroke="#dfac74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
<path d="M151 434h191" fill="none" stroke="#dfac74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
<path d="M129 461h191" fill="none" stroke="#dfac74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
<g transform="translate(303 337) scale(0.86)" >
<ellipse cx="5" cy="0" rx="27" ry="7" fill="#28477444" />
<rect x="-14" y="-25" width="28" height="26" rx="4" fill="#346ff2" />
<rect x="-6" y="-17" width="12" height="5" rx="0" fill="#f7fcff" />
<path d="M0-56v-11" fill="none" stroke="#10253e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<ellipse cx="0" cy="-68" rx="5" ry="5" fill="#346ff2" />
<rect x="-22" y="-56" width="44" height="34" rx="7" fill="#f7fcff" />
<rect x="-17" y="-50" width="34" height="21" rx="4" fill="#132c49" />
<g class="cf-eyes" style="animation-delay:-0.0s">
<rect x="-8" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
<rect x="5" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
</g>
<g transform="translate(-19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-0.0s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#346ff2" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
<g transform="translate(19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-0.64s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#346ff2" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
</g>
<g transform="translate(370 337) scale(0.86)" >
<ellipse cx="5" cy="0" rx="27" ry="7" fill="#28477444" />
<rect x="-14" y="-25" width="28" height="26" rx="4" fill="#8055bb" />
<rect x="-6" y="-17" width="12" height="5" rx="0" fill="#f7fcff" />
<path d="M0-56v-11" fill="none" stroke="#10253e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<ellipse cx="0" cy="-68" rx="5" ry="5" fill="#8055bb" />
<rect x="-22" y="-56" width="44" height="34" rx="7" fill="#f7fcff" />
<rect x="-17" y="-50" width="34" height="21" rx="4" fill="#132c49" />
<g class="cf-eyes" style="animation-delay:-1.6s">
<rect x="-8" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
<rect x="5" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
</g>
<g transform="translate(-19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-0.8s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#8055bb" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
<g transform="translate(19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-1.44s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#8055bb" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
</g>
<path d="M242 348l23-20h142l-22 20Z" fill="#f7fcff" />
<rect x="242" y="348" width="143" height="9" rx="0" fill="#405e7f" />
<path d="M289 339h29" fill="none" stroke="#547798" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M355 339h29" fill="none" stroke="#547798" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<g transform="translate(221 404) scale(1)" color="#1857ca">
<g class="cf-think">
<use href="#cf-person" transform="translate(0 0) scale(1)"/>
</g>
</g>
<g transform="translate(289 406) scale(1)" color="#132c49">
<g class="cf-think">
<use href="#cf-person" transform="translate(0 0) scale(1)"/>
</g>
</g>
<g transform="translate(166 438) scale(1)" color="#008a80">
<g class="cf-think">
<use href="#cf-person" transform="translate(0 0) scale(1)"/>
</g>
</g>
<ellipse cx="232" cy="439" rx="70" ry="29" fill="#b67c4b" />
<ellipse cx="232" cy="428" rx="70" ry="28" fill="#ee9f54" />
<path d="M201 431l15-19h35l-14 19Z" fill="#f7fcff" />
<path d="M219 419h19m-22 6h16" fill="none" stroke="#346ff2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
<g transform="translate(255 472) scale(1)" color="#db5824">
<use href="#cf-person" transform="translate(0 0) scale(1)"/>
<rect x="-15" y="-57" width="30" height="29" rx="5" fill="#10253e" />
<rect x="-21" y="-27" width="42" height="30" rx="6" fill="#405e7f" />
</g>
<g transform="translate(467 369) scale(1)" >
<g transform="translate(62 -23) scale(0.96)" >
<ellipse cx="5" cy="0" rx="27" ry="7" fill="#28477444" />
<rect x="-14" y="-25" width="28" height="26" rx="4" fill="#346ff2" />
<rect x="-6" y="-17" width="12" height="5" rx="0" fill="#f7fcff" />
<path d="M0-56v-11" fill="none" stroke="#10253e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<ellipse cx="0" cy="-68" rx="5" ry="5" fill="#346ff2" />
<rect x="-22" y="-56" width="44" height="34" rx="7" fill="#f7fcff" />
<rect x="-17" y="-50" width="34" height="21" rx="4" fill="#132c49" />
<g class="cf-eyes" style="animation-delay:-0.0s">
<rect x="-8" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
<rect x="5" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
</g>
<g transform="translate(-19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-0.0s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#346ff2" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
<g transform="translate(19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-0.64s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#346ff2" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
</g>
<g transform="translate(156 -23) scale(0.96)" >
<ellipse cx="5" cy="0" rx="27" ry="7" fill="#28477444" />
<rect x="-14" y="-25" width="28" height="26" rx="4" fill="#078679" />
<rect x="-6" y="-17" width="12" height="5" rx="0" fill="#f7fcff" />
<path d="M0-56v-11" fill="none" stroke="#10253e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<ellipse cx="0" cy="-68" rx="5" ry="5" fill="#078679" />
<rect x="-22" y="-56" width="44" height="34" rx="7" fill="#f7fcff" />
<rect x="-17" y="-50" width="34" height="21" rx="4" fill="#132c49" />
<g class="cf-eyes" style="animation-delay:-0.8s">
<rect x="-8" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
<rect x="5" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
</g>
<g transform="translate(-19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-0.4s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#078679" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
<g transform="translate(19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-1.04s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#078679" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
</g>
<g transform="translate(250 -23) scale(0.96)" >
<ellipse cx="5" cy="0" rx="27" ry="7" fill="#28477444" />
<rect x="-14" y="-25" width="28" height="26" rx="4" fill="#ed5929" />
<rect x="-6" y="-17" width="12" height="5" rx="0" fill="#f7fcff" />
<path d="M0-56v-11" fill="none" stroke="#10253e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<ellipse cx="0" cy="-68" rx="5" ry="5" fill="#ed5929" />
<rect x="-22" y="-56" width="44" height="34" rx="7" fill="#f7fcff" />
<rect x="-17" y="-50" width="34" height="21" rx="4" fill="#132c49" />
<g class="cf-eyes" style="animation-delay:-1.6s">
<rect x="-8" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
<rect x="5" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
</g>
<g transform="translate(-19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-0.8s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#ed5929" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
<g transform="translate(19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-1.44s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#ed5929" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
</g>
<g transform="translate(344 -23) scale(0.96)" >
<ellipse cx="5" cy="0" rx="27" ry="7" fill="#28477444" />
<rect x="-14" y="-25" width="28" height="26" rx="4" fill="#8551c9" />
<rect x="-6" y="-17" width="12" height="5" rx="0" fill="#f7fcff" />
<path d="M0-56v-11" fill="none" stroke="#10253e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<ellipse cx="0" cy="-68" rx="5" ry="5" fill="#8551c9" />
<rect x="-22" y="-56" width="44" height="34" rx="7" fill="#f7fcff" />
<rect x="-17" y="-50" width="34" height="21" rx="4" fill="#132c49" />
<g class="cf-eyes" style="animation-delay:-2.4000000000000004s">
<rect x="-8" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
<rect x="5" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
</g>
<g transform="translate(-19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-1.2000000000000002s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#8551c9" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
<g transform="translate(19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-1.8400000000000003s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#8551c9" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
</g>
<path d="M-18 0l26-35h394L378 0Z" fill="#637d99" />
<rect x="-18" y="0" width="396" height="23" rx="2" fill="#132c49" />
<path d="M378 0l24-35v20l-24 38Z" fill="#405e7f" />
<path d="M0-5l17-25h376L376-5Z" fill="#7491ad" />
<path d="M0-16H380" stroke="#a6c2d9" stroke-width="22" stroke-dasharray="3 21" transform="skewX(-32)" class="cf-roll"/>
<rect x="-18" y="-4" width="396" height="6" rx="0" fill="#346ff2" />
<rect x="-12" y="5" width="92" height="12" rx="2" fill="#346ff2" />
<rect x="13" y="9" width="42" height="4" rx="1" fill="#1ad3b7" />
<rect x="13" y="9" width="42" height="4" rx="1" fill="#f7fcff" class="cf-scan" style="animation-delay:-0.0s"/>
<rect x="85" y="5" width="92" height="12" rx="2" fill="#078679" />
<rect x="110" y="9" width="42" height="4" rx="1" fill="#1ad3b7" />
<rect x="110" y="9" width="42" height="4" rx="1" fill="#f7fcff" class="cf-scan" style="animation-delay:-0.4s"/>
<rect x="182" y="5" width="92" height="12" rx="2" fill="#ed5929" />
<rect x="207" y="9" width="42" height="4" rx="1" fill="#1ad3b7" />
<rect x="207" y="9" width="42" height="4" rx="1" fill="#f7fcff" class="cf-scan" style="animation-delay:-0.8s"/>
<rect x="279" y="5" width="92" height="12" rx="2" fill="#8551c9" />
<rect x="304" y="9" width="42" height="4" rx="1" fill="#1ad3b7" />
<rect x="304" y="9" width="42" height="4" rx="1" fill="#f7fcff" class="cf-scan" style="animation-delay:-1.2000000000000002s"/>
<g clip-path="url(#cf-track)">
<g transform="translate(-49 -6) scale(1)" color="#ff712b">
<g class="cf-send" style="animation-delay:-0.35s">
<use href="#cf-box" transform="translate(0 0) scale(1)"/>
</g>
</g>
<g transform="translate(-49 -6) scale(1)" color="#ff712b">
<g class="cf-send" style="animation-delay:-3.017s">
<use href="#cf-box" transform="translate(0 0) scale(1)"/>
</g>
</g>
<g transform="translate(-49 -6) scale(1)" color="#ff712b">
<g class="cf-send" style="animation-delay:-5.683999999999999s">
<use href="#cf-box" transform="translate(0 0) scale(1)"/>
</g>
</g>
</g>
</g>
<g transform="translate(393 473) scale(1)" >
<g transform="translate(62 -23) scale(0.96)" >
<ellipse cx="5" cy="0" rx="27" ry="7" fill="#28477444" />
<rect x="-14" y="-25" width="28" height="26" rx="4" fill="#346ff2" />
<rect x="-6" y="-17" width="12" height="5" rx="0" fill="#f7fcff" />
<path d="M0-56v-11" fill="none" stroke="#10253e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<ellipse cx="0" cy="-68" rx="5" ry="5" fill="#346ff2" />
<rect x="-22" y="-56" width="44" height="34" rx="7" fill="#f7fcff" />
<rect x="-17" y="-50" width="34" height="21" rx="4" fill="#132c49" />
<g class="cf-eyes" style="animation-delay:-0.8s">
<rect x="-8" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
<rect x="5" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
</g>
<g transform="translate(-19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-0.4s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#346ff2" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
<g transform="translate(19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-1.04s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#346ff2" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
</g>
<g transform="translate(156 -23) scale(0.96)" >
<ellipse cx="5" cy="0" rx="27" ry="7" fill="#28477444" />
<rect x="-14" y="-25" width="28" height="26" rx="4" fill="#078679" />
<rect x="-6" y="-17" width="12" height="5" rx="0" fill="#f7fcff" />
<path d="M0-56v-11" fill="none" stroke="#10253e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<ellipse cx="0" cy="-68" rx="5" ry="5" fill="#078679" />
<rect x="-22" y="-56" width="44" height="34" rx="7" fill="#f7fcff" />
<rect x="-17" y="-50" width="34" height="21" rx="4" fill="#132c49" />
<g class="cf-eyes" style="animation-delay:-1.6s">
<rect x="-8" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
<rect x="5" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
</g>
<g transform="translate(-19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-0.8s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#078679" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
<g transform="translate(19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-1.44s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#078679" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
</g>
<g transform="translate(250 -23) scale(0.96)" >
<ellipse cx="5" cy="0" rx="27" ry="7" fill="#28477444" />
<rect x="-14" y="-25" width="28" height="26" rx="4" fill="#ed5929" />
<rect x="-6" y="-17" width="12" height="5" rx="0" fill="#f7fcff" />
<path d="M0-56v-11" fill="none" stroke="#10253e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<ellipse cx="0" cy="-68" rx="5" ry="5" fill="#ed5929" />
<rect x="-22" y="-56" width="44" height="34" rx="7" fill="#f7fcff" />
<rect x="-17" y="-50" width="34" height="21" rx="4" fill="#132c49" />
<g class="cf-eyes" style="animation-delay:-2.4000000000000004s">
<rect x="-8" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
<rect x="5" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
</g>
<g transform="translate(-19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-1.2000000000000002s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#ed5929" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
<g transform="translate(19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-1.8400000000000003s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#ed5929" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
</g>
<g transform="translate(344 -23) scale(0.96)" >
<ellipse cx="5" cy="0" rx="27" ry="7" fill="#28477444" />
<rect x="-14" y="-25" width="28" height="26" rx="4" fill="#8551c9" />
<rect x="-6" y="-17" width="12" height="5" rx="0" fill="#f7fcff" />
<path d="M0-56v-11" fill="none" stroke="#10253e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<ellipse cx="0" cy="-68" rx="5" ry="5" fill="#8551c9" />
<rect x="-22" y="-56" width="44" height="34" rx="7" fill="#f7fcff" />
<rect x="-17" y="-50" width="34" height="21" rx="4" fill="#132c49" />
<g class="cf-eyes" style="animation-delay:-3.2s">
<rect x="-8" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
<rect x="5" y="-44" width="4" height="9" rx="1" fill="#1ad3b7" />
</g>
<g transform="translate(-19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-1.6s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#8551c9" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
<g transform="translate(19 -9) scale(1)" >
<g class="cf-work" style="animation-delay:-2.24s">
<rect x="-5" y="-10" width="10" height="18" rx="5" fill="#8551c9" />
<ellipse cx="0" cy="6" rx="6" ry="6" fill="#10253e" />
</g>
</g>
</g>
<path d="M-18 0l26-35h394L378 0Z" fill="#637d99" />
<rect x="-18" y="0" width="396" height="23" rx="2" fill="#132c49" />
<path d="M378 0l24-35v20l-24 38Z" fill="#405e7f" />
<path d="M0-5l17-25h376L376-5Z" fill="#7491ad" />
<path d="M0-16H380" stroke="#a6c2d9" stroke-width="22" stroke-dasharray="3 21" transform="skewX(-32)" class="cf-roll"/>
<rect x="-18" y="-4" width="396" height="6" rx="0" fill="#1ad3b7" />
<rect x="-12" y="5" width="92" height="12" rx="2" fill="#346ff2" />
<rect x="13" y="9" width="42" height="4" rx="1" fill="#1ad3b7" />
<rect x="13" y="9" width="42" height="4" rx="1" fill="#f7fcff" class="cf-scan" style="animation-delay:-0.0s"/>
<rect x="85" y="5" width="92" height="12" rx="2" fill="#078679" />
<rect x="110" y="9" width="42" height="4" rx="1" fill="#1ad3b7" />
<rect x="110" y="9" width="42" height="4" rx="1" fill="#f7fcff" class="cf-scan" style="animation-delay:-0.4s"/>
<rect x="182" y="5" width="92" height="12" rx="2" fill="#ed5929" />
<rect x="207" y="9" width="42" height="4" rx="1" fill="#1ad3b7" />
<rect x="207" y="9" width="42" height="4" rx="1" fill="#f7fcff" class="cf-scan" style="animation-delay:-0.8s"/>
<rect x="279" y="5" width="92" height="12" rx="2" fill="#8551c9" />
<rect x="304" y="9" width="42" height="4" rx="1" fill="#1ad3b7" />
<rect x="304" y="9" width="42" height="4" rx="1" fill="#f7fcff" class="cf-scan" style="animation-delay:-1.2000000000000002s"/>
<g clip-path="url(#cf-track)">
<g transform="translate(-49 -6) scale(1)" color="#00ac9d">
<g class="cf-send" style="animation-delay:-1.5499999999999998s">
<use href="#cf-box" transform="translate(0 0) scale(1)"/>
</g>
</g>
<g transform="translate(-49 -6) scale(1)" color="#00ac9d">
<g class="cf-send" style="animation-delay:-4.217s">
<use href="#cf-box" transform="translate(0 0) scale(1)"/>
</g>
</g>
<g transform="translate(-49 -6) scale(1)" color="#00ac9d">
<g class="cf-send" style="animation-delay:-6.8839999999999995s">
<use href="#cf-box" transform="translate(0 0) scale(1)"/>
</g>
</g>
</g>
</g>
<path d="M825 475l130-166h109L938 475Z" fill="#5e7993" />
<path d="M952 315h98" fill="none" stroke="#9db8cb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M942 328h98" fill="none" stroke="#9db8cb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M932 341h98" fill="none" stroke="#9db8cb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M922 354h98" fill="none" stroke="#9db8cb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M912 367h98" fill="none" stroke="#9db8cb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M902 380h98" fill="none" stroke="#9db8cb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M892 393h98" fill="none" stroke="#9db8cb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M882 406h98" fill="none" stroke="#9db8cb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M872 419h98" fill="none" stroke="#9db8cb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M862 432h98" fill="none" stroke="#9db8cb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M852 445h98" fill="none" stroke="#9db8cb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M842 458h98" fill="none" stroke="#9db8cb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<g transform="translate(969 332) scale(1)" color="#00ad9f">
<use href="#cf-box" transform="translate(0 0) scale(1.14)"/>
<use href="#cf-box" transform="translate(40 0) scale(1.14)"/>
<use href="#cf-box" transform="translate(39 -32) scale(1.14)"/>
</g>
<g transform="translate(929 381) scale(1)" color="#00ad9f">
<use href="#cf-box" transform="translate(0 0) scale(1.14)"/>
<use href="#cf-box" transform="translate(40 0) scale(1.14)"/>
<use href="#cf-box" transform="translate(39 -32) scale(1.14)"/>
</g>
<g transform="translate(891 430) scale(1)" color="#00ad9f">
<use href="#cf-box" transform="translate(0 0) scale(1.14)"/>
<use href="#cf-box" transform="translate(40 0) scale(1.14)"/>
<use href="#cf-box" transform="translate(39 -32) scale(1.14)"/>
</g>
<g transform="translate(856 469) scale(1)" color="#00ad9f">
<use href="#cf-box" transform="translate(0 0) scale(1.14)"/>
<use href="#cf-box" transform="translate(40 0) scale(1.14)"/>
<use href="#cf-box" transform="translate(39 -32) scale(1.14)"/>
</g>
<g transform="translate(1023 277) scale(1)" >
<ellipse cx="0" cy="0" rx="24" ry="24" fill="#12ac8d" stroke="#e4fff8" stroke-width="5"/>
<path d="M-10 0l7 7 14-16" fill="none" stroke="#f7fcff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
</g>
<use href="#cf-pine" transform="translate(1027 463) scale(1.05)"/>
<use href="#cf-pine" transform="translate(1075 448) scale(0.77)"/>
<use href="#cf-pine" transform="translate(85 473) scale(0.91)"/>
<g mask="url(#cf-edges)">
<path d="M0 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M27 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M54 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M81 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M108 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M135 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M162 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M189 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M216 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M243 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M270 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M297 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M324 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M351 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M378 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M405 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M432 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M459 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M486 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M513 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M540 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M567 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M594 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M621 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M648 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M675 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M702 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M729 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M756 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M783 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M810 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M837 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M864 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M891 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M918 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M945 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M972 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M999 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M1026 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M1053 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M1080 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M1107 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M1134 528l-13 40" fill="none" stroke="#536883" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
<path d="M0 535h1160" fill="none" stroke="#132c49" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M0 559h1160" fill="none" stroke="#132c49" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<g class="cf-trip">
<g transform="translate(126 543) scale(1)" >
<ellipse cx="18" cy="7" rx="12" ry="12" fill="#10253e" />
<ellipse cx="18" cy="7" rx="5" ry="5" fill="#90aaca" />
<ellipse cx="86" cy="7" rx="12" ry="12" fill="#10253e" />
<ellipse cx="86" cy="7" rx="5" ry="5" fill="#90aaca" />
<rect x="-9" y="-2" width="124" height="8" rx="0" fill="#10253e" />
<g transform="translate(8 -12) scale(0.92)" color="#0aa899">
<use href="#cf-box" transform="translate(0 0) scale(1)"/>
</g>
<g transform="translate(48 -12) scale(0.92)" color="#0aa899">
<use href="#cf-box" transform="translate(0 0) scale(1)"/>
</g>
<rect x="0" y="-15" width="110" height="16" rx="3" fill="#346ff2" />
</g>
<g transform="translate(243 543) scale(1)" >
<ellipse cx="18" cy="7" rx="12" ry="12" fill="#10253e" />
<ellipse cx="18" cy="7" rx="5" ry="5" fill="#90aaca" />
<ellipse cx="86" cy="7" rx="12" ry="12" fill="#10253e" />
<ellipse cx="86" cy="7" rx="5" ry="5" fill="#90aaca" />
<rect x="-9" y="-2" width="124" height="8" rx="0" fill="#10253e" />
<g transform="translate(8 -12) scale(0.92)" color="#0aa899">
<use href="#cf-box" transform="translate(0 0) scale(1)"/>
</g>
<g transform="translate(48 -12) scale(0.92)" color="#0aa899">
<use href="#cf-box" transform="translate(0 0) scale(1)"/>
</g>
<rect x="0" y="-15" width="110" height="16" rx="3" fill="#346ff2" />
</g>
<g transform="translate(360 543) scale(1)" >
<ellipse cx="18" cy="7" rx="12" ry="12" fill="#10253e" />
<ellipse cx="18" cy="7" rx="5" ry="5" fill="#90aaca" />
<ellipse cx="86" cy="7" rx="12" ry="12" fill="#10253e" />
<ellipse cx="86" cy="7" rx="5" ry="5" fill="#90aaca" />
<rect x="-9" y="-2" width="124" height="8" rx="0" fill="#10253e" />
<g transform="translate(8 -12) scale(0.92)" color="#0aa899">
<use href="#cf-box" transform="translate(0 0) scale(1)"/>
</g>
<g transform="translate(48 -12) scale(0.92)" color="#0aa899">
<use href="#cf-box" transform="translate(0 0) scale(1)"/>
</g>
<rect x="0" y="-15" width="110" height="16" rx="3" fill="#346ff2" />
</g>
<g transform="translate(477 543) scale(1)" >
<ellipse cx="18" cy="7" rx="12" ry="12" fill="#10253e" />
<ellipse cx="18" cy="7" rx="5" ry="5" fill="#90aaca" />
<ellipse cx="86" cy="7" rx="12" ry="12" fill="#10253e" />
<ellipse cx="86" cy="7" rx="5" ry="5" fill="#90aaca" />
<rect x="-9" y="-2" width="124" height="8" rx="0" fill="#10253e" />
<path d="M0 0v-65h62l18 32h28l12 33Z" fill="#ff712b" />
<path d="M12-55h45l11 23H12Z" fill="#132c49" />
<rect x="0" y="-71" width="66" height="9" rx="2" fill="#10253e" />
<rect x="0" y="-14" width="114" height="7" rx="0" fill="#f7fcff" />
<rect x="99" y="-29" width="12" height="10" rx="2" fill="#ffb62e" />
</g>
</g>
</g>
<g class="cf-fly">
<g transform="translate(238 144) scale(0.84)" >
<path d="M-35 36l-11 38m119-33 14 34M-91 72h224l18-11" fill="none" stroke="#607c99" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
<path d="M-61 0L-182-18l-35-62 29-1 29 54L11-31Z" fill="#132c49" />
<path d="M-216-77l28-6 6 17-29 6Z" fill="#ff712b" />
<path d="M-40 27l-135-34-22-26L-13-9Z" fill="url(#cf-orange)" />
<path d="M-59 27l-109-31-4-12L-30 7Z" fill="#ce4717" />
<path d="M-172-4l-32 14 31 6 51-8Z" fill="#f7fcff" />
<path d="M-58-12Q-57-66 26-66Q98-70 136-5Q155 43 107 53L21 62Q-77 54-58-12Z" fill="url(#cf-orange)" />
<path d="M-48 27Q9 47 139 25Q124 65 9 59Q-29 57-48 27Z" fill="#f7fcff" />
<path d="M-35-46Q-19-73 50-67L69-46Z" fill="#ff842b" />
<path d="M42-57Q114-58 140-1Q151 24 126 31L65 33Q40 33 33 13L22-29Z" fill="url(#cf-glass)" />
<path d="M33-35l17-17q37 0 58 17l10 17-74 4Z" fill="#112d49" />
<path d="M75-52q37 9 55 44" fill="none" stroke="#80a8c9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<path d="M40-32l12 63" fill="none" stroke="#96aec5" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M-45-34l48 6 3 45-48-5Z" fill="#10253e" />
<path d="M-39-27l36 5 2 29-35-3Z" fill="#255678" />
<path d="M-48 18l66 7" fill="none" stroke="#f7fcff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<path d="M7-32l4 58" fill="none" stroke="#cc4419" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
<path d="M-30-48l-2 8" fill="none" stroke="#10253e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<path d="M-21-48l-2 8" fill="none" stroke="#10253e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<path d="M-12-48l-2 8" fill="none" stroke="#10253e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<path d="M-21 50l-8 39m99-37-9 44" fill="none" stroke="#88a2ba" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
<path d="M-86 83l177 15 21-12" fill="none" stroke="var(--blade)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
<rect x="96" y="34" width="14" height="5" rx="2" fill="#ffb62e" />
<rect x="-9" y="-80" width="9" height="22" rx="0" fill="#405e7f" />
<rect x="-25" y="-68" width="46" height="7" rx="2" fill="#132c49" />
<g transform="translate(-177 -16) scale(1)" >
<g class="cf-tail">
<path d="M-30 0h60M0-30v60" fill="none" stroke="var(--blade)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
</g>
<ellipse cx="0" cy="0" rx="6" ry="6" fill="#f7fcff" />
</g>
<g transform="translate(-5 -80) rotate(-5) scale(1 .222)">
<ellipse cx="0" cy="0" rx="246" ry="246" fill="#3879d00a" stroke="#6585a544" stroke-width="3"/>
<g class="cf-spin">
<g transform="rotate(0)">
<path d="M0-7L242-10L246 7L0 7Z" fill="var(--blade)" />
<path d="M226-10L242-10L246 7H227Z" fill="#ffb62e" />
</g>
<g transform="rotate(90)">
<path d="M0-7L242-10L246 7L0 7Z" fill="var(--blade)" />
<path d="M226-10L242-10L246 7H227Z" fill="#ffb62e" />
</g>
<g transform="rotate(180)">
<path d="M0-7L242-10L246 7L0 7Z" fill="var(--blade)" />
<path d="M226-10L242-10L246 7H227Z" fill="#ffb62e" />
</g>
<g transform="rotate(270)">
<path d="M0-7L242-10L246 7L0 7Z" fill="var(--blade)" />
<path d="M226-10L242-10L246 7H227Z" fill="#ffb62e" />
</g>
</g>
</g>
<rect x="-18" y="-87" width="26" height="13" rx="4" fill="#132c49" />
</g>
</g>
</svg>`
  const scene=root.querySelector('svg')
  const button=document.getElementById('hero-motion')
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let paused=motion.matches, visible=false
  function sync(){
    scene.classList.toggle('cf-dark',document.documentElement.dataset.tema==='escuro')
    scene.classList.toggle('cf-paused',paused||!visible||document.hidden)
    button.dataset.paused=String(paused)
    const en=document.documentElement.lang==='en'
    button.title=en?(paused?'Play illustration':'Pause illustration'):(paused?'Reproduzir ilustração':'Pausar ilustração')
    button.setAttribute('aria-label',button.title)
  }
  button.onclick=()=>{paused=!paused;sync()}
  motion.addEventListener('change',()=>{paused=motion.matches;sync()})
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(host)
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang','data-tema']})
  document.addEventListener('visibilitychange',sync)
  sync()
})()
