---
title: Config and rice
description: A scrolling window manager, two keys that do double duty, and a Neovim set up for writing.
date: 2026-12-30
topic: code
command: rice
shape: rice
github: https://github.com/BryceRoberts13/dotfiles
---

This is what my Mac runs as of December 2026. The [old version of this page](/projects/coding-personal-config-rice) says AeroSpace, Fish and nix-darwin. None of those are running now.

It all still lives in `~/.config`, as one git repo, and there's a [public copy](https://github.com/BryceRoberts13/dotfiles). A `bootstrap.sh` backs up whatever is on a new machine and links the repo into place.

## Windows

[OmniWM](https://github.com/BarutSRB/OmniWM) replaced AeroSpace. AeroSpace fits every window onto the screen at once. OmniWM, in its niri layout, puts them side by side on a strip, and the screen slides along it.

<pre>
          .---- screen ----.
+-------+ | +------------+ | +-------+
|       | | |            | | |       |
|cursor | | |  ghostty   | | |ghostty|
|       | | |            | | |       |
+-------+ | +------------+ | +-------+
          '----------------'
   option+h  &lt;-        -&gt;  option+l
</pre>

A new window opens at full width, so opening one never shrinks the others. `option -` steps a window down to 80% or half when I want two side by side, and `option =` makes it full again. There are no gaps, and focus follows the mouse.

I have four workspaces, each on a letter. Apps go to theirs when they open.

<pre>
option+b   browsers
option+n   terminals and Cursor
option+m   Messages, Spotify, Helium
option+v   nothing assigned
</pre>

Adding shift takes the window along. With a second monitor plugged in, M lives there and the other three stay on the main one.

> The same config covers laptop only and laptop plus monitor. With AeroSpace I had a separate piece for the dock and a script to stitch it in.

## Keyboard

Every shortcut above needs Option, so [Karabiner](https://karabiner-elements.pqrs.org/) puts it somewhere easier to reach.

- **Tab** is Tab when tapped and Option when held.
- **Caps Lock** is Escape when tapped and Control when held.
- **Right Command** with `hjkl` gives arrow keys, in every app.

Shift is a leader key. Tap it on its own, then press a letter within a second:

<pre>
t  Ghostty      e  Zen
g  Cursor       w  Helium
v  T3 Code      q  Comet
m  Messages     s  Spotify
c  Clock        f  Desktop folder
</pre>

Two chords switch all of this off. One turns every key back to normal. The other is for League, and also makes F1 to F12 plain function keys.

## Terminal

I use Ghostty, with FiraCode at 17 points and lines spaced 22% taller than normal. The colors are Coolnight, by Josean Martinez, which I copied over from my Alacritty config.

<pre class="cool" style="background:#011423;color:#CBE0F0">
background  #011423   text    #CBE0F0
<span style="color:#44FFB1">green       #44FFB1</span>   <span style="color:#FFE073">yellow  #FFE073</span>
<span style="color:#0FC5ED">blue        #0FC5ED</span>   <span style="color:#24EAF7">cyan    #24EAF7</span>
<span style="color:#A277FF">purple      #A277FF</span>   <span style="color:#E52E2E">red     #E52E2E</span>
</pre>

The shell is zsh with Powerlevel10k. `ls` is really eza, `cd` is really zoxide, and `vim` is really Neovim. Yazi is the file manager, and it opens text in Neovim and video in mpv.

Typing `tmux` runs a small script of mine first. It goes back to the session called `main` if there is one, joins any other session if there isn't, and only then starts a new one. Coding agents get their own panes in Herdr.

`ctrl hjkl` moves between tmux panes and Neovim splits as if they were the same thing. That took a while. The plugin checks whether Vim is running by searching the output of `ps` for a quote mark that macOS never prints, so on a Mac the answer was always no. I replaced the check with my own.

## Neovim

Most of the recent work has been on Markdown, since my notes are an Obsidian vault and I edit them here.

- **render-markdown** draws headings, tables, checkboxes and LaTeX in the buffer.
- **zen-mode** centers the note in a 76-column page with nothing around it.
- **live-preview** opens the file in a browser and scrolls along with it.
- **flash** jumps to anything on screen: `s`, a couple of letters, then the label.

The piece I wrote myself is `:MarkdownClean`. Text pasted from a chatbot comes with math in `\( \)`, which Obsidian won't render, and sometimes with invisible characters. This turns the math into `$ $`, strips the junk, and leaves code blocks alone.

> Format on save is on for Markdown everywhere except the vault, so it can't reflow my notes.

Terminals don't pass Cmd shortcuts through to Neovim. For the ones I wanted, the terminal sends a made-up escape code instead, and Neovim listens for it. That's how `cmd k` opens the file tree.

## Looks

Coolnight is the terminal. Neovim, tmux, btop and mactop are all Catppuccin Mocha. JankyBorders draws a pale outline around the focused window and a dark one around the rest. The workspace letters sit in the menu bar, drawn by OmniWM, so SketchyBar is off too.

## Still to do

- Try nvim-surround.
- Replace Powerlevel10k.
- Settle which terminal does what, between Ghostty, cmux and the rest.
- Clear out the configs for things I no longer run.
