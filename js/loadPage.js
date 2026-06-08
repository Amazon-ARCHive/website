const isLocal = location.hostname === "localhost" || location.hostname === "127.0.0.1";
const match = location.pathname.match(/^(\/[^/]+\/)/);
const href = isLocal ? "/" : (match ? match[1] : "/");

document.write(`<base href="/">`);