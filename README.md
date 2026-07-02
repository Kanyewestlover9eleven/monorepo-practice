# Monorepo Practice

A simulated enterprise monorepo with MFE frontend (5 modules) and microservices backend (19 services) for practicing Git workflows.

## Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                         FRONTEND (MFE)                           │
├─────────────┬─────────────┬─────────────┬───────────┬────────────┤
│   Shell     │  mfe-auth   │ mfe-dashboard│mfe-inventory│mfe-orders│mfe-analytics│
│   :3000     │   :3001     │    :3002     │   :3003    │   :3004   │    :3005    │
└──────┬──────┴──────┬──────┴──────┬───────┴─────┬─────┴─────┬─────┴──────┬──────┘
       │             │             │             │           │            │
       ▼             ▼             ▼             ▼           ▼            ▼
┌─────────────┬─────────────┬─────────────┬───────────┬───────────┬─────────────┐
│ auth-service│ dashboard-  │ inventory-  │  orders-  │ analytics-│  reports-   │
│ user-service│   service   │   service   │  service  │  service  │   service   │
│session-svc  │widgets-svc  │warehouse-svc│payments-  │ metrics-  │  exports-   │
│permissions- │notifications│ stock-svc   │shipping-  │  service  │   service   │
│  service    │  -service   │suppliers-svc│returns-svc│           │             │
├─────────────┴─────────────┴─────────────┴───────────┴───────────┴─────────────┤
│                              BACKEND SERVICES                                  │
│                          Ports: 4001 - 4019                                   │
└───────────────────────────────────────────────────────────────────────────────┘
```

## Branch Strategy

```
main (production)
  └── prelive (staging)
        └── dev (development)
              ├── feature/AUTH-001-login-page
              ├── feature/INV-002-stock-alerts
              ├── bugfix/ORD-003-payment-error
              └── hotfix/URGENT-fix-auth
```

## Environment URLs

| Environment | Frontend | Backend |
|-------------|----------|---------|
| Production  | https://app.example.com | https://api.example.com |
| Prelive     | https://prelive.example.com | https://api.prelive.example.com |
| Development | https://dev.example.com | https://api.dev.example.com |

---

# GIT PRACTICE EXERCISES

## Exercise 1: Basic Workflow (Feature Branch)

### Scenario
Add a "Remember Me" checkbox to the login form.

```bash
# 1. Make sure you're on dev and up-to-date
git checkout dev
git pull origin dev

# 2. Create a feature branch
git checkout -b feature/AUTH-001-remember-me

# 3. Make changes to the auth module
# Edit: apps/frontend/mfe-auth/src/index.tsx

# 4. Stage and commit
git add apps/frontend/mfe-auth/
git commit -m "feat(auth): add remember me checkbox to login form"

# 5. Push to remote
git push -u origin feature/AUTH-001-remember-me

# 6. Create PR via GitHub CLI
gh pr create --base dev --title "feat(auth): add remember me checkbox" --body "Adds a remember me option to the login form"
```

---

## Exercise 2: Working with Multiple Services

### Scenario
Add a new "low stock" notification that involves both inventory and notifications services.

```bash
# 1. Create feature branch
git checkout dev
git checkout -b feature/INV-002-low-stock-notifications

# 2. Make changes to multiple services
# Edit: services/stock-service/src/index.ts
# Edit: services/notifications-service/src/index.ts
# Edit: apps/frontend/mfe-inventory/src/index.tsx

# 3. Stage specific files
git add services/stock-service/
git add services/notifications-service/
git add apps/frontend/mfe-inventory/

# 4. Commit with descriptive message
git commit -m "feat(inventory): add low stock notifications

- Added alert threshold check in stock-service
- Added notification endpoint in notifications-service
- Added UI component in mfe-inventory"

# 5. Push and create PR
git push -u origin feature/INV-002-low-stock-notifications
gh pr create --base dev
```

---

## Exercise 3: Handling Merge Conflicts

### Scenario
Two developers modified the same utility function.

```bash
# Setup: Create a conflict scenario
git checkout dev
git checkout -b feature/UTIL-001-format-currency

# Edit packages/utils/src/index.ts - change formatCurrency function
git add packages/utils/
git commit -m "feat(utils): add locale support to formatCurrency"

# Meanwhile, another branch was merged that also changed formatCurrency
# When you try to merge:
git checkout dev
git pull origin dev  # Gets the other change
git checkout feature/UTIL-001-format-currency
git merge dev

# CONFLICT! Resolve it:
# 1. Open the conflicted file
# 2. Look for <<<<<<< HEAD, =======, >>>>>>> markers
# 3. Edit to combine both changes properly
# 4. Remove conflict markers
# 5. Stage and commit
git add packages/utils/src/index.ts
git commit -m "merge: resolve formatCurrency conflict, combine both features"
```

---

## Exercise 4: Rebasing to Keep Branch Up-to-Date

### Scenario
Your feature branch is behind dev and you want a clean history.

```bash
# Your branch has diverged from dev
git checkout feature/ORD-003-payment-flow
git fetch origin

# Rebase onto latest dev
git rebase origin/dev

# If conflicts occur, resolve them:
# 1. Fix the conflicted files
# 2. git add <fixed-files>
# 3. git rebase --continue

