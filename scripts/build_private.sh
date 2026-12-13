#!/usr/bin/env bash
# Builds a copy of a resume or the CV with the phone number in the header.
#
#   scripts/build_private.sh resumes/ai_engineering/SeanreiEthan_Valdeabella_AIEngineer_Resume.tex
#   scripts/build_private.sh curriculum_vitae/src/SeanreiEthan_Valdeabella_CV.tex
#
# The number comes from records/contact.tex, a local file that git ignores.
# Create it once with one line, for example:
#   \def\phone{+63 912 345 6789}
#
# The output goes to records/<Name>.pdf, so it keeps the clean file name
# employers see, and git ignores it with the rest of records/. Send it to
# employers yourself; never commit or publish it.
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
mv "$name-private.pdf" "$root/records/$name.pdf"
echo "Built $root/records/$name.pdf"
