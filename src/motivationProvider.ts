import * as vscode from 'vscode';
import { Quote, getRandomQuote } from './quotes';

/**
 * Tree item for displaying quotes and actions
 */
export class QuoteTreeItem extends vscode.TreeItem {
  constructor(
    public readonly label: string,
    public readonly collapsibleState: vscode.TreeItemCollapsibleState,
    public readonly quote?: Quote,
    public readonly itemType?: 'quote' | 'action'
  ) {
    super(label, collapsibleState);

    if (quote) {
      // Quote item
      this.tooltip = this.createTooltip(quote);
      this.iconPath = new vscode.ThemeIcon('quote', new vscode.ThemeColor('charts.yellow'));
      this.contextValue = 'quote';

      // Command when clicked
      this.command = {
        command: 'motivationalQuotes.copyQuote',
        title: 'Copy Quote',
        arguments: [quote]
      };
    } else if (itemType === 'action') {
      // Action items (refresh, settings)
      this.iconPath = new vscode.ThemeIcon('refresh');
      this.contextValue = 'action';
    }
  }

  private createTooltip(quote: Quote): string {
    let tooltip = quote.text;

    const config = vscode.workspace.getConfiguration('motivationalQuotes');
    const showAuthor = config.get<boolean>('showAuthor', true);

    if (showAuthor && quote.author) {
      tooltip += `\n\n— ${quote.author}`;
    }

    tooltip += `\n\n📂 Category: ${quote.category}`;
    tooltip += `\n🌐 Language: ${quote.language === 'id' ? 'Indonesian' : 'English'}`;
    tooltip += `\n\n💡 Click to copy to clipboard`;

    return tooltip;
  }
}

/**
 * Tree Data Provider for Motivational Quotes view
 */
export class MotivationalQuotesProvider implements vscode.TreeDataProvider<QuoteTreeItem> {
  private _onDidChangeTreeData: vscode.EventEmitter<QuoteTreeItem | undefined | null | void> = new vscode.EventEmitter<QuoteTreeItem | undefined | null | void>();
  readonly onDidChangeTreeData: vscode.Event<QuoteTreeItem | undefined | null | void> = this._onDidChangeTreeData.event;

  private currentQuote: Quote;

  constructor() {
    this.currentQuote = this.getQuoteBasedOnSettings();
  }

  /**
   * Get quote based on user settings
   */
  private getQuoteBasedOnSettings(): Quote {
    const config = vscode.workspace.getConfiguration('motivationalQuotes');
    const language = config.get<'id' | 'en' | 'both'>('language', 'id');
    const category = config.get<'all' | 'motivation' | 'productivity' | 'inspiration'>('category', 'all');

    return getRandomQuote(language, category);
  }

  /**
   * Refresh the tree view with a new quote
   */
  refresh(): void {
    this.currentQuote = this.getQuoteBasedOnSettings();
    this._onDidChangeTreeData.fire();

    // Show notification
    vscode.window.showInformationMessage('✨ Quote refreshed!');
  }

  /**
   * Get tree item
   */
  getTreeItem(element: QuoteTreeItem): vscode.TreeItem {
    return element;
  }

  /**
   * Get children (tree structure)
   */
  getChildren(element?: QuoteTreeItem): Thenable<QuoteTreeItem[]> {
    if (!element) {
      // Root level - show the quote
      return Promise.resolve(this.getQuoteItems());
    }

    return Promise.resolve([]);
  }

  /**
   * Create tree items for display
   */
  private getQuoteItems(): QuoteTreeItem[] {
    const items: QuoteTreeItem[] = [];

    const config = vscode.workspace.getConfiguration('motivationalQuotes');
    const showAuthor = config.get<boolean>('showAuthor', true);

    // Main quote display
    let quoteLabel = `🌟 ${this.currentQuote.text}`;

    // Truncate if too long
    if (quoteLabel.length > 100) {
      quoteLabel = quoteLabel.substring(0, 97) + '...';
    }

    const quoteItem = new QuoteTreeItem(
      quoteLabel,
      vscode.TreeItemCollapsibleState.None,
      this.currentQuote,
      'quote'
    );

    items.push(quoteItem);

    // Show author if available and enabled
    if (showAuthor && this.currentQuote.author) {
      const authorItem = new QuoteTreeItem(
        `   — ${this.currentQuote.author}`,
        vscode.TreeItemCollapsibleState.None
      );
      authorItem.iconPath = new vscode.ThemeIcon('account');
      authorItem.contextValue = 'author';
      items.push(authorItem);
    }

    // Add category badge
    const categoryEmoji = this.getCategoryEmoji(this.currentQuote.category);
    const categoryItem = new QuoteTreeItem(
      `   ${categoryEmoji} ${this.capitalizeFirst(this.currentQuote.category)}`,
      vscode.TreeItemCollapsibleState.None
    );
    categoryItem.iconPath = new vscode.ThemeIcon('tag');
    categoryItem.contextValue = 'category';
    items.push(categoryItem);

    return items;
  }

  /**
   * Get emoji for category
   */
  private getCategoryEmoji(category: string): string {
    switch (category) {
      case 'motivation': return '💪';
      case 'productivity': return '🚀';
      case 'inspiration': return '✨';
      default: return '📌';
    }
  }

  /**
   * Capitalize first letter
   */
  private capitalizeFirst(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  /**
   * Get current quote
   */
  getCurrentQuote(): Quote {
    return this.currentQuote;
  }
}
