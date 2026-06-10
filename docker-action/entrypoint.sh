#!/bin/sh -l
# The first argument comes from `args` in action.yml (the name input).
NAME="$1"
MESSAGE="Hello ${NAME} from a Docker container action"

echo "${MESSAGE}"

# Write the action output, if the runner provided an output file.
if [ -n "${GITHUB_OUTPUT}" ]; then
  echo "message=${MESSAGE}" >> "${GITHUB_OUTPUT}"
fi