# Force push (because you rewrote history)
git push --force-with-lease origin feature/ORD-003-payment-flow
```

---

## Exercise 5: Cherry-Picking a Hotfix

### Scenario
A critical bug was fixed in dev, needs to go to production immediately.

```bash
# 1. Find the commit hash of the fix
git log --oneline dev

# 2. Checkout main (production)
git checkout main

# 3. Cherry-pick the specific commit
git cherry-pick abc123f

# 4. Push to trigger production deploy
git push origin main

# 5. Also apply to prelive
git checkout prelive
git cherry-pick abc123f
git push origin prelive
```

---

## Exercise 6: Promoting Through Environments

### Scenario
Feature is tested in dev, promote to prelive, then to production.

```bash
# Step 1: Merge feature to dev (via PR)
gh pr create --base dev --head feature/DASH-001-widgets
gh pr merge --squash

# Step 2: After testing in dev, promote to prelive
git checkout prelive
git pull origin prelive
git merge dev
git push origin prelive
# This triggers deploy-prelive.yml

# Step 3: After UAT in prelive, promote to production
git checkout main
git pull origin main
git merge prelive
git push origin main
# This triggers deploy-prod.yml
```

---

## Exercise 7: Creating Release Tags

### Scenario
Mark a production release with a version tag.

```bash
# Make sure you're on main
git checkout main
git pull origin main

# Create an annotated tag
git tag -a v1.2.0 -m "Release v1.2.0: Payment improvements and inventory alerts"

# Push the tag
git push origin v1.2.0

# List all tags
git tag -l

# Show tag details
git show v1.2.0
```

---

## Exercise 8: Interactive Rebase (Cleaning Up Commits)

### Scenario
You have messy commits and want to clean up before PR.

```bash
# View your commits
git log --oneline dev..HEAD

# Example output:
# abc123 fix typo
# def456 WIP
# ghi789 feat: add button
# jkl012 feat: add button styling

# Interactive rebase last 4 commits
git rebase -i HEAD~4

# In the editor, you can:
# - squash: combine with previous commit
# - fixup: combine and discard message
# - reword: change commit message
# - drop: remove commit

# Example: Combine all into one clean commit
# pick ghi789 feat: add button
# squash jkl012 feat: add button styling
# fixup def456 WIP
# fixup abc123 fix typo

# Save and edit the combined commit message
git push --force-with-lease origin your-branch
```

---

## Exercise 9: Stashing Work

### Scenario
You need to switch branches but have uncommitted changes.

```bash
# Save current work
git stash save "WIP: halfway through payment refactor"

# Switch to urgent branch
git checkout hotfix/URGENT-auth-fix
# Do urgent work...
git checkout -  # Go back to previous branch

# Restore stashed work
git stash pop

# Or apply without removing from stash
git stash apply

# List all stashes
git stash list

# Apply specific stash
git stash apply stash@{2}
```

---

## Exercise 10: Bisect (Finding Bug Introduction)

### Scenario
Something broke, need to find which commit introduced the bug.

```bash
# Start bisect
git bisect start

# Mark current state as bad
git bisect bad

# Mark a known good commit (e.g., last release)
git bisect good v1.1.0

# Git will checkout commits for you to test
# After testing each:
git bisect good  # or
git bisect bad

# Continue until Git finds the bad commit
# When done:
git bisect reset
```

---

## Exercise 11: Viewing History

### Scenario
Understanding what changed and when.

```bash
# View log with graph
git log --oneline --graph --all

# View changes to specific file
git log --follow -p apps/frontend/mfe-auth/src/index.tsx

# View who changed what (blame)
git blame services/auth-service/src/index.ts

# View changes between branches
git diff dev..main

# View commits in dev but not in main
git log main..dev --oneline

# View commits by author
git log --author="your-name" --oneline

# View commits in date range
git log --after="2024-01-01" --before="2024-01-31" --oneline
```

---

## Exercise 12: Undoing Changes

### Scenario
Various ways to undo mistakes.

```bash
# Undo unstaged changes to a file
git checkout -- services/auth-service/src/index.ts

# Undo staged changes (keep in working directory)
git reset HEAD services/auth-service/src/index.ts

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes) - DANGEROUS
git reset --hard HEAD~1

# Revert a commit (creates new commit)
git revert abc123f

# Recover deleted branch
git reflog
git checkout -b recovered-branch abc123f
```

---

## Quick Reference

### Common Commands
```bash
git status                  # See current state
git branch -a               # List all branches
git fetch --all             # Get latest from remote
git pull --rebase           # Pull with rebase
git push -u origin branch   # Push and track
git log --oneline -10       # Last 10 commits
git diff --staged           # See staged changes
```

### Commit Message Convention
```
type(scope): description

Types: feat, fix, docs, style, refactor, test, chore
Scopes: auth, dashboard, inventory, orders, analytics, utils
```

### Branch Naming
```
feature/TICKET-description
bugfix/TICKET-description
hotfix/TICKET-description
release/v1.2.0
```

---

## Getting Started

```bash
# Clone and setup
cd ~/monorepo-practice
npm install

# Initialize branches (first time only)
git checkout -b dev
git push -u origin dev
git checkout -b prelive
git push -u origin prelive
git checkout main
```
