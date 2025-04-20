import { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";

// Create a transporter using Zoho's SMTP service
const transporter = nodemailer.createTransport({
  host: "smtp.zoho.com", // Zoho SMTP server
  port: 465, // SSL port
  secure: true, // Use SSL
  auth: {
    user: process.env.ZOHO_USER, // From the .env.local file (Zoho email)
    pass: process.env.ZOHO_PASS, // From the .env.local file (Zoho email password)
  },
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "Missing name, email, subject, or message" });
    }

    // Email to the customer (user who submitted the form)
    const customerMailOptions = {
      from: process.env.ZOHO_USER, // Sender's email (Zoho email)
      to: email,
      subject: "Thank you for contacting Fozia's Kitchen!",
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2 style="color: #2d2d2d;">Thank you for contacting Fozia's Kitchen!</h2>
          <p style="color: #2d2d2d;">We’ve received your message and will get back to you as soon as possible. Here are the details of your message:</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong> ${message}</p>
          <p style="color: #2d2d2d;">Thank you for reaching out to us!</p>
        </div>
      `,
    };

    // Email to the website owner (admin)
    const ownerMailOptions = {
      from: process.env.ZOHO_USER, // Sender's email (Zoho email)
      to: "orders@foziaskitchen.com", // The email you want to receive the contact form submissions
      subject: subject,
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2 style="color: #2d2d2d;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong> ${message}</p>
        </div>
      `,
    };

    try {
      // Send email to the customer
      await transporter.sendMail(customerMailOptions);

      // Send email to the website owner
      await transporter.sendMail(ownerMailOptions);

      // Send a response back indicating success
      res.status(200).json({ message: "Emails sent successfully" });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to send emails" });
    }
  } else {
    // If not a POST request
    res.status(405).json({ error: "Method Not Allowed" });
  }
}
