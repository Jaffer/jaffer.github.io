#!/bin/bash
# Exit immediately if a command exits with a non-zero status
set -e

# ==========================================
# CONFIGURATION
# ==========================================
# Change this if you prefer SSH (e.g., git@github.com:Jaffer/jaffer.github.io.git)
REPO_URL="https://github.com/Jaffer/jaffer.github.io.git"

echo "=================================================="
echo " Starting Portfolio Build & Deployment Pipeline "
echo "=================================================="

# 1. Build the Vite project
echo "Step 1: Building Vite project..."
if [ ! -d "node_modules" ]; then
  echo "node_modules not found. Installing dependencies first..."
  npm install
fi
npm run build

# 2. Setup Source Branch (holds all Vite source code)
echo "Step 2: Connecting workspace to remote and setting up 'source' branch..."
if [ ! -d ".git" ]; then
  git init
  git remote add origin "$REPO_URL"
else
  # Ensure remote origin is set correctly
  git remote remove origin 2>/dev/null || true
  git remote add origin "$REPO_URL"
fi

# Fetch remote references
echo "Fetching remote refs..."
git fetch origin || echo "Could not fetch from remote (this is normal if repo is empty or config is new)."

# Create or switch to 'source' branch
if git show-ref --verify --quiet refs/heads/source; then
  git checkout source
else
  git checkout -b source
fi

# Commit and push source files (node_modules/ and dist/ are excluded by gitignore)
git add .
if ! git diff-index --quiet HEAD --; then
  git commit -m "Update Vite portfolio source code"
  echo "Pushing source code to 'source' branch..."
  git push -u origin source
else
  echo "No source changes to commit."
fi

# 3. Preserve PDF Resume and README from the remote main branch
echo "Step 3: Preserving remote resume PDF and README..."
# Fetch the raw files directly from the main branch
curl -o dist/Mohammad_Vasim_Baig_Resume.pdf -fsSL "https://raw.githubusercontent.com/Jaffer/jaffer.github.io/main/Mohammad_Vasim_Baig_Resume.pdf" || echo "Note: No remote resume PDF found, skipping preservation."
curl -o dist/README.md -fsSL "https://raw.githubusercontent.com/Jaffer/jaffer.github.io/main/README.md" || echo "Note: No remote README found, skipping preservation."

# 4. Deploy built assets to 'main' branch
echo "Step 4: Deploying build output (dist/) to 'main' branch..."
cd dist

# Initialize temporary git repository inside dist/
git init
git remote add origin "$REPO_URL"
git checkout -b main

# Add and commit all built assets
git add .
git commit -m "Deploy compiled Vite portfolio (deleting old index.html)"

# Force push to remote main branch (GitHub Pages)
echo "Force pushing to remote 'main' branch..."
git push -f origin main

# Go back to project root
cd ..

echo "=================================================="
echo " Portfolio successfully deployed!"
echo " Visit: https://jaffer.github.io"
echo "=================================================="
