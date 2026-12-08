# SmartUI Demo

Interactive concept prototype of **SmartUI**, a responsive UI layout tool for Unity (UGUI and UI Toolkit, in development). It runs entirely in the browser and exists to collect feedback.

**Live:** https://alialaskry.github.io/smartui-demo/

## Files
| File | What it is |
|---|---|
| `index.html` | Page layout and styles |
| `app.js` | Demo logic: devices, Unity simulation, SmartUI layout rules, recording, survey |
| `ar.js` | Arabic translation (keys are the English text) |
| `config.js` | Feedback endpoint URL and the price shown in the survey |
| `apps-script/Code.gs` | Google Apps Script that stores survey answers in a Google Sheet |
| `FEEDBACK_SETUP.md` | How to set up the Sheet and the script |

## Run locally
Any static server works, for example:

```
python -m http.server 8765
```

Then open http://localhost:8765.
