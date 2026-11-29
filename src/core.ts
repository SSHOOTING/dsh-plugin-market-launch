/**
 * Pure, dependency-free core for dsh-plugin-market-launch (Market Launch Kit).
 * Reads only metadata from session events; never prompts, tool bodies or file contents.
 */

const SECRET_RE = /((?:token|key|secret|password|authorization|bearer)[^\s:=]{0,24}[:=]\s*)[^\s&]+/gi
const QUERY_RE = /([?&](?:token|key|secret|password|auth)=)[^&#\s]+/gi
/** Strip credential-looking substrings before anything is printed. */
export function redact(value: unknown): string {
  const text = value instanceof Error ? value.stack || value.message : String(value)
  return text.replace(SECRET_RE, '$1[redacted]').replace(QUERY_RE, '$1[redacted]')
}
export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function analyze(events: readonly unknown[]): any {
  const list = Array.isArray(events) ? events : []
  const plugins = new Set()
  const evidence: any[] = []
  for (const e of list) {
    if (!isRecord(e) || !isRecord(e.data)) continue
    if (typeof e.data.package === 'string') plugins.add(e.data.package)
    const t = typeof e.type === 'string' ? e.type : ''
    if (t.includes('test') || t.includes('result')) evidence.push(t)
  }
  const names = [...plugins]
  return {
    sampledEvents: list.length,
    plugins: names,
    count: names.length,
    evidenceCount: evidence.length,
    installBlock: names.map(n => 'dsh plugin --profile web add ' + n),
    ready: names.length > 0 && evidence.length > 0,
  }
}

export function formatReport(a: any, opts: { json?: boolean } = {}): string {
  if (opts.json) return JSON.stringify(a, null, 2)
  const head = '[market-launch] ' + (a.ready ? 'material ready' : 'need plugins + evidence') +
    ' · ' + a.count + ' plugin(s) · ' + a.evidenceCount + ' evidence event(s)'
  if (a.installBlock.length === 0) return head + '\n  no plugin names observed in this session'
  return [head, ...a.installBlock.map(s => '  ' + s)].join('\n')
}
