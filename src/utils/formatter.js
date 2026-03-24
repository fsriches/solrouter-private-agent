const chalk = require('chalk');

function formatResponse(result, commandType) {
  const divider = chalk.gray('─'.repeat(60));
  console.log(divider);
  console.log();

  const headers = { research: '🔍 Research Results', risk: '🛡️  Risk Analysis', strategy: '💹 Strategy Analysis' };
  console.log(chalk.bold.cyan(headers[commandType] || '📋 Results'));
  console.log();
  console.log(result.content);
  console.log();

  if (result.toolCalls && result.toolCalls.length > 0) {
    console.log(chalk.bold.yellow('🔧 Tools Used:'));
    for (const tc of result.toolCalls) {
      console.log(chalk.yellow('   ' + tc.tool + ' ' + (tc.args ? JSON.stringify(tc.args) : '')));
    }
    console.log();
  }

  if (result.skillGraph && result.skillGraph.nodesTraversed) {
    console.log(chalk.bold.magenta('🧠 Skill Graph:'));
    console.log(chalk.magenta('   Nodes: ' + result.skillGraph.nodesTraversed.join(', ')));
    if (result.skillGraph.relevanceScore) {
      console.log(chalk.magenta('   Relevance: ' + (result.skillGraph.relevanceScore * 100).toFixed(0) + '%'));
    }
    console.log();
  }

  console.log(divider);
  console.log(chalk.gray('Model: ' + (result.model || 'gpt-oss:20b')));
  console.log(chalk.gray('Method: ' + (result.method || 'api')));
  console.log(chalk.gray('Encrypted: ' + (result.encrypted ? '✅ Yes (Arcium RescueCipher)' : '🔓 Plaintext')));
  if (result.iterations) console.log(chalk.gray('Iterations: ' + result.iterations));
  if (result.cost) console.log(chalk.gray('Cost: ' + result.cost));
  console.log(divider);
  console.log();
}

function printBanner() {
  console.log();
  console.log(chalk.bold.cyan('  ╔═══════════════════════════════════════════════╗'));
  console.log(chalk.bold.cyan('  ║  SolRouter Private Trading Agent  🔐         ║'));
  console.log(chalk.bold.cyan('  ║  Encrypted AI · Arcium + Solana + Nitro TEE  ║'));
  console.log(chalk.bold.cyan('  ╚═══════════════════════════════════════════════╝'));
  console.log();
}

function printHelp() {
  console.log(chalk.bold('Usage:'));
  console.log('  node src/agent.js <command> "<query>"');
  console.log();
  console.log(chalk.bold('Commands:'));
  console.log('  research       Token/project research with web_search + token_price');
  console.log('  analyze-risk   Portfolio risk analysis with solana_balance + token_price');
  console.log('  strategy       Trading strategy with token_price + swap_quote');
  console.log('  models         List available AI models');
  console.log('  demo           Run demo queries');
  console.log();
  console.log(chalk.bold('Examples:'));
  console.log('  node src/agent.js research "What are upcoming catalysts for JUP?"');
  console.log('  node src/agent.js analyze-risk "500 SOL Marinade, 2000 USDC Raydium LP"');
  console.log('  node src/agent.js strategy "DCA levels for SOL at $140 over 30 days"');
  console.log();
}

module.exports = { formatResponse, printBanner, printHelp };
