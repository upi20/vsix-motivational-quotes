# 🎯 Panduan Mencoba Extension - Step by Step

## Cara 1: Development Mode (Testing) ⚡

### Langkah-langkah:

1. **Pastikan Anda sudah di folder project**
   ```bash
   cd /Users/upi/Projects/Hobby/vscode-extension
   ```

2. **Buka VS Code di folder ini**
   ```bash
   code .
   ```

3. **Tekan F5** (atau pilih Run > Start Debugging)
   - Window baru akan terbuka dengan title **"[Extension Development Host]"**
   - Ini adalah VS Code instance khusus untuk testing extension

4. **Di window baru tersebut:**
   - Tekan **Cmd+Shift+E** (atau klik icon Explorer di sidebar)
   - Scroll ke bawah
   - Lihat panel **"💡 MOTIVASI HARIAN"**

5. **Selamat! Extension Anda berjalan!** 🎉

### Apa yang akan Anda lihat:
```
┌─────────────────────────────────────────┐
│ EXPLORER                          ▼ ⋮   │
├─────────────────────────────────────────┤
│ 📁 VSCODE-EXTENSION                     │
│   ├─ 📁 src                             │
│   └─ 📄 package.json                    │
├─────────────────────────────────────────┤
│ 💡 MOTIVASI HARIAN              🔄      │  ← INI EXTENSION ANDA!
│   ├─ 🌟 Jangan berhenti ketika...      │
│   └─    🏷️ 💪 Motivation                │
└─────────────────────────────────────────┘
```

### Cara menggunakan:
- **Klik quote** → Copy ke clipboard
- **Klik icon 🔄** → Refresh quote baru
- **Hover pada quote** → Lihat detail lengkap

---

## Cara 2: Install Permanent (Penggunaan Sehari-hari) 📦

### Langkah-langkah:

1. **Install dari file VSIX**
   ```bash
   cd /Users/upi/Projects/Hobby/vscode-extension
   code --install-extension motivational-quotes-1.0.0.vsix
   ```

2. **Restart VS Code**
   - Close semua window VS Code
   - Buka VS Code lagi

3. **Extension sudah aktif!**
   - Buka project apapun
   - Lihat Explorer sidebar
   - Panel "💡 Motivasi Harian" akan selalu ada

### Keuntungan cara ini:
- ✅ Extension aktif di semua workspace
- ✅ Tidak perlu F5 setiap kali
- ✅ Quote muncul otomatis saat startup
- ✅ Seperti extension normal lainnya

---

## Cara 3: Install via VS Code UI 🖱️

### Langkah-langkah:

1. **Buka VS Code**

2. **Go to Extensions**
   - Tekan **Cmd+Shift+X**
   - Atau klik icon Extensions di sidebar

3. **Install from VSIX**
   - Klik icon **"..."** (titik tiga) di pojok kanan atas
   - Pilih **"Install from VSIX..."**
   - Browse ke: `/Users/upi/Projects/Hobby/vscode-extension/`
   - Pilih: `motivational-quotes-1.0.0.vsix`
   - Klik **"Install"**

4. **Restart VS Code**

5. **Done!** Extension sudah aktif

---

## 🎮 Cara Menggunakan Extension

### 1. **Lihat Quote**
- Buka Explorer (Cmd+Shift+E)
- Scroll ke panel "💡 Motivasi Harian"
- Quote akan ditampilkan dengan emoji 🌟

### 2. **Refresh Quote**
- Klik icon **🔄** di title bar panel
- Atau: Cmd+Shift+P → ketik "Refresh Quote"

### 3. **Copy Quote**
- Klik pada text quote
- Notifikasi akan muncul: "📋 Quote copied to clipboard!"
- Paste dimana saja dengan Cmd+V

### 4. **Konfigurasi Settings**
- Cmd+, (buka Settings)
- Search: "Motivational Quotes"
- Atur:
  - **Language**: id / en / both
  - **Category**: all / motivation / productivity / inspiration
  - **Show Author**: true / false
  - **Auto Refresh**: true / false

---

## 🔍 Troubleshooting

### Extension tidak muncul?

**Jika Development Mode:**
```bash
# 1. Pastikan sudah compile
npm run compile

# 2. Restart Extension Development Host
# Close window [Extension Development Host]
# Tekan F5 lagi
```

**Jika Install Permanent:**
```bash
# 1. Check apakah sudah terinstall
code --list-extensions | grep motivational

# 2. Reinstall
code --uninstall-extension upi20.motivational-quotes
code --install-extension motivational-quotes-1.0.0.vsix

# 3. Restart VS Code
```

### Quote tidak berubah?
- Klik icon refresh 🔄
- Atau restart VS Code

### Copy tidak bekerja?
- Pastikan klik tepat di text quote
- Check notification di pojok kanan bawah

---

## 📸 Screenshot Hasil

Ketika berhasil, Anda akan melihat:

```
EXPLORER
├─ 📁 YOUR-PROJECT
│
└─ 💡 MOTIVASI HARIAN                    🔄
   ├─ 🌟 Jangan berhenti ketika lelah,
   │    berhentilah ketika selesai.
   └─    🏷️ 💪 Motivation

[Hover tooltip]
┌──────────────────────────────────────┐
│ Jangan berhenti ketika lelah,        │
│ berhentilah ketika selesai.          │
│                                      │
│ 📂 Category: motivation              │
│ 🌐 Language: Indonesian              │
│                                      │
│ 💡 Click to copy to clipboard       │
└──────────────────────────────────────┘
```

---

## ✅ Checklist Sukses

Anda berhasil jika melihat:

- [ ] Panel "💡 Motivasi Harian" muncul di Explorer
- [ ] Quote dengan emoji 🌟 tampil
- [ ] Icon refresh 🔄 ada di title bar
- [ ] Tooltip muncul saat hover
- [ ] Notifikasi muncul saat copy
- [ ] Quote berubah saat refresh
- [ ] Settings bisa diubah

---

## 🎯 Rekomendasi

**Untuk Testing/Development:**
→ Gunakan **Cara 1** (Development Mode dengan F5)

**Untuk Penggunaan Sehari-hari:**
→ Gunakan **Cara 2** (Install Permanent)

---

## 🚀 Quick Start (Tercepat!)

```bash
# 1. Masuk ke folder
cd /Users/upi/Projects/Hobby/vscode-extension

# 2. Buka VS Code
code .

# 3. Tekan F5

# 4. Lihat Explorer di window baru!
```

**Selesai!** 🎉

---

**Happy Testing!** 💪✨
