import { NextResponse } from "next/server";
import { contacts } from "@/lib/data";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Semua field harus diisi" }, { status: 400 });
    }

    const newContact = {
      id: Date.now().toString(),
      name,
      email,
      message,
    };
    
    contacts.push(newContact);

    return NextResponse.json({ success: true, contact: newContact }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Terjadi kesalahan" }, { status: 500 });
  }
}
