async function analyzeRisk(client, portfolio) {
  console.log('\n🛡️  Analyzing portfolio risk (encrypted via SolRouter)...\n');
  const prompt = 'You are a DeFi risk analyst for Solana. Analyze this portfolio and provide:\n1) Protocol-specific risks (smart contract, oracle, liquidity)\n2) Market risk (directional exposure, correlation)\n3) Concentration risk\n4) Suggested rebalancing actions with specific percentages\n\nPortfolio: ' + portfolio;
  return client.chat(prompt, { useTools: true });
}
module.exports = { analyzeRisk };
