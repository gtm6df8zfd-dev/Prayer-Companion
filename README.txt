SURSUM: SELF-HOSTED VERSION
=====================================

What this is
------------
A small website (7 app files) that you put on a free host. It gives you one normal link that
anyone can open, no Claude account needed. People can add it to their Home Screen, and after
the first visit it works without internet.

The files
---------
index.html              the whole app
manifest.webmanifest    name, colors and icons for "Add to Home Screen"
sw.js                   saves the app on the phone so it works offline
icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png    the app icon

Keep all 7 files together in one folder. Do not rename them.


STEP 1: PUT IT ONLINE (pick ONE option)
---------------------------------------

OPTION A: Netlify Drop (easiest, from a computer)
  1. Unzip prayer-companion.zip. You get a folder called "prayer-companion".
  2. Open https://app.netlify.com/drop in a browser.
  3. Drag the whole "prayer-companion" folder onto the page.
  4. When it asks, create a free account. (Without an account, the site may be removed
     after a short time.)
  5. Netlify shows your link, something like https://random-name-123.netlify.app
  6. Optional: Site configuration > Change site name, to get a nicer link.

OPTION B: GitHub Pages (free, works from an iPhone too)
  1. Go to https://github.com and sign up for a free account.
  2. Tap New repository. Name it prayer-companion. Choose Public. Tap Create repository.
  3. Tap "uploading an existing file". Add ALL 7 files (the files, not the folder).
     On an iPhone, unzip first in the Files app, then choose the files from the upload box.
  4. Tap Commit changes.
  5. Go to Settings > Pages. Under "Build and deployment", set Source to
     "Deploy from a branch", Branch to "main", Folder to "/ (root)". Tap Save.
  6. Wait about a minute. Your link will be
     https://YOUR-USERNAME.github.io/prayer-companion/


STEP 2: OPEN IT ONCE, ONLINE
----------------------------
Open your link in Safari (iPhone) or Chrome (Android) while you have internet.
Give it a few seconds. That first visit saves the app for offline use.


STEP 3: ADD IT TO THE HOME SCREEN
---------------------------------
iPhone (must be Safari, not a chat app's built-in browser):
  Share button > Add to Home Screen > Add.
Android (Chrome):
  Menu (three dots) > Install app, or Add to Home screen.
From then on, open it from the icon.


STEP 4: SHARE WITH FRIENDS
--------------------------
Send them your link (not the files). Tell them to open it in Safari or Chrome first, then
add it to their Home Screen. Everyone's streaks, favorites and lists stay on their own
phone. Nothing is sent to any server, and there are no accounts or tracking.


THE BIBLE FOLDER
----------------
The folder "bible" holds the whole Douay-Rheims Bible, one file per book (73 files, about 5 MB).
It must sit next to index.html, keeping the folder name "bible".

The folder "img" holds the header pictures (24 of them; each tab shows a different one each time) and, inside it, the folder "m" with the paintings of the Rosary mysteries and the Stations (79 of them). Keep "m" inside "img". Upload it the same way, or upload the .jpg files on their own: the app finds them either way.
On GitHub, the easiest way to upload a folder is from a computer: open "Add file" > "Upload files"
and drag the whole "bible" folder onto the page. You only need to upload it once; it rarely changes.

The Bible text is the Douay-Rheims Bible, Challoner revision (public domain), from the open
Bible Databases project (github.com/scrollmapper/bible_databases).


UPDATING LATER
--------------
This is version 18 (the cache line in sw.js ends in v18). If you receive a newer package, or change any file yourself, the number in sw.js must go up
    const CACHE = 'prayer-companion-v18';
to v10 (then v11, and so on) before you upload. Without that, phones keep showing the old
saved version. Upload the changed files over the old ones.


GOOD TO KNOW
------------
* The fonts (Cormorant Garamond and Source Serif 4) come from Google Fonts on the first
  online visit, and are then saved. If a phone never had internet on first open, it uses a
  plain serif font instead. Everything else still works.
* Read aloud uses the phone's own voices.
* Opening this index.html directly from the Files app does not work offline or install;
  it has to be opened from a web address (https).
