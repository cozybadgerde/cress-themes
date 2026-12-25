# Release guide

Follow these steps to prepare, publish, and verify a collection release.

## Before you release

This guide is for maintainers. Check out the repository and install the tools
in the [developer guide](DEVELOPER.md#before-you-start). You also need Git
configured to sign tags, GitHub release access, the GitHub CLI, and Cosign
3.x to verify assets.

Run the commands below from the repository root. The tags in this guide are
examples; replace them with your release tags.

## Versioning

The collection uses SemVer tags such as `v1.1.0-pre.0` and `v1.1.0`.
Starting with 1.1.0, its major/minor version follows the Cress release line
it targets. Patch releases can ship theme fixes separately from Cress.
The jump from 0.3.0 to 1.1.0 establishes this alignment.

Each theme declares its supported Cress major and minimum version in
`theme.json`; version numbers alone do not define compatibility. The checks
build all themes against the Cress version pinned in `mise.toml`.
Every theme's `theme.json` uses the collection's major.minor.patch version,
including themes whose content has not changed. Keep theme versions unchanged
during development and update them together when preparing a release.
Describe breaking theme changes in the release notes.

The workflow accepts full SemVer, including prerelease identifiers and
build metadata. Prerelease tags use the target final theme version: for
`v1.1.0-pre.0`, every theme declares `1.1.0`. Build metadata does not affect
theme versions or version precedence.

For comparison, it selects the highest lower collection version whose tag
is reachable from the tagged commit, including prereleases on the same
commit. It ignores unrelated tags and higher collection versions. Every
theme must match the collection's major.minor.patch version. New themes are
listed as added; with no baseline, all themes are added. Version-only
updates also count as changed packages.

Release notes also include a changelog generated from Git commit hashes and
subjects, newest first, without merge commits. Its baseline is the highest
lower stable collection version reachable from the tagged commit, ignoring
prereleases. This keeps the full changelog when promoting a prerelease on
the same commit. With no stable baseline, it includes the complete history.
The theme table keeps the comparison baseline described above.

Before tagging, compare the theme directories with that baseline, for
example:

```sh
git diff --stat v0.3.0 -- themes/
```

Replace `v0.3.0` with the applicable baseline. Set the version in every
theme's `theme.json` to the target release version. Commit these changes before
creating the tag. A pushed tag keeps pointing to its original commit after a
failed release run, even when later commits change the theme versions.

## Prepare a release

The signed release tag sets the collection version and must match all theme
versions. Freeze features during release preparation; fix confirmed release
blockers only.

Complete these local checks before committing:

1. Review the diff against the previous collection tag. Check every manifest,
   the Cress pin, template hooks, and migration notes. Keep default layouts
   and typography unchanged unless the release explicitly changes them.
2. Run `mise run check`. This covers both languages, default builds, and
   independent heading/body font configurations with custom CSS and snippets.
3. Check all themes in Chromium, Firefox, and WebKit at desktop and narrow
   widths. Cover landing, lists with and without images, article, tour, and
   404 pages. Check keyboard navigation, visible focus, 200% text sizing and
   zoom-equivalent reflow, and supported dark mode. Use real WOFF2 fonts;
   verify custom fonts, failed-font fallbacks, CSS order, and snippet placement.
4. Package the candidate as complete theme ZIPs using the workflow's file
   layout. Test archive integrity and checksums, then extract every ZIP into
   a fresh site and build it with the minimum supported Cress version.
   Test one upgrade from the previous release by replacing the whole theme
   directory while preserving site content and configuration.

When testing an uncommitted candidate, package the current tracked worktree
files explicitly. `git archive HEAD` packages the last commit, not pending
changes. Local tests do not verify GitHub's published assets or signatures.

Commit and push only after these checks pass. Require green GitHub CI on
that commit before creating a prerelease tag.

## Publish a prerelease

Review the theme changes and version bumps, commit the changes, and push
the branch before tagging. With a Git signing key configured, create and
push a signed prerelease tag:

```sh
git push origin trunk
git tag -s v1.1.0-pre.0 -m "Release v1.1.0-pre.0"
git push origin v1.1.0-pre.0
```

The [Release workflow](../.github/workflows/release.yml) runs the checks,
validates versions, creates one ZIP archive per theme and a `checksums.txt`
file, and generates the theme table and commit changelog. It signs each asset
with keyless Cosign, verifies the signatures, and publishes a GitHub prerelease
containing every theme under `themes/`.

Tag-triggered runs publish automatically once the checks and signature
verification pass.

Each asset has an accompanying `.sigstore.json` verification bundle.
Signatures identify the workflow and tag through GitHub Actions. Signing
records are public in Sigstore's transparency log.

### Check the published release

Open the published prerelease on the
[releases page](https://github.com/cozybadgerde/cress-themes/releases).
Its notes list each theme, its version, and whether it was added, changed,
or unchanged since the baseline tag, followed by the generated commit
changelog. Review that list and add explanations of visible changes and
any breaking theme changes.

Before promotion:

1. Require green checks and a successful release workflow on the tagged
   commit. Review the release notes, including migration instructions.
2. Download all eight theme ZIPs, `checksums.txt`, and their verification
   bundles into an empty directory. Verify every signature against the
   prerelease tag identity, then verify every checksum.
3. Test every archive's integrity. Confirm each contains one complete theme
   directory, the expected version, and collection and bundled font licenses.
   Reject symlinks. Build each extracted theme in a fresh site with the
   minimum supported Cress version, without other theme packages installed.
4. Repeat the complete-directory upgrade from the previous release with a
   downloaded archive. Preserve site content and configuration, and check
   the rendered result.

Do not promote a candidate with unresolved failures. If source changes are
needed, commit them and publish a new prerelease tag; do not move an old tag.

## Promote a prerelease

After validating the prerelease, sign off the final release with a second
signed tag on the same commit, even if your branch has moved:

```sh
git tag -s v1.1.0 'v1.1.0-pre.0^{commit}' -m "Release v1.1.0"
git push origin v1.1.0
```

This publishes a separate final release and leaves the prerelease
available. Each tag triggers its own release run. Theme contents and versions
stay the same when promoting the same commit; signatures identify the new tag.
Push each release tag explicitly.

Verify the final release's signatures and checksums too: the final tag has
its own signing identity even when it points to the prerelease commit.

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
When updating, replace the whole installed theme folder.
Published final releases support stable download links such as:

```text
https://github.com/cozybadgerde/cress-themes/releases/latest/download/foxglove.zip
```

Use a specific release's download link to pin a collection version.
GitHub's automatic source archives contain the whole repository. Use the
per-theme ZIP assets for installation.

## Verify a release asset

Install [Cosign](https://docs.sigstore.dev/cosign/system_config/installation/)
3.x and the GitHub CLI. Download and verify Foxglove's final release archive:

```sh
tag=v1.1.0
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

## Next steps

- [Install a theme](../README.md#install-a-theme): install the published
  archive in a site.
- [Developer guide](DEVELOPER.md): preview themes and run the checks for
  future changes.
