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
    // Added 'phone' to the destructured body
    const { name, email, phone, subject, message } = req.body;

    // Added 'phone' to the validation check
    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({ error: "Missing required fields: name, email, phone, subject, or message" });
    }

    // Email to the customer (user who submitted the form)
    const customerMailOptions = {
      from: process.env.ZOHO_USER,
      to: email,
      subject: "Thank you for contacting Fozia's Kitchen!",
      html: `
        <div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
          <h2 style="color: #C60151;">Thank you for contacting Fozia's Kitchen!</h2>
          <p>We’ve received your message and will get back to you as soon as possible. Here are the details we received:</p>
          <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; border-left: 4px solid #C60151;">
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Message:</strong> ${message}</p>
          </div>
          <p>If you need immediate assistance, feel free to call us directly.</p>
          <p>Thank you for reaching out to us!</p>
        </div>
      `,
    };

    // Email to the website owner (admin)
    const ownerMailOptions = {
      from: process.env.ZOHO_USER,
      to: "orders@foziaskitchen.com",
      subject: `New Contact Form: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
          <h2 style="color: #C60151; border-bottom: 1px solid #eee; padding-bottom: 10px;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone Number:</strong> <a href="tel:${phone}">${phone}</a></p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p style="margin-top: 20px;"><strong>Message:</strong></p>
          <div style="background: #f4f4f4; padding: 15px; border-radius: 5px; font-style: italic;">
            ${message}
          </div>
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