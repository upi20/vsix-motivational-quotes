# Motivational Quotes for VS Code

> 💡 Display random motivational quotes in Explorer to inspire developers every day!

## Features

- 🌟 **30+ Motivational Quotes** - Curated quotes for developers in Indonesian and English
- 🔄 **Auto-Refresh** - New quote every time you open VS Code
- 📋 **Copy to Clipboard** - Click on any quote to copy it
- ⚙️ **Customizable** - Filter by language and category
- 🎨 **Beautiful UI** - Clean design that fits perfectly in Explorer sidebar

## Screenshots

![Motivational Quotes in Explorer](https://via.placeholder.com/800x400?text=Screenshot+Coming+Soon)

## Usage

1. **View Quotes**: Open VS Code and check the Explorer sidebar for "💡 Motivasi Harian"
2. **Refresh Quote**: Click the refresh icon in the view title
3. **Copy Quote**: Click on the quote text to copy it to clipboard
4. **Configure**: Go to Settings and search for "Motivational Quotes"

## Extension Settings

This extension contributes the following settings:

* `motivationalQuotes.language`: Language for quotes (`id`, `en`, or `both`)
* `motivationalQuotes.autoRefresh`: Automatically refresh quote on VS Code startup
* `motivationalQuotes.showAuthor`: Show quote author if available
* `motivationalQuotes.category`: Filter quotes by category (`all`, `motivation`, `productivity`, `inspiration`)

## Commands

* `Motivational Quotes: Refresh Quote` - Get a new random quote
* `Motivational Quotes: Copy Quote to Clipboard` - Copy current quote

## Categories

Quotes are organized into three categories:

- 💪 **Motivation** - Quotes to keep you motivated
- 🚀 **Productivity** - Tips for better coding practices
- ✨ **Inspiration** - Inspiring thoughts about development

## Sample Quotes

> "Jangan berhenti ketika lelah, berhentilah ketika selesai."

> "Kode yang baik adalah dokumentasi terbaiknya sendiri." — Steve McConnell

> "First, solve the problem. Then, write the code." — John Johnson

## Requirements

- VS Code version 1.85.0 or higher

## Installation

### From VSIX (Development)

1. Download the `.vsix` file
2. Open VS Code
3. Go to Extensions view (Ctrl+Shift+X)
4. Click "..." menu → "Install from VSIX..."
5. Select the downloaded file

### From Source

```bash
# Clone the repository
git clone <repository-url>
cd motivational-quotes

# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Press F5 to run in Extension Development Host
```

## Development

### Setup

```bash
npm install
```

### Compile

```bash
npm run compile
```

### Watch Mode

```bash
npm run watch
```

### Run Extension

Press `F5` in VS Code to open Extension Development Host

## Contributing

Contributions are welcome! Feel free to:

- Add more quotes
- Suggest new features
- Report bugs
- Improve documentation

## Roadmap

- [ ] Add custom quotes feature
- [ ] Quote favorites system
- [ ] Quote history
- [ ] Status bar integration
- [ ] Daily quote notifications
- [ ] Share quote to social media
- [ ] Import/export quotes

## Release Notes

### 0.0.1

Initial release of Motivational Quotes extension:

- Display random quotes in Explorer
- 30+ quotes in Indonesian and English
- Refresh and copy functionality
- Configurable settings
- Auto-refresh on startup

## License

MIT

## Acknowledgments

- Thanks to all the developers who shared their wisdom
- Inspired by the need for daily motivation while coding

---

**Enjoy coding with daily inspiration!** 💪✨

Made with ❤️ for developers
