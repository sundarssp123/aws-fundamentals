# Episode 03: Amazon S3 Static Website Hosting
### Project: OPERATION CLOUD VAULT

> **FICTIONAL INTELLIGENCE SYSTEM. EDUCATIONAL DEMONSTRATION ONLY.**
> Every name, record and image here is fictional and exists only for this AWS tutorial. It is not a real government, intelligence-agency or law-enforcement website.

**The story:** Vikram, a retired police and intelligence officer, keeps a confidential archive of criminal investigation records in an Amazon S3 bucket. SSP, the Cloud Architect, publishes a fictional portal from the **same bucket**. Only the website folder is made public. The archive folders stay private.

**What you learn**
- Enabling **Static Website Hosting** on an S3 bucket
- Making **one folder** public with a **bucket policy**, while the rest of the bucket stays private
- How the S3 **index document** works for folders
- How to verify access: **200** for the website, **403** for private files

---

## ⚡ Quick start for viewers (no coding needed)

1. Go to this repository's **[Releases](../../../releases)** page and download **`ep03-operation-cloud-vault-website.zip`**.
2. Unzip it. You get exactly three items: `index.html`, `public/` and `src/`.
3. Follow **Deploy to Amazon S3** below.

---

## Deploy to Amazon S3

> Replace **`<your-bucket-name>`** with your own bucket name everywhere below. Bucket names are **globally unique**, so you can't reuse the name from the video. Region used in the video: **Asia Pacific (Mumbai) `ap-south-1`**.

### Step 1: Create a bucket (skip if you already have one)
S3 → **Create bucket** → enter a unique name → choose your region → keep **ACLs disabled** → **Create bucket**.

*Optional, to copy the video:* create a few "private" folders such as `criminal-profiles/` and upload any test file, so you can prove later that they stay private.

### Step 2: Upload the website into a `website/` folder
1. Open the bucket → **Create folder** → name it `website` → **Create folder**.
2. Click into **`website/`** → **Upload**.
3. Drag in **`index.html`, `public` and `src`** (the three unzipped items, not their parent folder).
4. Check the list shows **19 files**, with paths like `src/pages/profile.js` → **Upload**.

Result:
```
<your-bucket-name>/
├── criminal-profiles/ ...   ← private
└── website/
    ├── index.html
    ├── public/
    └── src/
```

### Step 3: Block Public Access, relaxed only as far as needed
**Permissions** → **Block public access (bucket settings)** → **Edit**:

| Setting | Set to |
|---|---|
| Block *all* public access | ☐ untick |
| …granted through **new ACLs** | ☑ keep ticked |
| …granted through **any ACLs** | ☑ keep ticked |
| …granted through **new public bucket policies** | ☐ untick |
| …through **any public bucket policies** | ☐ untick |

Save and type `confirm`.

> If saving the bucket policy in Step 4 later fails with *Access denied*, Block Public Access is also on at the **account** level (S3 → *Block Public Access settings for this account*).

### Step 4: Bucket policy (public read for `website/` only)
📄 **Ready-made file: [`bucket-policy.json`](bucket-policy.json)** (open it, click **Copy raw file**, and paste)

1. **Permissions** → **Bucket policy** → **Edit**.
2. Paste the policy below (same content as `bucket-policy.json`).
3. Replace **`<your-bucket-name>`** with your bucket's exact name. Keep `/website/*` at the end.
4. **Save changes**.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadWebsiteFolderOnly",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::<your-bucket-name>/website/*"
    }
  ]
}
```

- The **`/website/*`** at the end is what keeps the rest of the bucket private. Never change it to `/*` on a bucket that holds private data.
- `s3:GetObject` is read-only. Visitors cannot list, upload or delete anything.
- If the bucket already has a policy, add this statement to its `Statement` list instead of replacing it.

### Step 5: Enable Static Website Hosting
**Properties** → **Static website hosting** → **Edit**:
- **Enable** → **Host a static website**
- **Index document:** `index.html` (just the file name, no slash or folder)
- **Error document:** `website/index.html` (optional)
- Leave **Redirection rules** empty → **Save changes**

> Error *"The IndexDocument Suffix is not well formed"* means the Index document box contains a path or extra spaces. It must be exactly `index.html`.

### Step 6: Open your website
Copy the **Bucket website endpoint** (Properties → Static website hosting) and add **`/website/`**:
```
http://<your-bucket-name>.s3-website.<region>.amazonaws.com/website/
```

### Step 7: Verify access

| Open | Expected |
|---|---|
| `…amazonaws.com/website/` | Dashboard loads ✅ **200** |
| `…/website/#/profile/sandhanam`, then refresh | Same profile reloads ✅ |
| `…amazonaws.com/criminal-profiles/<any-file>` | **403 Forbidden** ✅ private |
| `…amazonaws.com/` | Error, no file listing ✅ |

---

## How it works (the concepts from the video)

**Index document = a suffix.** S3 adds `index.html` to whichever folder the URL asks for:

| URL | S3 serves |
|---|---|
| `…/website/` | `website/index.html` |
| `…/demo/` | `demo/index.html` |
| `…/website` (no slash) | Redirects to `…/website/` |

**The site uses relative paths**, so it works from any folder. `public/images/sandhanam.png` loads from `…/website/public/images/sandhanam.png`.

**The website has its own copies of the images.** It never reads the archive folders. The archive paths appear on profile pages as reference text only.

**Hash routing.** Pages live after `#` (e.g. `#/profile/sandhanam`). The browser never sends that part to S3, so deep links and refresh always load `index.html`.

**HTTP only.** S3 website endpoints don't support HTTPS, so the browser shows *Not secure*. Add **CloudFront** later for HTTPS.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| **403 Forbidden** on `/website/` | Bucket policy missing or wrong `Resource`, or Block Public Access still blocks policies |
| **404 Not Found** | Files aren't directly in `website/`. You probably uploaded an extra parent folder |
| Stuck on **"Loading archive index…"** | Hard refresh (**Ctrl+Shift+R**) or try Incognito. The browser may have cached files from before the policy was saved |
| Stuck on "Loading…" when opening `index.html` from your PC | Browsers block JavaScript modules on `file://`. Use the local server below |
| Policy save fails: *Access denied* | Account-level Block Public Access is on |

## Clean up after the lab
1. Delete the bucket policy.
2. Turn **Block all public access** back on.
3. Disable Static Website Hosting, and delete the `website/` folder (or the whole bucket if it was only for this lab).

---

## For developers (optional)

Plain HTML, CSS and vanilla JavaScript with **zero npm dependencies**. Requires **Node.js 18+** only for the local server and build script.

```bash
npm run dev       # local server → http://localhost:5173
npm run check     # data and spelling integrity checks
npm run build     # creates dist/ (index.html, public/, src/), the files to upload
npm run preview   # serve dist/ → http://localhost:4173
```

```
03-amazon-s3-static-website/
├── bucket-policy.json         Copy-paste S3 bucket policy (website/ folder only)
├── index.html                 App shell
├── public/                    favicon + images
├── src/
│   ├── main.js, router.js     Entry point and hash router
│   ├── data/criminals.js      All 17 records (fictional)
│   ├── components/            Layout, lightbox, UI helpers
│   ├── pages/                 Dashboard, Directory, Profile, Records, About
│   └── styles/main.css        Design system
└── scripts/                   serve / build / check (Node, no dependencies)
```

---

*OPERATION CLOUD VAULT — FICTIONAL INTELLIGENCE DATABASE — FOR AWS EDUCATIONAL DEMONSTRATION ONLY.*
