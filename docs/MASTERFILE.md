# MyK Masterfile

**Read this whole file before starting any new round. Update it at the end of every round, in the same push as the app.**

| | |
|---|---|
| App, live version | **v27.01.01-1308** (Audit 8) |
| Server, live version | v26.12.27-1340 |
| Colab notebook, live version | MyK Studio, Dec 28, 2026, 1:17 PM |
| Last updated | Jan 1, 2027 (Manila time) |
| Next round | None planned. All 8 audits are done. |

This repo is public. Never write these here: passwords, usernames, keys, tokens, the server address, Google Drive IDs or links, private messages, recordings, or the words of songs.

---

## 1. What MyK is

MyK (MyKaraoke) is Christian's personal karaoke and music app. It plays his own songs in two ways:

- **Karaoke:** the music without the singer, with lyrics that fill word by word.
- **Player:** the song as recorded, like a normal music app.

It is a web app (PWA). It runs on iPhone, iPad, Android, laptop and TV, and can be added to the Home Screen. It is free to run.

App: https://cjpmaranan.github.io/karaoke/

## 2. How it is set up

| Part | Where | What it does |
|---|---|---|
| App | This repo, published by GitHub Pages | Everything you see and hear |
| Songs and files | Christian's Google Drive, folder "My Karaoke" | The song library and everything made from it |
| Server | Google Apps Script project "My Karaoke" | Sign-in, a short-lived Drive key for the app, saving lyrics and song details, the song remote |
| Song maker | Google Colab notebook "MyK Studio" | Makes the music track, vocals, timed lyrics, cover, details and report card |

### Files in this repo

- `index.html`: the whole app in one file, already built and made small. It is not the readable source.
- `sw.js`: lets the app open without internet, and brings in new versions.
- `soundtouch.js`, `stretch.js`: change key and tempo.
- `lame.min.js`: makes MP3 recordings.
- `manifest.json`, icons, `brand/`, `launch/`, `fonts/`: name, icons, opening pictures, fonts.
- `docs/MASTERFILE.md`: this file.

### The source

The readable source is `app.js`, `base.css`, `look.css`, `extra.css`, `markup.html`, `take-worker.js` and `build.py`. They live in the workspace of the chat that builds MyK, **not in this repo**. A private backup of the source, the 45 tests and the audit tools is in Drive, in `My Karaoke/MyK Source Backup`, with restore steps in `RESTORE.md` inside the zip.

### Folders in Drive (names must not change)

- `My Karaoke/Songs/<Playlist>/`: the MP3s. Each subfolder is a playlist.
- Folders for karaoke tracks, vocals, lyrics, details and recordings, all inside "My Karaoke".
- `My Karaoke/MyK Source Backup`: the private backup of the source and tests. Do not delete.
- `My Karaoke/MyK Backgrounds`: videos kept for a possible future use. Do not delete.

### How a song gets ready

1. Christian adds an MP3 to a playlist folder.
2. He runs the Colab notebook. It fixes finished songs first, then makes new ones, oldest first, 3 at a time.
3. Two AIs take out the vocals. Two other AIs make the instrumental. Both are saved at 320 kbps.
4. Cover and details come from YouTube Music, then Deezer, then iTunes, then the MP3 itself.
5. Lyrics come only from real sources. AI picks the version that matches the singer and times every word. It never invents words.
6. Each song gets a grade. Under 90, the next runs try again in stronger ways. The better result is always kept.

### How an update goes live

1. Read this file.
2. Change the source and build it.
3. Run the tests for that round, then the full set of 45 tests. All 45 must pass.
4. Set the version to `vYY.MM.DD-HHmm`, Manila time.
5. Update this file.
6. Push to `main`. Open apps update by themselves, never in the middle of a song.
7. Check that the published file has the new version number.
8. Save a new backup zip of the source in `MyK Source Backup`. Upload the new one first, then trash the old one.

