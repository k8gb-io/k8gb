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
require_cmd python3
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

# Each blog build renders the whole site, including the symlinked pages.
python3 hack/docs_build.py prepare
trap 'python3 hack/docs_build.py restore; cleanup' EXIT

echo "Syncing blog posts across all deployed versions..."
for version in "${versions[@]}"; do
  config_file=".docs-sync-$version.yml"
  site_dir=".docs-sync-site-$version"
  echo "Building blog for $version"

  yq eval ".site_url = \"$site_url_base/$version\" | .extra.version.provider = \"mike\" | .site_dir = \"$site_dir\"" \
    mkdocs.yml > "$config_file"

  # Older releases predate some footer destinations. Keep links local where
  # possible and use the latest release only for missing pages or anchors.
  for page in GOVERNANCE CODE_OF_CONDUCT SECURITY; do
    if [[ ! -f "$ghpages_dir/$version/$page/index.html" ]]; then
      yq eval -i ".extra.footer_links.$page = \"$site_url_base/latest/$page/\"" "$config_file"
    fi
  done
  if ! grep -Eq '(id|name)="community-meetings"' "$ghpages_dir/$version/index.html"; then
    yq eval -i ".extra.footer_links.meetings = \"$site_url_base/latest/#community-meetings\"" "$config_file"
  fi

  zensical build --clean --config-file "$config_file"

  [[ -d "$site_dir/blog" ]] || die "zensical did not produce blog output for $version"

  rm -rf "$ghpages_dir/$version/blog"
  mkdir -p "$ghpages_dir/$version"
  cp -R "$site_dir/blog" "$ghpages_dir/$version/blog"

  # The synced blog pages load this build's theme bundles. Versions built
  # with an older theme release don't have those files, so add them. Bundle
  # names carry a content hash, so nothing the version already has is replaced.
  copy_missing_files "$site_dir/assets" "$ghpages_dir/$version/assets"

  # Synced pages load search.json from the version root. Only the blog
  # entries come from master so each version keeps its own documentation.
  python3 hack/docs_build.py sync-search "$site_dir" "$ghpages_dir/$version"
  cleanup
done

echo "Successfully synced blog to ${#versions[@]} version(s)"
