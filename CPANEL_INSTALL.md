# cPanel GitHub Deployment Guide (No Terminal Required)

This guide deploys the **Vellopost 100 Free Scholarship** landing page to cPanel using **Git™ Version Control** in the cPanel dashboard—no SSH or Terminal access needed.

---

## Step 1: Prepare the Built `dist/` Folder on GitHub
Because shared cPanel hosting does not run `npm run build` without Terminal:
1. On your computer, run:
   ```bash
   npm run build
   ```
2. Remove `dist` from `.gitignore` (if present), then commit and push `dist/` to your GitHub repository:
   ```bash
   git add -f dist
   git commit -m "Add production dist build for cPanel"
   git push origin main
   ```

---

## Step 2: Connect GitHub in cPanel (No Terminal)
1. Log in to **cPanel**.
2. Open **Git™ Version Control** (under the *Files* section).
3. Click **Create**.
4. Toggle **Clone a Repository** to **ON**.
5. Enter:
   - **Clone URL:** `https://github.com/techboss-oc/vellopostclass.git`
   - **Repository Path:** `/home/YOUR_CPANEL_USERNAME/repositories/vellopostclass`
   - **Repository Name:** `vellopostclass`
6. Click **Create**.

---

## Step 3: Deploy to `public_html`
1. In **Git™ Version Control**, click **Manage** next to `vellopostclass`.
2. Go to the **Pull or Deploy** tab.
3. Click **Deploy HEAD Commit**.
   - cPanel will automatically run `.cpanel.yml` and copy all files from `dist/` into your `public_html/` folder.

> **Note:** If you are deploying to a subfolder or addon domain instead of `public_html/`, edit `DEPLOYPATH` in `.cpanel.yml` (for example: `/home/$USER/public_html/scholarship/`) and push the change to GitHub.

---

## Updating the Live Site Later
Whenever you make changes:
1. Run `npm run build` locally and push to GitHub.
2. In cPanel → **Git™ Version Control** → **Manage** → **Pull or Deploy**, click **Update from Remote**, then **Deploy HEAD Commit**.