**Server:** the newest `Server.gs` in the "My Karaoke" folder is loaded by itself. Keep `Code.gs`, `Config.gs`, `appsscript.json` and `Server.gs`. There must always be one `Server.gs`, and other apps have a file with the same name in other folders: never touch those.

**Notebook:** name it "MyK Studio — Mon D, YYYY, H:MM AM/PM". Trash the old one only after the new one is uploaded, and never while it is running.

---

## 3. Features that work now

**Never remove or replace any of these unless Christian asks.** Audit 8 checked 93 points from this list on the live build, in Chrome's and Safari's engines. The rest is covered by the 45 tests or by the earlier audits.

### Home, Search, Library, Recordings
- Home: a big song stage you can swipe, with Sing and Listen. Also Sing next, Sets for tonight, Never sung yet, Recently played, Goes well after, and Playlists.
- Song numbers like a videoke songbook.
- Search: top result, songs, artists, playlists, and words inside the lyrics. Has filters, recent searches, Browse, and artist pages with photos.
- Library: all songs, Favorites, Available offline, and playlists as a grid or list.
- Hold a song (or right-click) for its menu: Sing now, Listen now, Play next, Add to Up next, Favorite, open its playlist, Song details.
- Swipe a song to add it to Up next.
- Song details: change title and artist, move to another playlist, ask Colab to make it again, or delete it (goes to the Drive trash).
- Recordings: takes grouped by day, and "Not saved yet" for takes still on the phone.
- Pull down to refresh. Long names slide so they can be read.

### Karaoke
- Lyrics fill word by word, and syllable by syllable on long words, in time with the singer.
- Intro, Instrumental and Outro labels, a countdown with dots, and a cue for the next line.
- Skip intro.
- Tap any lyric line to jump there. Scroll the lyrics freely; they come back to the current line after 3 seconds.
- Key and tempo, with reset. Each song remembers its own.
- Original singer: Off, Chorus only, or Whole song.
- Echo: Off, Videoke, or Concert. It follows the song's tempo.
- Hear my voice (with earphones), and a Pitch guide.
- Up next list: add, remove, drag to reorder.
- TV mode for parties, and full screen.
- Song remote: friends scan a code and pick songs. It works only for that room and gives no access to the app.
- Lyrics panel: move the lyrics earlier or later. The tools for fixing lyrics (Timing studio, corrections, search, paste) stay hidden unless a song needs them.

### Player
- Original, Instrumental or Vocals, switched at once and in step.
- Shuffle, repeat, previous, next, swipe the cover to change song.
- Visualizer: tap the cover. The cover is the spinning record, and its colours move with the music.
- Smooth transitions between songs, with a blend length.
- Keeps playing similar songs when the list ends.
- Switch between Karaoke and Player from the same spot in the song.

### Recording
- Record with a countdown. The take is kept on the phone until it is saved or discarded.
- Review: play the take, Polish my voice, Remove speaker music, voice and music volume, voice timing.
- The voice is lined up with the music by itself, at any tempo.
- Saves as MP3 to Drive (Good, High or Best) or shares from the phone.

### Phone controls and sound
- Lock Screen, Control Center, Dynamic Island, headphones and media keys all work, including the time slider.
- Songs play as recorded at normal key and tempo. Nothing lowers the quality.
- Songs start quickly: the first seconds play while the rest downloads.
- Keyboard on laptops: Space, arrows, `/` for search, `T` for TV mode, `F` for full screen, Escape to close.

### Offline and saving
- Recent songs are kept on the phone (Off, 10, 25, 50, 75, 100, or all). Favorites and new songs can save themselves.
- Saved songs play offline with their lyrics.
- Corrected lyrics wait on the phone and go to Drive when internet returns.
- Free up space removes only songs on the device. Drive is not touched.

### Settings and Colab
- Keep screen on, moving background, move with the music, smooth transitions, sleep timer, lyrics size, speaker timing check, intro and break cards, recording quality, sync, account, and a 20-second phone check.
- Colab live: shows each step while the notebook runs.
- Report card: every song graded on Music, Vocals, Words and Sync. The grade is the weakest part. 90 passes.

