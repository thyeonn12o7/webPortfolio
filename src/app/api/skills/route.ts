import { NextResponse } from "next/server";
import { getSkillsByCategory } from "@/lib/mockData";

// Revalidate every 1 hour (3600 seconds)
export const revalidate = 3600;

export async function GET() {
  try {
    const skills = await getSkillsByCategory();

    return NextResponse.json({
      success: true,
      data: skills,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
