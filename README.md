# Alumni-Project
# 🚀 How to Push Code to a Branch (First Time Setup)

This guide explains how to **push your code to a new branch** for the first time using Git.

---

## 🧩 Prerequisites
Before starting, make sure you have:
- Git installed on your system.
- Access to the remote repository (e.g., GitHub, GitLab, Bitbucket).
- Your local project initialized with Git (`git init`).

---

## ⚙️ Step-by-Step Guide

### 1. Check Your Git Installation
Run the following command to verify Git is installed:
```bash
git --version
```

---

### 2. Configure Your Git User
If you’re using Git for the first time, set your user details:
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

### 3. Initialize a Git Repository (if not already done)
If your project is not yet a Git repository, initialize it:
```bash
git init
```

---

### 4. Add a Remote Repository
Connect your local project to a remote repository:
```bash
git remote add origin https://github.com/username/repository-name.git
```
To verify:
```bash
git remote -v
```

---

### 5. Create and Switch to a New Branch
Create a new branch (replace `branch-name` with your feature name):
```bash
git checkout -b branch-name
```
Example:
```bash
git checkout -b feature/login-page
```

---

### 6. Add Your Files
Add all changes to the staging area:
```bash
git add .
```
Or add specific files:
```bash
git add filename.js
```

---

### 7. Commit Your Changes
Commit your staged files with a message:
```bash
git commit -m "Initial commit: added login page"
```

---

### 8. Push to Remote Branch (First Time)
Push your branch to the remote repository for the first time:
```bash
git push -u origin branch-name
```
The `-u` flag sets the upstream branch so that next time, you can simply use:
```bash
git push
```

---

### 9. Verify on GitHub (or your remote)
Go to your repository on GitHub (or GitLab/Bitbucket) and confirm your new branch and code are visible.

---

## 🧠 Common Commands Summary

| Purpose | Command |
|----------|----------|
| Check current branch | `git branch` |
| See all branches | `git branch -a` |
| Switch branch | `git checkout branch-name` |
| Pull latest changes | `git pull` |
| Push code (after first push) | `git push` |
| View commit history | `git log --oneline` |

---

## ✅ Example Workflow
```bash
git init
git remote add origin https://github.com/animesh/repo.git
git checkout -b feature/dashboard
git add .
git commit -m "Initial dashboard setup"
git push -u origin feature/dashboard
```

---

## 🧾 Notes
- Always pull the latest code from `main` or `develop` before creating a new branch.
- Use meaningful branch names like `feature/`, `bugfix/`, or `hotfix/`.
- Follow your team’s commit message conventions (if any).

---

**Author:** Animesh Dholey  
**Last Updated:** November 2025  
