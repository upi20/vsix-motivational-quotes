# 🔐 GitHub CLI Authentication Guide

## ✅ Authentication in Progress

### **One-Time Code:**
```
F3DC-36C3
```

---

## 📋 Steps to Complete Authentication

### **1. Browser Should Open Automatically**
- URL: https://github.com/login/device
- If not, open it manually

### **2. In the Browser:**

1. **Paste the code**: `F3DC-36C3`
2. Click **"Continue"**
3. Click **"Authorize github"** 
4. Confirm with your GitHub password if asked

### **3. Success Message**
You should see:
```
✓ Authentication complete.
- gh config set -h github.com git_protocol https
✓ Configured git protocol
✓ Logged in as upi20
```

### **4. Return to Terminal**
Authentication will complete automatically!

---

## 🚀 After Authentication

Once authenticated, we'll create the GitHub Release with this command:

```bash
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
\`\`\`

**Full Changelog**: https://github.com/upi20/vsix-motivational-quotes/compare/v1.0.0...v1.1.0"
```

This will:
- ✅ Create release v1.1.0
- ✅ Upload motivational-quotes-1.1.0.vsix
- ✅ Set release notes
- ✅ Mark as latest release

---

## ⏳ Current Status

**Waiting for browser authentication...**

Please complete the steps in your browser, then the release will be created automatically!

---

## 🔍 Troubleshooting

### Browser didn't open?
Manually go to: https://github.com/login/device

### Code expired?
Run `gh auth login` again to get a new code

### Already authenticated?
Check with: `gh auth status`

---

**Please complete authentication in your browser now!** 🔐
