---
title: Config and rice
description: A walkthrough of my Mac setup, from the wallpaper to the window manager, following a 45-second video.
date: 2026-12-30
topic: code
command: rice
shape: rice
github: https://github.com/BryceRoberts13/dotfiles
---

This is what my Mac runs as of December 2026. The [old version of this page](/projects/coding-personal-config-rice) says AeroSpace, Fish and nix-darwin. None of those are running now.

It all still lives in `~/.config`, as one git repo. There's a [public copy](https://github.com/BryceRoberts13/dotfiles), which is from before I added the themes. A `bootstrap.sh` backs up whatever is on a new machine and links the repo into place.

<figure class="film">
<video src="/rice-tour.mp4" poster="/rice-tour.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="A 45-second tour of the desktop: a new terminal, Neovim, Yazi, btop, this site in Chrome, Spotify with a visualizer, and moving a window while zoomed out"></video>
</figure>

<ol class="chapters">
<li><button type="button" data-t="0">0:00</button> <a href="#the-desktop">The desktop</a></li>
<li><button type="button" data-t="2">0:02</button> <a href="#terminal">Terminal</a></li>
<li><button type="button" data-t="8">0:08</button> <a href="#neovim">Neovim</a></li>
<li><button type="button" data-t="12">0:12</button> <a href="#files">Files</a></li>
<li><button type="button" data-t="15">0:15</button> <a href="#system-monitor">System monitor</a></li>
<li><button type="button" data-t="18">0:18</button> <a href="#browser">Browser</a></li>
<li><button type="button" data-t="24">0:24</button> <a href="#music">Music</a></li>
<li><button type="button" data-t="30">0:30</button> <a href="#zoomed-out">Zoomed out</a></li>
<li><button type="button" data-t="39">0:39</button> <a href="#neovim">Zen mode</a></li>
</ol>

This page goes in the same order as the video. The times jump to that moment, and the names jump to the section. After that come the parts a video can't show: the windows, the keys and the theme command.

## The desktop

The wallpaper is Apple's Golden Gate Sunset, since this is macOS Golden Gate, with the colors nudged toward purple to match everything else. There are 12 points of space around every window, so some of it always shows. [JankyBorders](https://github.com/FelixKratz/JankyBorders) draws a thin mauve outline around the focused window and a dark one around the rest.

![The two ends of the top bar, stacked: workspaces and the current song, then meters, volume, battery and the clock](../../assets/rice/bar.png)
*The left and right ends of the bar.*

The bar isn't the macOS one. OmniWM, my window manager, draws it. On the left are the workspaces with the apps in each, then the song that's playing. On the right are two meters, for processor and memory, and the usual status icons. My next event shows up an hour before it starts, and `option t` starts a 25-minute focus timer. `option i` swaps the workspaces for the app's real menus.

## Terminal

![A new terminal window carving a grain of rice out of ASCII characters, with the wallpaper blurred behind it](../../assets/rice/terminal.jpg)
*A new window, partway through carving a grain of rice.*

I use Ghostty, with Meslo at 18 points and no title bar. It's 80% solid and blurs what's behind it. Neovim and btop don't paint a background of their own, so the wallpaper comes through them too.

A new terminal carves one of the shapes from this site out of ASCII, next to the time since the last restart and how much memory is in use. There are ten, and each new window gets the next one. Typing a command stops it. It's a small Rust program, ported from the code that runs the home page.

The shell is zsh with Powerlevel10k. `ls` is really eza, `cd` is really zoxide, and `vim` is really Neovim.

Typing `tmux` runs a small script of mine first. It goes back to the session called `main` if there is one, joins any other session if there isn't, and only then starts a new one. Coding agents get their own panes in Herdr.

`ctrl hjkl` moves between tmux panes and Neovim splits as if they were the same thing. That took a while. The plugin checks whether Vim is running by searching the output of `ps` for a quote mark that macOS never prints, so on a Mac the answer was always no. I replaced the check with my own.

## Neovim

![Neovim showing the Markdown source of this post with headings and code drawn in color](../../assets/rice/neovim.jpg)
*An earlier draft of this page.*

Most of the recent work has been on Markdown, since my notes are an Obsidian vault and I edit them here.

