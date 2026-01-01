#!/bin/bash

# 🚀 Development Helper Script for Motivational Quotes Extension

echo "🎯 Motivational Quotes Extension - Development Helper"
echo "=================================================="
echo ""

# Function to show menu
show_menu() {
    echo "Pilih aksi:"
    echo "1. Compile TypeScript"
    echo "2. Watch Mode (auto-compile)"
    echo "3. Run Extension (F5 alternative)"
    echo "4. Package Extension (.vsix)"
    echo "5. Install Extension Locally"
    echo "6. Clean Build"
    echo "7. Show Project Status"
    echo "8. Exit"
    echo ""
    read -p "Pilihan (1-8): " choice
    
    case $choice in
        1)
            echo "📦 Compiling TypeScript..."
            npm run compile
            ;;
        2)
            echo "👀 Starting watch mode..."
            echo "Press Ctrl+C to stop"
            npm run watch
            ;;
        3)
            echo "🚀 To run extension:"
            echo "   1. Open VS Code in this folder"
            echo "   2. Press F5"
            echo "   3. Extension Development Host will open"
            echo "   4. Check Explorer sidebar for '💡 Motivasi Harian'"
            ;;
        4)
            echo "📦 Packaging extension..."
            npx @vscode/vsce package
            echo "✅ Package created: motivational-quotes-0.0.1.vsix"
            ;;
        5)
            echo "📥 Installing extension locally..."
            if [ -f "motivational-quotes-0.0.1.vsix" ]; then
                code --install-extension motivational-quotes-0.0.1.vsix
                echo "✅ Extension installed!"
            else
                echo "❌ .vsix file not found. Run option 4 first."
            fi
            ;;
        6)
            echo "🧹 Cleaning build..."
            rm -rf out
            npm run compile
            echo "✅ Clean build completed!"
            ;;
        7)
            echo "📊 Project Status:"
            echo "=================="
            echo ""
            echo "📁 Source Files:"
            find src -name "*.ts" -exec wc -l {} + | tail -1
            echo ""
            echo "📦 Compiled Files:"
            if [ -d "out" ]; then
                ls -lh out/*.js | wc -l | xargs echo "JavaScript files:"
            else
                echo "No compiled files (run compile first)"
            fi
            echo ""
            echo "📚 Documentation:"
            ls -1 *.md
            echo ""
            echo "✅ Dependencies:"
            npm list --depth=0
            ;;
        8)
            echo "👋 Goodbye!"
            exit 0
            ;;
        *)
            echo "❌ Invalid choice"
            ;;
    esac
    
    echo ""
    echo "Press Enter to continue..."
    read
    show_menu
}

# Check if in correct directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found"
    echo "Please run this script from the extension root directory"
    exit 1
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Show menu
show_menu
