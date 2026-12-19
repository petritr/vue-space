export const rocketColors = {
  red: { main: '#ff5a5f', dark: '#c42f45' },
  orange: { main: '#ffa52e', dark: '#d9701a' },
  green: { main: '#4fd16b', dark: '#249a4c' },
  blue: { main: '#3ea6ff', dark: '#1c68cf' },
  purple: { main: '#a76bff', dark: '#6f38cc' },
  pink: { main: '#ff7ac0', dark: '#cf4292' },
} as const

export type RocketColor = keyof typeof rocketColors

export interface RocketOptions {
  color: RocketColor
  /** Emoji of the pilot in the window. */
  pilot: string
  flame?: boolean
  /** Degrees. Keeps the pilot upright when the whole picture is turned. */
  pilotRotation?: number
}

const OUTLINE = '#2b1a5a'
const BODY = 'M100 10C152 44 164 112 146 170H54C36 112 48 44 100 10Z'

/** The rocket points up. Without a flame the picture is a 200 x 200 square. */
export function rocketImageUrl({ color, pilot, flame = false, pilotRotation = 0 }: RocketOptions) {
  const { main, dark } = rocketColors[color] ?? rocketColors.red
  const height = flame ? 260 : 200

  const flameArt = `
    <g class="flame">
      <path d="M70 180C58 214 84 226 100 254C116 226 142 214 130 180Z" fill="#ff7a2e"/>
      <path d="M81 180C75 206 92 214 100 232C108 214 125 206 119 180Z" fill="#ffd23f" stroke="none"/>
      <path d="M91 180C89 194 96 200 100 210C104 200 111 194 109 180Z" fill="#fff6d5" stroke="none"/>
    </g>`

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${200 * 2}" height="${height * 2}" viewBox="0 0 200 ${height}">
    <style>
      .flame { transform-origin: 100px 180px; animation: flicker .28s ease-in-out infinite alternate }
      @keyframes flicker { from { transform: scale(1, .86) } to { transform: scale(.92, 1) } }
      @media (prefers-reduced-motion: reduce) { .flame { animation: none } }
    </style>
    <clipPath id="body"><path d="${BODY}"/></clipPath>
    <g stroke="${OUTLINE}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round">
      ${flame ? flameArt : ''}
      <path d="M72 166H128L122 186H78Z" fill="#8d86b8"/>
      <path d="M50 112C18 124 4 158 12 194C28 178 44 174 62 174Z" fill="${main}"/>
      <path d="M150 112C182 124 196 158 188 194C172 178 156 174 138 174Z" fill="${dark}"/>
      <path d="${BODY}" fill="#fffaf0"/>
      <g clip-path="url(#body)" stroke="none">
        <path d="M30 0H170V50Q100 70 30 50Z" fill="${main}"/>
        <path d="M30 150Q100 166 170 150V180H30Z" fill="${main}"/>
        <path d="M122 0C150 50 148 120 124 180H190V0Z" fill="${OUTLINE}" opacity=".2"/>
        <path d="M30 50Q100 70 170 50M30 150Q100 166 170 150" fill="none" stroke="${OUTLINE}" stroke-width="6"/>
      </g>
      <path d="${BODY}" fill="none"/>
      <circle cx="100" cy="104" r="42" fill="#ffd23f"/>
      <circle cx="100" cy="104" r="30" fill="#9be4ff" stroke-width="6"/>
    </g>
    <text x="100" y="104" font-size="44" text-anchor="middle" dominant-baseline="central" transform="rotate(${pilotRotation} 100 104)">${pilot}</text>
    <g fill="#fff">
      <path d="M77 97A25 25 0 0 1 92 81" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>
      <ellipse cx="80" cy="43" rx="5" ry="10" transform="rotate(28 80 43)" opacity=".8"/>
      <ellipse cx="32" cy="146" rx="4" ry="9" transform="rotate(24 32 146)" opacity=".6"/>
    </g>
  </svg>`

  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