- **render-markdown** draws headings, tables, checkboxes and LaTeX in the buffer.
- **zen-mode** centers the note in a 76-column page with nothing around it.
- **live-preview** opens the file in a browser and scrolls along with it.
- **flash** jumps to anything on screen: `s`, a couple of letters, then the label.

The piece I wrote myself is `:MarkdownClean`. Text pasted from a chatbot comes with math in `\( \)`, which Obsidian won't render, and sometimes with invisible characters. This turns the math into `$ $`, strips the junk, and leaves code blocks alone.

> Format on save is on for Markdown everywhere except the vault, so it can't reflow my notes.

Terminals don't pass Cmd shortcuts through to Neovim. For the ones I wanted, the terminal sends a made-up escape code instead, and Neovim listens for it. That's how `cmd k` opens the file tree.

![Neovim in zen mode, with one centered column of text](../../assets/rice/zen.jpg)
*Zen mode, for when I'm only writing.*

## Files

![Yazi previewing the wallpaper image on the left, with Neovim on the right](../../assets/rice/yazi.jpg)
*Yazi next to Neovim.*

[Yazi](https://yazi-rs.github.io/) is the file manager. It shows the parent folder, the current one, and a preview, including images. Text opens in Neovim and video opens in mpv. `,` then `O` shows the file in Finder, for when I need to drag it somewhere.

## System monitor

![btop showing processor cores, memory, disks, network and a list of processes](../../assets/rice/btop.jpg)
*btop, with the wallpaper coming through.*

[btop](https://github.com/aristocratos/btop) has the processor, memory, disks, network and every process in one window. Its colors come from the same theme as everything else.

## Browser

![Chrome with a dark theme and vertical tabs, open to the home page of this site](../../assets/rice/chrome.jpg)
*Chrome, with this site open.*

Chrome gets its colors from a small theme that my theme command builds. The tabs run down the side, and `cmd option h` collapses them to icons.

That shortcut opens and closes the left sidebar almost everywhere: Chrome, Cursor, T3 Code, Neovim, Spotify, Zed and Obsidian. `cmd option l` does the right one. Every app had its own keys for this, so I made a `keys` command that sets them all from one file.

## Music

![Spotify styled like a terminal, next to a large clock and a music visualizer](../../assets/rice/spotify.jpg)
*Spotify, a tmux clock and cava.*

Spotify is a second copy of the app, themed with [Spicetify](https://spicetify.app/) to look like a terminal. The bars are [cava](https://github.com/karlstav/cava), listening to whatever the Mac is playing. The clock comes with tmux: press the prefix, then `t`.

## Zoomed out

![Every workspace shown as a row of small windows, with btop selected in the M row](../../assets/rice/overview.jpg)
*btop, just moved from N to M.*

`option o` zooms out to every window at once, one row per workspace. The arrow keys pick a window, return goes to it, and typing searches. The shortcuts for moving windows still work here. In the video I pick btop and press `option shift m`, and it drops into the M row.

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

A new window opens at full width, so opening one never shrinks the others. `option -` steps a window down to 80% or half when I want two side by side, and `option =` makes it full again. Focus follows the mouse.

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
v  T3 Code      q  Chrome
m  Messages     s  Spotify
c  Clock        f  Desktop folder
</pre>

Two chords switch all of this off. One turns every key back to normal. The other is for League, and also makes F1 to F12 plain function keys.

## Themes

Everything is Catppuccin Mocha, and one file decides that. `theme set` changes the terminal, Neovim, tmux, btop, Yazi, cava, the bar, the browsers, my editors, Obsidian, Spotify and the window borders together.

<pre>
theme list              16 to pick from
theme set tokyo-night   change every app
theme set site          the colors of this site
</pre>

Each theme is one small file of colors and fonts. The command turns it into whatever format each app wants. The bar and T3 Code change while they're open, and the browsers need a restart.

## Still to do

- Try nvim-surround.
- Replace Powerlevel10k.
- Settle which terminal does what, between Ghostty, cmux and the rest.
- Clear out the configs for things I no longer run.

<script>
document.querySelectorAll('.chapters button').forEach((b) => b.addEventListener('click', () => {
  const v = document.querySelector('.film video');
  v.currentTime = Number(b.dataset.t);
  v.play();
  v.scrollIntoView({ block: 'nearest' });
}));
</script>
