# A little New Year surprise

## Run it
Install Node.js 22 or newer, then in this folder:

    npm install
    npm run dev       # open the address it prints
    npm run build     # creates dist/
    npm run preview   # test the built site

## Publish
1. Create an empty repository on GitHub.
2. Run:

        git init && git add . && git commit -m "Surprise"
        git branch -M main
        git remote add origin https://github.com/YOUR_NAME/REPO.git
        git push -u origin main

3. On GitHub: Settings > Pages > Source: **GitHub Actions**.
4. Actions tab: run "Deploy to GitHub Pages" (or re-run it if the first try failed).
5. Open https://YOUR_NAME.github.io/REPO/ on your phone and play through all scenes.

Any repository name works, and renaming needs no code change (the URL changes with it).
Note: a published Pages site is public, and so are the files in a public repository.
Avoid full names, private photos or anything she wouldn't want strangers to see.

## Customize (all in src/config.js unless noted)
| Change | Setting |
|---|---|
| Her name / your name | recipientName / senderName |
| Letter | letter.paragraphs (one string per page) |
| Year and countdown | year, newYearDate |
| Colors | theme |
| Button text and messages | landing, newYear, letter, invitation, ending |
| Pictures | put in public/assets/images/, set images.letterPhoto / endingPhotos |
| Music and sounds | put in public/assets/music/ or sounds/, set audio.* |
| Animations / default sound | animations / soundOnByDefault |

Paths look like 'assets/music/song.mp3' (no leading slash, capitals must match).
Pixel characters are text grids in src/ui.jsx.
