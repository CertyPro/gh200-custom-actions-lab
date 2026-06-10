// A dependency-free JavaScript action. GitHub passes inputs as environment
// variables named INPUT_<UPPERCASE NAME>, and exposes the output file path as
// GITHUB_OUTPUT. We avoid @actions/core so there is nothing to install or bundle.

const fs = require('fs')

const name = process.env.INPUT_NAME || 'Certy learner'
const message = `Hello ${name} from a JavaScript action`

console.log(message)

const outputFile = process.env.GITHUB_OUTPUT
if (outputFile) {
  fs.appendFileSync(outputFile, `message=${message}\n`)
}
