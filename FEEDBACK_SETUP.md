# Feedback setup (Google Sheet + Apps Script)

The demo sends each visitor's answers to a Google Apps Script web app, which keeps **one row per visitor** in a Google Sheet that only you can see. A visitor who edits their feedback updates their own row instead of adding a new one.

## 1. Create the Sheet
1. Open <https://sheets.new> while signed in to your Google account.
2. Name it, for example **SmartUI Demo Feedback**.

## 2. Add the script
1. In the Sheet: **Extensions → Apps Script**.
2. Delete everything in `Code.gs` and paste the content of [`apps-script/Code.gs`](apps-script/Code.gs).
3. Save (Ctrl+S). Name the project, for example **SmartUI Feedback**.

## 3. Deploy it as a web app
1. **Deploy → New deployment**.
2. Click the gear next to *Select type* → **Web app**.
3. Settings:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. **Deploy**, then **Authorize access** and allow it with your account.
   Google may show *“Google hasn’t verified this app”*: click **Advanced → Go to SmartUI Feedback (unsafe)**. This is normal for your own scripts.
5. Copy the **Web app URL** (it ends with `/exec`).

Check: open the URL in a browser. It should show `{"ok":true,"service":"SmartUI demo feedback"}`.

## 4. Build the summary sheet (once)
1. In the Apps Script editor, choose **setupSummary** in the function list at the top and click **Run**.
2. Allow the extra permission if Google asks.
3. A sheet named **الملخص** appears first in the file. Its formulas update by themselves with every response.

After this, the Sheet has a menu **SmartUI → Rebuild summary** to rebuild it at any time.

## 5. Connect the page
Put the URL in [`config.js`](config.js):

```js
window.SMARTUI_CONFIG = {
  feedbackUrl: 'https://script.google.com/macros/s/XXXX/exec',
  priceShown: 50
};
```

## Updating the script later
Paste the new `Code.gs`, save, then **Deploy → Manage deployments → ✎ Edit → Version: New version → Deploy**. The URL stays the same.
Functions you run from the editor (like `setupSummary`) use the saved code right away; only the web app needs the new version.

## What is stored
**Responses** (one row per visitor): Time (first answer), Rating, Suggestions, Price shown, Price fair, Why not fair, Suggested price, Email, Notify consent, Solved problems, Language, Respondent, Updated (last edit).

**الملخص**: number of responses, average rating and star distribution (with a chart), price answers (fair / not fair, suggested prices), all suggestions newest first, the reasons given for the price, problems solved, and the launch email list.

- The email is optional and only stored with the visitor's consent.
- Respondent is a random id kept in the visitor's browser so they can edit their answers; it identifies no one. The same person on another device or browser counts as a new visitor.

## How the page sends
The visitor sees “Thank you” at once; the answers are sent in the background (Google usually takes 1–3 seconds). If sending fails, the page keeps the answers and sends them on the next visit.

## Protection built in
- Input checks (rating 1–5, valid email, length limits) on the server.
- A hidden “honeypot” field that bots fill and people do not.
- At most one send per visitor every 10 seconds.
- Text is stored so it can never run as a spreadsheet formula.

The URL is public by nature (the page must call it), so anyone could post to it. The checks above keep the data clean; if spam ever appears, deploy a new version and delete the old deployment.
