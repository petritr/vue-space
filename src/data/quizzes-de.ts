import type { QuizSet } from '@/types/quiz'

export const quizzesDe: QuizSet[] = [
  {
    planetId: 'mercury',
    questions: [
      {
        question: 'Wie lange braucht Merkur, um die Sonne zu umrunden?',
        answers: ['88 Erdtage', '365 Tage', '12 Jahre', '1 Erdtag'],
        correctIndex: 0,
        explanation: 'Merkur rast in nur 88 Erdtagen um die Sonne — der schnellste Planet!',
      },
      {
        question: 'Merkur ist der ___ Planet von der Sonne.',
        answers: ['Zweite', 'Erste', 'Dritte', 'Vierte'],
        correctIndex: 1,
        explanation: 'Merkur ist der sonnennächste Planet!',
      },
      {
        question: 'Womit ist Merkur bedeckt?',
        answers: ['Wasser', 'Kratern', 'Bäumen', 'Eis'],
        correctIndex: 1,
        explanation: 'Merkur ist mit Kratern von Milliarden Jahren Asteroideneinschlägen bedeckt!',
      },
      {
        question: 'Wie heiß kann es auf Merkur tagsüber werden?',
        answers: ['100°C', '200°C', '430°C', '50°C'],
        correctIndex: 2,
        explanation: 'Die Tagestemperatur auf Merkur kann glühende 430°C erreichen!',
      },
      {
        question: 'Merkur ist der ___ Planet in unserem Sonnensystem.',
        answers: ['Größte', 'Kleinste', 'Heißeste', 'Kälteste'],
        correctIndex: 1,
        explanation: 'Merkur ist der kleinste Planet — sogar kleiner als manche Monde!',
      },
    ],
  },
  {
    planetId: 'venus',
    questions: [
      {
        question: 'Was ist besonders an der Drehung der Venus?',
        answers: ['Sie dreht sich super schnell', 'Sie dreht sich rückwärts', 'Sie dreht sich nicht', 'Sie wackelt'],
        correctIndex: 1,
        explanation: 'Venus dreht sich in die entgegengesetzte Richtung der meisten Planeten!',
      },
      {
        question: 'Warum wird Venus Abendstern genannt?',
        answers: ['Sie hat die Form eines Sterns', 'Sie ist sehr hell am Himmel', 'Sie erscheint nur nachts', 'Sie ist der nächste Stern'],
        correctIndex: 1,
        explanation: 'Venus ist so hell, dass du sie ohne Teleskop sehen kannst!',
      },
      {
        question: 'Woraus bestehen die Wolken der Venus?',
        answers: ['Wasser', 'Zuckerwatte', 'Schwefelsäure', 'Sauerstoff'],
        correctIndex: 2,
        explanation: 'Die dicken Wolken der Venus bestehen aus Schwefelsäure — definitiv nicht freundlich!',
      },
      {
        question: 'Was ist heißer — Merkur oder Venus?',
        answers: ['Merkur', 'Venus', 'Beide gleich', 'Keiner ist heiß'],
        correctIndex: 1,
        explanation: 'Venus ist mit 465°C der heißeste Planet, dank ihrer dicken Atmosphäre, die Wärme einfängt!',
      },
      {
        question: 'Ist ein Tag auf Venus länger oder kürzer als ihr Jahr?',
        answers: ['Kürzer', 'Länger', 'Gleich', 'Venus hat keine Tage'],
        correctIndex: 1,
        explanation: 'Ein Tag auf Venus (243 Erdtage) ist länger als ihr Jahr (225 Erdtage)!',
      },
    ],
  },
  {
    planetId: 'earth',
    questions: [
      {
        question: 'Wie viel der Erdoberfläche ist mit Wasser bedeckt?',
        answers: ['Etwa 50%', 'Etwa 71%', 'Etwa 30%', 'Etwa 90%'],
        correctIndex: 1,
        explanation: 'Etwa 71% der Erdoberfläche ist Wasser — deshalb sieht sie aus dem All blau aus!',
      },
      {
        question: 'Was schützt die Erde vor dem Sonnenwind?',
        answers: ['Die Wolken', 'Der Mond', 'Ihr Magnetfeld', 'Die Ozeane'],
        correctIndex: 2,
        explanation: 'Das Magnetfeld der Erde wirkt wie ein unsichtbarer Schild gegen den Sonnenwind — winzige Teilchen, die von der Sonne strömen!',
      },
      {
        question: 'Wie schnell reist die Erde durch das All?',
        answers: ['1.000 km/h', '10.000 km/h', '107.000 km/h', '1 Million km/h'],
        correctIndex: 2,
        explanation: 'Die Erde rast mit etwa 107.000 km/h durch das All!',
      },
      {
        question: 'Was ist die Goldlöckchen-Zone?',
        answers: ['Ein Märchenort', 'Die perfekte Entfernung zur Sonne für Leben', 'Eine Zone auf der Erde', 'Eine Art Stern'],
        correctIndex: 1,
        explanation: "Die Erde liegt in der 'Goldlöckchen-Zone' — nicht zu heiß, nicht zu kalt für flüssiges Wasser!",
      },
      {
        question: 'Wie viele natürliche Monde hat die Erde?',
        answers: ['Keinen', 'Einen', 'Zwei', 'Drei'],
        correctIndex: 1,
        explanation: 'Die Erde hat einen Mond — und er steuert unsere Gezeiten!',
      },
    ],
  },
  {
    planetId: 'mars',
    questions: [
      {
        question: 'Warum sieht Mars rot aus?',
        answers: ['Er ist sehr heiß', 'Eisenoxid (Rost) im Boden', 'Er ist angemalt', 'Rote Wolken'],
        correctIndex: 1,
        explanation: 'Mars sieht rot aus, weil sein Boden voll Eisenoxid ist — quasi Rost!',
      },
      {
        question: 'Wie heißt der höchste Vulkan auf Mars?',
        answers: ['Berg Mars', 'Olympus Mons', 'Roter Berg', 'Mars Gipfel'],
        correctIndex: 1,
        explanation: 'Olympus Mons ist 21 km hoch — fast 3-mal höher als der Mount Everest!',
      },
      {
        question: 'Wie viele Monde hat Mars?',
        answers: ['Keinen', 'Einen', 'Zwei', 'Fünf'],
        correctIndex: 2,
        explanation: 'Mars hat zwei kleine Monde: Phobos und Deimos!',
      },
      {
        question: 'Welche Roboter-Rover haben Mars erkundet?',
        answers: ['Curiosity und Perseverance', 'Apollo und Gemini', 'Voyager 1 und 2', 'Hubble und Webb'],
        correctIndex: 0,
        explanation: 'Curiosity und Perseverance sind Rover, die auf Mars herumfahren!',
      },
      {
        question: 'Wie lang ist ein Tag auf Mars?',
        answers: ['10 Stunden', '24 Stunden 37 Minuten', '48 Stunden', '7 Erdtage'],
        correctIndex: 1,
        explanation: 'Ein Marstag ist der Erde sehr ähnlich — nur 37 Minuten länger!',
      },
    ],
  },
  {
    planetId: 'jupiter',
    questions: [
      {
        question: 'Wie viele Erden würden in Jupiter passen?',
        answers: ['10', '100', '1.300', '50'],
        correctIndex: 2,
        explanation: 'Jupiter ist so riesig, dass etwa 1.300 Erden hineinpassen würden!',
      },
      {
        question: 'Was ist Jupiters Großer Roter Fleck?',
        answers: ['Ein Vulkan', 'Ein riesiger Sturm', 'Ein Krater', 'Ein See'],
        correctIndex: 1,
        explanation: 'Der Große Rote Fleck ist ein gewaltiger Sturm, der seit mindestens 190 Jahren tobt!',
      },
      {
        question: 'Wie lang ist ein Tag auf Jupiter?',
        answers: ['Etwa 10 Stunden', '24 Stunden', '48 Stunden', '7 Erdtage'],
        correctIndex: 0,
        explanation: 'Obwohl er der größte Planet ist, dreht sich Jupiter am schnellsten — ein Tag dauert nur etwa 10 Stunden!',
      },
      {
        question: 'Woraus besteht Jupiter hauptsächlich?',
        answers: ['Gestein', 'Wasserstoff und Helium', 'Wasser', 'Eisen'],
        correctIndex: 1,
        explanation: 'Jupiter ist ein Gasriese, der hauptsächlich aus Wasserstoff und Helium besteht!',
      },
      {
        question: 'Wie viele Monde hat Jupiter ungefähr?',
        answers: ['2', '16', 'Mehr als 100', '5'],
        correctIndex: 2,
        explanation: 'Jupiter hat mehr als 100 bekannte Monde. Nur Saturn hat mehr!',
      },
    ],
  },
  {
    planetId: 'saturn',
    questions: [
      {
        question: 'Woraus bestehen Saturns Ringe?',
        answers: ['Gas', 'Eis und Gestein', 'Nur Staub', 'Licht'],
        correctIndex: 1,
        explanation: 'Saturns Ringe bestehen aus Milliarden von Eis- und Gesteinsstücken!',
      },
      {
        question: 'Könnte Saturn im Wasser schwimmen?',
        answers: ['Ja!', 'Auf keinen Fall', 'Nur zur Hälfte', 'Nur in Salzwasser'],
        correctIndex: 0,
        explanation: 'Saturn ist weniger dicht als Wasser — er könnte in einer riesigen Badewanne schwimmen!',
      },
      {
        question: 'Wie heißt Saturns größter Mond?',
        answers: ['Europa', 'Titan', 'Phobos', 'Luna'],
        correctIndex: 1,
        explanation: 'Titan ist Saturns größter Mond und hat eine eigene dicke Atmosphäre!',
      },
      {
        question: 'Welche Form hat der Sturm am Nordpol des Saturn?',
        answers: ['Kreis', 'Dreieck', 'Sechseck', 'Quadrat'],
        correctIndex: 2,
        explanation: 'Es gibt einen mysteriösen sechseckigen Sturm am Nordpol des Saturn!',
      },
      {
        question: 'Wie viele bekannte Monde hat Saturn?',
        answers: ['12', '53', 'Mehr als 250', '27'],
        correctIndex: 2,
        explanation: 'Saturn hat mehr als 250 bekannte Monde — die meisten aller Planeten!',
      },
    ],
  },
  {
    planetId: 'uranus',
    questions: [
      {
        question: 'Was ist besonders an der Drehung von Uranus?',
        answers: ['Sehr schnell', 'Auf der Seite', 'Er dreht sich nicht', 'Nur rückwärts'],
        correctIndex: 1,
        explanation: 'Uranus ist 98 Grad geneigt — er rollt buchstäblich auf der Seite um die Sonne!',
      },
      {
        question: 'Warum sieht Uranus blaugrün aus?',
        answers: ['Er hat Ozeane', 'Methan in der Atmosphäre', 'Er ist angemalt', 'Blaues Eis auf der Oberfläche'],
        correctIndex: 1,
        explanation: 'Methangas absorbiert rotes Licht, wodurch Uranus blaugrün erscheint!',
      },
      {
        question: 'Was für ein Planetentyp ist Uranus?',
        answers: ['Gesteinsplanet', 'Gasriese', 'Eisriese', 'Zwergplanet'],
        correctIndex: 2,
        explanation: 'Uranus ist ein Eisriese aus Wasser-, Methan- und Ammoniakeis!',
      },
      {
        question: 'Hat Uranus Ringe?',
        answers: ['Nein', 'Ja, 13 schwache Ringe', 'Ja, helle Ringe wie Saturn', 'Nur einen halben Ring'],
        correctIndex: 1,
        explanation: 'Uranus hat 13 schwache, dunkle Ringe. Die ersten wurden 1977 entdeckt!',
      },
      {
        question: 'Was ist die kälteste gemessene Temperatur auf Uranus?',
        answers: ['-50°C', '-100°C', '-224°C', '-300°C'],
        correctIndex: 2,
        explanation: 'Uranus hält den Rekord bei -224°C — der kälteste aller Planeten!',
      },
    ],
  },
  {
    planetId: 'neptune',
    questions: [
      {
        question: 'Neptun hat die stärksten ___ im Sonnensystem.',
        answers: ['Schwerkraft', 'Winde', 'Magnetfelder', 'Vulkane'],
        correctIndex: 1,
        explanation: 'Neptuns Winde können unglaubliche 2.100 km/h erreichen!',
      },
      {
        question: 'Wie fanden Wissenschaftler zuerst heraus, wo Neptun ist?',
        answers: ['Durch eine Reise dorthin', 'Mit Mathematik', 'Mit einer Raumsonde', 'Durch Zufall'],
        correctIndex: 1,
        explanation: 'Neptun wurde mathematisch vorhergesagt, bevor ihn jemand tatsächlich sah!',
      },
      {
        question: 'Wie heißt Neptuns größter Mond?',
        answers: ['Titan', 'Europa', 'Triton', 'Phobos'],
        correctIndex: 2,
        explanation: 'Triton ist Neptuns größter Mond und er umkreist ihn rückwärts!',
      },
      {
        question: 'Wie lange braucht Sonnenlicht bis Neptun?',
        answers: ['8 Minuten', '1 Stunde', 'Über 4 Stunden', '1 Tag'],
        correctIndex: 2,
        explanation: 'Sonnenlicht braucht über 4 Stunden bis Neptun — verglichen mit 8 Minuten zur Erde!',
      },
      {
        question: 'Wie lang ist ein Jahr auf Neptun?',
        answers: ['29 Erdjahre', '84 Erdjahre', '165 Erdjahre', '365 Erdtage'],
        correctIndex: 2,
        explanation: 'Ein Neptun-Jahr dauert 165 Erdjahre! Er hat erst eine Umlaufbahn seit seiner Entdeckung vollendet.',
      },
    ],
  },
]
