# 📸 Visual Guide - Motivational Quotes Extension

## Cara Menjalankan Extension (Step-by-Step dengan Screenshot)

---

## 🎯 Step 1: Buka Project di VS Code

```bash
cd /Users/upi/Projects/Hobby/vscode-extension
code .
```

**Yang Anda lihat:**
- VS Code terbuka dengan folder extension
- File explorer menampilkan semua file project

---

## 🎯 Step 2: Tekan F5 untuk Debug

**Cara:**
1. Tekan tombol **F5** pada keyboard
2. Atau klik **Run > Start Debugging** dari menu
3. Atau klik icon Debug di sidebar, lalu klik tombol hijau "Run Extension"

**Yang terjadi:**
- VS Code akan compile TypeScript (jika belum)
- Window baru akan terbuka dengan title **"[Extension Development Host]"**
- Extension Anda akan aktif di window baru tersebut

---

## 🎯 Step 3: Buka Explorer Sidebar

**Cara:**
- Tekan **Cmd+Shift+E** (Mac) atau **Ctrl+Shift+E** (Windows/Linux)
- Atau klik icon Explorer (📁) di sidebar kiri

**Yang Anda lihat:**
```
┌─────────────────────────────────────┐
│ EXPLORER                      ▼ ⋮   │
├─────────────────────────────────────┤
│ 📁 OPEN EDITORS                     │
├─────────────────────────────────────┤
│ 📁 VSCODE-EXTENSION                 │
│   ├─ 📁 .vscode                     │
│   ├─ 📁 node_modules                │
│   ├─ 📁 out                         │
│   ├─ 📁 resources                   │
│   ├─ 📁 src                         │
│   └─ 📄 package.json                │
├─────────────────────────────────────┤
│ 💡 MOTIVASI HARIAN          🔄      │  ← INI EXTENSION ANDA!
│   ├─ 🌟 Jangan berhenti ketika...  │
│   ├─    👤 — Author Name            │
│   └─    🏷️ 💪 Motivation            │
└─────────────────────────────────────┘
```

---

## 🎯 Step 4: Interaksi dengan Extension

### **A. Lihat Quote**
- Quote akan ditampilkan dengan emoji 🌟
- Text quote bisa panjang atau pendek
- Jika terlalu panjang, akan di-truncate dengan "..."

### **B. Hover untuk Detail**
**Cara:** Arahkan mouse ke atas quote

**Tooltip yang muncul:**
```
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

### **C. Copy Quote**
**Cara:** Klik pada text quote

**Yang terjadi:**
1. Quote ter-copy ke clipboard
2. Notifikasi muncul di pojok kanan bawah:
   ```
   ┌────────────────────────────────┐
   │ ℹ️  📋 Quote copied to clipboard! │
   │                          [×]    │
   └────────────────────────────────┘
   ```

### **D. Refresh Quote**
**Cara:** Klik icon 🔄 di title bar panel "💡 MOTIVASI HARIAN"

**Yang terjadi:**
1. Quote berubah ke quote random lain
2. Notifikasi muncul:
   ```
   ┌────────────────────────────────┐
   │ ℹ️  ✨ Quote refreshed!          │
   │                          [×]    │
   └────────────────────────────────┘
   ```

---

## 🎯 Step 5: Konfigurasi Settings

### **Cara Membuka Settings:**
1. **Cmd+,** (Mac) atau **Ctrl+,** (Windows/Linux)
2. Atau **File > Preferences > Settings**
3. Search: **"Motivational Quotes"**

### **Settings yang Tersedia:**

```
┌─────────────────────────────────────────────────────┐
│ Settings                                            │
├─────────────────────────────────────────────────────┤
│                                                     │
│ 🔍 Search settings: motivational quotes            │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ Motivational Quotes: Language               │   │
│ │ Language for quotes                         │   │
│ │ [id ▼]  ← Indonesian                        │   │
│ │         ← English (en)                      │   │
│ │         ← Both (both)                       │   │
│ └─────────────────────────────────────────────┘   │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ Motivational Quotes: Auto Refresh           │   │
│ │ Automatically refresh on startup            │   │
│ │ ☑ Enabled                                   │   │
│ └─────────────────────────────────────────────┘   │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ Motivational Quotes: Show Author            │   │
│ │ Show quote author if available              │   │
│ │ ☑ Enabled                                   │   │
│ └─────────────────────────────────────────────┘   │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ Motivational Quotes: Category               │   │
│ │ Filter quotes by category                   │   │
│ │ [all ▼]  ← All categories                   │   │
│ │          ← Motivation                       │   │
│ │          ← Productivity                     │   │
│ │          ← Inspiration                      │   │
│ └─────────────────────────────────────────────┘   │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## 🎯 Step 6: Startup Notification

