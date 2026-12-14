# SecureDrop

Local file encryption and decryption using browser Web Crypto, AES-256-GCM and PBKDF2-SHA256 (600,000 iterations), random salt and nonce. Crimson 3D vault and persistent theme.

Run `npm install`, `npm run dev`, `npm test`, `npm run build`. Deploy on Vercel with Vite preset. HTTPS required outside localhost.

Share encrypted packages using a separate transport, and communicate a strong passphrase separately. No login, backend, hosted links, expiry enforcement or recovery service. Filenames are not encrypted; rename packages if sensitive. This is not an independently audited security product. Do not confuse it with the unrelated SecureDrop whistleblower platform.
