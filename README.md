# Shwimp’s Fix-It Shop

**[Play in your browser](https://baby-grand-amusements.github.io/shwimps-fix-it-shop/)** · [Download for offline play](https://github.com/dills122/shwimps-fix-it-shop/releases/latest/download/shwimps-fix-it-shop.html) · [Deployment status](https://github.com/dills122/shwimps-fix-it-shop/actions/workflows/pages.yml)

Shwimp has opened a repair shop. Catherine handles quality control. The confetti cannon keeps quacking.

[![Dot brings a malfunctioning confetti cannon to Shwimp’s shop while Catherine looks on](docs/gameplay.png)](https://baby-grand-amusements.github.io/shwimps-fix-it-shop/)

A point-and-click puzzle game inspired by early 2000s computer lab favorites. Four customers bring in six machines. There’s no timer, and you can try each repair as often as you like.

## Your first repair

Tap **Fix It!** to take Pip’s toaster to the bench. Tap the screws or sweep the screwdriver across them. Pull the bent spring out with the pliers, check the clipboard and fit a replacement. Press **Test** to find out where breakfast lands.

- Tap **Jobs** at the counter to choose any machine. Stars mark completed tickets.
- Tap **Catherine**, the gray cat, for a hint. On a phone, turn the screen sideways for more room.
- Press **Adjust** to return to a repair after a mishap. Press **More!** if you think the shop could use another round of chaos. It’s free.
- Finish all six tickets for a receipt. Look for three shop secrets and eight different mishaps. A new run changes the puzzles.

## Job tickets

| Customer | Machine | What needs fixing |
| --- | --- | --- |
| Pip | Toaster | Match the spring to the order and land toast on a plate. |
| Rolo | Popcorn cart | Light all four heaters. Each switch flips its neighbors too. |
| Pip | Jam pump | Rotate the pipes to connect both arrows. |
| Sudsy | Spin washer | Swap socks until each pair sits on opposite sides of the drum. |
| Pip | Waffle flinger | Fit two gears with the right sum, then launch in the green. |
| Dot | Confetti cannon | Repeat four flashing shapes. **Watch** replays the pattern. |

## Controls and sound

Click, tap or drag with a mouse or touchscreen. Keyboard controls work throughout the shop.

| Key | Action |
| --- | --- |
| Tab or arrow keys | Highlight a control |
| Enter or Space | Activate the highlighted control or perform the main action |
| 1–3 | Pick springs, fit gears or enter cannon shapes |
| H | Ask Catherine for a hint |
| P or Escape | Open or close the Coffee break menu |
| M | Toggle sound effects |

Music starts on the first interaction. The pause menu has independent music and effects sliders. Use Tab to focus a slider and the arrow keys to adjust it. The browser remembers volume settings when local storage is available. Repair progress lasts for the current run.

## Play offline

[Download the standalone HTML file](https://github.com/dills122/shwimps-fix-it-shop/releases/latest/download/shwimps-fix-it-shop.html) and open it in a desktop browser. The file includes the artwork, music, font and physics engine. You don’t need an account, server or internet connection to play.

## Build from source

Use Node.js 22 or newer and npm. Run these commands in the repository root.

~~~sh
npm ci --ignore-scripts
npm run check
~~~

Open `dist/index.html` to play. The build checks the combined scripts for syntax errors and embeds the assets and license notices in one file.

- `build.cjs` bundles the illustrations, music, typeface, scripts and license notices into one HTML file.
- `src/index.html` holds the game canvas and responsive page.
- `src/draw.js` and `src/machines.js` draw the controls, tools and moving machinery.
- `src/audio.js` loads the looping soundtrack, manages the two Web Audio channels and remembers the mix.
- `src/game.js` handles the repairs, flight paths, physics effects and Web Audio sound effects.
- `src/tickets.js` manages the queue and the three walk-in puzzles. `src/visitors.js` draws the customers and their machines. `src/fallout.js` handles the extra test animations.
- `src/scenes.js` lays out the three illustrated scenes and receipt.
- `src/input.js` handles pointer, touch and keyboard input and the animation loop.

## Deployment

[GitHub Actions](.github/workflows/pages.yml) checks pull requests targeting `main`. Pushes to `main` build and deploy `dist/` to GitHub Pages. To redeploy, run the workflow manually on `main`. For a fork, select **GitHub Actions** under **Settings → Pages**.

## Credits and license

The [MIT license](LICENSE) covers the original game code and build script. **The artwork, character designs, soundtrack and screenshot are excluded.** See the [asset notice](NOTICE.md) for details.

The shop illustrations and customer sprites were made with image generation. “Clockwork Café” is an original instrumental created with Sound. [Matter.js](https://brm.io/matter-js/) powers the flying debris. [Fredoka](https://github.com/hafontia/Fredoka-One) is the game’s typeface. Their respective MIT and SIL Open Font licenses are included in the standalone file.
