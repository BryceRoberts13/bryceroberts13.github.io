---
title: Targeted lobbying on council networks
description: Who should a lobbyist talk to first? A paper and code on influence spreading through a network.
date: 2026-05-14
github: https://github.com/BryceRoberts13/14.18-lobbying-network
topic: code
command: lobbying
shape: lobbying
---

Final project for **14.18, Spring 2026**: one lobbyist splits a persuasion budget across council members who influence each other along network edges before voting. Paper gives closed-form solution and shows optimal targeting lines up with **Katz-Bonacich centrality** on the council graph under standard influence-tech assumptions.

**Repository highlights**

- `paper/` LaTeX draft and final submission tree
- `src/lobbying_research/` Python package for numerics
- `tests/` pytest suite (`uv sync`, then `pytest`)
- `lobbying-model-formalization.md` plus `presentations/` and `resources/` for slides and references
