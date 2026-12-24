# Washington driving test prep

A web app for studying for the Washington State driver knowledge test. It has short lessons on 13 topics, 232 practice questions with explanations, and a 40-question mock exam with the real pass mark of 32.

It is an independent study tool, not made by the Department of Licensing. The questions are written from the driver guide. They are not the real test questions.

## Run it

There is no build step. `npm start` serves the folder at http://localhost:8080, and `npm test` runs the checks. Both need Node 22 or later.

## Host it on GitHub Pages

In the repository, open Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", then `main` and `/ (root)`. The app appears at https://minhnhn.github.io/driving_exam/ after a minute or two. On a free GitHub account, the repository must be public for Pages to work.

## Progress

Progress is stored in the browser's `localStorage`, so each person and each device has their own. Nothing is sent anywhere. The Progress page can copy it to another device.

On an iPhone, add the app to the Home Screen and study from that icon. It works offline, and Safari won't clear its data after a week without use.

## Edit the content

Each topic is one file in `js/data/`. A question looks like this, with the correct answer first. The app shuffles the answers.

```js
['sg01', 'Question?', ['Correct', 'Wrong', 'Wrong', 'Wrong'], 'Why it is correct.', 'optional-picture']
```

Keep a question's id when you edit it, because saved progress refers to it. Pictures are drawn in `js/signs.js`. A topic's `weight` is its number of mock exam questions, and the weights must add up to 40. If you add a file, list it in `sw.js` so that it works offline.

## Sources

Each lesson names its source. The lessons were checked against the 2025 [Washington Driver Guide](https://dol.wa.gov/media/pdf/4745/driver-guidepdf/download?inline). A few details that the 2025 guide leaves out, such as the four-second rule, stopping distances and brake failure, come from the April 2023 edition. State law is cited where it adds something.

The font is [Overpass](https://overpassfont.org), under the SIL Open Font License (`fonts/OFL.txt`).