---

## 4. Christian's rules and decisions

### How to work

| Rule | Reason |
|---|---|
| Do only what he asked. No surprise features, files or screens. | He had to correct this more than once. |
| Add and polish. Never remove what works. | Every round must build on the last. |
| Finish everything in one go. Choose the best way instead of asking. | He doesn't want back-and-forth. |
| If he reports a bug in one place, check the whole app and every song. | The same bug is usually in other places too. |
| Test again and again until a round finds nothing new. | One pass missed bugs before. |
| Test on real songs before asking him to run Colab. | A run takes hours and was wasted before. |
| Never say "final" or "perfect" without real checks. Say what was not proven. | He needs the truth to decide. |
| Report after each update: App, Server, Colab, and lines changed. Keep it short. | So he knows what changed. |
| Never put a password anywhere. | The repo is public. |
| One audit per message: he sends "Audit 7", then it runs. | Each part gets full attention. |
| Keep it simple. Few options, plain words. | "I want simplicity in the app." |

### Product decisions

| Decision | Reason |
|---|---|
| Songs live in Drive, with recent ones kept on the phone | He doesn't want them filling his phone, but wants offline play. |
| Stays a web app, no App Store | No yearly Apple fee. The free way expires every 7 days. |
| One app, every song can switch between Karaoke and Player | Two separate sides were confusing. |
| The song number keypad is on the remote, not the main screen | Keeps the main screen clean, like a videoke tablet. |
| Phone layout is the base for every device | One consistent look. |
| Real lyrics only, no AI-made words | Wrong words ruin karaoke. |
| Lyrics and timing are automatic | He shouldn't have to fix songs by hand. |
| Words that sound the same must be right (reigns, not reins) | The AI hears the sound, not the meaning. |
| Passing grade is 90 and grading is strict | It should show what really needs fixing. |
| Song names show only the title | Cleaner, no "Official Video" or "feat." |
| Covers and details: YouTube Music, Deezer, iTunes, then the MP3 | Video thumbnails are not real covers. |
| Songs and recordings stay high quality (320 kbps tracks) | Audio comes first. |
| Same background in Karaoke and Player | He tried different ones and chose one. |
| Fix the current 170 songs before adding more | A clean base first. |
| The name is MyK | The mic is the "y", and it sounds like "mic". |

### Removed on purpose. Do not bring back unless he asks.

| Removed | Reason |
|---|---|
| Scores while singing | He doesn't want scoring. |
| Dancing couple | Too messy. |
| Video backgrounds | Not needed for now. The videos stay in Drive. |
| Voice range test and automatic key | Hard to understand, and the key buttons already do it. |
| Duet | It only took turns by line, and wasn't a real duet. |
| Backup singer and harmony | Sounded robotic and messy. Replaced by "Original singer". |
| Particles, stars and extra light effects | They didn't add much and weren't smooth. |
| Sound styles | Songs should play as recorded. |
| Drum pads, karaoke video export, Spotify details | Decided against. |
| Home greeting, and the keypad on the main screen | Cleaner Home. |

---

## 5. Bugs fixed, and how to keep them fixed

"Guard" is what must stay true in future changes.

### Opening and scrolling
| Bug | Fix | Guard |
|---|---|---|
| Flash or jump when opening | One fade, and launch pictures for iPhone and iPad | Nothing may move after the opening fade. |
| Bottom bar stuck in the middle of the iPhone screen | Position is reset after the keyboard closes | Test after typing in Search. |
| Lists lost their place, page slid sideways | Each page keeps its own position | Check scrolling on every device size. |

