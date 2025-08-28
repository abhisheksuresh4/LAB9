const nodemailer = require('nodemailer');
require('dotenv').config({ path: './config.env' });

// Create transporter for Gmail
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS, // Use App Password for Gmail
    },
    tls: {
      rejectUnauthorized: false
    }
  });
};

// Send registration confirmation email
const sendRegistrationEmail = async (userEmail, userName) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: userEmail,
      subject: '🎉 Registration Successful - Welcome to Our Platform!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
          <div style="background-color: #ffffff; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #28a745; margin: 0; font-size: 28px;">🎉 Registration Successful!</h1>
            </div>
            
            <div style="margin-bottom: 25px;">
              <h2 style="color: #333; margin: 0 0 15px 0; font-size: 20px;">Hello ${userName}!</h2>
              <p style="color: #666; line-height: 1.6; margin: 0;">
                Thank you for registering with our platform. Your account has been created successfully!
              </p>
            </div>
            
            <div style="background-color: #e8f5e8; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
              <h3 style="color: #28a745; margin: 0 0 15px 0; font-size: 18px;">What's Next?</h3>
              <ul style="color: #666; line-height: 1.6; margin: 0; padding-left: 20px;">
                <li>Your profile is now active</li>
                <li>You can log in to your account</li>
                <li>Update your profile information</li>
                <li>Explore our platform features</li>
              </ul>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #999; font-size: 14px; margin: 0;">
                If you have any questions, please don't hesitate to contact our support team.
              </p>
            </div>
            
            <div style="text-align: center; margin-top: 20px;">
              <p style="color: #999; font-size: 12px; margin: 0;">
                © 2024 Our Platform. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      `,
      text: `
Registration Successful - Welcome to Our Platform!

Hello ${userName}!

Thank you for registering with our platform. Your account has been created successfully!

What's Next?
- Your profile is now active
- You can log in to your account
- Update your profile information
- Explore our platform features

If you have any questions, please don't hesitate to contact our support team.

© 2024 Our Platform. All rights reserved.
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Registration email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Failed to send registration email:', error.message);
    return { success: false, error: error.message };
  }
};

// Send email verification email
const sendVerificationEmail = async (userEmail, userName, verificationToken) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: userEmail,
      subject: '🔐 Verify Your Email Address',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
          <div style="background-color: #ffffff; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #007bff; margin: 0; font-size: 28px;">🔐 Verify Your Email</h1>
            </div>
            
            <div style="margin-bottom: 25px;">
              <h2 style="color: #333; margin: 0 0 15px 0; font-size: 20px;">Hello ${userName}!</h2>
              <p style="color: #666; line-height: 1.6; margin: 0;">
                Please verify your email address by clicking the button below:
              </p>
            </div>
            
            <div style="text-align: center; margin-bottom: 25px;">
              <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/verify-email?token=${verificationToken}" 
                 style="background-color: #007bff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">
                Verify Email Address
              </a>
            </div>
            
            <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
              <p style="color: #666; line-height: 1.6; margin: 0; font-size: 14px;">
                <strong>Note:</strong> If the button doesn't work, you can copy and paste this link into your browser:
                <br><br>
                <span style="color: #007bff; word-break: break-all;">
                  ${process.env.FRONTEND_URL || 'http://localhost:3000'}/verify-email?token=${verificationToken}
                </span>
              </p>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #999; font-size: 14px; margin: 0;">
                This verification link will expire in 24 hours.
              </p>
            </div>
          </div>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Verification email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Failed to send verification email:', error.message);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendRegistrationEmail,
  sendVerificationEmail
};
