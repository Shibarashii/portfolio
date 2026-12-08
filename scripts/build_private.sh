#!/usr/bin/env bash
# Builds a copy of a resume or the CV with the phone number in the header.
#
#   scripts/build_private.sh resumes/ai_engineering/ResumeAIEngineering.tex
#   scripts/build_private.sh curriculum_vitae/src/CurriculumVitae.tex
#
# The number comes from records/contact.tex, a local file that git ignores.
# Create it once with one line, for example:
#   \def\phone{+63 912 345 6789}
#
# The output sits beside the source as <Name>-private.pdf, which git also
# ignores. Send it to employers yourself; never commit or publish it.
set -euo pipefail

if [ $# -ne 1 ]; then
  echo "usage: $0 path/to/File.tex" >&2
  exit 1
fi

root=$(cd "$(dirname "$0")/.." && pwd)
if [ ! -f "$root/records/contact.tex" ]; then
  echo "Missing records/contact.tex. Create it with one line, e.g.:" >&2
  echo '  \def\phone{+63 912 345 6789}' >&2
  exit 1
fi

tex=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
name=$(basename "$tex" .tex)
cd "$(dirname "$tex")"
latexmk -pdf -silent -jobname="$name-private" -usepretex='\def\withphone{}' "$name.tex"
latexmk -c -jobname="$name-private" "$name.tex" >/dev/null
echo "Built $(pwd)/$name-private.pdf"