### Playing songs (Audit 1)
| Bug | Fix | Guard |
|---|---|---|
| Song stopped by itself after a jump on iPhone | Jumps hand over cleanly between the two sound engines | Test jumps at normal and changed key. |
| A tap was ignored when a song had just ended | The user's tap always wins | Automatic "next" never overrides a tap. |
| One broken song stopped the list | It is skipped, with a message | At most 3 skips in a row. |
| Lock Screen buttons stopped after a song change | Controls are set again for every song | Test next, previous and slider on a locked phone. |
| iPhone closed the app (too much memory) | Smaller covers, lighter background, songs opened in pieces | Never hold several full songs in memory. |

### Lyrics (Audit 2)
| Bug | Fix | Guard |
|---|---|---|
| Wrong or split words, like "reins" | Rules for words that sound alike, used for every song | A word rule must be checked against all 170 songs. |
| Words lit up before the singer | The first word waits for the real voice | Never move a whole line to fix one word. |
| Wrong next line on later instrumentals | It is worked out again for each break | Test songs with more than one break. |
| Dots and labels came at the wrong time | One timing plan per song | Dots, intro, break and outro must use the same plan. |
| Lines overlapped or were squeezed | Lines are spread out | Check the smallest phone and the biggest lyrics size. |

### Recording (Audit 3)
| Bug | Fix | Guard |
|---|---|---|
| Double taps started two recordings | Only one start and one microphone request at a time | Test fast double taps on every recording button. |
| A take was lost when the app closed | Kept on the phone until saved or discarded | Never clear a take before Drive confirms it. |
| Voice was late when the tempo changed | Timing is measured with the tempo | Test at slow and fast tempo. |
| Lost microphone (call, earphones out) | The take ends safely | Test taking the mic away. |

### Buttons and panels (Audit 4)
| Bug | Fix | Guard |
|---|---|---|
| Hidden menus could still be reached | They are really hidden when closed | Test with Tab and with taps. |
| No way out of the microphone question | Added "Not now" and Escape | Every panel needs a way out. |
| Laptop screen could freeze after closing panels | Found and fixed before release | Test open and close with more than one panel. |

### Look (Audit 5)
| Bug | Fix | Guard |
|---|---|---|
| Uneven sides in landscape, hard black bars | Same side edges, and bars only after scrolling | Check landscape, small phones, tablets and laptops. |
| Words hard to read on light covers | Darker shade behind them | Test a white cover. |

### Internet and saving (Audit 6)
| Bug | Fix | Guard |
|---|---|---|
| A frozen download loaded forever | If nothing arrives for 10 seconds, it reconnects and continues | Time limits must cover the whole answer, not just its start. |
| One bad answer wiped the song list | An empty list never replaces a good one | Keep the old list on any error. |
| Expired Drive key made songs slow and sync fail | A new key is taken and the request repeated once | Use the one shared function for Drive requests. |
| Skipped songs kept downloading | They stop, so the chosen song gets the internet (22 s to 7 s) | Test 10 quick taps on slow internet. |
| Failed songs needed a manual retry | It retries by itself for about 2 minutes | Some Wi-Fi never tells the phone it is back. |
| Corrected lyrics were lost offline | They wait in a list until Drive has them | Nothing older may replace a waiting correction. |
| No lyrics offline for saved favorites | Lyrics are saved with the song, in two places | Saving a song means music, vocals and lyrics. |
| "Saved" was shown for songs that weren't | Checked against what is really on the phone | Mark as saved only after storage confirms. |
| Vocals of removed songs filled the phone | Counted with their song, and leftovers are cleaned | Every stored file must belong to a saved song. |
| "Saving…" never ended, or could make two copies | Progress, retries, and a check in Drive before sending again | Always check for the file before a retry. |

### Speed and long use (Audit 7)
| Bug | Fix | Guard |
|---|---|---|
| The app kept working at full speed while paused or left open, which uses battery | After 3 seconds with nothing playing and no touch, it checks only 10 times a second. The page light stops after 40 seconds and wakes on touch. | Anything that moves must stop when nothing plays. Jumps and Play must still show at once after a rest. |
| A short hitch in the first seconds of a new song | The song's shape is worked out in small steps instead of one long one | No single step over 200 ms on a phone slowed 4 times. |

