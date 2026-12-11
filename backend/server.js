
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { Resend } = require("resend");

dotenv.config({ path: "./backend/.env" });

const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://margamgroup2025.com",
    "https://www.margamgroup2025.com"
  ]
}));

app.use(express.json());

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, phone, division, message } = req.body;

    if (!name || !email || !phone || !division || !message) {
      return res.status(400).json({
        error: "Please fill all fields."
      });
    }

    const { data, error } = await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to: [process.env.TO_EMAIL],
      replyTo: email,
      subject: `New Enquiry - ${division}`,
      text: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Division: ${division}

Message:
${message}
      `
    });

    if (error) {
      console.error("RESEND ERROR:", error);
      return res.status(500).json({
        error: error.message
      });
    }

    return res.status(200).json({
      success: true,
      message: "Email sent successfully"
    });

  } catch (error) {
    console.error("SERVER ERROR:", error);

    return res.status(500).json({
      error: "Internal server error"
    });
  }
});

app.listen(5000, () => {
  console.log(`Email backend running on port ${PORT}`);
});
