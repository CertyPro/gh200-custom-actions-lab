# JavaScript action

A JavaScript action runs an entry file on the runner's Node runtime.

## Use it

```yaml
- id: greet
  uses: ./javascript-action
  with:
    name: GH-200
- run: echo "${{ steps.greet.outputs.message }}"
```

## Key points

- `runs.using: node20` and `main: index.js`.
- Inputs arrive as environment variables `INPUT_<NAME>` (uppercased).
- Outputs are written by appending `name=value` to the file at `GITHUB_OUTPUT`.
- Real actions usually use the `@actions/core` toolkit and are bundled (for
  example with `@vercel/ncc`) so dependencies ship with the action. This example
  is dependency-free to keep it simple to read and run.
