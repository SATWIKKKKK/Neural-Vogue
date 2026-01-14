import { NextRequest, NextResponse } from "next/server"

// Type definitions for the request body
interface MeasurementData {
  height: string
  weight: string
  shoulder: string
  chest: string
  waist: string
  outfit: number
}

// Type definition for the response
interface FitPrediction {
  size: string
  accuracy: string
  comfort: string
}

// Outfit size mapping based on measurements
const outfitTypes = ["T-Shirt", "Hoodie", "Formal Shirt"]

/**
 * Calculate BMI to help determine body type
 */
function calculateBMI(height: number, weight: number): number {
  const heightInMeters = height / 100
  return weight / (heightInMeters * heightInMeters)
}

/**
 * Determine size based on chest and waist measurements
 */
function determineSize(chest: number, waist: number, shoulder: number): string {
  // Size chart ranges (in cm)
  const sizeChart = {
    XS: { chest: [81, 86], waist: [66, 71], shoulder: [40, 42] },
    S: { chest: [86, 91], waist: [71, 76], shoulder: [42, 44] },
    M: { chest: [91, 97], waist: [76, 81], shoulder: [44, 46] },
    L: { chest: [97, 102], waist: [81, 86], shoulder: [46, 48] },
    XL: { chest: [102, 107], waist: [86, 91], shoulder: [48, 50] },
    XXL: { chest: [107, 112], waist: [91, 97], shoulder: [50, 52] },
  }

  // Find the best matching size
  for (const [size, ranges] of Object.entries(sizeChart)) {
    const chestMatch = chest >= ranges.chest[0] && chest <= ranges.chest[1]
    const waistMatch = waist >= ranges.waist[0] && waist <= ranges.waist[1]
    const shoulderMatch = shoulder >= ranges.shoulder[0] && shoulder <= ranges.shoulder[1]

    // If at least 2 out of 3 measurements match, suggest this size
    const matches = [chestMatch, waistMatch, shoulderMatch].filter(Boolean).length
    if (matches >= 2) {
      return size
    }
  }

  // Fallback: determine based on chest measurement primarily
  if (chest < 86) return "XS"
  if (chest < 91) return "S"
  if (chest < 97) return "M"
  if (chest < 102) return "L"
  if (chest < 107) return "XL"
  return "XXL"
}

/**
 * Calculate fit accuracy based on measurements and recommended size
 */
function calculateAccuracy(
  height: number,
  weight: number,
  chest: number,
  waist: number,
  shoulder: number,
  outfit: number,
): string {
  const bmi = calculateBMI(height, weight)
  const chestToWaistRatio = chest / waist

  // Different outfit types have different fit criteria
  let accuracyScore = 95 // Start with high accuracy

  // Adjust for outfit type
  if (outfit === 0) {
    // T-Shirt: More fitted
    if (chestToWaistRatio < 1.1 || chestToWaistRatio > 1.3) accuracyScore -= 5
  } else if (outfit === 1) {
    // Hoodie: More relaxed
    if (chestToWaistRatio < 1.05 || chestToWaistRatio > 1.4) accuracyScore -= 3
  } else if (outfit === 2) {
    // Formal Shirt: Tailored fit
    if (chestToWaistRatio < 1.15 || chestToWaistRatio > 1.35) accuracyScore -= 7
  }

  // Adjust for BMI
  if (bmi < 18.5 || bmi > 30) accuracyScore -= 5
  if (bmi >= 18.5 && bmi <= 25) accuracyScore += 2 // Ideal range

  // Ensure score stays within bounds
  accuracyScore = Math.max(75, Math.min(98, accuracyScore))

  return `${accuracyScore}%`
}

/**
 * Calculate comfort level based on fit and body measurements
 */
function calculateComfort(
  height: number,
  weight: number,
  chest: number,
  waist: number,
  outfit: number,
): string {
  const bmi = calculateBMI(height, weight)
  const chestToWaistRatio = chest / waist

  let comfortScore = 90

  // Outfit-specific comfort adjustments
  if (outfit === 0) {
    // T-Shirt: Comfort depends on fit
    if (chestToWaistRatio > 1.25) comfortScore -= 5
  } else if (outfit === 1) {
    // Hoodie: Generally more comfortable, looser fit
    comfortScore += 5
  } else if (outfit === 2) {
    // Formal Shirt: Slightly less comfortable due to structure
    comfortScore -= 3
  }

  // BMI adjustments
  if (bmi >= 18.5 && bmi <= 25) comfortScore += 3
  if (bmi > 30) comfortScore -= 5

  // Ensure score stays within bounds
  comfortScore = Math.max(70, Math.min(98, comfortScore))

  if (comfortScore >= 90) return "Excellent"
  if (comfortScore >= 85) return "Very Good"
  if (comfortScore >= 80) return "Good"
  if (comfortScore >= 75) return "Fair"
  return "Average"
}

/**
 * POST endpoint for fit recommendations
 */
export async function POST(request: NextRequest) {
  try {
    const body: MeasurementData = await request.json()

    // Validate input
    if (!body.height || !body.weight || !body.shoulder || !body.chest || !body.waist) {
      return NextResponse.json({ error: "All measurement fields are required" }, { status: 400 })
    }

    // Parse measurements
    const height = parseFloat(body.height)
    const weight = parseFloat(body.weight)
    const shoulder = parseFloat(body.shoulder)
    const chest = parseFloat(body.chest)
    const waist = parseFloat(body.waist)
    const outfit = typeof body.outfit === "number" ? body.outfit : parseInt(String(body.outfit))

    // Validate parsed values
    if (
      isNaN(height) ||
      isNaN(weight) ||
      isNaN(shoulder) ||
      isNaN(chest) ||
      isNaN(waist) ||
      isNaN(outfit)
    ) {
      return NextResponse.json({ error: "Invalid measurement values" }, { status: 400 })
    }

    // Validate ranges
    if (height < 100 || height > 250) {
      return NextResponse.json({ error: "Height must be between 100-250 cm" }, { status: 400 })
    }
    if (weight < 30 || weight > 200) {
      return NextResponse.json({ error: "Weight must be between 30-200 kg" }, { status: 400 })
    }

    // Calculate predictions
    const size = determineSize(chest, waist, shoulder)
    const accuracy = calculateAccuracy(height, weight, chest, waist, shoulder, outfit)
    const comfort = calculateComfort(height, weight, chest, waist, outfit)

    const prediction: FitPrediction = {
      size,
      accuracy,
      comfort,
    }

    // Log for debugging (optional)
    console.log(`Fit prediction for ${outfitTypes[outfit] || "Unknown"}:`, prediction)

    return NextResponse.json(prediction, { status: 200 })
  } catch (error) {
    console.error("Error processing fit recommendation:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

/**
 * GET endpoint - return API info
 */
export async function GET() {
  return NextResponse.json(
    {
      message: "Neural Vogue Fit Recommendation API",
      version: "1.0.0",
      endpoints: {
        POST: "/api/recommend - Get fit recommendations based on body measurements",
      },
      requiredFields: ["height (cm)", "weight (kg)", "shoulder (cm)", "chest (cm)", "waist (cm)", "outfit (0-2)"],
    },
    { status: 200 },
  )
}
