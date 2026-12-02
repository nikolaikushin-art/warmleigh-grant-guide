#!/bin/bash
# Copies every hosted photo into photos/ so the real image files live in the repository.
cd "$(dirname "$0")/.."
for p in $(find src/assets -name '*.asset.json'); do
  rel=${p#src/assets/}; out="photos/${rel%.asset.json}"
  case "$out" in *.jpg|*.jpeg|*.png|*.webp) ;; *) out="$out.jpg";; esac
  [ -s "$out" ] && continue
  mkdir -p "$(dirname "$out")"
  url=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1]))['url'])" "$p")
  curl -sf -o "$out" "http://localhost:8080$url" || curl -sf -o "$out" "https://warmleigh-grant-guide.lovable.app$url" || echo "FAIL $p"
done
echo "photos: $(find photos -type f | wc -l)"
