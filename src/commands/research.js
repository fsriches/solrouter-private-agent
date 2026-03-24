async function research(client, query) {
  console.log('\n🔍 Researching (encrypted via SolRouter)...\n');
  const prompt = 'Research the following as a crypto analyst. Include current price data, recent catalysts, on-chain metrics if available, and risk factors. Be specific with numbers.\n\nQuery: ' + query;
  return client.chat(prompt, { useTools: true });
}
module.exports = { research };
