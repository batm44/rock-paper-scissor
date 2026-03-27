# Football ⚽ Rock Paper Scissors Game

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

## Overview

A fun and interactive football-themed rock-paper-scissors game built with hand gesture detection technology. Challenge the computer in this classic game with a football twist!

## About the Game

This game combines the timeless rock-paper-scissors game with football elements, creating an engaging gaming experience. Players compete against the computer by using hand gestures to make their moves. Football is integrated into the game theme, with stadium atmosphere and football-inspired UI elements that make the gameplay more immersive and entertaining.

## How It Works

The game uses hand gesture recognition to detect player moves:
- **Press 'R'** or show a **Rock gesture** ✊ to play Rock
- **Press 'P'** or show a **Paper gesture** 🤚 to play Paper
- **Press 'S'** or show a **Scissors gesture** ✌ to play Scissors

The game captures your hand movements through your camera and recognizes the gesture you're making, then compares it with the computer's random choice to determine the winner. The football-themed interface enhances the competitive spirit of the match.

## Summary

This is an interactive web-based game that merges football entertainment with the classic rock-paper-scissors gameplay. It utilizes MediaPipe hand detection to recognize player gestures in real-time, making it an engaging way to enjoy the game with your hands or keyboard controls.

## Installation

- Clone this repo
- Install dependencies with `npm install`

## Usage

- Run the development version using `npm run start`. This will automatically start a development server at `http://localhost:8080/`
- Build the single page version with `npm run build`. The final package will be placed inside the `dist` folder

## Author

- Abhinav Dubey (abdub44@gmail.com)

## License

This project is open source and available under the [MIT License](LICENSE).

## Credits

- [MediaPipe Hands](https://google.github.io/mediapipe/solutions/hands.html)
- [Tania Rascia](https://github.com/taniarascia/webpack-boilerplate) for her awesome WebPack boilerplate
