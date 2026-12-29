/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam & Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SA = window.SA || {};

SA.Crypto = (() => {
  const ITERATIONS = 150000;

  function toBase64(bytes) {
    let bin = '';
    const view = new Uint8Array(bytes);
    for (let i = 0; i < view.length; i += 1) {
      bin += String.fromCharCode(view[i]);
    }
    return btoa(bin);
  }

  function fromBase64(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  async function deriveKey(passphrase, saltBytes) {
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      enc.encode(passphrase),
      'PBKDF2',
      false,
      ['deriveKey']
    );
    return crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: saltBytes,
        iterations: ITERATIONS,
        hash: 'SHA-256'
      },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function encryptJSON(dataObj, passphrase) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(passphrase, salt);
    const enc = new TextEncoder();
    const cipherBuf = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      key,
      enc.encode(JSON.stringify(dataObj))
    );
    return {
      format: 'SRK_AAROGYAM_ENC_V1',
      alg: 'AES-256-GCM',
      kdf: 'PBKDF2-SHA256',
      iterations: ITERATIONS,
      salt: toBase64(salt),
      iv: toBase64(iv),
      ciphertext: toBase64(cipherBuf),
      createdAt: new Date().toISOString()
    };
  }

  async function decryptJSON(envelope, passphrase) {
    if (!envelope || envelope.format !== 'SRK_AAROGYAM_ENC_V1') {
      throw new Error('INVALID_ENVELOPE');
    }
    const salt = fromBase64(envelope.salt);
    const iv = fromBase64(envelope.iv);
    const ciphertext = fromBase64(envelope.ciphertext);
    const key = await deriveKey(passphrase, salt);
    const plainBuf = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      key,
      ciphertext
    );
    const dec = new TextDecoder();
    return JSON.parse(dec.decode(plainBuf));
  }

  // Create a verifiable local vault lock token (no plaintext passphrase stored)
  async function createVaultToken(passphrase) {
    return encryptJSON({ check: 'SHRI_AAROGYAM_VAULT_OK', ts: Date.now() }, passphrase);
  }

  async function verifyVaultToken(token, passphrase) {
    try {
      const payload = await decryptJSON(token, passphrase);
      return payload && payload.check === 'SHRI_AAROGYAM_VAULT_OK';
    } catch {
      return false;
    }
  }

  return {
    isSupported: () => Boolean(window.crypto && window.crypto.subtle),
    encryptJSON,
    decryptJSON,
    createVaultToken,
    verifyVaultToken
  };
})();
