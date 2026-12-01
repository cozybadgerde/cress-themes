# Release guide

Run the commands below from the repository root. The
[developer guide](DEVELOPER.md) covers previewing themes and running checks.

## Versioning

The collection uses SemVer tags such as `v0.2.0-pre.0` and `v0.2.0`.
Its version is independent of the Cress version. Each theme declares its
supported Cress major and minimum version in `theme.json`; the checks build
all themes against the Cress version pinned in `mise.toml`.

Use a collection minor release for a new theme or a visible theme change,
and a patch release for fixes only. A 0.x release does not promise a stable
1.0 API. Every theme's `theme.json` uses the collection's major.minor.patch
version, including themes whose content has not changed. Update all themes
together when preparing a release, not during unreleased iterations.
Describe breaking theme changes in the release notes.

The workflow accepts full SemVer, including prerelease identifiers and
build metadata. Prerelease tags use the target final theme version: for
`v0.2.0-pre.0`, every theme declares `0.2.0`. Build metadata does not affect
theme versions or version precedence.

For comparison, it selects the highest lower collection version whose tag
is reachable from the tagged commit, including prereleases on the same
commit. It ignores unrelated tags and higher collection versions. Every
theme must match the collection's major.minor.patch version. New themes are
listed as added; with no baseline, all themes are added. Version-only
updates also count as changed packages.

Before tagging, compare the theme directories with that baseline, for
example:

```sh
git diff --stat v0.1.2 -- themes/
```

Replace `v0.1.2` with the applicable baseline. Set the version in every
theme's `theme.json` to the target release version. Commit these changes before
creating the tag. A failed release run still leaves its pushed tag pointing
at the old commit; a version bump in a later commit does not change that tag.

## Prepare v0.2.0

The planned collection release adds Aster and Fern. Both are new since the
`v0.1.2` baseline. Bluebell, Foxglove, Iris, Mariposa, and Woodruff receive
version-only updates. All seven themes declare version `0.2.0`.

There is no collection version file to update. The signed `v0.2.0` tag sets
the collection version and must match all theme versions.
Run `mise run check` before committing and tagging.

## Publish a prerelease

Review the theme changes and version bumps, commit the changes, and push
the branch before tagging. With a Git signing key configured, create and
push a signed prerelease tag:

```sh
git push origin trunk
git tag -s v0.2.0-pre.0 -m "Release v0.2.0-pre.0"
git push origin v0.2.0-pre.0
```

The [Release workflow](../.github/workflows/release.yml) runs the checks,
validates versions, creates one ZIP archive per theme and a `checksums.txt`
file, signs each asset with keyless Cosign, verifies the signatures, and
publishes a GitHub prerelease containing every theme under `themes/`.

Tag-triggered runs publish automatically once the checks and signature
verification pass. No manual draft publication is required.

Each asset has an accompanying `.sigstore.json` verification bundle.
Signatures identify the workflow and tag through GitHub Actions, rather
than a maintainer's personal signing key. Signing records are public in
Sigstore's transparency log.

### Check the published release

Open the published prerelease on the
[releases page](https://github.com/cozybadgerde/cress-themes/releases).
Its notes list each theme, its version, and whether it was added, changed,
or unchanged since the baseline tag. Add explanations of visible changes
and any breaking theme changes.

Download and verify the assets, extract each ZIP, and build a test site
with a supported Cress version before promoting the prerelease.

## Promote a prerelease

After validating the prerelease, sign off the final release with a second
signed tag on the same commit, even if your branch has moved:

```sh
git tag -s v0.2.0 'v0.2.0-pre.0^{commit}' -m "Release v0.2.0"
git push origin v0.2.0
```

This publishes a separate final release and leaves the prerelease
available. Runs are scoped to tags, not commits, so both tags trigger a
release. No theme version bump is needed when promoting the same commit.
Theme contents and versions stay the same; signatures identify the new tag.
Push each tag explicitly rather than all local tags.

Only tags with a prerelease suffix before any build metadata are marked as
prereleases, and they are never marked as latest. Final releases are
published as latest.

## Release packages

Archives have versionless names such as `foxglove.zip`. Each contains the
complete `foxglove/` folder as real files, including its unchanged
`theme.json`, the collection license, and any bundled font licenses.
The workflow packages committed files from the tagged commit using `zip`,
then generates `checksums.txt` with `sha256sum`.

For installation, extract one archive into your site's `themes/` folder.
When updating, replace the whole theme folder rather than merging files.
Published final releases support stable download links such as:

```text
https://github.com/cozybadgerde/cress-themes/releases/latest/download/foxglove.zip
```

Use a specific release's download link to pin a collection version.
GitHub's automatic source archives contain the repository, not a single
installable theme package.

## Verify a release asset

Install [Cosign](https://docs.sigstore.dev/cosign/system_config/installation/)
3.x and the GitHub CLI. Download and verify Foxglove's final release archive:

```sh
tag=v0.2.0
asset=foxglove.zip
gh release download "$tag" --repo cozybadgerde/cress-themes \
  --pattern "$asset" --pattern "$asset.sigstore.json"
cosign verify-blob "$asset" --bundle "$asset.sigstore.json" \
  --certificate-identity \
  "https://github.com/cozybadgerde/cress-themes/.github/workflows/release.yml@refs/tags/$tag" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Use the prerelease tag to verify prerelease assets. The same command works
for `checksums.txt` with its corresponding bundle. To verify checksums after
downloading all ZIP files and verifying the checksum file's signature, run:

```sh
sha256sum -c checksums.txt
```
