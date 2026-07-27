#!/usr/bin/env bash
set -euo pipefail

npm ci
npm test
npm run build
bash script/sniffa-segreti.sh .

echo
echo "Verifica locale completata. Anteprima: dist/index.html"
