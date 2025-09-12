import { NextRequest } from 'next/server'
import { configuredPayload } from '@/actions'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, password } = body || {}

    if (!email || !password) {
      return Response.json(
        { success: false, error: 'Email and password required' },
        { status: 400 },
      )
    }

    const payload = await getPayload({ config })

    // Normalize email
    const normalizedEmail = String(email).trim().toLowerCase()

    // Create user
    const user = await payload.create({
      collection: 'users',
      data: {
        email: normalizedEmail,
        password,
      },
    })

    return Response.json(
      { success: true, user: { id: user.id, email: user.email } },
      { status: 201 },
    )
  } catch (err: any) {
    console.error('Signup error:', err)

    const message = err?.message || 'Signup failed'

    // Handle duplicate email error
    const status = message.includes('duplicate') || message.includes('unique') ? 409 : 400

    return Response.json({ success: false, error: message }, { status })
  }
}
