import { auth } from "./auth"
import { NextResponse } from "next/server"

export async function requireAdmin() {
  const session = await auth()
  
  if (!session || session.user.accountType !== "ADMIN") {
    return { error: NextResponse.json({ message: "غير مصرح" }, { status: 401 }) }
  }
  
  return { session }
}
