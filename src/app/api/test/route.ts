import { NextResponse } from "next/server";
import {
  getProfile,
  getProjects,
  getCareer,
  getSkills,
  getSkillsByCategory,
} from "@/lib/mockData";

export async function GET() {
  try {
    const [profile, projects, career, skills, skillsByCategory] =
      await Promise.all([
        getProfile(),
        getProjects(),
        getCareer(),
        getSkills(),
        getSkillsByCategory(),
      ]);

    return NextResponse.json({
      success: true,
      data: {
        profile,
        projects,
        career,
        skills,
        skillsByCategory,
      },
      message: "Mock data fetched successfully",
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
