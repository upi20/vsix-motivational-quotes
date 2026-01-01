import * as vscode from 'vscode';
import { MotivationalQuotesProvider } from './motivationProvider';
import { Quote } from './quotes';

/**
 * Extension activation
 */
export function activate(context: vscode.ExtensionContext) {
  console.log('Motivational Quotes extension is now active!');

  // Create tree data provider
  const motivationalQuotesProvider = new MotivationalQuotesProvider();

  // Register tree view
  const treeView = vscode.window.createTreeView('motivationalQuotes', {
    treeDataProvider: motivationalQuotesProvider,
    showCollapseAll: false
  });

  // Register refresh command
  const refreshCommand = vscode.commands.registerCommand('motivationalQuotes.refresh', () => {
    motivationalQuotesProvider.refresh();
  });

  // Register copy quote command
  const copyQuoteCommand = vscode.commands.registerCommand('motivationalQuotes.copyQuote', (quote: Quote) => {
    if (quote) {
      let textToCopy = quote.text;

      const config = vscode.workspace.getConfiguration('motivationalQuotes');
      const showAuthor = config.get<boolean>('showAuthor', true);

      if (showAuthor && quote.author) {
        textToCopy += `\n— ${quote.author}`;
      }

      vscode.env.clipboard.writeText(textToCopy).then(() => {
        vscode.window.showInformationMessage('📋 Quote copied to clipboard!');
      });
    } else {
      // If no quote provided, copy current quote
      const currentQuote = motivationalQuotesProvider.getCurrentQuote();
      let textToCopy = currentQuote.text;

      const config = vscode.workspace.getConfiguration('motivationalQuotes');
      const showAuthor = config.get<boolean>('showAuthor', true);

      if (showAuthor && currentQuote.author) {
        textToCopy += `\n— ${currentQuote.author}`;
      }

      vscode.env.clipboard.writeText(textToCopy).then(() => {
        vscode.window.showInformationMessage('📋 Quote copied to clipboard!');
      });
    }
  });

  // Show welcome message on first activation
  const hasShownWelcome = context.globalState.get<boolean>('hasShownWelcome', false);
  if (!hasShownWelcome) {
    vscode.window.showInformationMessage(
      '💡 Motivational Quotes extension activated! Check the Explorer sidebar for daily inspiration.',
      'Got it!'
    ).then(() => {
      context.globalState.update('hasShownWelcome', true);
    });
  }

  // Auto-refresh on startup if enabled
  const config = vscode.workspace.getConfiguration('motivationalQuotes');
  const autoRefresh = config.get<boolean>('autoRefresh', true);

  if (autoRefresh) {
    // Show a motivational quote notification on startup
    const currentQuote = motivationalQuotesProvider.getCurrentQuote();
    const message = `💡 ${currentQuote.text}`;

    vscode.window.showInformationMessage(message, 'Copy', 'Dismiss').then(selection => {
      if (selection === 'Copy') {
        vscode.commands.executeCommand('motivationalQuotes.copyQuote', currentQuote);
      }
    });
  }

  // Listen for configuration changes
  const configChangeListener = vscode.workspace.onDidChangeConfiguration(e => {
    if (e.affectsConfiguration('motivationalQuotes')) {
      motivationalQuotesProvider.refresh();
    }
  });

  // Add to subscriptions
  context.subscriptions.push(
    treeView,
    refreshCommand,
    copyQuoteCommand,
    configChangeListener
  );
}

/**
 * Extension deactivation
 */
export function deactivate() {
  console.log('Motivational Quotes extension is now deactivated.');
}
