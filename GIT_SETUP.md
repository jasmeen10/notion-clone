# Git Setup Instructions

There's an xcrun error preventing git from working. Please fix it first, then run these commands:

## Fix xcrun Error (if needed)

Run this command to fix the CommandLineTools issue:
```bash
xcode-select --install
```

Or if that doesn't work:
```bash
sudo xcode-select --reset
```

## Git Commands to Run

Once git is working, run these commands in the `notion-clone` directory:

```bash
cd /Users/jasmeenkamboj/notion-clone

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Notion clone with rich text editor and command menu"

# Add remote repository
git remote add origin https://github.com/jasmeen10/notion-clone.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

## Alternative: Create Repository on GitHub First

If the repository doesn't exist on GitHub yet:

1. Go to https://github.com/jasmeen10
2. Click "New repository"
3. Name it "notion-clone"
4. Don't initialize with README, .gitignore, or license
5. Then run the commands above

## If Repository Already Exists

If you already created the repository on GitHub, use:
```bash
git remote add origin https://github.com/jasmeen10/notion-clone.git
git branch -M main
git push -u origin main
```

