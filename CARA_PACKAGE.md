# 📦 Cara Membuat File .vsix

## ✅ File .vsix Sudah Dibuat!

**File**: `motivational-quotes-1.0.0.vsix`  
**Lokasi**: `/Users/upi/Projects/Hobby/vscode-extension/`  
**Size**: 17 KB  
**Status**: ✅ Ready to install!

---

## 🚀 Cara Membuat File .vsix (Step by Step)

### **Method 1: Command Line (Recommended)**

```bash
# 1. Masuk ke folder project
cd /Users/upi/Projects/Hobby/vscode-extension

# 2. Compile TypeScript (pastikan kode terbaru)
npm run compile

# 3. Package extension menjadi .vsix
npx @vscode/vsce package

# ✅ Done! File .vsix akan dibuat
```

### **Method 2: Menggunakan Helper Script**

```bash
# Jalankan dev.sh
./dev.sh

# Pilih menu: 4. Package Extension (.vsix)
```

---

## 📋 Apa yang Terjadi Saat Package?

1. **Pre-publish script** dijalankan (`npm run vscode:prepublish`)
2. **TypeScript di-compile** (`npm run compile`)
3. **Files dikumpulkan** sesuai `.vscodeignore`
4. **VSIX dibuat** dengan nama: `motivational-quotes-1.0.0.vsix`

### Files yang Diinclude (13 files):
```
motivational-quotes-1.0.0.vsix
├─ CARA_MENCOBA.md (5.8 KB)
├─ GIT_SETUP.md (4.77 KB)
├─ LICENSE.txt (1.04 KB)
├─ RELEASE_NOTES.md (2.97 KB)
├─ changelog.md (1.08 KB)
├─ package.json (3.08 KB)
├─ readme.md (3.39 KB)
├─ out/
│  ├─ extension.js (5.03 KB)
│  ├─ motivationProvider.js (6.34 KB)
│  └─ quotes.js (6.15 KB)
└─ resources/
   └─ icon.svg (1.12 KB)
```

---

## 🎯 Cara Install File .vsix

### **Option 1: Command Line**

```bash
# Install extension
code --install-extension motivational-quotes-1.0.0.vsix

# Restart VS Code
# Extension akan aktif!
```

### **Option 2: VS Code UI**

1. Buka VS Code
2. Go to Extensions (Cmd+Shift+X)
3. Click "..." (titik tiga) di pojok kanan atas
4. Pilih "Install from VSIX..."
5. Browse ke: `/Users/upi/Projects/Hobby/vscode-extension/`
6. Pilih: `motivational-quotes-1.0.0.vsix`
7. Click "Install"
8. Restart VS Code

---

## 🔄 Update Version & Re-package

Jika Anda membuat perubahan dan ingin package ulang:

### **Step 1: Update Version**

Edit `package.json`:
```json
{
  "version": "1.0.1"  // atau 1.1.0, 2.0.0, dll
}
```

### **Step 2: Update CHANGELOG**

Edit `CHANGELOG.md`:
```markdown
## [1.0.1] - 2026-01-02

### Fixed
- Quote sekarang tampil penuh dengan word wrap
```

### **Step 3: Compile & Package**

```bash
npm run compile
npx @vscode/vsce package
```

File baru akan dibuat: `motivational-quotes-1.0.1.vsix`

---

## 📤 Share File .vsix

### **Option 1: GitHub Release**

1. Go to: https://github.com/upi20/vsix-motivational-quotes/releases
2. Click "Create a new release"
3. Tag: `v1.0.1` (sesuai version)
4. Upload: `motivational-quotes-1.0.1.vsix`
5. Publish

### **Option 2: Direct Share**

```bash
# Copy file ke lokasi lain
cp motivational-quotes-1.0.0.vsix ~/Desktop/

# Atau share via email, cloud storage, dll
```

---

## 🛠️ Troubleshooting

### Error: "Extension entrypoint missing"

**Solusi**: Check `.vscodeignore`, pastikan `out` folder TIDAK di-ignore

### Error: "Publisher name required"

**Solusi**: Set publisher di `package.json`:
```json
{
  "publisher": "upi20"
}
```

### File .vsix terlalu besar

**Solusi**: Check `.vscodeignore`, exclude files yang tidak perlu:
```
node_modules
src/**
*.ts
**/*.map
```

---

## 📊 Package Info

### Current Package:
- **Name**: motivational-quotes
- **Version**: 1.0.0
- **Publisher**: upi20
- **Size**: 17 KB
- **Files**: 13 files
- **Location**: `/Users/upi/Projects/Hobby/vscode-extension/motivational-quotes-1.0.0.vsix`

### Install Command:
```bash
code --install-extension motivational-quotes-1.0.0.vsix
```

---

## 🎯 Quick Reference

```bash
# Package extension
npx @vscode/vsce package

# Package dengan version spesifik
npx @vscode/vsce package --out motivational-quotes-custom.vsix

# Install
code --install-extension motivational-quotes-1.0.0.vsix

# Uninstall
code --uninstall-extension upi20.motivational-quotes

# List installed extensions
code --list-extensions | grep motivational
```

---

## ✅ Success!

File .vsix Anda sudah siap:
- ✅ **Created**: motivational-quotes-1.0.0.vsix
- ✅ **Size**: 17 KB
- ✅ **Ready to install**
- ✅ **Ready to share**

---

**Next Steps:**
1. Install extension: `code --install-extension motivational-quotes-1.0.0.vsix`
2. Test di VS Code
3. Share dengan teman/kolega
4. Upload ke GitHub Releases

**Happy Sharing!** 🚀✨
