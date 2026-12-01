# Git Feature Branch Workflow

This guide explains how to create a feature branch from `develop`, make three commits, push your changes to GitHub, open a Pull Request (PR), review your code, merge the branch, and verify that your changes are included in `develop`.

---

## Step 1: Switch to the Develop Branch

```bash
git switch develop
```

Switches from your current branch to the `develop` branch.

## Step 2: Update the Develop Branch

```bash
git pull origin develop
```

Downloads and integrates the latest changes from the remote `develop` branch on GitHub.

## Step 3: Create a New Feature Branch

```bash
git switch -c feature/hello-page
```

Creates a new branch called `feature/hello-page` and automatically switches to it.

The new branch is based on your current `develop` branch.

## Step 4: Make Three Small Commits

Make three separate code changes. After each change, stage and commit your work.

**Commit 1: Create the Hello Page**

```bash
git add .
git commit -m "Create hello page"
```

**Commit 2: Add a Heading**

Make another small code change.

```bash
git add .
git commit -m "Add heading to hello page"
```

**Commit 3: Style the Hello Page**

Make one more small code change.

```bash
git add .
git commit -m "Style hello page"
```

To review your three most recent commits:

```bash
git log --oneline -3
```

## Step 5: Push Your Feature Branch to GitHub

```bash
git push -u origin feature/hello-page
```

Uploads your feature branch and its commits to GitHub.

The `-u` flag establishes an upstream tracking relationship between your local branch and the remote branch.

## Step 6: Open a Pull Request (PR)

This step takes place on GitHub, not in the terminal.

1. Open your project repository on GitHub.
2. Find your newly pushed `feature/hello-page` branch.
3. Select **Compare & pull request**.
4. Set the base branch to `develop`.
5. Set the compare branch to `feature/hello-page`.
6. Create the Pull Request.

**Important:** The base branch should be `develop`, not `main`.

## Step 7: Review Your Code Changes (Diff)

Before merging, review the differences between your feature branch and `develop`.

```bash
git diff develop...feature/hello-page
```

Displays the code changes made in your feature branch compared to the common starting point with `develop`.

To see a summary of the changes:

```bash
git diff --stat develop...feature/hello-page
```

**When reviewing your diff, explain:**

- Which files did you modify?
- What code did you add?
- What functionality did you change?
- Why did you make those changes?

Read your diff out loud and explain each change so you understand what you are submitting for review.

## Step 8: Merge the Pull Request

This step takes place on GitHub.

1. Open your Pull Request.
2. Review the changes.
3. Select **Merge pull request**.
4. Confirm the merge.

Your `feature/hello-page` branch is now merged into `develop`.

## Step 9: Delete Your Feature Branch

First, switch back to `develop`:

```bash
git switch develop
```

Delete your local feature branch:

```bash
git branch -d feature/hello-page
```

You can also delete the remote branch on GitHub by selecting **Delete branch** on the merged Pull Request.

Alternatively, use:

```bash
git push origin --delete feature/hello-page
```

## Step 10: Pull the Latest Develop Changes

```bash
git pull origin develop
```

Downloads the latest changes from GitHub so your local `develop` branch includes the merged feature.

## Step 11: Verify Your Changes

Check your recent commit history:

```bash
git log --oneline -5
```

Check the status of your working directory:

```bash
git status
```

Inspect the latest commit and its changes:

```bash
git show HEAD
```

You should now be able to see the changes from your `hello-page` feature in your local `develop` branch.

---

# Complete Terminal Command Reference

Here is the condensed version of the entire workflow.

```bash
# 1. Switch to develop
git switch develop

# 2. Update develop
git pull origin develop

# 3. Create a new feature branch
git switch -c feature/hello-page

# 4. First commit
git add .
git commit -m "Create hello page"

# 5. Second commit
git add .
git commit -m "Add heading to hello page"

# 6. Third commit
git add .
git commit -m "Style hello page"

# 7. Review your commits
git log --oneline -3

# 8. Push your feature branch to GitHub
git push -u origin feature/hello-page

# 9. Open a Pull Request on GitHub
# Base: develop
# Compare: feature/hello-page

# 10. Review your differences
git diff develop...feature/hello-page

# 11. Merge the Pull Request on GitHub

# 12. Switch back to develop
git switch develop

# 13. Delete the local feature branch
git branch -d feature/hello-page

# 14. Pull the latest develop changes
git pull origin develop

# 15. Verify your changes
git log --oneline -5
git status
git show HEAD
```

---

# Important Git Concepts

| Term | Definition |
|---|---|
| Branch | A separate line of development that allows you to work on changes without directly modifying another branch. |
| Feature Branch | A branch created to develop a specific feature or fix. |
| Develop | A shared integration branch where completed features are combined and tested. |
| Commit | A saved snapshot of your staged changes in Git history. |
| Push | Uploads your local commits to a remote repository, such as GitHub. |
| Pull Request (PR) | A request to review and merge changes from one branch into another. |
| Diff | Displays the differences between two versions of code. |
| Merge | Combines changes from one branch into another. |
| Remote | A version of your repository hosted somewhere else, such as GitHub. |

**Remember:** Always switch to the branch that should receive the changes before performing a merge. In this workflow, that branch is `develop`.