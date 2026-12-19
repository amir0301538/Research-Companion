# University media correction

The university catalog has its original illustrated icons and cards restored. Only the detail page uses the large campus cover. Existing local introductions are unchanged.

## Install the photos

1. Run `SETUP_UNIVERSITY_PHOTOS.bat` on the Windows computer with internet access and Python 3. This attempts to download six named original Wikimedia files, validates checksums, records author/license, and skips already present images. Review each photo for campus and resolution; not all candidates have verified HD dimensions or signage. No photos are included in this ZIP because downloads failed in the development environment.
2. For other universities or failed downloads, save a real permitted campus photo in `public/uploads/universities/` using its slug and extension `.jpg`, `.jpeg`, `.png`, or `.webp`. Use the local profile list for all slugs. Add credits to `PHOTO-CREDITS.txt`. Do not rename a non-image to JPG.
3. Restart Vite if necessary and refresh with Ctrl+F5. At runtime the website reads local files only. No new database column is required.

## Candidate photo sources

- `air-university`: https://commons.wikimedia.org/wiki/File:Air_University_Main_Campus%2C_Islamabad.jpg
- `bahria`: https://commons.wikimedia.org/wiki/File:Bahria_nc_isb.jpg
- `comsats`: https://commons.wikimedia.org/wiki/File:Comsats_back_view.jpg
- `riphah`: https://commons.wikimedia.org/wiki/File:Riphah_Knowledge_Park%2C_H-8%2C_Islamabad.jpg
- `fast-nuces`: https://commons.wikimedia.org/wiki/File:FAST_Islamabad.jpg
- `nust`: https://commons.wikimedia.org/wiki/File:Nust_h12.jpg

For remaining campuses, select appropriate photos manually; e.g. CUST campus website https://cust.edu.pk/ and official university galleries.

## Existing editorial references / places to look for photos

These are reference pages carried over from the original project, not confirmed image downloads or permission to reuse. Review the correct campus and license before selecting a photo. Introduction text remains locally editable; these links are not requested at runtime.

- `fast-nuces.jpg` — https://nu.edu.pk/University/Headquarters
- `nust.jpg` — https://nust.edu.pk/about-us/history-of-nust/
- `air-university.jpg` — https://aack.au.edu.pk/Pages/CampusLife/AUAACK_Campus_Life.aspx
- `cust.jpg` — https://cust.edu.pk/about-capital/
- `riphah.jpg` — https://riphah.edu.pk/about/vision-mission-values/
- `szabist.jpg` — https://szabist.edu.pk/
- `hamdard.jpg` — https://www.hamdard.edu.pk/the-founder/
- `comsats.jpg` — https://lahore.comsats.edu.pk/new/about-comsats-lahore
- `uet-lahore.jpg` — https://www.uet.edu.pk/about-uet/history/historic-profile/index.html
- `punjab-university.jpg` — https://pu.edu.pk/page/show/history.html
- `lums.jpg` — https://www.lums.edu.pk/history
- `quaid-i-azam.jpg` — https://qau.edu.pk/introduction/
- `bahria.jpg` — https://www.bahria.edu.pk/
- `giki.jpg` — https://giki.edu.pk/
- `university-of-lahore.jpg` — https://uol.edu.pk/mr-awais-raoof-shares-remarkable-legacy-of-his-late-father-ma-raoof-during-an-exclusive-interview-with-ppc/
