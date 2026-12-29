/* Original, dependency-free utilities, usable in the browser or Node.js. */
(function(root) {
  "use strict";
  const utils = {
    json(input, action) {
      const value = JSON.parse(input);
      return JSON.stringify(value, null, action === "minify" ? 0 : 2);
    },
    base64(input, action) {
      if (action === "decode") {
        const bytes = Uint8Array.from(atob(input), c => c.charCodeAt(0));
        return new TextDecoder("utf-8", {fatal:true}).decode(bytes);
      }
      const bytes = new TextEncoder().encode(input);
      let binary = "";
      for (const byte of bytes) binary += String.fromCharCode(byte);
      return btoa(binary);
    },
    url(input, action) {
      return action === "decode" ? decodeURIComponent(input) : encodeURIComponent(input);
    },
    timestamp(input, action) {
      const raw = input.trim();
      if (!raw) throw new Error("Enter a timestamp or date.");
      if (action === "from-date") {
        const ms = Date.parse(raw);
        if (!Number.isFinite(ms)) throw new Error("Enter a valid ISO 8601 date.");
        return String(Math.floor(ms / 1000));
      }
      if (!/^[+-]?\d+$/.test(raw)) throw new Error("Enter an integer Unix timestamp.");
      const n = Number(raw);
      if (!Number.isSafeInteger(n)) throw new Error("Timestamp is out of range.");
      const date = new Date(action === "milliseconds" ? n : n * 1000);
      if (!Number.isFinite(date.getTime())) throw new Error("Timestamp is out of range.");
      return date.toISOString();
    },
    text(input, action) {
      if (action === "uppercase") return input.toUpperCase();
      if (action === "lowercase") return input.toLowerCase();
      if (action === "unique-lines") return [...new Set(input.split(/\r\n|\r|\n/))].join("\n");
      if (action === "sort-lines") return input.split(/\r\n|\r|\n/).sort().join("\n");
      return JSON.stringify({
        characters: [...input].length,
        words: input.trim() ? input.trim().split(/\s+/u).length : 0,
        lines: input ? input.split(/\r\n|\r|\n/).length : 0,
        utf8Bytes: new TextEncoder().encode(input).length
      }, null, 2);
    },
    uuid(input) {
      const raw = input.trim();
      const count = raw === "" ? 1 : Number(raw);
      if (!Number.isInteger(count) || count < 1 || count > 100) throw new Error("Choose a count from 1 to 100.");
      if (!globalThis.crypto?.getRandomValues) throw new Error("Secure random generation is unavailable in this browser.");
      return Array.from({length:count}, () => {
        const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
        bytes[6] = (bytes[6] & 0x0f) | 0x40;
        bytes[8] = (bytes[8] & 0x3f) | 0x80;
        const s = Array.from(bytes, n => n.toString(16).padStart(2,"0")).join("");
        return [s.slice(0,8),s.slice(8,12),s.slice(12,16),s.slice(16,20),s.slice(20)].join("-");
      }).join("\n");
    }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = utils;
  else root.DevUtils = utils;
})(globalThis);
