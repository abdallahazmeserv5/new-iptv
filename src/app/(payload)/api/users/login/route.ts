import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  if (!body) {
    return new Response(JSON.stringify({ success: false, error: 'Invalid request body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }
  const { email, password } = body
  if (!email || !password) {
    return new Response(
      JSON.stringify({ success: false, error: 'Email and password are required' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      },
    )
  }

  // Call the Payload REST login endpoint
  const loginRes = await fetch(`${process.env.PAYLOAD_SERVER_URL}/api/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    credentials: 'include',
  })

  if (!loginRes.ok) {
    const err = await loginRes.json()
    return new Response(JSON.stringify({ success: false, error: err.message || 'Login failed' }), {
      status: loginRes.status,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const json = await loginRes.json()
  // you might want to return or process token/user from json
  return new Response(JSON.stringify({ success: true, user: json.user }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}