Measured, no fix needed: 80 songs in a row with panels and pages, 40 automatic song changes, 12 recordings, and 27 minutes without a stop. Memory stayed flat, with no skip or drift.

### Final full check (Audit 8)
| Bug | Fix | Guard |
|---|---|---|
| Any storage problem was called "phone full", and up to 3 older saved songs could be removed | The storage reconnects and tries once more first. Songs are removed only when the phone really reports it is full. | Check the real reason before removing anything. iPhones can drop the storage after the app was in the background. |
| Sideways phones: only 1 or 2 lyric lines, a cover the size of a dot, cut title | Lyrics or cover on the left, controls on the right | Check sideways at 667x320, 844x390 and 926x428. |
| Sideways large phones: the Sound panel opened in a thin strip | It uses the whole right side | Same sizes. |
| Sideways phones: the room number and buttons of the song remote were off the screen | The code is on the left, the rest beside it | The bottom of every panel must be reachable on a small sideways phone. |

Also checked: all 170 songs have the same words and word times as after Audit 2, in order and with no overlaps on four screen shapes. Every button was pressed on sideways phones. The update from the version before keeps the sign-in, favorites and saved songs.

---

## 6. Round history

| Round | Version | Result |
|---|---|---|
| Audit 1: playing songs | v26.12.31-1927 | Done |
| Audit 2: lyrics | v26.12.31-2101 | Done |
| Audit 3: recording and sound | v26.12.31-2301 | Done |
| Audit 4: every button and panel | v27.01.01-0055 | Done |
| Audit 5: look on every screen | v27.01.01-0150 | Done |
| Audit 6: internet and saving | v27.01.01-0804 | Done, 45 of 45 tests passed |
| Audit 7: speed and long use | v27.01.01-1102 | Done, 45 of 45 tests passed |
| Audit 8: final full check | v27.01.01-1308 | Done, 45 of 45 tests passed |

Older changes are in this repo's commit history.

---

## 7. Pending and planned

### Next
- Nothing is planned. Christian decides what comes next.

### Waiting for Christian
- iPhone checks from Audits 1, 3 and 7. The tests ran on a computer, so the real phone still needs to confirm them.
- Two words that may be wrong, left as they are: "isinabi" in *Huwag Na Huwag Mong Sasabihin*, and "Selener" in *Beauty And A Beat*.
- Music for the TikTok teaser video.

### Later
- New songs, after the 170 are right. New songs should be corrected before they show in the app.
- Getting MyK ready for launch.
- A use for the saved background videos.

### Known limits
- Audit 6 used a pretend Drive on a computer, not a real iPhone on weak signal.
- If the internet is on but nothing answers, the message takes about 30 seconds.
- A frozen upload can take about 45 seconds to recover.
- A new version shows the next time MyK is opened, not in front of you. This is on purpose.
- Audit 8 used Safari's engine on Linux. It is close to an iPhone but not the same: saving songs offline, the Lock Screen and the real microphone can only be proven on the phone.
- Audit 7 was measured on a computer, not a real iPhone. Battery and heat can only be felt on the phone.
- With about 1,500 songs the app still works, but very long lists scroll less smoothly the further down you go. Look at this before the library grows to thousands.

### Backup
- The newest zip's name has its version. The Jan 1, 2027 backup was fully checked: restored into an empty space, it built exactly the live app and passed all 45 tests.
- The test sounds are kept in 7 parts because Drive's connector takes about 7 MB per file. They only need a new upload if the test songs change.

---

## 8. How to update this file

At the end of every round:

1. Change the versions, date and next round at the top.
2. Add new features to section 3. Take one out only if Christian asked, and list it under "Removed on purpose" with his reason.
3. Add new rules or decisions, with the reason.
4. Add each bug, its fix and its guard.
5. Add the round to section 6, and update section 7.
6. Check that nothing private was added.
