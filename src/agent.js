#!/usr/bin/env node
require('dotenv').config();

const { SolRouterClient } = require('./solrouter');
const { research } = require('./commands/research');
const { analyzeRisk } = require('./commands/risk');
const { strategy } = require('./commands/strategy');
const { formatResponse, printBanner, printHelp } = require('./utils/formatter');
const chalk = require('chalk');

async function main() {
  printBanner();

  const [,, command, ...queryParts] = process.argv;
  const query = queryParts.join(' ');

  if (!command || command === 'help' || command === '--help') { printHelp(); return; }

  const apiKey = process.env.SOLROUTER_API_KEY;
  const model = process.env.SOLROUTER_MODEL || 'gpt-oss:20b';
  const useTools = process.env.SOLROUTER_USE_TOOLS !== 'false';

  if (!apiKey) {
    console.log(chalk.red('Error: SOLROUTER_API_KEY not set'));
    console.log(chalk.gray('1. Get key at https://solrouter.com'));
    console.log(chalk.gray('2. Add to .env file'));
    return;
  }

  const client = new SolRouterClient({ apiKey, model, useTools });

  switch (command) {
    case 'research': {
      if (!query) { console.log(chalk.red('Provide a query')); return; }
      const r = await research(client, query);
      formatResponse(r, 'research');
      break;
    }
    case 'analyze-risk': {
      if (!query) { console.log(chalk.red('Describe your portfolio')); return; }
      const r = await analyzeRisk(client, query);
      formatResponse(r, 'risk');
      break;
    }
    case 'strategy': {
      if (!query) { console.log(chalk.red('Provide a strategy question')); return; }
      const r = await strategy(client, query);
      formatResponse(r, 'strategy');
      break;
    }
    case 'models': {
      console.log(chalk.bold('📋 Available Models:\n'));
      for (const m of client.getModels()) {
        const note = m.note ? chalk.gray(' — ' + m.note) : '';
        console.log('  ' + chalk.cyan(m.id) + ' (' + m.provider + ')' + note);
      }
      break;
    }
    case 'demo': {
      console.log(chalk.bold('🚀 Running demo queries...\n'));
      try {
        console.log(chalk.yellow('── Demo 1: Token Research ──'));
        const r1 = await research(client, 'What is the current price and sentiment around JUP token?');
        formatResponse(r1, 'research');

        console.log(chalk.yellow('── Demo 2: Portfolio Risk ──'));
        const r2 = await analyzeRisk(client, 'I hold 200 SOL staked on Marinade, 1000 USDC in Raydium SOL-USDC LP, and 50 JUP.');
        formatResponse(r2, 'risk');

        console.log(chalk.yellow('── Demo 3: Trading Strategy ──'));
        const r3 = await strategy(client, 'SOL is at $140. What DCA levels for 30-day accumulation?');
        formatResponse(r3, 'strategy');

        console.log(chalk.green.bold('✅ Demo complete.\n'));
      } catch (err) {
        console.log(chalk.red('Demo error: ' + err.message));
        console.log(chalk.gray('Check API key and credits at https://solrouter.com'));
      }
      break;
    }
    default:
      console.log(chalk.red('Unknown command: ' + command));
      printHelp();
  }
}

main().catch(err => { console.error(chalk.red('\nError: ' + err.message)); process.exit(1); });
