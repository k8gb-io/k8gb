#!/usr/bin/env bash

set -euo pipefail

die() {
  echo "ERROR: $*" >&2
  exit 1
}

require_cmd() {
  command -v "$1" >/dev/null 2>&1 || die "$1 is required"
}

# Copy the files under $1 that $2 doesn't have yet, keeping the ones it has.
copy_missing_files() {
  local src="$1" dest="$2" path
  [[ -d "$src" ]] || die "nothing to copy, $src does not exist"
  (cd "$src" && find . -type f -print0) | while IFS= read -r -d '' path; do
    [[ -e "$dest/$path" ]] && continue
    mkdir -p "$(dirname "$dest/$path")"
    cp "$src/$path" "$dest/$path"
  done
}

ghpages_dir="${1:-${GHPAGES_DIR:-}}"
site_url_base="${SITE_URL_BASE:-https://k8gb.io}"
site_url_base="${site_url_base%/}"

[[ -n "$ghpages_dir" ]] || die "GHPAGES_DIR is required"
[[ -d "$ghpages_dir" ]] || die "GHPAGES_DIR does not exist: $ghpages_dir"
[[ -d docs/blog ]] || die "docs/blog not found; run from the source checkout"

require_cmd find
require_cmd zensical
require_cmd yq

versions=()
while IFS= read -r version; do
  versions+=("$version")
done < <(find "$ghpages_dir" -mindepth 1 -maxdepth 1 -type d -name 'v*' \
  -exec basename {} \; | sort -V)

if [[ "${#versions[@]}" -eq 0 ]]; then
  echo "WARN: No versioned directories found to sync"
  exit 0
fi

# Zensical resolves paths from the config file's folder and has no --site-dir
# flag, so each version gets a temporary config next to mkdocs.yml.
config_file=""
site_dir=""
cleanup() {
  rm -rf "$config_file" "$site_dir"
}
trap cleanup EXIT

echo "Syncing blog posts across all deployed versions..."
for version in "${versions[@]}"; do
  config_file=".docs-sync-$version.yml"
  site_dir=".docs-sync-site-$version"
  echo "Building blog for $version"

  yq eval ".site_url = \"$site_url_base/$version\" | .extra.version.provider = \"mike\" | .site_dir = \"$site_dir\"" \
    mkdocs.yml > "$config_file"
  zensical build --clean --config-file "$config_file"

  [[ -d "$site_dir/blog" ]] || die "zensical did not produce blog output for $version"

  rm -rf "$ghpages_dir/$version/blog"
  mkdir -p "$ghpages_dir/$version"
  cp -R "$site_dir/blog" "$ghpages_dir/$version/blog"

  # The synced blog pages load this build's theme bundles. Versions built
  # with an older theme release don't have those files, so add them. Bundle
  # names carry a content hash, so nothing the version already has is replaced.
  copy_missing_files "$site_dir/assets" "$ghpages_dir/$version/assets"

  # Their search loads search.json from the version root. Versions built with
  # Material have search/search_index.json instead, so give them this build's
  # index, and replace it on every sync so new posts can be found. Its results
  # come from master, so a page added after that release can show up there and
  # 404. Versions built with Zensical keep their own index.
  if [[ -e "$ghpages_dir/$version/search/search_index.json" ]]; then
    cp "$site_dir/search.json" "$ghpages_dir/$version/search.json"
  fi
  cleanup
done

echo "Successfully synced blog to ${#versions[@]} version(s)"
