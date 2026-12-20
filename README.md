# Bun Bun Pomodoro & Biscuit Jar 🐰🥨🎀

A minimalist, flow-state-friendly Pomodoro focus companion and collectible vocabulary biscuit game featuring **Bun Bun** (the 25cm pink plush Red Team rabbit).

## Features
- **Minimalist Focus Mode**: Distraction-free countdown ring (`15m` / `25m` / `45m`) that locks away all playful toys while you work.
- **Flow-State Overtime (`+MM:SS`)**: Reaching `00:00` plays only a super gentle chime (zero jumpscare alarms!) and seamlessly counts up so you can stay in flow as long as you want. Flowing `10m+` extra earns a bonus Flow Biscuit!
- **4 Collectible Biscuit Sets**:
  - 🥨 **Pretzel Biscuits** (Salted, Chocolate-Dipped, Matcha, Cinnamon Sugar, Strawberry, Honey Butter, Rare Golden Crown)
  - 🦁 **Animal Biscuits** (動物餅 — crispy animal shapes stamped with words)
  - 🔤 **Alphabet Biscuits** (A–Z paired with matching vocab)
  - 🍪 **Plain Biscuits** (Classic Butter, Honey, Vanilla, Cocoa)
- **Stamped English Vocabulary**: CEFR `A2 / B1 / B2 / C1 / C2` + `Business English`, complete with English meaning, Bun Bun's cheeky Red Team memory hook, **🔊 Web Speech pronunciation**, and an optional **繁體中文** toggle.
- **Tiered Rest Unlocks**:
  - **Small Rest (5m)**: Poke Bun Bun (4 zones + Red Team combo) & feed her earned biscuits with her munching animation!
  - **Big Rest (15m every 4 sessions)**: Bonus Rare Golden Biscuit + full **Biscuit Dex & Vocab Log** + switching biscuit sets!
- **Focus Monk Mode (超嚴格模式)**: Optional toggle in Settings that hides even the Lobby Dex until you earn your rest.
- **Auto-Save**: All progress saves automatically in `localStorage`.

## Swapping Your Own Bun Bun Artwork
All 6 expression sprites live cleanly in `assets/`:
- `bun_bun_idle.jpg`, `bun_bun_twitch.jpg`, `bun_bun_giggle.jpg`, `bun_bun_blush.jpg`, `bun_bun_grumpy.jpg`, `bun_bun_munch.jpg`

Replace any image file with your own drawing of the same filename to customize Bun Bun!

## Credits & External Resources
- **Typography**: [Huninn (粉圓體)](https://fonts.google.com/specimen/Huninn) designed by [justfont](https://justfont.com/), loaded via Google Fonts under the [SIL Open Font License, Version 1.1 (OFL-1.1)](https://fonts.google.com/specimen/Huninn/license).
- **Optional Cross-Device Sync**: [GitHub Gists REST API](https://docs.github.com/en/rest/gists) (user-owned private Gist; no third-party backend).
- **Sound Effects & Speech**: Built-in browser Web Audio API and Web Speech API (zero external audio dependencies).

## Running Automated Tests
```bash
node --test tests/logic.test.mjs
```
