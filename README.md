# Games

Free browser games. Nothing to install.

**Play: https://abishek-0412.github.io/Games/**

| Game | About |
|---|---|
| [Lizard to Dragon](https://abishek-0412.github.io/Games/lizard-to-dragon/) | Beat monsters, wear their parts, and grow from a tiny lizard into a dragon. |
| [Marble Inside](https://abishek-0412.github.io/Games/marble-inside/) | Swallow the world, then find it inside your own marble. |
| [Wild Weather Cricket](https://abishek-0412.github.io/Games/wild-weather-cricket/) | Bat, bowl and appeal through sun, storms and snow. |
| [Walk Run Vroom](https://abishek-0412.github.io/Games/walk-run-vroom/) | Dodge traffic from flip-flops to your own red car. |
| [Stormcrown Chess](https://abishek-0412.github.io/Games/stormcrown-chess/) | Chess where every capture is a battle and the storm keeps growing. |
| [Slamquake](https://abishek-0412.github.io/Games/slamquake/) | Big slams, steel chairs and instant replays in a 3D wrestling ring. |
| [Ninefury](https://abishek-0412.github.io/Games/ninefury/) | Nine fighters, signature attacks and slow-motion replays. Play alone or with a friend. |
| [Embercrow](https://abishek-0412.github.io/Games/embercrow/) | Avenge a vanished clan. Twelve bosses, lost swords and a ninja who evolves. |
| [Scrapsoul](https://abishek-0412.github.io/Games/scrapsoul/) | A broken machine grows with every battle. Fifty levels, eight forms, eight bosses. |
| [Huefall](https://abishek-0412.github.io/Games/huefall/) | Match the colours, beat the animals and be first with an empty hand. |
| [Yearbloom Solitaire](https://abishek-0412.github.io/Games/yearbloom/) | Classic solitaire where every card you send home wakes one week of the year. |
| [Component Quest](https://abishek-0412.github.io/Games/component-quest/) | Learn JavaScript, React and TypeScript by repairing a city with real code, up to interview tasks. |
| [Coil Peak](https://abishek-0412.github.io/Games/coil-peak/) | Learn Python from the first line to uv, async, data, web and interview tasks, while a snake climbs a mountain. |

## Update the site

This repository holds the built games. Their source is kept in a separate private repository.

```
./update.sh
git add -A
git commit -m "Update games"
git push
```

GitHub Pages publishes each push to `main`, usually within a few minutes.

## Add a game

1. Add its folder name to `update.sh`. It needs an `npm run build` that writes to `dist` with relative paths.
2. Add a 960x540 cover to `covers/`.
3. Copy a card in `index.html` and change the link, picture and text.
4. Add it to the table above.
