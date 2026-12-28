export interface SupabaseMcp {
  bridgeUrl: string;
  bridgeSecret: string;
}

export async function callSupabaseMcp<T>(store: SupabaseMcp, action: 'account-contact' | 'workspace' | 'billing' | 'billing-login' | 'billing-tick' | 'register-login' | 'retry-login-notices' | 'login-menu' | 'quota' | 'welcome' | 'feedback' | 'team-request' | 'returning-offer' | 'bot-hint' | 'first-use' | 'metrics', body: object): Promise<T> {
  const response = await fetch(`${store.bridgeUrl}/${action}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Trace-MCP-Secret': store.bridgeSecret,
    },
    body: JSON.stringify(body),
    redirect: 'manual',
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error('Trace Logos account service unavailable');
  if (response.status === 204) return undefined as T;
  return response.json<T>();
}
