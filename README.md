# GH-200 Custom Actions Lab

Build your own GitHub Actions, by [Certy](https://github.com/CertyPro).

This repository teaches **3.0 Author and maintain actions** (15% of GH-200) by
giving you one working example of each of the three action types, with a test
workflow for each.

> The fastest way to understand actions is to build one of each.

## The three action types

| Folder | Type | `runs.using` | When to use |
| --- | --- | --- | --- |
| [composite-action/](composite-action/) | Composite | `composite` | Bundle several steps, no extra runtime. Easiest. |
| [javascript-action/](javascript-action/) | JavaScript | `node20` | Logic in JS, runs directly on the runner. Fast. |
| [docker-action/](docker-action/) | Docker | `docker` | Need specific tools or OS. Linux runners only. |

Each has a test workflow in [`.github/workflows/`](.github/workflows/) that runs
the action and checks its output, so every action is verified on push.

## How to use

1. Click **Use this template** (or **Fork**), make it **public**, and clone it.
2. Read each `action.yml` and the per-folder README.
3. Work through [`labs/`](labs/): edit inputs, outputs, and logic, then watch the
   test workflows confirm your changes.
4. Version an action with a tag and call it from the
   [student actions lab](https://github.com/CertyPro/gh200-student-actions-lab).

## Links

- Free GH-200 course and mock exam: https://certy.pro
- Course content and cheat sheets: https://github.com/CertyPro/certy-gh200-course-content
- Reusable workflows library: https://github.com/CertyPro/gh200-reusable-workflows-library

## Licence

[MIT](LICENSE).
