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

## Controls

- **F** (while the yellow bar shows) or **F11**: fullscreen
- **Esc**: leave fullscreen, press again to return to the menu

## It is harmless

It is a static web page. It installs nothing, encrypts nothing and sends nothing. The "Bitcoin address" and
".onion" links contain characters that real ones never use, so nobody can pay or visit them by accident.

Screens 3 and 4 flash. Don't use them on someone with photosensitive epilepsy. And don't leave a prank running
long enough for someone to wipe their PC or call IT: press Esc and own up.

## Hosting

No build step. In **Settings > Pages**, choose *Deploy from a branch*, then this branch and `/ (root)`.
To run it locally, open `index.html`.

Menu font: [Barlow](https://github.com/jpt/barlow), SIL Open Font License (`fonts/OFL.txt`).
Text-mode font: the VGA console font from Debian/Ubuntu's `console-setup`.
