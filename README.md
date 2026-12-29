# Everbloom

The Everbloom home, Geo Hex site, and Noded site/app.

- `/` is the short Everbloom intro.
- `/geohex/` is the Geo Hex page.
- `/noded/` is the Noded page and `/noded/app` is the Noded web app.
- `/terraffiti/` is the Terraffiti web test app, copied from the Terraffiti repo by its `scripts/publish-web.sh`.

The Android betas are in the releases tab.

The Geo Hex page has two download actions: a link to the GitHub releases page and a
direct APK link. The direct link uses `releases/latest/download/GeoHex-latest-universal.apk`,
so every release should include a copy of the current APK named
`GeoHex-latest-universal.apk` alongside the versioned APK.

Noded uses a prerelease channel tagged `noded-latest`, separate from Geo Hex's
latest release. The Noded page links to
`releases/download/noded-latest/Noded-latest-universal.apk`, so every Noded release
should update that tag with both `Noded-<version>-universal.apk` and
`Noded-latest-universal.apk`. `publish_android.sh` updates it automatically.

## Socials card

The reusable Socials card is shared across the site in `/socials/`:
`socials.css`, `fluxer.png`, and `discord.svg`. Pages include
`/socials/socials.css` and use a `.socials-card` section with one
`.socials-link` row per platform. Fluxer comes first, followed by Discord.
Add future social links as more rows in the same card.
