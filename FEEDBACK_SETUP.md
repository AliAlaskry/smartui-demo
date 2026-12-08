# Feedback setup (Google Sheet + Apps Script)

The demo sends each visitor's answers to a Google Apps Script web app, which adds one row to a Google Sheet that only you can see.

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

## 4. Connect the page
Put the URL in [`config.js`](config.js):

```js
window.SMARTUI_CONFIG = {
  feedbackUrl: 'https://script.google.com/macros/s/XXXX/exec',
  priceShown: 50
};
```

## What is stored
One row per response in the **Responses** sheet (created automatically):
Time, Rating, Suggestions, Price shown, Price fair, Why not fair, Suggested price, Email, Notify consent, Solved problems, Language, Session.

- The email is optional and only stored with the visitor's consent.
- Session is a random id per browser tab, used to accept one response per visit; it identifies no one.

## Updating the script later
Edit `Code.gs`, then **Deploy → Manage deployments → ✎ Edit → Version: New version → Deploy**. The URL stays the same.

## Protection built in
- Input checks (rating 1–5, valid email, length limits) on the server.
- A hidden “honeypot” field that bots fill and people do not.
- One response per session for 6 hours.
- Text is stored so it can never run as a spreadsheet formula.

The URL is public by nature (the page must call it), so anyone could post to it. The checks above keep the data clean; if spam ever appears, deploy a new version and delete the old deployment.
