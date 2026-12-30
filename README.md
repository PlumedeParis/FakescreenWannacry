# Fake Virus

A prank page with five fake virus screens. Pick one, go fullscreen, leave the room.

| Danger | Screen | What your victim sees |
| --- | --- | --- |
| 1 Low | **Cascade** (1987) | Letters fall off a DOS prompt and pile up |
| 2 Moderate | **Blaster** (2003) | Windows XP counts down 60 seconds, reboots, repeats |
| 3 High | **MEMZ** (2016) | Popups, error icons, screen tunnels, crash, rainbow cat |
| 4 Severe | **Petya** (2016) | Fake CHKDSK, flashing red skull, ransom note |
| 5 Critical | **WannaCry** (2017) | The Wana Decrypt0r 2.0 window with live countdowns |

Each screen has its own link, for example `#wannacry`.

## Options

- **Starts**: by itself, or when someone touches the PC. In that mode a quiet desktop is shown; leave the
  mouse and keyboard alone for 3 seconds and the next touch sets it off.
- **See it start**: a normal desktop is shown first and the virus visibly takes it over, or cut straight to the virus.
- **Background**: use your own picture as the wallpaper of the fake desktops (also behind Blaster, MEMZ and WannaCry).
  The picture stays in the page's memory: it is never uploaded or saved, so pick it again after closing the tab.
- **Desktop**: Retro, Modern or Dock. Used for the waiting desktop and for the "You got pranked!" window.
- **"You got pranked!"**: appears by itself after the time you choose, in English, French or Spanish.

## Controls

- **F** (while the yellow bar shows) or **F11**: fullscreen
- **Ctrl + Enter** (**Cmd + Enter** on a Mac): reveal the prank now
- **Esc**: leave fullscreen, press again to return to the menu

## It is harmless

It is a static web page. It installs nothing, encrypts nothing and sends nothing: its Content-Security-Policy makes
the browser refuse any outgoing connection. The "Bitcoin address" and ".onion" links contain characters that real ones
never use, so nobody can pay or visit them by accident. The menu choices are remembered in your browser, nothing else.

Screens 3 and 4 flash. Don't use them on someone with photosensitive epilepsy. And don't leave a prank running
long enough for someone to wipe their PC or call IT: press Esc and own up.

## Hosting

No build step. In **Settings > Pages**, choose *Deploy from a branch*, then this branch and `/ (root)`.
To run it locally, open `index.html`.

Menu font: [Barlow](https://github.com/jpt/barlow), SIL Open Font License (`fonts/OFL.txt`).
Text-mode font: the VGA console font from Debian/Ubuntu's `console-setup`.