**Kapan muncul:**
- Setiap kali VS Code dibuka (jika Auto Refresh enabled)
- Hanya di window Extension Development Host

**Tampilan:**
```
┌────────────────────────────────────────────────┐
│ ℹ️  💡 Jangan berhenti ketika lelah,           │
│    berhentilah ketika selesai.                 │
│                                                │
│                    [Copy]  [Dismiss]           │
└────────────────────────────────────────────────┘
```

**Aksi:**
- Klik **Copy** → Quote ter-copy ke clipboard
- Klik **Dismiss** → Notifikasi hilang

---

## 🎯 Step 7: Command Palette

**Cara membuka:**
- **Cmd+Shift+P** (Mac) atau **Ctrl+Shift+P** (Windows/Linux)

**Commands tersedia:**
```
┌────────────────────────────────────────────────┐
│ > motivational                                 │
├────────────────────────────────────────────────┤
│ 🔄 Motivational Quotes: Refresh Quote          │
│ 📋 Motivational Quotes: Copy Quote to Clipboard│
└────────────────────────────────────────────────┘
```

---

## 🎨 Variasi Tampilan Quote

### **Quote dengan Author:**
```
💡 MOTIVASI HARIAN                    🔄
  ├─ 🌟 Kode yang baik adalah dokumentasi
  │    terbaiknya sendiri.
  ├─    👤 — Steve McConnell
  └─    🏷️ 🚀 Productivity
```

### **Quote tanpa Author:**
```
💡 MOTIVASI HARIAN                    🔄
  ├─ 🌟 Jangan berhenti ketika lelah,
  │    berhentilah ketika selesai.
  └─    🏷️ 💪 Motivation
```

### **Quote Panjang (Truncated):**
```
💡 MOTIVASI HARIAN                    🔄
  ├─ 🌟 Any fool can write code that a
  │    computer can understand. Good...
  ├─    👤 — Martin Fowler
  └─    🏷️ 🚀 Productivity
```

---

## 🎯 Troubleshooting Visual Guide

### ❌ **Problem: Extension tidak muncul**

**Cek 1: Apakah sudah compile?**
```bash
npm run compile
```

**Cek 2: Apakah Extension Development Host sudah dibuka?**
- Harus ada window baru dengan title "[Extension Development Host]"

**Cek 3: Apakah ada error di console?**
- Help > Toggle Developer Tools
- Lihat tab "Console" untuk error

### ❌ **Problem: Quote tidak berubah**

**Solusi:**
1. Klik icon refresh 🔄
2. Atau restart Extension Development Host
3. Check settings: Auto Refresh mungkin disabled

### ❌ **Problem: Copy tidak bekerja**

**Solusi:**
1. Pastikan klik tepat di text quote
2. Check notification di pojok kanan bawah
3. Test paste (Cmd+V) di text editor

---

## ✅ Success Indicators

**Anda berhasil jika melihat:**

1. ✅ Panel "💡 MOTIVASI HARIAN" muncul di Explorer
2. ✅ Quote dengan emoji 🌟 tampil
3. ✅ Icon refresh 🔄 ada di title bar
4. ✅ Tooltip muncul saat hover
5. ✅ Notifikasi muncul saat copy
6. ✅ Quote berubah saat refresh
7. ✅ Settings bisa diubah
8. ✅ Startup notification muncul (jika enabled)

---

## 🎊 Selamat!

Jika semua visual guide di atas sesuai dengan yang Anda lihat,  
**Extension Anda sudah berjalan dengan sempurna!** 🎉

---

**Next:** Gunakan extension setiap hari untuk motivasi coding! 💪✨
