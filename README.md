# Space Explorer

A free browser game that takes children (about 6 to 10 years old) on a trip through the solar system and the Milky Way. In English and German.

**[Play it now](https://petritr.github.io/vue-space/)**

<p>
  <img src="docs/home.png" alt="Start screen with a cartoon rocket and an astronaut at the window" width="260" />
  <img src="docs/solar-system.png" alt="Map of the solar system with eight cartoon planets" width="260" />
  <img src="docs/milky-way.png" alt="The Milky Way with places to explore" width="260" />
</p>

## What you can do

- Visit all 8 planets and flip their fact cards
- Zoom out to the Milky Way and explore a black hole, nebulas and stars
- Play three mini-games: Asteroid Dodge, Rock Collector and a quiz that is read aloud
- Earn stars, levels, 20 badges and new ships, and paint your own rocket

The game has no accounts, ads or tracking. Progress is saved only in your browser, and the game can be installed and played offline. Reading aloud uses your browser's voices, and some browsers create these online.

## Controls

| | Touch or mouse | Keyboard |
|---|---|---|
| Asteroid Dodge | Move your finger or mouse | Up and down arrows |
| Rock Collector | Tap the rocks | Arrow keys, then Space to collect |
| Pause | Pause button | Esc |

## Run it yourself

You need [Node.js](https://nodejs.org) 22.12 or newer.

```sh
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Checks types and builds into `dist/` |
| `npm run preview` | Serves the finished build |
| `npm run test:unit -- --run` | Runs the tests once |
| `npm run lint` | Checks the code and fixes simple problems |

To host it, upload `dist/` to any static host. Send unknown addresses to `index.html`, because the game uses normal page addresses such as `/planet/mars`. If it does not run at the root of a domain, pass the folder: `npm run build -- --base=/vue-space/`.

Every push to `main` runs the checks and updates the public page through GitHub Actions.

## Contributing

Ideas, corrections and translations are welcome: open an issue or a pull request. Texts are in `src/i18n/` and quiz questions in `src/data/`. Please change English and German together, and link a source for new facts.

Built with Vue 3, TypeScript, Pinia and Vite.

## License

[MIT](LICENSE). The bundled fonts Fredoka and Nunito use the SIL Open Font License; see [third-party licenses](public/third-party-licenses.txt).
