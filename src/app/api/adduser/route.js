import { NextResponse } from "next/server";
import { db } from "@/lib/db"; // adjust path if needed

export async function POST(req) {
  try {
    const body = await req.json();
    const { first_name, last_name, age, email } = body;

    await db.query(
      "INSERT INTO users (first_name, last_name, age, email) VALUES (?, ?, ?, ?)",
      [first_name, last_name, age, email]
    );

    return NextResponse.json({
      success: true,
      message: "User created successfully",
    });

  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}