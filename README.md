# Rattle Academy · Apple Canyon

Five hungry rattlesnakes, six wooden signs and one line of code.

Each row starts with a byte named `x`. Write an expression that sends every snake to the column above its apple. The board updates as you type. Five happy snakes can still hide a bug, so the checker also tries every other input in the level's interval and shows the first counterexample.

[Open the course](docs/index.html) · [Read the companion book](https://github.com/Berserk-hub150/The-Rattle-Book) · [Upstream Rattle guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md)

<img src="Apple-Canyon.png" alt="Five rattlesnakes wait for an expression that will move them to their apples." width="450">

## First crossing

Open `docs/index.html` in a modern browser. No sign-in, packages or server are required. Type `x`, then try `x + 1`. Select a row to inspect its input, or drag the inspector through the entire interval. Move on with **Next** or Ctrl/Command + Enter. The arrow buttons beside the level selector let you explore without marking a level complete.

The **Field guide** contains ten lessons, 60 short-answer questions, a proof walkthrough and four Rust comparisons. The canyon uses all 40 programming exercises from the book in an order designed for play. A completed exercise earns 10 XP once. The browser stores drafts and progress locally when storage is available.

## Limits of the model

The editor accepts one byte expression with decimal literals, x, parentheses, comparisons, integer arithmetic and conditional branches. It rejects overflow, division by zero and invalid types. The surrounding function is illustrative. The interpreter checks behavior over the specified interval. It does not invoke Rattle or verify AnTT proofs.

## Development

Use Node 20 or later for the optional tools. From the project root run

    node test.js
    node bundle.js
    node routes.test.js

The first test compares all 40 reference expressions against independent formulas on 8,086 inputs. The route suite uses a DOM double to exercise the generated file, board mapping, all solutions, hidden inputs, saved progress and XP. Test visual behavior separately on desktop and a phone. To serve locally, run `python -m http.server 8000 --directory docs`. For GitHub Pages select the default branch and `/docs`.

The standalone build embeds its scripts, styles, artwork and fonts. The board and sprites are drawn in `docs/canyon.js`. Difficulty order, examples and hints live in `docs/levels.js`. The original book exercise IDs in `docs/course.js` also identify saved progress.

Independent project developed with AI assistance, unaffiliated with Anthropic. The live coding format was inspired by [Grid Garden](https://cssgridgarden.com/). The canyon, puzzles and artwork are original to this project. Code under the [MIT license](LICENSE). Nunito and Fraunces are bundled with their SIL Open Font Licenses in `docs/fonts/`.

## GitHub star button

On Berserk-hub150 project Pages the button opens the repository indicated by the project path. Offline builds and other hosts link to Rattle Academy by default. Change the anchor with id="star" in docs/index.html to customize that fallback. Visitors choose whether to star the repository on GitHub.

The white corner uses [GitHub Corners](https://github.com/tholman/github-corners) by Tim Holman, distributed under the [MIT license](docs/github-corners-LICENSE.txt).
