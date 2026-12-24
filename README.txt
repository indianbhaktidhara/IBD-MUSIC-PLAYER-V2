IBD BHAKTI MUSIC & VIDEO PLAYER (PRE-CONFIGURED WITH BOTH DRIVE IDS)
An Indian Bhakti Dhara Production (@indianbhaktidhara)

PRE-EMBEDDED GOOGLE DRIVE FOLDERS:
1. "devotional music" Folder ID: 1ug7jU_42NhH1PPm3nzeIrRcJYPNxwTMX
   (Automatically scans all deity subfolders: Shiv, Hanuman, Ganesh, Vishnu, Krishna, Khatu Shyam, Ram, Shanidev, Durga Mata, Saraswati Mata, Mahalaxmi Mata, Gayatri Mata, Santoshi Mata, Suryadev, Aarti Sangrah, Couple Bhajans, radha krishna jhankar, etc., while skipping _TO_DELETE)
2. "Music" Folder ID: 1A3aSQwX5bd0LucZs-j1RxQPt-gb0fVrT

HOW TO ACTIVATE AUTO-SYNC FOR ALL DRIVE FILES:
1. Open https://script.google.com/ and create a New Project.
2. Paste the contents of IBD_Drive_Music_Connector.gs (both Folder IDs are already inside!).
3. Click Deploy -> New deployment -> Select type: Web app.
   - Execute as: Me
   - Who has access: Anyone
4. Copy the generated Web App URL (ending in /exec).
5. Open index.html, click "Connect Apps Script / YT", paste the Web App URL, and click "Save & Sync Drives".
