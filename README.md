# Fiber · Building visits and field coverage

**[Live demo](https://masoud1369-commits.github.io/fiber-field-operations/)** · [فارسی](README.fa.md) · [Mobile screenshot](screens/mobile.png) · [Download demo](https://github.com/masoud1369-commits/fiber-field-operations/archive/HEAD.zip) · [Portfolio](https://github.com/masoud1369-commits/project-portfolio)

**Angular · TypeScript** · [Angular visit desk](angular/main.ts)

I built a companion desk with Angular signals. Select the western area, visit building 11 twice, then undo the last entry. The visit count changes twice; coverage increases once.

[Live field application](https://fiber.datak.ir/) · For a walkthrough without signing in, open the independent demo in this repository.

Visit the same building twice in the demo. Its history grows by two entries, but the coverage count can only grow by one.

![Demo: a fictional street map with eight building markers and a visit history panel](screens/desktop.png)

*The screenshot shows this independent Persian demo with fictional data. The original application and its records are private.*

## What I built

I built a map-based workflow with **JavaScript, MapLibre and Python**. Field staff select a building, record an outcome and return to its history. Managers can inspect territory coverage and follow-up work.

The building is the stable record. Visits are separate events, so the latest outcome can drive the marker color without erasing earlier work. A territory filter changes the buildings in view, and coverage counts each visited building once.

In [app.js](app.js), the counter checks which buildings in the selected zone have any history. Pin color uses only the last entry. A follow-up can change the color without changing coverage.

### Project architecture

```mermaid
flowchart LR
    Area[Territory filter] --> Buildings[Buildings on map]
    Buildings --> Selection[Selected building]
    Selection --> Visits[Visit history]
    Visits --> Current[Latest outcome]
    Current --> Marker[Map marker]
    Visits --> Coverage[Distinct buildings reached]
```

## Try the example

Extract the ZIP and open [index.html](index.html) in a browser. The demo runs offline and resets on reload. Choose West (غرب), select building 11 and record a visit. Record a second visit. The history grows to two entries, but coverage remains three of four. Switch to East and back to inspect the first building again.

[app.js](app.js) derives marker state and coverage from per-building histories. The demo uses a hand-drawn SVG and predefined zones in place of live map tiles, location services or customer addresses.

[Browser logic](app.js) · [Styles](style.css) · [Masoud Moeini](https://github.com/masoud1369-commits)

## Run the companion example

Use Node.js 22.12+ and npm. The live map is the lightweight browser version. The Angular desk runs separately with eight fictional buildings and resets on refresh.

```sh
cd angular
npm ci
npm run dev
```
