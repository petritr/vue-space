import type { QuizSet } from '@/types/quiz'

export const quizzes: QuizSet[] = [
  {
    planetId: 'mercury',
    questions: [
      {
        question: 'How long does it take Mercury to orbit the Sun?',
        answers: ['88 Earth days', '365 days', '12 years', '1 Earth day'],
        correctIndex: 0,
        explanation: 'Mercury zooms around the Sun in just 88 Earth days — the fastest planet!',
      },
      {
        question: 'Mercury is the ___ planet from the Sun.',
        answers: ['Second', 'First', 'Third', 'Fourth'],
        correctIndex: 1,
        explanation: 'Mercury is the closest planet to the Sun!',
      },
      {
        question: 'What is Mercury covered in?',
        answers: ['Water', 'Craters', 'Trees', 'Ice'],
        correctIndex: 1,
        explanation: 'Mercury is covered in craters from billions of years of asteroid impacts!',
      },
      {
        question: 'How hot can Mercury get during the day?',
        answers: ['100°C', '200°C', '430°C', '50°C'],
        correctIndex: 2,
        explanation: "Mercury's daytime temperature can reach a scorching 430°C!",
      },
      {
        question: 'Mercury is the ___ planet in our solar system.',
        answers: ['Largest', 'Smallest', 'Hottest', 'Coldest'],
        correctIndex: 1,
        explanation: 'Mercury is the smallest planet — even smaller than some moons!',
      },
    ],
  },
  {
    planetId: 'venus',
    questions: [
      {
        question: "What is special about Venus's spin?",
        answers: ['It spins super fast', 'It spins backwards', "It doesn't spin", 'It wobbles'],
        correctIndex: 1,
        explanation: 'Venus spins in the opposite direction from most planets!',
      },
      {
        question: 'Why is Venus called the Evening Star?',
        answers: [
          "It's shaped like a star",
          "It's very bright in the sky",
          'It only appears at night',
          "It's the closest star",
        ],
        correctIndex: 1,
        explanation: 'Venus is so bright you can see it without a telescope!',
      },
      {
        question: 'What are Venus clouds made of?',
        answers: ['Water', 'Cotton candy', 'Sulfuric acid', 'Oxygen'],
        correctIndex: 2,
        explanation: "Venus's thick clouds are made of sulfuric acid — definitely not friendly!",
      },
      {
        question: 'Which is hotter — Mercury or Venus?',
        answers: ['Mercury', 'Venus', 'They are the same', 'Neither is hot'],
        correctIndex: 1,
        explanation: "Venus is the hottest planet at 465°C thanks to its thick atmosphere trapping heat!",
      },
      {
        question: "Is a day on Venus longer or shorter than its year?",
        answers: ['Shorter', 'Longer', 'The same', 'Venus has no days'],
        correctIndex: 1,
        explanation: 'A day on Venus (243 Earth days) is longer than its year (225 Earth days)!',
      },
    ],
  },
  {
    planetId: 'earth',
    questions: [
      {
        question: "How much of Earth's surface is covered by water?",
        answers: ['About 50%', 'About 71%', 'About 30%', 'About 90%'],
        correctIndex: 1,
        explanation: "About 71% of Earth's surface is water — that's why it looks blue from space!",
      },
      {
        question: "What shields Earth from the solar wind?",
        answers: ['The clouds', 'The Moon', 'Its magnetic field', 'The oceans'],
        correctIndex: 2,
        explanation: "Earth's magnetic field acts like an invisible shield against the solar wind — tiny particles streaming from the Sun!",
      },
      {
        question: 'How fast does Earth travel through space?',
        answers: ['1,000 km/h', '10,000 km/h', '107,000 km/h', '1 million km/h'],
        correctIndex: 2,
        explanation: "Earth zooms through space at about 107,000 km/h!",
      },
      {
        question: 'What is the Goldilocks Zone?',
        answers: [
          'A fairy tale place',
          'The perfect distance from the Sun for life',
          'A zone on Earth',
          'A type of star',
        ],
        correctIndex: 1,
        explanation: "Earth sits in the 'Goldilocks Zone' — not too hot, not too cold for liquid water!",
      },
      {
        question: 'How many natural moons does Earth have?',
        answers: ['None', 'One', 'Two', 'Three'],
        correctIndex: 1,
        explanation: 'Earth has one Moon — and it controls our ocean tides!',
      },
    ],
  },
  {
    planetId: 'mars',
    questions: [
      {
        question: 'Why does Mars look red?',
        answers: ['It is very hot', 'Iron oxide (rust) in the soil', "It's painted", 'Red clouds'],
        correctIndex: 1,
        explanation: "Mars looks red because its soil is full of iron oxide — basically rust!",
      },
      {
        question: "What is the tallest volcano on Mars called?",
        answers: ['Mount Mars', 'Olympus Mons', 'Red Mountain', 'Mars Peak'],
        correctIndex: 1,
        explanation: 'Olympus Mons is 21 km high — nearly 3 times taller than Mount Everest!',
      },
      {
        question: 'How many moons does Mars have?',
        answers: ['None', 'One', 'Two', 'Five'],
        correctIndex: 2,
        explanation: "Mars has two small moons: Phobos and Deimos!",
      },
      {
        question: "Which robot rovers have explored Mars?",
        answers: [
          'Curiosity and Perseverance',
          'Apollo and Gemini',
          'Voyager 1 and 2',
          'Hubble and Webb',
        ],
        correctIndex: 0,
        explanation: 'Curiosity and Perseverance are rovers that drive around on Mars!',
      },
      {
        question: "How long is a day on Mars?",
        answers: ['10 hours', '24 hours 37 minutes', '48 hours', '7 Earth days'],
        correctIndex: 1,
        explanation: "A Martian day is very similar to Earth's — just 37 minutes longer!",
      },
    ],
  },
  {
    planetId: 'jupiter',
    questions: [
      {
        question: 'How many Earths could fit inside Jupiter?',
        answers: ['10', '100', '1,300', '50'],
        correctIndex: 2,
        explanation: 'Jupiter is so huge that about 1,300 Earths could fit inside it!',
      },
      {
        question: "What is Jupiter's Great Red Spot?",
        answers: ['A volcano', 'A giant storm', 'A crater', 'A lake'],
        correctIndex: 1,
        explanation: "The Great Red Spot is a massive storm that has raged for at least 190 years!",
      },
      {
        question: 'How long is a day on Jupiter?',
        answers: ['About 10 hours', '24 hours', '48 hours', '7 Earth days'],
        correctIndex: 0,
        explanation: "Despite being the biggest planet, Jupiter spins the fastest — a day is only about 10 hours!",
      },
      {
        question: 'What is Jupiter mainly made of?',
        answers: ['Rock', 'Hydrogen and helium', 'Water', 'Iron'],
        correctIndex: 1,
        explanation: "Jupiter is a gas giant made mostly of hydrogen and helium!",
      },
      {
        question: 'Approximately how many moons does Jupiter have?',
        answers: ['2', '16', 'More than 100', '5'],
        correctIndex: 2,
        explanation: 'Jupiter has more than 100 known moons. Only Saturn has more!',
      },
    ],
  },
  {
    planetId: 'saturn',
    questions: [
      {
        question: "What are Saturn's rings made of?",
        answers: ['Gas', 'Ice and rock', 'Dust only', 'Light'],
        correctIndex: 1,
        explanation: "Saturn's rings are billions of pieces of ice and rock!",
      },
      {
        question: 'Could Saturn float in water?',
        answers: ['Yes!', 'No way', 'Only half of it', 'Only in salt water'],
        correctIndex: 0,
        explanation: "Saturn is less dense than water — it could float in a giant bathtub!",
      },
      {
        question: "What is Saturn's largest moon called?",
        answers: ['Europa', 'Titan', 'Phobos', 'Luna'],
        correctIndex: 1,
        explanation: "Titan is Saturn's largest moon and has its own thick atmosphere!",
      },
      {
        question: "What shape is the storm at Saturn's north pole?",
        answers: ['Circle', 'Triangle', 'Hexagon', 'Square'],
        correctIndex: 2,
        explanation: "There's a mysterious hexagon-shaped storm at Saturn's north pole!",
      },
      {
        question: 'How many known moons does Saturn have?',
        answers: ['12', '53', 'More than 250', '27'],
        correctIndex: 2,
        explanation: 'Saturn has more than 250 known moons — the most of any planet!',
      },
    ],
  },
  {
    planetId: 'uranus',
    questions: [
      {
        question: 'What is unique about how Uranus spins?',
        answers: ['Very fast', 'On its side', 'It does not spin', 'Backwards only'],
        correctIndex: 1,
        explanation: "Uranus is tilted 98 degrees — it literally rolls around the Sun on its side!",
      },
      {
        question: 'Why does Uranus look blue-green?',
        answers: [
          'It has oceans',
          'Methane in its atmosphere',
          "It's painted",
          'Blue ice on the surface',
        ],
        correctIndex: 1,
        explanation: 'Methane gas absorbs red light, making Uranus appear blue-green!',
      },
      {
        question: 'What type of planet is Uranus?',
        answers: ['Rocky planet', 'Gas giant', 'Ice giant', 'Dwarf planet'],
        correctIndex: 2,
        explanation: "Uranus is an ice giant, made of water, methane, and ammonia ices!",
      },
      {
        question: 'Does Uranus have rings?',
        answers: ['No', 'Yes, 13 faint rings', 'Yes, bright rings like Saturn', 'Only half a ring'],
        correctIndex: 1,
        explanation: 'Uranus has 13 faint, dark rings. The first ones were found in 1977!',
      },
      {
        question: "What is the coldest temperature recorded on Uranus?",
        answers: ['-50°C', '-100°C', '-224°C', '-300°C'],
        correctIndex: 2,
        explanation: 'Uranus holds the record at -224°C — the coldest of any planet!',
      },
    ],
  },
  {
    planetId: 'neptune',
    questions: [
      {
        question: 'Neptune has the strongest ___ in the solar system.',
        answers: ['Gravity', 'Winds', 'Magnetic field', 'Volcanoes'],
        correctIndex: 1,
        explanation: "Neptune's winds can reach an incredible 2,100 km/h!",
      },
      {
        question: "How did scientists first work out where Neptune was?",
        answers: ['By sailing there', 'With math', 'With a space probe', 'By accident'],
        correctIndex: 1,
        explanation: 'Neptune was predicted mathematically before anyone actually saw it!',
      },
      {
        question: "What is Neptune's largest moon called?",
        answers: ['Titan', 'Europa', 'Triton', 'Phobos'],
        correctIndex: 2,
        explanation: "Triton is Neptune's largest moon and it orbits backwards!",
      },
      {
        question: 'How long does sunlight take to reach Neptune?',
        answers: ['8 minutes', '1 hour', 'Over 4 hours', '1 day'],
        correctIndex: 2,
        explanation: "Sunlight takes over 4 hours to reach Neptune — compared to 8 minutes for Earth!",
      },
      {
        question: 'How long is a year on Neptune?',
        answers: ['29 Earth years', '84 Earth years', '165 Earth years', '365 Earth days'],
        correctIndex: 2,
        explanation: 'A Neptune year is 165 Earth years! It has completed only one orbit since its discovery.',
      },
    ],
  },
]

import { quizzesDe } from './quizzes-de'

export function getQuizByPlanetId(planetId: string, locale = 'en'): QuizSet | undefined {
  const pool = locale === 'de' ? quizzesDe : quizzes
  return pool.find((q) => q.planetId === planetId)
}
