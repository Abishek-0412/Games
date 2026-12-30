#!/bin/sh
# Rebuilds every game and copies the result here. To add a game: add its folder name below and a card in index.html.
set -eu
cd "$(dirname "$0")"
for game in lizard-to-dragon marble-inside wild-weather-cricket walk-run-vroom stormcrown-chess slamquake ninefury embercrow scrapsoul huefall yearbloom component-quest coil-peak; do
  npm --prefix "../game_pilot/$game" run build
  rm -rf "./$game"
  cp -r "../game_pilot/$game/dist" "./$game"
done
