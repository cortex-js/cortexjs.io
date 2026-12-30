#!/bin/bash

set -e  # exit immediately on error
set -o nounset   # abort on unbound variable
set -o pipefail  # don't hide errors within pipes
set -x    # for debuging, trace what is being executed.

cd "$(dirname "$0")/.."

# Make a build

./scripts/setup.sh
# epsil.dev bundles Tycho's source: release only what is committed there. After
# setup.sh, which installs the dependencies only if node_modules/ is missing.
node ./scripts/check-tycho.mjs before
export TYCHO_DIR=node_modules/.cache/tycho
./scripts/build.sh production
node ./scripts/check-tycho.mjs after
# npm run build
./scripts/test.sh

# Add the .nojekyll file to prevent GH Pages from processing the content
touch submodules/cortex-js.github.io/.nojekyll

# Add CNAME file
printf "mathlive.io" >submodules/cortex-js.github.io/CNAME

