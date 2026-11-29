# Trunk-Based Development & GitHub Pages Workflow

This repository uses **trunk-based development** with `main` as the single always-deployable trunk branch. Merging a Pull Request into `main` automatically deploys the static site to GitHub Pages via `.github/workflows/static.yml`.

## Day-to-Day Workflow

1. **Sync `main` locally**
   ```bash
   git checkout main
   git pull --rebase origin main
   ```

2. **Create a short-lived branch**
   Use a descriptive prefix (`feat/`, `fix/`, `content/`, `chore/`):
   ```bash
   git checkout -b content/update-homepage
   ```

3. **Make focused commits and push your branch**
   ```bash
   git add <files>
   git commit -m "Describe the change clearly"
   git push -u origin content/update-homepage
   ```

4. **Open a Pull Request into `main`**
   - Fill in the PR template checklist.
   - Wait for **PR Checks / Validate Static Site** (`.github/workflows/pr-checks.yml`) to pass.
   - Use **Squash and merge** to keep trunk history linear and readable, then delete the merged branch.

5. **Automatic Deployment**
   - Merging to `main` triggers **Deploy static content to Pages** (`.github/workflows/static.yml`), publishing the updated site to GitHub Pages.

## Recommended GitHub Repository Settings

Configure these once in **GitHub → Settings** for `wendycameronordinix/static-website`:

1. **Settings → General → Pull Requests**
   - Enable **Allow squash merging** (recommended default for clean trunk history).
   - Enable **Automatically delete head branches**.

2. **Settings → Rules → Rulesets** (or **Branches → Branch protection rules**) for `main`
   - Require a pull request before merging.
   - Require status checks to pass before merging → select **`Validate Static Site`**.
   - Block force pushes and branch deletion on `main`.

3. **Settings → Pages**
   - Set **Source** to **GitHub Actions** (uses `.github/workflows/static.yml`).

## Local Git Identity

This repository is configured locally to commit and authenticate as `wendycameronordinix`:

```bash
git config --local user.name "wendycameronordinix"
git config --local user.email "wendy.cameron@ordinix.co.uk"
git config --local credential.https://github.com.username "wendycameronordinix"
```
