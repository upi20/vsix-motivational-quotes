# 🎉 Motivational Quotes v1.0.0

> Display random motivational quotes in Explorer to inspire developers every day!

## 🚀 Installation

### From VSIX File
1. Download `motivational-quotes-1.0.0.vsix` from [Releases](https://github.com/upi20/vsix-motivational-quotes/releases)
2. Open VS Code
3. Go to Extensions (Ctrl+Shift+X)
4. Click "..." menu → "Install from VSIX..."
5. Select the downloaded file

### From Source
```bash
git clone https://github.com/upi20/vsix-motivational-quotes.git
cd vsix-motivational-quotes
npm install
npm run compile
# Press F5 to run in Extension Development Host
```

## ✨ Features

- 🌟 **30+ Motivational Quotes** - Curated quotes for developers in Indonesian and English
- 🔄 **Auto-Refresh** - New quote every time you open VS Code
- 📋 **Copy to Clipboard** - Click on any quote to copy it
- ⚙️ **Customizable** - Filter by language and category
- 🎨 **Beautiful UI** - Clean design that fits perfectly in Explorer sidebar

## 📊 What's Included

### Quotes Statistics
- **Total Quotes**: 30
- **Indonesian**: 25 quotes (83%)
- **English**: 5 quotes (17%)

### Categories
- 💪 **Motivation**: 10 quotes
- 🚀 **Productivity**: 12 quotes
- ✨ **Inspiration**: 8 quotes

## 🎯 Usage

1. **View Quotes**: Open Explorer sidebar → Look for "💡 Motivasi Harian"
2. **Refresh Quote**: Click the refresh icon (🔄)
3. **Copy Quote**: Click on the quote text
4. **Configure**: Settings → Search "Motivational Quotes"

## ⚙️ Settings

- `motivationalQuotes.language`: Language filter (`id`, `en`, or `both`)
- `motivationalQuotes.autoRefresh`: Auto-refresh on startup
- `motivationalQuotes.showAuthor`: Show/hide author names
- `motivationalQuotes.category`: Filter by category

## 📸 Screenshots

### Explorer View
```
💡 MOTIVASI HARIAN                    🔄
  ├─ 🌟 Jangan berhenti ketika lelah,
  │    berhentilah ketika selesai.
  └─    🏷️ 💪 Motivation
```

## 🎓 Sample Quotes

> "Jangan berhenti ketika lelah, berhentilah ketika selesai."

> "Kode yang baik adalah dokumentasi terbaiknya sendiri." — Steve McConnell

> "First, solve the problem. Then, write the code." — John Johnson

## 📚 Documentation

- [README.md](README.md) - Main documentation
- [QUICKSTART.md](QUICKSTART.md) - Quick start guide
- [VISUAL_GUIDE.md](VISUAL_GUIDE.md) - Visual step-by-step guide
- [CHANGELOG.md](CHANGELOG.md) - Version history

## 🛠️ Technical Details

- **Language**: TypeScript
- **Framework**: VS Code Extension API
- **Build**: TypeScript Compiler
- **Size**: ~18KB (compiled)
- **Performance**: < 100ms activation
- **VS Code**: 1.85.0+

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add more quotes
- Suggest new features
- Report bugs
- Improve documentation

## 📄 License

MIT License - See [LICENSE](LICENSE) file

## 🙏 Credits

Made with ❤️ for developers who need daily motivation

---

**Happy Coding with Daily Motivation!** 💪✨

*"Jangan berhenti ketika lelah, berhentilah ketika selesai."*
