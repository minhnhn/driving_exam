# Washington driving test prep

A web app for studying for the Washington State driver knowledge test. It has short lessons on 13 topics, 209 practice questions with explanations, and a 40-question mock exam with the real pass mark of 32.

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

Each lesson names its source. Most come from the current [Washington State Driver Guide](https://dol.wa.gov/driver-licenses-and-permits/driver-training-and-testing/driver-guides). Following distance, freeways, weather, hill parking and emergencies come from the April 2023 edition, because those pages of the current edition could not be read when the app was written. They should be checked against the current guide.

The font is [Overpass](https://overpassfont.org), under the SIL Open Font License (`fonts/OFL.txt`).
