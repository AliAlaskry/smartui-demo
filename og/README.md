# Link preview image

`card.html` is the source of `../og-image.png` (1200×630), the image Facebook, Discord and others show when the demo link is shared.

To render it again after editing (PowerShell, from the repository root):

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --user-data-dir="$env:TEMP\smartui-og-profile" --window-size=1200,630 --screenshot="$PWD\og-image.png" "file:///$($PWD -replace '\\','/')/og/card.html"
```

After publishing a new image, refresh Facebook's copy with the Sharing Debugger (Scrape Again).
