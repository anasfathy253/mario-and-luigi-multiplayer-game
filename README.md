# Rambu and Manggi

A run-and-jump game for two players sharing one phone. Rambu the rambutan and Manggi the mangosteen chase the crow king, who took the moon lantern.

This is an original game, with its own characters, art, levels and music.

## Play

The game is one web page with no build step. From this folder:

    python3 -m http.server 8123

Then open http://localhost:8123. Opening `index.html` directly from disk also works, but without sound.

| Player | Touch | Keyboard |
| --- | --- | --- |
| Rambu | red buttons | A, D, W |
| Manggi | purple buttons | arrow keys |

- Jump on your friend's head to fly higher.
- Stand on both stones together to open a gate.
- If you fall, a kite carries you back. There is no game over.
- There is also a one-player mode.

## Files

- `index.html`: the whole game. The stages are in the `STAGES` list.
- `audio/`: music, effects and voices, made with ElevenLabs.
- `tools/playtest.js`: a bot that plays a stage to check that it can be finished.
