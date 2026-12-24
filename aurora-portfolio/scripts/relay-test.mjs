#!/usr/bin/env node
/**
 * Opt-in Relay test client.
 *
 * Run this only when you choose to test Relay. The portfolio site never calls it.
 *
 * What Relay receives:
 *   - the single synthetic prompt in TEST_PROMPT below;
 *   - your dedicated, restricted provider test key (OPENAI_API_KEY or
 *     ANTHROPIC_API_KEY). Relay forwards that key unchanged to the provider;
 *   - RELAY_KEY in the `Relay-Key` header, so Relay knows which account the
 *     request belongs to.
 *
 * The script reads keys from the environment only. It never prints them, never
 * reads .env files, and never changes other agent settings or credentials.
 *
 * Usage (PowerShell):
 *   $env:RELAY_KEY = '<relay key>'
 *   $env:OPENAI_API_KEY = '<dedicated test key>'
 *   node scripts/relay-test.mjs
 *
 * Optional environment:
 *   RELAY_PROVIDER  'openai' (default) or 'anthropic'
 *   RELAY_MODEL     model name to send (default: gpt-4o-mini or claude-3-5-haiku-latest)
 *   RELAY_BASE_URL  default https://api.trynavix.com
 *
 * After the request, open https://trynavix.com/dashboard and check the routed
 * model and the cost of this request.
 */

const RELAY_BASE_URL = (process.env.RELAY_BASE_URL || 'https://api.trynavix.com').replace(/\/+$/, '');
const TEST_PROMPT = 'Reply with only the word: ok';

function fail(message) {
  console.error(`relay-test: ${message}`);
  process.exit(1);
}

const relayKey = (process.env.RELAY_KEY || '').trim();
if (!relayKey) {
  fail('RELAY_KEY is not set. Mint a Relay key at https://trynavix.com/dashboard (Building your own agent panel), then set RELAY_KEY in your environment.');
}

const requestedProvider = (process.env.RELAY_PROVIDER || '').trim().toLowerCase();
const provider = requestedProvider || (process.env.OPENAI_API_KEY ? 'openai' : process.env.ANTHROPIC_API_KEY ? 'anthropic' : 'openai');

let url;
let headers;
let body;

if (provider === 'anthropic') {
  const providerKey = (process.env.ANTHROPIC_API_KEY || '').trim();
  if (!providerKey) fail('ANTHROPIC_API_KEY is not set. Use a dedicated, restricted Anthropic test key for this one synthetic request.');
  url = `${RELAY_BASE_URL}/v1/messages`;
  headers = {
    'content-type': 'application/json',
    'x-api-key': providerKey,
    'anthropic-version': '2023-06-01',
    'Relay-Key': relayKey
  };
  body = {
    model: (process.env.RELAY_MODEL || 'claude-3-5-haiku-latest').trim(),
    max_tokens: 32,
    messages: [{ role: 'user', content: TEST_PROMPT }]
  };
} else if (provider === 'openai') {
  const providerKey = (process.env.OPENAI_API_KEY || '').trim();
  if (!providerKey) fail('OPENAI_API_KEY is not set. Use a dedicated, restricted OpenAI test key for this one synthetic request.');
  url = `${RELAY_BASE_URL}/v1/chat/completions`;
  headers = {
    'content-type': 'application/json',
    authorization: `Bearer ${providerKey}`,
    'Relay-Key': relayKey
  };
  body = {
    model: (process.env.RELAY_MODEL || 'gpt-4o-mini').trim(),
    messages: [{ role: 'user', content: TEST_PROMPT }]
  };
} else {
  fail(`RELAY_PROVIDER must be "openai" or "anthropic", got "${provider}".`);
}

console.log(`Sending one synthetic prompt to Relay at ${url}`);
console.log(`Provider: ${provider}. Relay receives the prompt and your provider test key, and forwards the key to the provider.`);
console.log(`Prompt: ${TEST_PROMPT}`);

let response;
try {
  response = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
} catch (error) {
  fail(`could not reach Relay: ${error.message}`);
}

const relayHeaders = {};
for (const [name, value] of response.headers) {
  if (name.toLowerCase().includes('relay')) relayHeaders[name] = value;
}

const rawText = await response.text();
let data = null;
try {
  data = JSON.parse(rawText);
} catch {
  data = null;
}

if (!response.ok) {
  const message = (data && data.error && data.error.message) || rawText.slice(0, 500) || response.statusText;
  console.error(`Relay answered ${response.status}: ${message}`);
  if (response.status === 401) {
    console.error('A 401 that says the agent is not set up for Relay means RELAY_KEY is missing or wrong.');
  }
  process.exit(1);
}

console.log(`Relay answered ${response.status}.`);
console.log(`Routed model: ${(data && data.model) || '(not shown in the response)'}`);
if (data && data.usage) console.log(`Usage: ${JSON.stringify(data.usage)}`);
if (data && data.relay) console.log(`Relay info: ${JSON.stringify(data.relay)}`);
if (Object.keys(relayHeaders).length) console.log(`Relay headers: ${JSON.stringify(relayHeaders)}`);

const text = provider === 'anthropic'
  ? (data && Array.isArray(data.content) ? data.content.map((part) => part.text || '').join('') : '')
  : (data && data.choices && data.choices[0] && data.choices[0].message ? data.choices[0].message.content : '');
if (text) console.log(`Answer: ${String(text).trim()}`);

console.log('Check the routed model and cost for this request in the Relay dashboard: https://trynavix.com/dashboard');
