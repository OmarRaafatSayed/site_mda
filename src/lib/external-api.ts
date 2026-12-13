/**
 * External API Integration
 * Fetches training session data from external API
 */

interface SessionsResponse {
  remaining: number
  total: number
  attended: number
}

/**
 * Fetch remaining training sessions for a player
 * @param playerId - The player's profile ID
 * @returns Number of remaining sessions or null if unavailable
 */
export async function getSessionsRemaining(
  playerId: string
): Promise<number | null> {
  try {
    const apiEndpoint = process.env.EXTERNAL_API_ENDPOINT

    // If no API endpoint configured, return null
    if (!apiEndpoint) {
      console.warn("EXTERNAL_API_ENDPOINT not configured")
      return null
    }

    // Fetch with timeout and error handling
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 5000) // 5s timeout

    const response = await fetch(`${apiEndpoint}/sessions/${playerId}`, {
      signal: controller.signal,
      next: { revalidate: 300 }, // Cache for 5 minutes
      headers: {
        "Content-Type": "application/json",
      },
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      console.error(`External API error: ${response.status} ${response.statusText}`)
      return null
    }

    const data: SessionsResponse = await response.json()
    return data.remaining ?? null
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === "AbortError") {
        console.error("External API request timeout")
      } else {
        console.error("Failed to fetch sessions from external API:", error.message)
      }
    }
    return null
  }
}

/**
 * Check if external API is available
 * @returns true if API is configured and reachable
 */
export async function isExternalApiAvailable(): Promise<boolean> {
  try {
    const apiEndpoint = process.env.EXTERNAL_API_ENDPOINT

    if (!apiEndpoint) {
      return false
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 3000)

    const response = await fetch(`${apiEndpoint}/health`, {
      signal: controller.signal,
    })

    clearTimeout(timeoutId)
    return response.ok
  } catch {
    return false
  }
}
