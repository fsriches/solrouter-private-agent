async function strategy(client, query) {
  console.log('\n💹 Generating strategy (encrypted via SolRouter)...\n');
  const prompt = 'You are a quantitative trading strategist for Solana DeFi. Given this query, provide:\n1) Specific entry/exit levels with rationale\n2) Position sizing suggestions (percentages)\n3) Risk/reward scenarios (bull, base, bear case)\n4) Key invalidation levels\nAlways include a risk warning.\n\nQuery: ' + query;
  return client.chat(prompt, { useTools: true });
}
module.exports = { strategy };
