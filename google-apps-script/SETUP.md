# Lead tracking setup (Google Sheet + email)

Each enquiry from the website form goes to a Google Apps Script. The script adds the enquiry as a row in a Google Sheet and emails it to the team. Setup takes about 10 minutes and is done once.

## 1. Create the sheet and paste the script

1. Sign in to the Google account that should own the leads, for example the business Gmail.
2. Create a new Google Sheet and name it **SKV Infotech – Leads**.
3. In that sheet, open **Extensions → Apps Script**.
4. Delete the sample code, paste in everything from [`Code.gs`](./Code.gs), and save.
5. At the top of the script, set these two values:
   - `NOTIFY_EMAIL`: the address that should receive new leads. Separate more than one with commas.
   - `SHARED_SECRET`: a long random string. Use the one Claude generated for you, or make your own.

## 2. Allow the script to run

1. In the function dropdown at the top, choose **setup**, then click **Run**.
2. Google asks for permission. Click **Review permissions**, pick the account, then **Advanced → Go to (project) → Allow**. Google shows this warning for any script you write yourself.
3. Back in the sheet, check that a **Leads** tab now exists with the column headings.

## 3. Deploy it as a web app

1. Click **Deploy → New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set **Execute as** to *Me* and **Who has access** to *Anyone*.
4. Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.

The web app only accepts requests that carry `SHARED_SECRET`, so other people who find the URL can't add rows.

## 4. Give the website the URL and the secret

Set these two variables in Railway (your project → service → **Variables**), and locally in `.env.local`:

```
LEADS_WEBHOOK_URL=https://script.google.com/macros/s/XXXX/exec
LEADS_WEBHOOK_SECRET=<same value as SHARED_SECRET>
```

## Changing the script later

After editing `Code.gs`, go to **Deploy → Manage deployments**, click the pencil icon, set **Version** to *New version*, and click **Deploy**. This keeps the same URL. If you choose **New deployment** instead, Google gives you a new URL, and you have to update `LEADS_WEBHOOK_URL`.

## Using the sheet

- New leads appear at the bottom of the sheet with **Status** set to *New*.
- Change Status as you work each lead: Contacted, Follow-up, Won or Lost. Use **Notes** for anything else.
- To see open leads only, use **Data → Create a filter** and filter the Status column.
- Gmail's free sending limit is about 100 emails a day, which is plenty for enquiries.
