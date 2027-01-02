export async function loginRequest(username: string, password: string): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  if (username === 'admin' && password === 'gym12345') {
    return `demo-token-${Date.now()}`
  }
  throw new Error('Invalid username or password.')
}