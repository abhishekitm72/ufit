const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

/**
 * True only when every host in a mongodb:// URI is this machine. Guards seeds
 * that must never reach a hosted database, whatever NODE_ENV says.
 * `mongodb+srv://` always resolves through DNS to remote hosts, so it is never local.
 * @param {string} uri
 */
export function isLocalDatabase(uri) {
  const match = /^mongodb:\/\/(?:[^@/]*@)?([^/?]+)/.exec(uri);
  if (!match) return false;
  return match[1].split(',').every((host) => LOCAL_HOSTS.has(host.replace(/:\d+$/, '')));
}
