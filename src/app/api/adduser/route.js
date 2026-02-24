import { NextResponse } from "next/server";
import { db } from "@/lib/db"; 

export async function POST(req) {
  try {
    const body = await req.json();
    const { first_name, last_name, age, email } = body;

    if (!first_name || !last_name || !age || !email) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }


    const [result] = await db.query(
      "INSERT INTO users (first_name, last_name, age, email) VALUES (?, ?, ?, ?)",
      [first_name, last_name, Number(age), email]
    );


    return NextResponse.json({
      success: true,
      message: "User added",
      data: { id: result.insertId, first_name, last_name, age, email },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, message: "Database error" },
      { status: 500 }
    );
  }
}
