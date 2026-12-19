import type { Planet } from '@/types/planet'
import mercuryImg from '@/assets/images/planets/mercury.svg'
import venusImg from '@/assets/images/planets/venus.svg'
import earthImg from '@/assets/images/planets/earth.svg'
import marsImg from '@/assets/images/planets/mars.svg'
import jupiterImg from '@/assets/images/planets/jupiter.svg'
import saturnImg from '@/assets/images/planets/saturn.svg'
import uranusImg from '@/assets/images/planets/uranus.svg'
import neptuneImg from '@/assets/images/planets/neptune.svg'

export const planets: Planet[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    color: '#b5b5b5',
    image: mercuryImg,
    size: 12,
    orbitRadius: 0.15,
    orbitSpeed: 4.15,
    description: 'The smallest planet and closest to the Sun!',
    funComparison: 'Mercury is only slightly bigger than our Moon!',
    facts: [
      {
        title: 'Speed Demon',
        description: 'Mercury zooms around the Sun faster than any other planet — a year is only 88 Earth days!',
        icon: '💨',
      },
      {
        title: 'Hot and Cold',
        description:
          'During the day it reaches 430°C, but at night it drops to -180°C. Talk about extreme temperatures!',
        icon: '🌡️',
      },
      {
        title: 'Tiny but Mighty',
        description:
          'Mercury is the smallest planet in our solar system — you could fit 18 Mercurys inside Earth!',
        icon: '🔬',
      },
      {
        title: 'No Atmosphere',
        description:
          'Mercury has almost no atmosphere, so there is no weather, no wind, and no blue sky!',
        icon: '🌑',
      },
      {
        title: 'Crater Face',
        description:
          'Mercury is covered in craters from billions of years of asteroid impacts, just like our Moon!',
        icon: '☄️',
      },
    ],
    availableGames: ['asteroid-dodge', 'quiz-challenge'],
  },
  {
    id: 'venus',
    name: 'Venus',
    color: '#e8cda0',
    image: venusImg,
    size: 16,
    orbitRadius: 0.22,
    orbitSpeed: 1.62,
    description: "Earth's hot twin, covered in thick clouds!",
    funComparison: "Venus is almost the same size as Earth — they're like cosmic twins!",
    facts: [
      {
        title: 'Backward Spinner',
        description:
          'Venus spins the opposite direction from most planets! The Sun rises in the west and sets in the east.',
        icon: '🔄',
      },
      {
        title: 'Super Hot',
        description:
          "At 465°C, Venus is the hottest planet — even hotter than Mercury! It's hot enough to melt lead.",
        icon: '🔥',
      },
      {
        title: 'Slow Days',
        description:
          'A day on Venus is longer than its year! It takes 243 Earth days to spin once but only 225 days to orbit the Sun.',
        icon: '🐌',
      },
      {
        title: 'Evening Star',
        description:
          'Venus is so bright you can see it from Earth without a telescope! People call it the Morning or Evening Star.',
        icon: '⭐',
      },
      {
        title: 'Cloudy World',
        description:
          "Venus is wrapped in thick clouds of sulfuric acid — you'd never see the surface from above!",
        icon: '☁️',
      },
    ],
    availableGames: ['rock-collector', 'quiz-challenge'],
  },
  {
    id: 'earth',
    name: 'Earth',
    color: '#4da6ff',
    image: earthImg,
    size: 17,
    orbitRadius: 0.3,
    orbitSpeed: 1.0,
    description: "Our home! The only planet known to have life.",
    funComparison: 'Earth is the only planet not named after a Greek or Roman god!',
    facts: [
      {
        title: 'Water World',
        description: "About 71% of Earth's surface is covered in water — that's why it looks blue from space!",
        icon: '🌊',
      },
      {
        title: 'Perfect Distance',
        description:
          "Earth sits in the 'Goldilocks Zone' — not too hot, not too cold. Just right for life!",
        icon: '🎯',
      },
      {
        title: 'Magnetic Shield',
        description:
          "Earth's magnetic field protects us from harmful solar radiation like an invisible force field!",
        icon: '🛡️',
      },
      {
        title: 'One Moon',
        description: "Earth's Moon is the fifth largest in the solar system and controls our ocean tides!",
        icon: '🌙',
      },
      {
        title: 'Speedy Planet',
        description:
          "Earth zooms through space at about 107,000 km/h — but you can't feel it because everything moves with us!",
        icon: '🚀',
      },
    ],
    availableGames: ['asteroid-dodge', 'rock-collector', 'quiz-challenge'],
  },
  {
    id: 'mars',
    name: 'Mars',
    color: '#e05a3a',
    image: marsImg,
    size: 14,
    orbitRadius: 0.38,
    orbitSpeed: 0.53,
    description: 'The Red Planet — could humans live here someday?',
    funComparison: 'Mars has the tallest volcano in the solar system — more than twice as tall as Mount Everest!',
    facts: [
      {
        title: 'Red Planet',
        description:
          "Mars looks red because its soil is full of iron oxide — basically, it's covered in rust!",
        icon: '🔴',
      },
      {
        title: 'Olympus Mons',
        description:
          'Mars has the tallest volcano ever discovered — Olympus Mons is about 22 km high, more than twice as tall as Mount Everest!',
        icon: '🌋',
      },
      {
        title: 'Robot Explorers',
        description:
          'Several rovers have explored Mars, including Curiosity and Perseverance. They send photos back to Earth!',
        icon: '🤖',
      },
      {
        title: 'Two Tiny Moons',
        description:
          'Mars has two small moons called Phobos and Deimos — named after the Greek gods of fear and terror!',
        icon: '🌑',
      },
      {
        title: 'Similar Days',
        description:
          "A day on Mars is almost the same as Earth — 24 hours and 37 minutes. You'd barely notice the difference!",
        icon: '⏰',
      },
    ],
    availableGames: ['rock-collector', 'asteroid-dodge', 'quiz-challenge'],
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    color: '#c88b3a',
    image: jupiterImg,
    size: 30,
    orbitRadius: 0.5,
    orbitSpeed: 0.08,
    description: 'The largest planet — a giant ball of gas!',
    funComparison: 'Jupiter is so big that 1,300 Earths could fit inside it!',
    facts: [
      {
        title: 'Gas Giant',
        description:
          "Jupiter is made mostly of hydrogen and helium — it doesn't have a solid surface to stand on!",
        icon: '💨',
      },
      {
        title: 'Great Red Spot',
        description:
          "Jupiter's Great Red Spot is a giant storm that has been raging for at least 190 years — and it's bigger than Earth!",
        icon: '🌀',
      },
      {
        title: 'Moon Collector',
        description:
          'Jupiter has more than 100 moons! The four biggest are called the Galilean moons, discovered by Galileo in 1610.',
        icon: '👑',
      },
      {
        title: 'Fast Spinner',
        description:
          'Despite being huge, Jupiter spins the fastest of all planets — a day is only about 10 hours!',
        icon: '💫',
      },
      {
        title: 'Cosmic Vacuum',
        description:
          "Jupiter's massive gravity pulls on asteroids and comets. It may even keep some of them away from Earth!",
        icon: '🧲',
      },
    ],
    availableGames: ['asteroid-dodge', 'quiz-challenge'],
  },
  {
    id: 'saturn',
    name: 'Saturn',
    color: '#e8d5a3',
    image: saturnImg,
    imageScale: 1.8,
    size: 26,
    orbitRadius: 0.6,
    orbitSpeed: 0.03,
    description: 'The ringed beauty of our solar system!',
    funComparison: "Saturn's rings stretch out over 280,000 km — but are only about 10 meters thick!",
    facts: [
      {
        title: 'Ring Master',
        description:
          "Saturn's rings are made of billions of pieces of ice and rock, ranging from tiny grains to house-sized chunks!",
        icon: '💍',
      },
      {
        title: 'Floaty Planet',
        description:
          'Saturn is so light for its size that it could float in a giant bathtub! Its density is less than water.',
        icon: '🛁',
      },
      {
        title: 'Mega Moons',
        description:
          "Saturn has more than 250 known moons — the most of any planet! Its biggest moon, Titan, is larger than Mercury and has its own atmosphere.",
        icon: '🌙',
      },
      {
        title: 'Windy World',
        description: "Saturn's winds can reach 1,800 km/h — that's nearly 5x faster than the strongest hurricanes on Earth!",
        icon: '🌪️',
      },
      {
        title: 'Hexagon Storm',
        description:
          "There's a mysterious hexagon-shaped storm at Saturn's north pole — each side is longer than Earth's diameter!",
        icon: '⬡',
      },
    ],
    availableGames: ['asteroid-dodge', 'rock-collector', 'quiz-challenge'],
  },
  {
    id: 'uranus',
    name: 'Uranus',
    color: '#7de8e8',
    image: uranusImg,
    size: 22,
    orbitRadius: 0.72,
    orbitSpeed: 0.01,
    description: 'The ice giant that rolls around the Sun on its side!',
    funComparison: 'Uranus is tilted so far that it basically rolls around the Sun like a bowling ball!',
    facts: [
      {
        title: 'Sideways Spinner',
        description:
          'Uranus is tilted 98 degrees — it rotates on its side! Scientists think a giant collision tipped it over.',
        icon: '🎳',
      },
      {
        title: 'Ice Giant',
        description:
          "Unlike Jupiter and Saturn (gas giants), Uranus is an 'ice giant' made of water, methane, and ammonia ices.",
        icon: '🧊',
      },
      {
        title: 'Blue Beauty',
        description:
          'Uranus appears blue-green because methane gas in its atmosphere absorbs red light!',
        icon: '💙',
      },
      {
        title: 'Rings Too!',
        description: 'Uranus has 13 faint rings — the first ones were found in 1977. They are very dark and narrow.',
        icon: '⭕',
      },
      {
        title: 'Cold Record',
        description:
          'Uranus holds the record for the coldest temperature of any planet: -224°C! Brrr!',
        icon: '❄️',
      },
    ],
    availableGames: ['rock-collector', 'quiz-challenge'],
  },
  {
    id: 'neptune',
    name: 'Neptune',
    color: '#3366ff',
    image: neptuneImg,
    size: 21,
    orbitRadius: 0.84,
    orbitSpeed: 0.006,
    description: 'The windiest planet, far from the Sun!',
    funComparison: "It takes Neptune 165 Earth years to orbit the Sun — it's only completed one orbit since it was discovered!",
    facts: [
      {
        title: 'Wind Champion',
        description:
          'Neptune has the strongest winds in the solar system — up to 2,100 km/h! Nobody knows exactly why.',
        icon: '💨',
      },
      {
        title: 'Far Away',
        description:
          'Neptune is so far from the Sun that sunlight takes over 4 hours to reach it — compared to 8 minutes for Earth!',
        icon: '🔭',
      },
      {
        title: 'Blue Planet',
        description:
          'Neptune is a soft greenish blue, very much like Uranus. Methane gas gives both planets their color.',
        icon: '🔵',
      },
      {
        title: 'Triton',
        description:
          "Neptune's largest moon, Triton, orbits backwards! Scientists think Neptune captured it from the Kuiper Belt.",
        icon: '🌑',
      },
      {
        title: 'Math Discovery',
        description:
          'Neptune was the first planet found by mathematics! Scientists predicted where it would be before anyone saw it.',
        icon: '🔢',
      },
    ],
    availableGames: ['asteroid-dodge', 'quiz-challenge'],
  },
]

export function getPlanetById(id: string): Planet | undefined {
  return planets.find((p) => p.id === id)
}

export function getAllPlanetImageUrls(): string[] {
  return planets
    .map((p) => p.image)
    .filter((url): url is string => !!url)
}
