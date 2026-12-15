# SecureDrop

Explore local encryption of files before transferring them using another channel.

## Overview and existing setup

Local file encryption and decryption using browser Web Crypto, AES-256-GCM and PBKDF2-SHA256 (600,000 iterations), random salt and nonce. Crimson 3D vault and persistent theme.

Run `npm install`, `npm run dev`, `npm test`, `npm run build`. Deploy on Vercel with Vite preset. HTTPS required outside localhost.

Share encrypted packages using a separate transport, and communicate a strong passphrase separately. No login, backend, hosted links, expiry enforcement or recovery service. Filenames are not encrypted; rename packages if sensitive. This is not an independently audited security product. Do not confuse it with the unrelated SecureDrop whistleblower platform.

## Technology stack

JavaScript, Vite, Web Crypto, AES-256-GCM and PBKDF2-SHA256.

## System architecture

```mermaid
flowchart TD
    N0["Select local file and passphrase"] --> N1
    N1["Generate random salt and nonce"] --> N2
    N2["Derive AES key with PBKDF2"] --> N3
    N3["Encrypt file into package"] --> N4
    N4["Download and decrypt locally"]
```

## Application workflow

```mermaid
flowchart LR
    N0["Select non-sensitive sample file"] --> N1
    N1["Enter strong passphrase"] --> N2
    N2["Encrypt and download package"] --> N3
    N3["Choose encrypted package"] --> N4
    N4["Enter original passphrase"] --> N5
    N5["Decrypt and compare original bytes"]
```

## How to use

1. Select non-sensitive sample file.
2. Enter strong passphrase.
3. Encrypt and download package.
4. Choose encrypted package.
5. Enter original passphrase.
6. Decrypt and compare original bytes.

## Project structure

```text
securedrop/
├── README.md
├── index.html
├── package.json
├── src
├── tests
└── vercel.json
```

## Suggested verification checklist

- [ ] Encrypt/decrypt sample file and compare output.
- [ ] Check wrong passphrase rejection.
- [ ] Inspect filename privacy limitations.
- [ ] Run npm test and npm run build.

This is a reproducible checklist for local verification; the documentation update does not claim that these tests were executed.

## Repository and portfolio

[Source code](https://github.com/Harsh496-rajput/securedrop) · [Harsh Raj portfolio](https://www.harshrajportfolio.in/)
