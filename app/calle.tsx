import s from "./scenery.module.css"

// The paving and the buildings share a vanishing point on the lagoon.
const horizon = 418
function wallY(x: number, y: number) {
  return horizon + ((320 - x) * (y - horizon)) / 100
}

function band(left: number, right: number, top: number, bottom: number) {
  return `M${left} ${wallY(left, top)}L${right} ${wallY(right, top)}V${wallY(right, bottom)}L${left} ${wallY(left, bottom)}Z`
}

function House({ near, lit }: { near: boolean; lit: boolean }) {
  const left = near ? -10 : 140
  const right = near ? 140 : 220
  const x = near ? 64 : 181
  const w = near ? 34 : 18
  const trim = lit ? "#ed995a" : "#996079"
  const dark = lit ? "#74383d" : "#352643"
  return (
    <g>
      <path
        d={band(left, right, near ? 139 : 177, 518)}
        fill={
          lit ? (near ? "#ea8252" : "#ffb160") : near ? "#744465" : "#b95d62"
        }
      />
      <path
        d={
          band(left, right, 180, 192) +
          band(left, right, 326, 335) +
          band(left, right, 503, 518)
        }
        fill={dark}
      />
      <path
        d={
          band(left, right, 192, 198) +
          band(left, right, 323, 327) +
          band(left, right, 501, 504)
        }
        fill={trim}
      />
      <path d={band(left, right, 336, 344)} fill="#4a213c" opacity=".27" />
      {[219, 360].map((top, i) => (
        <g key={top}>
          <g
            transform={`translate(${x} ${wallY(x, top)}) matrix(${w / 30} ${((horizon - top) * w) / 3000} 0 ${(320 - x) / 100} 0 0)`}
          >
            <path
              d="M-30 21Q-30 5 0 -7Q30 5 30 21V36H-30Z"
              stroke={trim}
              fill={dark}
              strokeWidth="6"
            />
          </g>
          <path
            d={band(x - w, x + w, top + 22, top + (i ? 96 : 81))}
            fill={dark}
            stroke={trim}
            strokeWidth={near ? 7 : 4}
          />
          {i === 0 ? (
            <>
              <path
                d={band(x - w * 0.8, x + w * 0.8, top + 25, top + 77)}
                fill={lit ? "#c55d3c" : "#f0985e"}
              />
              <path
                d={
                  band(x - 2, x + 2, top + 12, top + 80) +
                  band(x - w, x + w, top + 48, top + 51)
                }
                fill={dark}
              />
              {[-1, 1].map((side) => {
                const a = x + side * w * 1.52
                return (
                  <g key={side}>
                    <path
                      d={band(a - w * 0.34, a + w * 0.34, top + 20, top + 83)}
                      fill={lit ? "#245355" : "#36324a"}
                    />
                    {Array.from({ length: 10 }, (_, i) => (
                      <path
                        key={i}
                        d={band(
                          a - w * 0.26,
                          a + w * 0.26,
                          top + 24 + i * 5,
                          top + 26 + i * 5
                        )}
                        fill={lit ? "#5b7560" : "#57506a"}
                      />
                    ))}
                  </g>
                )
              })}
            </>
          ) : (
            <>
              <path
                d={band(x - w, x + w, top + 28, 513)}
                fill={dark}
                stroke={trim}
                strokeWidth={near ? 7 : 4}
              />
              {[-1, 1].map((side) => (
                <g key={side}>
                  <path
                    d={
                      band(x + side * w * 0.11, x + side * w * 0.83, 394, 446) +
                      band(x + side * w * 0.11, x + side * w * 0.83, 453, 503)
                    }
                    fill={lit ? "#954636" : "#58304c"}
                  />
                  <circle
                    cx={x + side * w * 0.21}
                    cy={wallY(x + side * w * 0.21, 451)}
                    r={near ? 4 : 2.4}
                    fill="#fcb253"
                  />
                </g>
              ))}
              <path d={band(x - w - 6, x + w + 6, 511, 518)} fill={trim} />
            </>
          )}
        </g>
      ))}
      <path
        d={band(right - 5, right, near ? 139 : 177, 518)}
        fill="#ffb356"
        opacity=".7"
      />
      <path d={band(x - w * 1.65, x + w * 1.65, 301, 309)} fill={trim} />
      <g
        transform={`translate(${x} ${wallY(x, 302)}) matrix(${w / 30} ${(1.16 * w) / 30} 0 ${w / 31} 0 0)`}
      >
        <path
          d="M-56 -38H56V0H-56Z"
          stroke="#382c40"
          strokeWidth="4"
          fill="none"
        />
        {[-45, -30, -15, 0, 15, 30, 45].map((a) => (
          <path
            key={a}
            d={`M${a} -38q-8 22 0 37`}
            stroke="#382c40"
            strokeWidth="3"
            fill="none"
          />
        ))}
        <use href="#calle-flowers" transform="translate(-48 -31)" />
      </g>
    </g>
  )
}

