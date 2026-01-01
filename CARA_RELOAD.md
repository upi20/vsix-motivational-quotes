# 🔄 Cara Reload Extension Setelah Perubahan

## ✅ Perubahan Sudah Dibuat!

**Fix**: Quote sekarang akan tampil penuh tanpa "..." dengan menggunakan `description` property.

---

## 🔄 Cara Melihat Perubahan

### **Jika Menggunakan Development Mode (F5):**

#### **Option 1: Reload Window (Tercepat)**

1. **Di window Extension Development Host** (yang ada tulisan [Extension Development Host])
2. Tekan **Cmd+Shift+P** (Command Palette)
3. Ketik: **"Developer: Reload Window"**
4. Tekan **Enter**
5. ✅ Extension akan reload dengan perubahan terbaru!

#### **Option 2: Restart Debugging**

1. **Di VS Code utama** (bukan Extension Development Host)
2. Tekan **Shift+F5** (Stop Debugging)
3. Tekan **F5** lagi (Start Debugging)
4. ✅ Window baru akan terbuka dengan perubahan!

---

### **Jika Sudah Install dari .vsix:**

Anda perlu **uninstall** dan **reinstall** dengan .vsix yang baru:

#### **Step 1: Uninstall Extension Lama**
```bash
code --uninstall-extension upi20.motivational-quotes
```

#### **Step 2: Package Ulang dengan Perubahan Baru**
```bash
npm run compile
npx @vscode/vsce package
```

#### **Step 3: Install .vsix Baru**
```bash
code --install-extension motivational-quotes-1.0.0.vsix
```

#### **Step 4: Restart VS Code**
- Close semua window VS Code
- Buka lagi
- ✅ Extension dengan perubahan baru sudah aktif!

---

## 🎯 Quick Commands

### Development Mode:
```bash
# 1. Compile perubahan
npm run compile

# 2. Reload window Extension Development Host
# Cmd+Shift+P → "Developer: Reload Window"
```

### Production Install:
```bash
# 1. Uninstall lama
code --uninstall-extension upi20.motivational-quotes

# 2. Compile & package baru
npm run compile
npx @vscode/vsce package

# 3. Install baru
code --install-extension motivational-quotes-1.0.0.vsix

# 4. Restart VS Code
```

---

## 📸 Hasil yang Akan Anda Lihat

### Sebelum (dengan "..."):
```
🌟 Kode yang kamu tulis hari ini adalah l...
```

### Sesudah (full text):
```
🌟 Quote: Kode yang kamu tulis hari ini 
          adalah legacy code besok.
```

Atau:
```
🌟 Quote
   Kode yang kamu tulis hari ini adalah legacy code besok.
```

---

## ⚠️ Troubleshooting

### Perubahan tidak muncul?

**Checklist:**
- [ ] Sudah compile? (`npm run compile`)
- [ ] Sudah reload window? (Cmd+Shift+P → Reload Window)
- [ ] Sudah restart VS Code?
- [ ] Menggunakan .vsix yang baru? (bukan yang lama)

### Masih ada "..." ?

**Solusi:**
1. Pastikan file `src/motivationProvider.ts` sudah diubah
2. Compile ulang: `npm run compile`
3. Reload window Extension Development Host
4. Jika masih tidak berubah, restart debugging (Shift+F5 → F5)

---

## 🎯 Rekomendasi

**Untuk Development/Testing:**
→ Gunakan **Reload Window** (Cmd+Shift+P → Reload Window)
→ Lebih cepat daripada restart debugging

**Untuk Production:**
→ Uninstall → Package baru → Install → Restart VS Code

---

## ✅ Success Checklist

Perubahan berhasil jika:
- [ ] Quote tampil penuh tanpa "..."
- [ ] Text quote bisa wrap ke baris berikutnya
- [ ] Tooltip masih berfungsi saat hover
- [ ] Copy to clipboard masih bekerja

---

**Silakan reload window Extension Development Host sekarang!** 🚀

**Cmd+Shift+P** → ketik "reload" → pilih "Developer: Reload Window"
