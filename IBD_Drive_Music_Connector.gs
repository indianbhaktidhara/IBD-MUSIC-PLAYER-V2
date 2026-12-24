// =========================================================================
// IBD BHAKTI MUSIC & VIDEO PLAYER - GOOGLE APPS SCRIPT DRIVE CONNECTOR
// Pre-configured for An Indian Bhakti Dhara Production (@indianbhaktidhara)
// =========================================================================

// Pre-embedded Folder IDs from your shared Google Drive links:
const DEVOTIONAL_MUSIC_FOLDER_ID = "1ug7jU_42NhH1PPm3nzeIrRcJYPNxwTMX"; // "devotional music" (including subfolders)
const GENERAL_MUSIC_FOLDER_ID    = "1A3aSQwX5bd0LucZs-j1RxQPt-gb0fVrT"; // "Music"

function doGet(e) {
  var tracks = [];

  // Scan "devotional music" recursively so all deity subfolders (Shiv, Hanuman, Krishna, etc.) are included
  if (DEVOTIONAL_MUSIC_FOLDER_ID) {
    scanFolderRecursive(DEVOTIONAL_MUSIC_FOLDER_ID, "devotional_music", "Devotional Music", tracks, 0);
  }

  // Scan "Music" folder
  if (GENERAL_MUSIC_FOLDER_ID) {
    scanFolderRecursive(GENERAL_MUSIC_FOLDER_ID, "music", "Music", tracks, 0);
  }

  var output = JSON.stringify({
    status: "ok",
    brand: "An Indian Bhakti Dhara Production",
    count: tracks.length,
    tracks: tracks
  });

  return ContentService.createTextOutput(output).setMimeType(ContentService.MimeType.JSON);
}

function scanFolderRecursive(folderId, sourceKey, categoryLabel, tracks, depth) {
  if (depth > 3) return; // Prevent excessive recursion
  try {
    var folder = DriveApp.getFolderById(folderId);
    var folderName = folder.getName();

    // Skip _TO_DELETE or prompt folders
    if (folderName === "_TO_DELETE" || folderName.indexOf("Prompts") !== -1) return;

    var files = folder.getFiles();
    while (files.hasNext()) {
      var file = files.next();
      var mime = file.getMimeType();
      var name = file.getName();

      if (mime.indexOf("audio/") === 0 || name.match(/\.(mp3|m4a|wav|ogg|aac|flac)$/i)) {
        var fileId = file.getId();
        var deityTag = detectDeity(name + " " + folderName);

        tracks.push({
          id: fileId,
          title: name.replace(/\.(mp3|m4a|wav|ogg|aac|flac)$/i, ""),
          source: sourceKey,
          folder: folderName,
          deity: deityTag,
          url: "https://docs.google.com/uc?export=open&id=" + fileId,
          downloadUrl: "https://drive.google.com/uc?export=download&id=" + fileId
        });
      }
    }

    // Recurse into subfolders (e.g., Shiv, Hanuman, Khatu Shyam, Couple Bhajans, etc.)
    var subFolders = folder.getFolders();
    while (subFolders.hasNext()) {
      var sub = subFolders.next();
      scanFolderRecursive(sub.getId(), sourceKey, sub.getName(), tracks, depth + 1);
    }
  } catch (err) {
    Logger.log("Error scanning folder " + folderId + ": " + err);
  }
}

function detectDeity(text) {
  var t = text.toLowerCase();
  if (t.indexOf("shiv") !== -1 || t.indexOf("mahakal") !== -1 || t.indexOf("bholenath") !== -1 || t.indexOf("bol bum") !== -1) return "Shiv";
  if (t.indexOf("hanuman") !== -1 || t.indexOf("bajrang") !== -1 || t.indexOf("sankat") !== -1) return "Hanuman";
  if (t.indexOf("ganesh") !== -1 || t.indexOf("ganpati") !== -1) return "Ganesh & Vishnu";
  if (t.indexOf("vishnu") !== -1 || t.indexOf("narayan") !== -1 || t.indexOf("satyanarayan") !== -1) return "Ganesh & Vishnu";
  if (t.indexOf("khatu") !== -1 || t.indexOf("shyam") !== -1) return "Krishna & Khatu Shyam";
  if (t.indexOf("krishna") !== -1 || t.indexOf("radha") !== -1 || t.indexOf("govind") !== -1) return "Krishna & Khatu Shyam";
  if (t.indexOf("ram") !== -1 || t.indexOf("siya") !== -1 || t.indexOf("ayodhya") !== -1) return "Ram";
  if (t.indexOf("shani") !== -1) return "Shani";
  if (t.indexOf("durga") !== -1 || t.indexOf("kali") !== -1 || t.indexOf("laxmi") !== -1 || t.indexOf("saraswati") !== -1 || t.indexOf("gayatri") !== -1 || t.indexOf("santoshi") !== -1 || t.indexOf("mata") !== -1) return "Devi";
  if (t.indexOf("mantra") !== -1 || t.indexOf("aarti") !== -1 || t.indexOf("chalisa") !== -1 || t.indexOf("stuti") !== -1) return "Mantra & Aarti";
  return "All Devotional";
}
