# 🚀 Cara Membuat GitHub Release

## 2 Cara: CLI (Otomatis) vs Manual (Web UI)

---

## Cara 1: Via GitHub CLI (Recommended - Otomatis) ⚡

### **Step 1: Install GitHub CLI**

```bash
# Install via Homebrew (Mac)
brew install gh

# Atau download dari: https://cli.github.com/
```

### **Step 2: Login ke GitHub**

```bash
# Login (hanya sekali)
gh auth login

# Pilih:
# - GitHub.com
# - SSH
# - Login with web browser
```

### **Step 3: Create Release dengan 1 Command**

```bash
# Create release v1.1.0 dengan upload .vsix
gh release create v1.1.0 \
  motivational-quotes-1.1.0.vsix \
  --title "v1.1.0 - Quote Display Fix" \
  --notes "## 🎉 What's New in v1.1.0

### Fixed
- Quote text now displays in full without truncation
- Removed \"...\" from long quotes  
- Improved text wrapping for better readability

### Improvements
- Better visual layout using description property
- Long quotes wrap to multiple lines properly

Perfect for developers who need full motivational quotes! 💪✨

## Installation

\`\`\`bash
code --install-extension motivational-quotes-1.1.0.vsix
\`\`\`

## Upgrade from v1.0.0

\`\`\`bash
code --uninstall-extension upi20.motivational-quotes
code --install-extension motivational-quotes-1.1.0.vsix
\`\`\`"
```

**Done!** Release created dengan .vsix ter-upload otomatis! ✅

---

## Cara 2: Via Web UI (Manual) 🖱️

### **Step 1: Go to Releases Page**

```
https://github.com/upi20/vsix-motivational-quotes/releases/new
```

Atau:
1. Go to repository: https://github.com/upi20/vsix-motivational-quotes
2. Click **"Releases"** (di sidebar kanan)
3. Click **"Create a new release"**

### **Step 2: Choose Tag**

- **Choose a tag**: Select **v1.1.0** (sudah ada)
- Atau ketik `v1.1.0` jika belum muncul

### **Step 3: Fill Release Info**

**Release title:**
```
v1.1.0 - Quote Display Fix
```

**Description:**
```markdown
## 🎉 What's New in v1.1.0

### Fixed
- Quote text now displays in full without truncation
- Removed "..." from long quotes  
- Improved text wrapping for better readability

### Improvements
- Better visual layout using description property
- Long quotes wrap to multiple lines properly

Perfect for developers who need full motivational quotes! 💪✨

## Installation

```bash
code --install-extension motivational-quotes-1.1.0.vsix
```

## Upgrade from v1.0.0

```bash
code --uninstall-extension upi20.motivational-quotes
code --install-extension motivational-quotes-1.1.0.vsix
```

## What's Changed
- Fixed quote display truncation issue
- Added comprehensive documentation
- Improved text wrapping

**Full Changelog**: https://github.com/upi20/vsix-motivational-quotes/compare/v1.0.0...v1.1.0
```

### **Step 4: Upload .vsix File**

- Drag & drop `motivational-quotes-1.1.0.vsix`
- Atau click **"Attach binaries"** dan pilih file

### **Step 5: Publish**

- Check **"Set as the latest release"** ✅
- Click **"Publish release"**

**Done!** ✅

---

## 📊 Comparison: CLI vs Manual

| Feature | CLI | Manual (Web) |
|---------|-----|--------------|
| Speed | ⚡ Very Fast | 🐢 Slower |
| Automation | ✅ Yes | ❌ No |
| File Upload | ✅ Automatic | 🖱️ Manual drag & drop |
| Markdown Preview | ❌ No | ✅ Yes |
| Ease of Use | 🤓 Need to learn | 😊 Visual & easy |
| Repeatable | ✅ Yes (script) | ❌ Manual steps |

---

## 🎯 Recommended Approach

### **For First Time:**
→ Use **Manual (Web UI)** to see the interface

### **For Future Releases:**
→ Use **CLI** for speed and automation

---

## 🚀 Quick Commands (CLI)

### Install GitHub CLI:
```bash
brew install gh
```

### Login:
```bash
gh auth login
```

### Create Release:
```bash
gh release create v1.1.0 \
  motivational-quotes-1.1.0.vsix \
  --title "v1.1.0 - Quote Display Fix" \
  --notes-file RELEASE_v1.1.0.md
```

### List Releases:
```bash
gh release list
```

### View Release:
```bash
gh release view v1.1.0
```

### Delete Release (if needed):
```bash
gh release delete v1.1.0
```

---

## 📝 Using Release Notes from File

Jika Anda punya file release notes (seperti `RELEASE_v1.1.0.md`):

```bash
gh release create v1.1.0 \
  motivational-quotes-1.1.0.vsix \
  --title "v1.1.0 - Quote Display Fix" \
  --notes-file RELEASE_v1.1.0.md
```

Atau generate dari CHANGELOG:

```bash
gh release create v1.1.0 \
  motivational-quotes-1.1.0.vsix \
  --title "v1.1.0 - Quote Display Fix" \
  --generate-notes
```

---

## 🔧 Advanced: Automated Release Script

Buat file `release.sh`:

```bash
#!/bin/bash

# Get version from package.json
VERSION=$(node -p "require('./package.json').version")
TAG="v$VERSION"
VSIX_FILE="motivational-quotes-$VERSION.vsix"

echo "📦 Creating release for $TAG..."

# Create release with GitHub CLI
gh release create "$TAG" \
  "$VSIX_FILE" \
  --title "$TAG - Release" \
  --notes-file "RELEASE_$TAG.md" \
  --latest

echo "✅ Release $TAG created!"
echo "🔗 https://github.com/upi20/vsix-motivational-quotes/releases/tag/$TAG"
```

Make executable:
```bash
chmod +x release.sh
```

Run:
```bash
./release.sh
```

---

## ⚠️ Troubleshooting

### GitHub CLI not authenticated?

```bash
gh auth login
# Follow the prompts
```

### Tag doesn't exist?

```bash
# Create and push tag first
git tag -a v1.1.0 -m "Release v1.1.0"
git push origin v1.1.0
```

### .vsix file not found?

```bash
# Make sure you're in the right directory
ls -la *.vsix

# Or specify full path
gh release create v1.1.0 \
  /full/path/to/motivational-quotes-1.1.0.vsix \
  --title "v1.1.0"
```

---

## 🎯 Quick Decision Guide

**Choose CLI if:**
- ✅ You want automation
- ✅ You'll release frequently
- ✅ You like command-line tools
- ✅ You want to script releases

**Choose Manual if:**
- ✅ First time creating release
- ✅ You want to preview markdown
- ✅ You prefer visual interface
- ✅ One-time release

---

## 📚 Resources

- **GitHub CLI**: https://cli.github.com/
- **GitHub CLI Manual**: https://cli.github.com/manual/
- **Release Documentation**: https://docs.github.com/en/repositories/releasing-projects-on-github

---

## ✅ Summary

### CLI (1 command):
```bash
gh release create v1.1.0 motivational-quotes-1.1.0.vsix \
  --title "v1.1.0 - Quote Display Fix" \
  --notes "Release notes here..."
```

### Manual (5 steps):
1. Go to releases page
2. Choose tag v1.1.0
3. Fill title & description
4. Upload .vsix file
5. Click "Publish release"

---

**Pilih yang paling nyaman untuk Anda!** 😊

Untuk release pertama, saya recommend **Manual** agar Anda bisa lihat interfacenya.

Untuk release berikutnya, gunakan **CLI** untuk efisiensi! ⚡
