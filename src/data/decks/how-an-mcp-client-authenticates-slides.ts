import type { Deck } from './types';

const deck: Deck = {
  id: 'how-an-mcp-client-authenticates-slides',
  title: 'How an MCP Client Actually Authenticates',
  slides: [
    {
      kind: 'cover',
      kicker: 'A 15-slide walkthrough',
      title: 'How an MCP Client Actually Authenticates',
      subtitle:
        'The OAuth 2.1 discovery dance that runs before the first tools/list — hop by hop, from a real logged handshake.',
      stats: [
        { value: '6', label: 'hops' },
        { value: '2', label: 'servers' },
        { value: '0', label: 'dependencies' },
        { value: '15', label: 'slides' },
      ],
      hint: 'Press → or space to flip through',
      links: [{ href: '/blog/how-an-mcp-client-authenticates/', label: 'Read the long-form version' }],
    },
    {
      kind: 'plain',
      kicker: 'THE SETUP',
      title: "It's a discovery protocol, not 'send a token'",
      body: [
        "A client doesn't just *have* a token — it has to find metadata, register itself (or not), prove it owns a client, and only then retry the request that started everything.",
        "To watch every hop, I built a zero-dependency playground: two servers in one Node process, every request and response printed to a log.",
      ],
      notes: [
        {
          title: 'MCP resource server',
          body: '`http://localhost:3001/mcp` — minimal streamable-HTTP MCP server. Answers 401, serves metadata, runs tools.',
          tone: 'blue',
        },
        {
          title: 'OAuth authorization server',
          body: '`http://localhost:3002` — discovery metadata, Dynamic Client Registration, authorize + token endpoints.',
          tone: 'violet',
        },
        {
          title: 'Zero dependencies',
          body: 'No `npm install`. Point a real MCP client at it and watch the whole handshake happen hop by hop.',
          tone: 'cyan',
        },
        {
          title: 'Ring-buffer logs',
          body: 'Every request and response — headers included — prints to the console and lands in a log buffer.',
          tone: 'green',
        },
      ],
    },
    {
      kind: 'step',
      step: 1,
      kicker: 'STEP 1 OF 6',
      title: 'POST the request, get a 401',
      body: [
        'The client optimistically POSTs `initialize` with no token.',
        'The server answers `401` with a `WWW-Authenticate` challenge. The `resource_metadata` parameter is the first hint about where to go.',
      ],
      blocks: [
        {
          kind: 'request',
          label: 'POST /mcp — no token',
          code: `POST /mcp HTTP/1.1
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{}}}`,
        },
        {
          kind: 'response',
          label: '401 Unauthorized',
          code: `HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer resource_metadata="http://localhost:3001/.well-known/oauth-protected-resource/mcp", scope="mcp"`,
        },
      ],
    },
    {
      kind: 'step',
      step: 2,
      kicker: 'STEP 2 OF 6',
      title: 'Fetch the protected-resource metadata',
      body: [
        'The `resource_metadata` URL from the 401 serves an RFC 9728 document.',
        'It names the trust chain: `authorization_servers`, supported scopes, and bearer methods.',
        "This is a resource saying: \"I don't do auth myself — go talk to this authorization server.\"",
      ],
      blocks: [
        {
          kind: 'json',
          label: '.well-known/oauth-protected-resource/mcp',
          code: `{
  "resource": "http://localhost:3001/mcp",
  "authorization_servers": ["http://localhost:3002"],
  "scopes_supported": ["mcp", "tools:execute"],
  "bearer_methods_supported": ["header"]
}`,
        },
      ],
    },
    {
      kind: 'step',
      step: 3,
      kicker: 'STEP 3 OF 6',
      title: 'Discover the authorization server',
      body: [
        'Given the AS URL, the client fetches RFC 8414 metadata for `authorization_endpoint` and `token_endpoint`.',
        'One field matters more than it looks: `registration_endpoint`. If it exists, the client can try to register dynamically.',
      ],
      blocks: [
        {
          kind: 'json',
          label: '.well-known/oauth-authorization-server',
          code: `{
  "issuer": "http://localhost:3002",
  "authorization_endpoint": "http://localhost:3002/authorize",
  "token_endpoint": "http://localhost:3002/token",
  "registration_endpoint": "http://localhost:3002/register",
  "code_challenge_methods_supported": ["S256"],
  "token_endpoint_auth_methods_supported": ["client_secret_basic", "client_secret_post", "none"]
}`,
        },
      ],
    },
    {
      kind: 'step',
      step: 4,
      kicker: 'STEP 4 OF 6',
      title: 'Register — or use a preconfigured client',
      body: [
        'If `registration_endpoint` exists, the client POSTs a Dynamic Client Registration (RFC 7591) request.',
        'Success yields a fresh `client_id` — often with no secret for public clients.',
        'If registration fails — or there is no endpoint — it falls back to a preconfigured `client_id`.',
      ],
      blocks: [
        {
          kind: 'request',
          label: 'POST /register',
          code: `POST /register HTTP/1.1
Content-Type: application/json

{
  "client_name": "demo-mcp-client",
  "application_type": "native",
  "redirect_uris": ["http://localhost:8899/callback"],
  "grant_types": ["authorization_code"],
  "token_endpoint_auth_method": "none"
}`,
        },
        {
          kind: 'response',
          label: '201 Created',
          code: `HTTP/1.1 201 Created

{"client_id":"dcr_29fb191653353561","client_name":"demo-mcp-client","redirect_uris":["http://localhost:8899/callback"],"token_endpoint_auth_method":"none"}`,
        },
      ],
    },
    {
      kind: 'step',
      step: 5,
      kicker: 'STEP 5 OF 6',
      title: 'Run the authorization-code flow with PKCE',
      body: [
        'Textbook public-client flow: PKCE `S256` because there is no secret, plus a `resource` parameter so the token is scoped to the MCP server.',
        'The client validates `iss` on the redirect, then exchanges the code at the token endpoint.',
      ],
      blocks: [
        {
          kind: 'request',
          label: 'GET /authorize',
          code: `GET /authorize?
  response_type=code&
  client_id=dcr_...&
  redirect_uri=http://localhost:8899/callback&
  scope=mcp+tools:execute&
  code_challenge=...&code_challenge_method=S256&
  resource=http://localhost:3001/mcp`,
        },
        {
          kind: 'response',
          label: 'POST /token — access granted',
          code: `HTTP/1.1 200 OK

{"access_token":"mcp_...","token_type":"Bearer","expires_in":3600,"scope":"mcp tools:execute"}`,
        },
      ],
    },
    {
      kind: 'step',
      step: 6,
      kicker: 'STEP 6 OF 6',
      title: 'Retry the request with the token',
      body: [
        'The original `initialize` is retried with `Authorization: Bearer …`.',
        '`200`. The client can now do the real work — `tools/list`, `tools/call`, and friends.',
      ],
      blocks: [
        {
          kind: 'request',
          label: 'POST /mcp — Bearer token',
          code: `POST /mcp HTTP/1.1
Authorization: Bearer mcp_...
Content-Type: application/json`,
        },
        {
          kind: 'response',
          label: '200 OK',
          code: `HTTP/1.1 200 OK

{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":"2025-06-18","capabilities":{"tools":{}},"serverInfo":{"name":"understanding-mcp","version":"0.1.0"}}}`,
        },
      ],
    },
    {
      kind: 'finding',
      tag: 'METADATA HUNTING',
      tone: 'amber',
      title: 'The 401 may not tell you where the metadata lives',
      body: [
        'RFC 9728 lets the challenge carry `resource_metadata` — but it does not have to.',
        "When it's missing, the client *constructs* the well-known URI from a fixed template — an educated guess baked into the MCP spec.",
        'Flip it off in the playground and the log shows the client deriving the URI instead of trusting the header.',
      ],
      blocks: [
        {
          kind: 'log',
          label: 'no resource_metadata?',
          code: `WWW-Authenticate: Bearer scope="mcp"

<base_url>/.well-known/oauth-protected-resource/<remaining_path>
https://example.com/.well-known/oauth-protected-resource/mcp`,
        },
      ],
    },
    {
      kind: 'finding',
      tag: 'DCR IS BEST-EFFORT',
      tone: 'violet',
      title: 'Metadata is a promise, not a guarantee',
      body: [
        'A `registration_endpoint` only means the endpoint exists — not that your registration will be accepted.',
        'Real servers (Figma is famous for it) enforce redirect-URI whitelists. `/register` responds, yet registration fails.',
        'A robust client treats DCR as best-effort and falls back to a preconfigured `client_id`.',
      ],
      blocks: [
        {
          kind: 'response',
          label: '400 — registration rejected',
          code: `HTTP/1.1 400 Bad Request

{"error":"invalid_redirect_uri","error_description":"redirect_uri not allowed by server policy"}`,
        },
        {
          kind: 'log',
          label: 'fallback path',
          code: `!! registration rejected (400)
registration_endpoint was advertised but registration failed - falling back to preconfigured client_id
client_id=preconfigured-client, redirect_uri=http://localhost:8899/callback`,
        },
      ],
    },
    {
      kind: 'finding',
      tag: 'THE SHORTCUT',
      tone: 'cyan',
      title: 'A preconfigured client_id skips DCR entirely',
      body: [
        'Configure a `client_id` for a server and `/register` is never called.',
        'The client jumps from AS metadata straight to `authorization_endpoint` + `token_endpoint`.',
        'Debugging frame shift: a client that "just works" with a token may never have registered at all.',
      ],
      blocks: [
        {
          kind: 'log',
          label: 'notice what is missing',
          code: `AUTH REQUEST  GET /.well-known/oauth-authorization-server  ->  200
AUTH REQUEST  GET /authorize?...&code_challenge=S256&resource=http://localhost:3001/mcp  ->  302
AUTH REQUEST  POST /token  ->  200
     {"access_token":"mcp_...","token_type":"Bearer","expires_in":3600,"scope":"mcp tools:execute"}`,
        },
      ],
    },
    {
      kind: 'finding',
      tag: 'SCOPE AT RUNTIME',
      tone: 'rose',
      title: 'Scope checks happen at runtime, not just at login',
      body: [
        'A token with `mcp` but not `tools:execute` can call `initialize` and `tools/list` fine.',
        '`tools/call` → `403 insufficient_scope`. That is a step-up trigger, not a login failure.',
        'Treat it as an instruction to re-negotiate scope — not a bug in your token.',
      ],
      blocks: [
        {
          kind: 'response',
          label: '403 — authenticated but under-scoped',
          code: `HTTP/1.1 403 Forbidden
WWW-Authenticate: Bearer error="insufficient_scope", scope="tools:execute"`,
        },
      ],
    },
    {
      kind: 'plain',
      kicker: 'FROM THE LOGS',
      title: 'A real trace, start to finish',
      body: [
        'A real IDE client negotiating `2025-11-25` down to the server\'s `2025-06-18`, registering dynamically, and getting a token:',
      ],
      blocks: [
        {
          kind: 'log',
          label: 'captured handshake',
          code: `MCP  REQUEST  POST /mcp   ->  401
     WWW-Authenticate: Bearer resource_metadata=".../.well-known/oauth-protected-resource/mcp", scope="mcp"
MCP  REQUEST  GET /.well-known/oauth-protected-resource/mcp  ->  200
     {"resource":"http://localhost:3001/mcp","authorization_servers":["http://localhost:3002"],...}
AUTH REQUEST  GET /.well-known/oauth-authorization-server  ->  200
     {"issuer":"http://localhost:3002", ...,"registration_endpoint":"http://localhost:3002/register"}
AUTH REQUEST  POST /register  ->  201
     {"client_id":"dcr_29fb191653353561","client_name":"Windsurf","redirect_uris":["http://127.0.0.1:8765/auth/callback"],"token_endpoint_auth_method":"none"}
AUTH REQUEST  GET /authorize?...&code_challenge=...&code_challenge_method=S256&resource=http://localhost:3001/mcp  ->  302
AUTH REQUEST  POST /token  ->  200
     {"access_token":"mcp_...","token_type":"Bearer","expires_in":3600,"scope":"mcp tools:execute"}
MCP  REQUEST  POST /mcp  (Authorization: Bearer mcp_...)  ->  200
     {"jsonrpc":"2.0","id":1,"result":{"protocolVersion":"2025-06-18","capabilities":{"tools":{}},...}}
MCP  REQUEST  POST /mcp  (tools/list)  ->  200
     {"tools":[{"name":"echo",...}]}`,
        },
      ],
    },
    {
      kind: 'plain',
      kicker: 'TRY IT',
      title: 'Reproduce it yourself',
      body: ['Zero-dependency repo — no `npm install`, just Node 18+:'],
      blocks: [
        {
          kind: 'bash',
          label: 'two terminals',
          code: `node server.js        # terminal 1: watch every request/response
node client.js        # terminal 2: drive the full flow end-to-end

# Finding 1: 401 without resource_metadata -> client derives the URI
WWW_AUTH_RESOURCE_METADATA=off node server.js

# Finding 2: DCR advertised but redirect URI not whitelisted -> fallback
DCR_ALLOWED_REDIRECT_URIS='http://only-whitelisted.example/callback' node server.js

# Finding 3: no DCR at all -> preconfigured client_id only
AUTH_DCR=off node server.js`,
        },
      ],
      links: [{ href: 'https://github.com/igagansingh/understanding-mcp', label: 'github.com/igagansingh/understanding-mcp' }],
    },
    {
      kind: 'plain',
      kicker: 'TAKEAWAYS',
      title: 'The MCP auth story is a discovery protocol',
      body: [
        'Challenge, two metadata documents, registration-or-preconfigured, PKCE, and scope checks that outlive the login. The spec covers the happy path; the interesting engineering is in the fallbacks.',
      ],
      notes: [
        { title: 'Register best-effort', body: 'DCR is a fallback path, not a guarantee.', tone: 'green' },
        { title: 'Fall back to a configured client', body: 'A preconfigured `client_id` skips `/register` entirely.', tone: 'blue' },
        { title: 'Validate iss', body: 'Public clients live and die by PKCE + issuer checks.', tone: 'violet' },
        { title: '403 ≠ token bug', body: '`insufficient_scope` means re-negotiate scope.', tone: 'amber' },
      ],
      links: [
        { href: '/blog/how-an-mcp-client-authenticates/', label: 'Read the long-form version' },
        { href: '/blog/connecting-to-an-mcp-server/', label: 'Previous: connecting to an MCP server' },
      ],
    },
  ],
};

export default deck;
