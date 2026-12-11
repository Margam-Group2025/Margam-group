
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const body = await request.json();

    const { name, email, phone, division, message } = body;

    if (!name || !email || !phone || !division || !message) {
      return NextResponse.json(
        { error: "Please fill all fields." },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: "Margam Group <contact@margamgroup2025.com>",
      to: ["YOUR_RECEIVING_EMAIL@gmail.com"],
      replyTo: email,
      subject: `New Website Enquiry - ${division}`,
      text: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Division: ${division}

Message:
${message}
      `,
    });

    if (error) {
      console.error(error);
      return NextResponse.json(
        { error: "Email could not be sent." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, data },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
