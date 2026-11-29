# Personal learning workspace

This repo is my personal learning workspace. It is published with GitHub Pages at
https://nicvinsnow.github.io/learning/ and the root `index.html` is my home page.

The `teach` skill lives in `.claude/skills/teach/`.

## Topic folders

- Every topic lives in its own top-level folder named in dash-case (e.g. `spanish/`, `music-theory/`).
- That folder **is** the teach workspace for that topic. Whenever the teach skill
  mentions workspace paths (`MISSION.md`, `RESOURCES.md`, `NOTES.md`, `./lessons/`,
  `./reference/`, `./learning-records/`, `./assets/`), they resolve from the topic
  folder, e.g. `spanish/lessons/0001-greetings.html`, never from the repo root.
- Never mix files between topic folders. Each topic has its own lessons, references,
  learning records, assets and notes. Don't link one topic's assets from another
  topic, and don't put topic files at the repo root.
- Shared files at the root are limited to `index.html`, `CLAUDE.md`, `README.md`,
  `.nojekyll` and `.claude/`.

## Start of a session

If I haven't named a topic folder, ask which topic we're working on: list the
existing topic folders and offer to create a new one. Don't start teaching until
the topic folder is settled. When creating a new topic, create the folder and
start with the teach skill's mission questions.

## End of a session

At the end of every session, or when I say "wrap up":

1. Update the root `index.html` so it lists every topic folder with links to all
   its lessons (and reference documents), newest lesson marked. Keep its existing
   look; only edit the content between the `TOPICS:START` / `TOPICS:END` markers.
2. Commit all changes with a clear message.
3. Push to `main`.
4. Give me the GitHub Pages link to the newest lesson, built as
   `https://nicvinsnow.github.io/learning/<topic>/lessons/<file>.html`.
   (Pages can take a minute or two to update after a push.)

Use relative links inside lessons and the index so they work both locally and on Pages.
