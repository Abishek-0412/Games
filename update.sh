#!/bin/sh
# Rebuilds every game and copies the result here. To add a game: add its folder name below and a card in index.html.
set -eu
cd "$(dirname "$0")"
for game in lizard-to-dragon marble-inside; do
  npm --prefix "../$game" run build
  rm -rf "./$game"
  cp -r "../$game/dist" "./$game"
done
