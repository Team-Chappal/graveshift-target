export function stripAnsi(text) {
  // eslint-disable-next-line no-control-regex -- reason: ANSI escape sequences must match control characters
  return text.replace(/\u001b\[[0-9;]*m/g, "");
}
