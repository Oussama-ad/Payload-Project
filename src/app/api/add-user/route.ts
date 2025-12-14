import { NextResponse } from "next/server";
import { getPayload, Payload } from 'payload'
import payloadConfig from '@/payload.config'

export async function POST(req: Request) {
  try {
    const { name, email, age } = await req.json();

    // Initialize a Payload instance for this route
    const config = await payloadConfig
    const payload: Payload = await getPayload({ config })

    const newUser = await payload.create({
      collection: 'users',
      data: {
        name,
        email,
        age,
        password: 'etic2008',
      },
      overrideAccess: true,
    })

    return NextResponse.json({ message: 'User created successfully!', user: newUser })
  } catch (err: any) {
    console.error(err)
    return NextResponse.json({ message: 'Error creating user: ' + err.message }, { status: 500 })
  }
}
