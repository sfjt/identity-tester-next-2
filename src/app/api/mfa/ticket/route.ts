import type { NextApiRequest } from "next"
import { NextResponse } from "next/server"
import { ManagementClient } from "auth0"
import { auth0 } from "@/lib/auth0"

export const GET = auth0.withApiAuthRequired(async (req: NextApiRequest) => {
  const auth0Domain = process.env.NEXT_PUBLIC_AUTH0_DOMAIN
  const canonicalDomain = process.env.AUTH0_CANONICAL_DOMAIN
  const clientId = process.env.AUTH0_CLIENT_ID
  const clientSecret = process.env.AUTH0_CLIENT_SECRET
  if (!auth0Domain || !clientId || !clientSecret || !canonicalDomain) {
    return NextResponse.json({ error: "Missing Auth0 configuration" }, { status: 500 })
  }

  const session = await auth0.getSession(req)
  if (!session) {
    return NextResponse.json({ error: "Could not retrieve session info" }, { status: 500 })
  }

  const mgmtClient = new ManagementClient({
    domain: canonicalDomain,
    clientId,
    clientSecret,
  })

  try {
    const res = await mgmtClient.guardian.enrollments.createTicket({
      user_id: session.user.sub,
      factor: "webauthn-platform",
      allow_multiple_enrollments: true,
    })
    return NextResponse.json({ url: res.ticket_url }, { status: 200 })
  } catch (error) {
    console.error("Push enrollment polling error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
})
