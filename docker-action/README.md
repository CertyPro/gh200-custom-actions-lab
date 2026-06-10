# Docker container action

A Docker action runs inside a container you define, so you control the exact
environment and tools. Docker actions run on Linux runners only.

## Use it

```yaml
- id: greet
  uses: ./docker-action
  with:
    name: GH-200
- run: echo "${{ steps.greet.outputs.message }}"
```

## Key points

- `runs.using: docker` with `image: Dockerfile` (built at run time) or a published
  image such as `docker://alpine:3.20`.
- `args` pass inputs into the container; the entrypoint reads them as `$1`, `$2`,
  and so on.
- Outputs are written by appending to the file at `$GITHUB_OUTPUT`.
- Slower to start than composite or JavaScript actions because the image must be
  built or pulled.
