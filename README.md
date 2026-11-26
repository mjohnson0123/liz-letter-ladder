# Liz's Letter Ladder

A word-ladder game for the family TV: change one letter per rung to get from the top word to the bottom word.

- `index.html`: the solo game. Cast the tab and play from the laptop.
- `host.html`: race mode for the TV. Shows a QR code. Phones join, anyone starts a race, and the TV shows each player's rungs solved live. Player records are saved on the TV's browser.
- `play.html`: the phone controller, opened from the QR code.

Race mode uses Supabase Realtime broadcast and presence only. No database tables, and nothing is stored on the server.
