# Composite action

A composite action bundles several steps behind one `action.yml`, with no separate
runtime. It is the easiest custom action to write.

## Use it

```yaml
- id: greet
  uses: ./composite-action
  with:
    name: GH-200
- run: echo "${{ steps.greet.outputs.message }}"
```

## Key points

- `runs.using: composite` with a list of `steps`.
- Every `run` step in a composite action must set `shell`.
- Outputs are declared at the top and wired to a step output with
  `value: ${{ steps.<id>.outputs.<name> }}`.
- Inputs are read as `${{ inputs.<name> }}`.
