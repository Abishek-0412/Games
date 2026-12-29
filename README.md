# Games

Free browser games. Nothing to install.

**Play: https://abishek-0412.github.io/Games/**

| Game | About |
|---|---|
| [Lizard to Dragon](https://abishek-0412.github.io/Games/lizard-to-dragon/) | Beat monsters, wear their parts, and grow from a tiny lizard into a dragon. |
| [Marble Inside](https://abishek-0412.github.io/Games/marble-inside/) | Swallow the world, then find it inside your own marble. |

## Update the site

This repository holds the built games. Their source lives in folders next to this one.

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
