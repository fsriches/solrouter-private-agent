let SolRouterSDK;
try { SolRouterSDK = require('@solrouter/sdk').SolRouter; } catch (e) { SolRouterSDK = null; }

class SolRouterClient {
  constructor({ apiKey, model = 'gpt-oss:20b', useTools = true }) {
    if (!apiKey || apiKey === 'sk_solrouter_your_key_here') {
      throw new Error('SolRouter API key required. Get one at https://solrouter.com');
    }
    this.apiKey = apiKey;
    this.model = model;
    this.useTools = useTools;
    this.baseUrl = 'https://api.solrouter.com';
    this.sdkClient = null;

    if (SolRouterSDK) {
      try {
        this.sdkClient = new SolRouterSDK({ apiKey });
        console.log('[SolRouter] SDK loaded — Arcium encryption active');
      } catch (err) {
        console.log('[SolRouter] SDK init failed: ' + err.message);
      }
    }
    if (!this.sdkClient) {
      console.log('[SolRouter] Using raw API mode (https://api.solrouter.com/agent)');
    }
  }

  async chat(prompt, opts = {}) {
    const model = opts.model || this.model;
    const useTools = opts.useTools !== undefined ? opts.useTools : this.useTools;

    if (this.sdkClient) {
      try {
        const response = await this.sdkClient.chat(prompt);
        return {
          content: response.message || response,
          encrypted: true, model, method: 'sdk', toolCalls: [],
        };
      } catch (err) {
        console.log('[SolRouter] SDK fallback to raw API: ' + err.message);
      }
    }

    const response = await fetch(this.baseUrl + '/agent', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + this.apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, model, useTools }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error('API error ' + response.status + ': ' + errText);
    }

    const data = await response.json();
    if (!data.success) throw new Error('Query failed: ' + JSON.stringify(data));

    return {
      content: data.reply,
      encrypted: data.encrypted || false,
      model, method: 'api',
      toolCalls: data.toolCalls || [],
      iterations: data.iterations || 0,
      cost: data.cost || null,
      skillGraph: data.skillGraph || null,
    };
  }

  async agentQuery(prompt, context = []) {
    const full = context.length > 0
      ? 'Context:\n' + context.map(c => '- ' + c).join('\n') + '\n\nQuery: ' + prompt
      : prompt;
    return this.chat(full);
  }

  getModels() {
    return [
      { id: 'gpt-oss:20b', provider: 'Nosana', note: 'Decentralized GPU — default, free tier' },
      { id: 'gpt-4o', provider: 'OpenAI' },
      { id: 'gpt-4o-mini', provider: 'OpenAI' },
      { id: 'gpt-5', provider: 'OpenAI' },
      { id: 'claude-4.5-sonnet', provider: 'Anthropic' },
      { id: 'claude-3.5-haiku', provider: 'Anthropic' },
    ];
  }
}

module.exports = { SolRouterClient };
