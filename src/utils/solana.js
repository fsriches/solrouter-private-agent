const { Connection, PublicKey, LAMPORTS_PER_SOL } = require('@solana/web3.js');

async function getWalletInfo(rpcUrl, publicKeyStr) {
  try {
    const connection = new Connection(rpcUrl, 'confirmed');
    const pubkey = new PublicKey(publicKeyStr);
    const balance = await connection.getBalance(pubkey);
    return { address: publicKeyStr, balance: balance / LAMPORTS_PER_SOL, network: rpcUrl.includes('devnet') ? 'devnet' : 'mainnet' };
  } catch (err) {
    return { address: publicKeyStr || 'not configured', balance: 0, error: err.message };
  }
}

module.exports = { getWalletInfo };
