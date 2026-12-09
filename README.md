# Fourier Sketchpad

Combine sinusoidal harmonics and inspect the waveform and its frequency spectrum.

[Open the web app](https://surfingcoder.com/apps/fourier-sketchpad/)

![The app running with its sample input](docs/demo.webp)

## Run locally

Serve the repository with Python 3, then open http://127.0.0.1:8000/ in a current browser.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Start with the provided example. Adjust the controls and select **Update** to recompute. Sliders refresh the result as you move them.

## Method

The waveform is the sum of the chosen sine terms. The spectrum shows the magnitude of each coefficient. A negative coefficient reverses that sine term.

Set **Waveform display** to **Combined and individual terms** to see each active contribution underneath the sum. The spectrum marks whole harmonic numbers, and the root-mean-square amplitude summarizes the combined waveform over a full cycle.

## Verify

Run `node --test check.mjs` with Node.js 22 or newer. The check runs the app’s mathematical regression cases without a browser.
