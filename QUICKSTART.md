# 🚀 Quick Start Guide - Motivational Quotes Extension

## Cara Menjalankan Ekstensi

### 1. **Development Mode (Testing)**

Untuk menjalankan ekstensi dalam mode development:

```bash
# Pastikan sudah di folder project
cd /Users/upi/Projects/Hobby/vscode-extension

# Compile TypeScript (jika belum)
npm run compile

# Atau gunakan watch mode untuk auto-compile
npm run watch
```

Kemudian:
1. Buka VS Code di folder ini
2. Tekan **F5** atau pilih **Run > Start Debugging**
3. Akan terbuka window baru "Extension Development Host"
4. Di window baru tersebut, buka Explorer sidebar
5. Lihat panel **"💡 Motivasi Harian"** di bagian bawah Explorer

### 2. **Install sebagai Extension Lokal**

Untuk menginstall sebagai extension yang permanent:

```bash
# Package extension menjadi .vsix file
npx @vscode/vsce package

# Install .vsix file
code --install-extension motivational-quotes-0.0.1.vsix
```

Atau install manual:
1. Buka VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Click "..." menu → "Install from VSIX..."
4. Pilih file `motivational-quotes-0.0.1.vsix`

### 3. **Cara Menggunakan**

#### Melihat Quote
- Buka Explorer sidebar (Ctrl+Shift+E)
- Scroll ke bawah hingga menemukan **"💡 Motivasi Harian"**
- Quote akan ditampilkan dengan emoji 🌟

#### Refresh Quote
- Klik icon **refresh** (🔄) di title bar panel
- Atau gunakan Command Palette (Ctrl+Shift+P) → ketik "Refresh Quote"

#### Copy Quote
- Klik pada text quote untuk copy ke clipboard
- Notifikasi akan muncul: "📋 Quote copied to clipboard!"

#### Konfigurasi Settings
1. Buka Settings (Ctrl+,)
2. Search "Motivational Quotes"
3. Atur preferensi:
   - **Language**: `id` (Indonesia), `en` (English), atau `both`
   - **Auto Refresh**: Enable/disable auto-refresh saat startup
   - **Show Author**: Tampilkan/sembunyikan nama author
   - **Category**: Filter berdasarkan kategori

## 📋 Struktur Project

```
vscode-extension/
├── .vscode/
│   ├── launch.json          # Debug configuration
│   └── tasks.json           # Build tasks
├── resources/
│   └── icon.svg             # Extension icon
├── src/
│   ├── extension.ts         # Entry point
│   ├── motivationProvider.ts # Tree view provider
│   └── quotes.ts            # Quote data & logic
├── out/                     # Compiled JavaScript (generated)
├── node_modules/            # Dependencies
├── .gitignore
├── .vscodeignore
├── CHANGELOG.md
├── README.md
├── concept.md               # Design document
├── package.json             # Extension manifest
└── tsconfig.json            # TypeScript config
```

## 🛠️ Development Commands

```bash
# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Watch mode (auto-compile on save)
npm run watch

# Run extension (F5 in VS Code)
# Opens Extension Development Host

# Package extension
npx @vscode/vsce package

# Lint code
npm run lint
```

## ✅ Testing Checklist

- [ ] Extension activates without errors
- [ ] Quote appears in Explorer sidebar
- [ ] Refresh button works
- [ ] Copy to clipboard works
- [ ] Settings can be changed
- [ ] Quote changes based on settings
- [ ] Auto-refresh on startup works
- [ ] Welcome message appears on first run
- [ ] Tooltip shows on hover
- [ ] Category and author display correctly

## 🐛 Troubleshooting

### Extension tidak muncul di Explorer
- Pastikan sudah compile: `npm run compile`
- Restart VS Code Extension Development Host
- Check console untuk error: Help > Toggle Developer Tools

### Quote tidak berubah
- Click refresh button
- Check settings: auto-refresh mungkin disabled
- Restart VS Code

### Error saat compile
- Pastikan TypeScript terinstall: `npm install`
- Check `tsconfig.json` configuration
- Delete `out` folder dan compile ulang

### Copy to clipboard tidak bekerja
- Pastikan VS Code memiliki permission untuk clipboard
- Try restart VS Code

## 📝 Next Steps

### Phase 2 Enhancements (Coming Soon)
- [ ] Custom quotes dari user
- [ ] Quote favorites
- [ ] Quote history
- [ ] Status bar integration
- [ ] Export/import quotes

### Phase 3 Advanced Features
- [ ] API integration untuk quotes eksternal
- [ ] Share to social media
- [ ] Daily quote notifications
- [ ] Analytics & statistics

## 📚 Resources

- [VS Code Extension API](https://code.visualstudio.com/api)
- [Tree View API Guide](https://code.visualstudio.com/api/extension-guides/tree-view)
- [Publishing Extensions](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)

## 🎉 Success!

Jika semua berjalan lancar, Anda seharusnya melihat:
1. ✅ Panel "💡 Motivasi Harian" di Explorer
2. ✅ Quote dengan emoji 🌟
3. ✅ Author name (jika ada)
4. ✅ Category badge (💪/🚀/✨)
5. ✅ Refresh button di title bar
6. ✅ Tooltip saat hover
7. ✅ Notification saat startup (jika auto-refresh enabled)

**Selamat! Extension Anda sudah berjalan!** 🎊

---

Made with ❤️ for developers who need daily motivation
