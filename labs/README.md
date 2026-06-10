# Labs

Build and understand all three kinds of custom action. This is domain
**3.0 Author and maintain actions** (15% of GH-200).

Each action has a test workflow in [`.github/workflows/`](../.github/workflows/)
that runs it and checks its output, so you can confirm your changes work.

## 1 - Read the metadata
Open each `action.yml`. Identify `name`, `description`, `inputs`, `outputs`, and
the `runs` block. Note how `runs.using` differs: `composite`, `node20`, `docker`.

## 2 - Composite action
Edit `composite-action/action.yml`. Add a second input (for example `greeting`)
and use it in the message. Run the test workflow and confirm the output changes.

## 3 - JavaScript action
Edit `javascript-action/index.js`. Read a second input via `process.env.INPUT_...`
and add it to the message. Remember inputs are uppercased: input `name` becomes
`INPUT_NAME`.

## 4 - Docker action
Edit `docker-action/entrypoint.sh` and pass another argument through `args` in
`action.yml`. Run the test workflow; the image rebuilds and runs.

## 5 - Version an action
Tag a release so others can pin to it:
```bash
git tag -a v1 -m "First release"
git push origin v1
```
Consumers then use `uses: CertyPro/gh200-custom-actions-lab/composite-action@v1`.
Moving the `v1` tag forward is the common "major version" pattern.

## 6 - Consume your action from another repo
From the student actions lab, call one of these actions with its full path and a
ref, for example
`uses: CertyPro/gh200-custom-actions-lab/composite-action@main`.

## 7 - Document it
Each action folder has a README. Keep inputs, outputs, and a usage snippet up to
date. Good docs are part of maintaining an action.