function Shore() {
  return (
    <g>
      <path
        d="M100 414V376H182V351H212V385H252V375H278V390H337V371H390V360H460V414Z"
        fill="#dc6852"
      />
      <path
        d="M163 421V390H196V371H231V383H273V397H345V367H388V345H428V369H490V421Z"
        fill="#a24b53"
      />
      <g fill="#803e54">
        <path d="M357 401V337H397V401M352 338Q352 316 368 307L376 298L386 308Q400 317 401 338ZM374 309V292H379V309Z" />
        <path d="M387 392V316H410V392M385 315L398 268L412 315Z" />
        <path d="M192 406V350H219V406M188 350L205 317L222 350Z" />
      </g>
      <path
        d="M366 348v19m11 -19v19m11 -19v19m8 -44v12m7 -12v12"
        stroke="#ffb15e"
        strokeWidth="4"
      />
      <path d="M150 420H490" stroke="#6c3a53" strokeWidth="8" />
    </g>
  )
}

function Lagoon() {
  return (
    <g>
      <path d="M80 422H560V550H80Z" fill="url(#lagoon)" />
      <g className={s.ripples}>
        {Array.from({ length: 17 }, (_, i) => (
          <path
            key={i}
            d={`M${280 + ((i * 29) % 40) - i} ${425 + i * 5}h${16 + (i % 4) * 10}`}
            stroke="#ffe494"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
      </g>
      <g className={s.gondola}>
        <path
          d="M232 462Q307 490 377 458Q365 480 338 482H277Q241 479 232 462"
          fill="#392f4b"
        />
        <path
          d="M369 468Q382 462 377 442L384 440L382 456L375 469"
          fill="#392f4b"
        />
        <path d="M282 472L288 461H313L321 473" fill="#854055" />
        <path d="M286 461H313" stroke="#ffd274" strokeWidth="3" />
        <path d="M261 486H352M295 491H365" stroke="#72485c" strokeWidth="3" />
      </g>
      {[243, 405].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i ? 417 : 435})`}>
          <path d="M-6 71V0H6V71" fill="#f6ad71" />
          <path
            d="M-6 13L6 5M-6 29L6 21M-6 45L6 37M-6 61L6 53"
            stroke="#ab4546"
            strokeWidth="7"
          />
          <path d="M-8 1L0 -12L8 1Z" fill="#4b3245" />
        </g>
      ))}
    </g>
  )
}

function Lantern() {
  return (
    <g transform="translate(456 245)">
      <path
        d="M-2 12V-9H54M4 -9Q34 -9 48 32"
        stroke="#44263b"
        strokeWidth="6"
        fill="none"
      />
      <circle r="61" cy="39" fill="url(#lampHalo)" className={s.lamplight} />
      <path d="M-23 23L-6 9H4L21 23Z" fill="#422338" />
      <path
        d="M-20 24H18L12 62H-14Z"
        fill="#ffda78"
        stroke="#422338"
        strokeWidth="5"
      />
      <path d="M-2 24V62" stroke="#663033" strokeWidth="3" />
      <circle cx="-1" cy="67" r="5" fill="#44263b" />
    </g>
  )
}

function litWindow(center: number, width: number) {
  const left = center - width
  const right = center + width
  return (
    band(left, center - 2, 244, 267) +
    band(center + 2, right, 244, 267) +
    band(left, center - 2, 270, 293) +
    band(center + 2, right, 270, 293)
  )
}

function NightSky() {
  return (
    <g className={s.nightSky}>
      <defs>
        <linearGradient
          id="midnight"
          x2="0"
          y2="180"
          gradientUnits="userSpaceOnUse"
          y1="-600"
        >
          <stop stopColor="#111536" />
          <stop offset=".46" stopColor="#222854" />
          <stop offset=".8" stopColor="#515285" />
          <stop offset="1" stopColor="#ab647b" />
        </linearGradient>
        <radialGradient id="moonlight">
          <stop stopColor="#ffde9a" stopOpacity=".4" />
          <stop offset="1" stopColor="#ffdda6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M-20 -1000H660V420H-20Z" fill="url(#midnight)" />
      <g fill="#fff3cd">
        {Array.from({ length: 170 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 197 + i * i * 7) % 641}
            cy={85 - ((i * 339 + i * i) % 919)}
            r={0.65 + (i % 5) * 0.26}
            opacity={0.4 + (i % 4) * 0.18}
          />
        ))}
        {[
          [124, -423],
          [251, -364],
          [291, -151],
          [469, -218],
          [422, -499],
          [204, -44],
          [538, -541],
          [210, -252],
          [370, -95],
          [332, -611],
        ].map(([x, y], i) => (
          <path
            key={x}
            d={`M${x} ${y - 9}q1 8 6 9q-5 1 -6 9q-1 -8 -6 -9q5 -1 6 -9`}
            className={s.twinkle}
            style={{ animationDelay: -i * 0.41 + "s" }}
          />
        ))}
      </g>
      <g transform="translate(372 -289)">
        <circle r="124" fill="url(#moonlight)" />
        <path d="M12 -43A45 45 0 1 0 44 14A38 38 0 0 1 12 -43" fill="#ffebae" />
      </g>
    </g>
  )
}

export function Calle({ minute, solved }: { minute: number; solved: boolean }) {
  const progress = minute / 60
  const sunY = 211 + 162 * progress
  return (
    <svg
      className={s.calle}
      data-solved={solved}
      viewBox="0 0 640 800"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="lit-facades">
          <path d={band(-10, 140, 139, 518) + band(140, 220, 177, 518)} />
        </clipPath>
        <linearGradient id="evening" x2="0" y2="1">
          <stop stopColor="#845283" />
          <stop offset=".43" stopColor="#e57879" />
          <stop offset=".82" stopColor="#ffba59" />
          <stop offset="1" stopColor="#ffdf88" />
        </linearGradient>
        <linearGradient id="lagoon" x2="0" y2="1">
          <stop stopColor="#f49059" />
          <stop offset="1" stopColor="#815478" />
        </linearGradient>
        <radialGradient id="sunHalo">
          <stop stopColor="#fff5a4" />
          <stop offset=".46" stopColor="#ffce5c" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffb447" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lampHalo">
          <stop stopColor="#ffda5c" />
          <stop offset="1" stopColor="#ffb223" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lightPath" x2="0" y2=".38">
          <stop stopColor="#ffe294" />
          <stop offset=".72" stopColor="#ef8a4d" />
          <stop offset="1" stopColor="#e16341" />
        </linearGradient>
        <g id="calle-flowers">
          <path
            d="M0 5Q-10 -25 17 -17Q21 -39 46 -20Q71 -43 80 -19Q102 -24 104 6"
            fill="#254047"
          />
          {[5, 20, 36, 49, 61, 72, 88, 97].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={-6 - ((i * 7) % 17)}
              r={i % 2 ? 7 : 5}
              fill={["#ff794d", "#ce3951", "#ffa54f"][i % 3]}
            />
          ))}
        </g>
        <g id="pot">
          <ellipse rx="47" ry="9" fill="#44253b" opacity=".6" />
          <path d="M-41 -64H41L29 0H-30Z" fill="#9d4040" />
          <path d="M-46 -72H46V-55H-46Z" fill="#db643d" />
          <path
            d="M0 -63Q-62 -81 -62 -139Q-34 -133 -18 -99Q-22 -153 7 -182Q24 -141 15 -102Q30 -136 68 -145Q65 -90 0 -63"
            fill="#234549"
          />
          <path
            d="M0 -62Q-30 -122 -54 -125Q-30 -81 0 -62L5 -160L9 -87Q36 -125 60 -126Z"
            fill="#51775b"
          />
          <use href="#calle-flowers" x="-54" y="-62" />
        </g>
      </defs>
      <g className={s.camera}>
        <path d="M-480 -450H1120V420H-480Z" fill="url(#evening)" />
        <g
          className={s.settingSun}
          style={{
            transform: solved ? `translateY(${470 - sunY}px)` : undefined,
          }}
        >
          <g
            className={s.solarDisk}
            style={{ transform: `translate(295px,${sunY}px)` }}
          >
            <circle r="151" fill="url(#sunHalo)" />
            <circle r="48" fill="#fff5b4" />
          </g>
        </g>
        <path
          d="M196 304Q241 292 252 300L309 304M391 268L461 258L480 268"
          fill="#ffe6aa"
          opacity=".7"
        />
        <path
          d="M324 202q12 -1 18 9q7 -10 17 -10M370 225q9 -1 13 7q4 -7 13 -7"
          fill="none"
          stroke="#773950"
          strokeWidth="3"
        />
        {solved && <NightSky />}
        <g className={s.street}>
          <Shore />
          <Lagoon />
          <path d="M-640 518H1280V1800H-640" fill="#754562" />
          <path d="M222 518H418" stroke="#ffd28a" strokeWidth="8" />
          <path
            className={s.sunbeam}
            d="M227 518H418L1135 1620H445Z"
            fill="url(#lightPath)"
            style={{ transform: `skewX(${-14 + progress * 44}deg)` }}
          />
          <g stroke="#63374d" opacity=".48" strokeWidth="2">
            {[-6, -4, -2, 0, 2, 4, 6].map((i) => (
              <path key={i} d={`M${320 + i * 16} 518l${i * 128} 800`} />
            ))}
            {[518, 537, 562, 597, 649, 723, 834, 1020].map((y) => (
              <path key={y} d={`M-300 ${y}h1240`} />
            ))}
          </g>
          <House near={false} lit={false} />
          <House near lit={false} />
          <g transform="translate(640 0) scale(-1 1)">
            <House near={false} lit />
            <House near lit />
            <g clipPath="url(#lit-facades)">
              <path
                d="M0 -660H220V155L0 576Z"
                fill="#592d50"
                opacity=".57"
                className={s.wallShadow}
                style={{ transform: `translateY(${progress * 114}px)` }}
              />
            </g>
          </g>
          <path
            d="M-100 -500H0V740H-100ZM640 -500H740V740H640Z"
            fill="#432b45"
          />
          <path
            d="M115 682l48 32 31 51 -76 -44Z M425 553l48 73 87 18 -59 -38Z"
            fill="#542947"
            opacity=".28"
          />
          <path
            d="M98 11Q321 185 573 45"
            stroke="#462b42"
            strokeWidth="3"
            fill="none"
          />
          <g className={s.laundry}>
            <path
              d="M233 88Q266 97 300 102L292 185Q254 184 218 168Z"
              fill="#ffd7a0"
            />
            <path
              d="M222 151L292 168M221 158L292 175"
              fill="none"
              stroke="#dd6c53"
              strokeWidth="3"
            />
            <path
              d="M322 103L343 104Q352 119 365 103H387L406 131L387 143L379 134L380 172L329 175L330 135L320 145L302 130Z"
              fill="#ffcc87"
            />
          </g>
          <path
            d="M241 84l-3 15m55 -6l-2 15m39 -12v14m51 -14v14"
            stroke="#783844"
            strokeWidth="4"
          />
          <use href="#pot" transform="translate(177 587) scale(.5)" />
          <use href="#pot" transform="translate(491 609) scale(.61)" />
          <use href="#pot" transform="translate(70 726) scale(1.05)" />
          <use href="#pot" transform="translate(595 779) scale(1.16)" />
          <rect
            x="-300"
            y="-600"
            width="1240"
            height="2300"
            fill="#431249"
            className={s.dimming}
            style={{ opacity: solved ? 0 : progress * 0.13 }}
          />
        </g>
        {solved && (
          <g className={s.nightSky}>
            <path d="M-20 -900H660V1700H-20Z" fill="#161c4d" opacity=".11" />
            <g className={s.windowLight} fill="#ffc16b">
              <path d={litWindow(64, 27)} />
              <path
                transform="translate(640 0) scale(-1 1)"
                d={litWindow(181, 14)}
              />
            </g>
          </g>
        )}
        <Lantern />
      </g>
    </svg>
  )
}
