# 🗑️ Cara Menghapus Extension dari VS Code

## ✅ 3 Cara Uninstall Extension

---

## Method 1: Command Line (Tercepat) ⚡

```bash
# Uninstall extension
code --uninstall-extension upi20.motivational-quotes
```

**Format**: `code --uninstall-extension <publisher>.<extension-name>`

### Check apakah sudah terhapus:
```bash
# List semua extensions
code --list-extensions

# Atau cari spesifik
code --list-extensions | grep motivational
```

Jika tidak ada output, berarti extension sudah terhapus ✅

---

## Method 2: Via VS Code UI (Visual) 🖱️

### Langkah-langkah:

1. **Buka Extensions**
   - Tekan **Cmd+Shift+X** (Mac) atau **Ctrl+Shift+X** (Windows/Linux)
   - Atau klik icon Extensions di sidebar kiri

2. **Cari Extension**
   - Di search box, ketik: **"Motivational Quotes"**
   - Atau scroll cari extension yang sudah terinstall

3. **Uninstall**
   - Klik extension "Motivational Quotes"
   - Klik tombol **"Uninstall"**
   - Konfirmasi jika diminta

4. **Reload Window**
   - Klik **"Reload Required"** atau
   - Restart VS Code

**Done!** Extension sudah terhapus ✅

---

## Method 3: Manual Delete (Advanced) 🔧

### Lokasi Extension Files:

**Mac/Linux:**
```bash
~/.vscode/extensions/upi20.motivational-quotes-1.0.0/
```

**Windows:**
```bash
%USERPROFILE%\.vscode\extensions\upi20.motivational-quotes-1.0.0\
```

### Hapus Manual:
```bash
# Mac/Linux
rm -rf ~/.vscode/extensions/upi20.motivational-quotes-*

# Restart VS Code setelah hapus
```

---

## 🔍 Cara Check Extension Terinstall

### List semua extensions:
```bash
code --list-extensions
```

### Cari extension spesifik:
```bash
code --list-extensions | grep motivational
```

### Check dengan detail:
```bash
code --list-extensions --show-versions | grep motivational
```

Output jika terinstall:
```
upi20.motivational-quotes@1.0.0
```

---

## 🔄 Uninstall & Reinstall (untuk Update)

Jika Anda ingin update ke versi baru:

```bash
# 1. Uninstall versi lama
code --uninstall-extension upi20.motivational-quotes

# 2. Install versi baru
code --install-extension motivational-quotes-1.0.0.vsix

# 3. Restart VS Code
```

---

## 🎯 Quick Commands

```bash
# Uninstall
code --uninstall-extension upi20.motivational-quotes

# Check apakah masih ada
code --list-extensions | grep motivational

# Reinstall (jika perlu)
code --install-extension motivational-quotes-1.0.0.vsix
```

---

## ⚠️ Troubleshooting

### Extension tidak bisa di-uninstall?

**Solusi 1: Force uninstall**
```bash
code --uninstall-extension upi20.motivational-quotes --force
```

**Solusi 2: Manual delete**
```bash
rm -rf ~/.vscode/extensions/upi20.motivational-quotes-*
```

**Solusi 3: Restart VS Code**
- Close semua window VS Code
- Buka lagi
- Coba uninstall lagi

### Extension masih muncul setelah uninstall?

**Solusi:**
1. Restart VS Code
2. Check apakah masih ada di Extensions list
3. Jika masih ada, manual delete folder extension

---

## 📝 Notes

### Extension Development Host vs Production

- **Development Mode (F5)**: Extension hanya aktif di window Extension Development Host, tidak perlu uninstall
- **Production Install (dari .vsix)**: Extension terinstall permanent, perlu uninstall manual

### Disable vs Uninstall

**Disable** (tidak menghapus):
```bash
code --disable-extension upi20.motivational-quotes
```

**Uninstall** (menghapus):
```bash
code --uninstall-extension upi20.motivational-quotes
```

---

## ✅ Success Checklist

Extension berhasil dihapus jika:

- [ ] Command `code --list-extensions | grep motivational` tidak ada output
- [ ] Extension tidak muncul di Extensions list (Cmd+Shift+X)
- [ ] Folder `~/.vscode/extensions/upi20.motivational-quotes-*` tidak ada
- [ ] Panel "💡 Motivasi Harian" tidak muncul di Explorer

---

## 🎯 Summary

### Cara Tercepat:
```bash
code --uninstall-extension upi20.motivational-quotes
```

### Cara Termudah:
1. Cmd+Shift+X
2. Cari "Motivational Quotes"
3. Click "Uninstall"
4. Restart VS Code

---

**Extension berhasil dihapus!** ✅

Jika ingin install lagi kapan-kapan:
```bash
code --install-extension motivational-quotes-1.0.0.vsix
```
