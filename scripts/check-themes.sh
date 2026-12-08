#!/bin/sh

set -eu

init_site() {
  cress site init "$site" >/dev/null
  mkdir "$site/themes"
  cp -R "themes/$name" "$site/themes/"
  sed -e "s/^name = \"poppy\"$/name = \"$name\"/" \
    -e "s/^language = \"en\"$/language = \"$language\"/" \
    -e "s|^# host = \"https://example.org\"$|host = \"https://example.org\"|" \
    "$site/cress.toml" >"$site/cress.toml.new"
  mv "$site/cress.toml.new" "$site/cress.toml"
  grep -q "^name = \"$name\"$" "$site/cress.toml"
  grep -q "^language = \"$language\"$" "$site/cress.toml"
  grep -q "^host = " "$site/cress.toml"
}

create_fixtures() {
  mkdir -p "$site/static/fonts" "$site/static/css" "$site/snippets"
  # Font fixtures check publication and template wiring, not browser decoding.
  printf 'heading font fixture' >"$site/static/fonts/heading.woff2"
  printf 'body font fixture' >"$site/static/fonts/body.woff2"
  printf ':root { --check: first; }' >"$site/static/css/first.css"
  printf ':root { --check: last; }' >"$site/static/css/last.css"
  printf '<meta name="check-first" content="head">' >"$site/snippets/head-first.html"
  printf '<meta name="check-last" content="head">' >"$site/snippets/head-last.html"
  printf '<div data-check="first"></div>' >"$site/snippets/body-first.html"
  printf '<div data-check="last"></div>' >"$site/snippets/body-last.html"
}

configure_profile() {
  sed 's|^path = "/"$|path = "/company/"|' "$work/base.toml" >"$site/cress.toml"
  cat >>"$site/cress.toml" <<'CONFIG'

[styles]
custom = ["static/css/first.css", "static/css/last.css"]
[snippets]
head = ["snippets/head-first.html", "snippets/head-last.html"]
body_end = ["snippets/body-first.html", "snippets/body-last.html"]
[brand.fonts]
CONFIG
  for role in heading body; do
    if [ "$profile" = "$role" ] || [ "$profile" = both ]; then
      printf '%s = "static/fonts/%s.woff2"\n' "$role" "$role" >>"$site/cress.toml"
    fi
  done
}

check_customization() {
  cmp "$site/static/css/first.css" "$site/public/css/first.css"
  cmp "$site/static/css/last.css" "$site/public/css/last.css"
  for role in heading body; do
    cmp "$site/static/fonts/$role.woff2" "$site/public/fonts/$role.woff2"
  done
  find "$site/public" -type f -name '*.html' -print | while IFS= read -r html; do
    for role in heading body; do
      font="src: url(\"/company/fonts/$role.woff2\") format(\"woff2\")"
      if [ "$profile" = "$role" ] || [ "$profile" = both ]; then
        grep -Fq "$font" "$html"
      elif grep -Fq "$font" "$html"; then
        echo "Unexpected $role font in $html" >&2
        exit 1
      fi
    done
  done
}

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

for theme in themes/*/; do
  name=$(basename "$theme")
  for language in en de; do
    site="$work/$name-$language"
    echo "Building $name ($language)"
    init_site
    cress site build "$site" >/dev/null
    cp "$site/cress.toml" "$work/base.toml"
    create_fixtures

    for profile in heading body both; do
      echo "Building $name ($language, $profile font, custom styles and snippets)"
      configure_profile
      cress site build "$site" >/dev/null
      check_customization
    done
  done
done
