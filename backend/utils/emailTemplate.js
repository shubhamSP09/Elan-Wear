export const getVerificationEmailTemplate = (otp) => {
  return `
  <div style="font-family: Arial, sans-serif; background:#f6f6f6; padding:20px;">
    <div style="max-width:500px; margin:auto; background:#ffffff; padding:30px; border-radius:10px; border:1px solid #eee;">

      <h2 style="text-align:center; color:#333;">
        🔐 Verify Your Email
      </h2>

      <p style="font-size:15px; color:#555;">
        Hello,
      </p>

      <p style="font-size:15px; color:#555;">
        Thank you for signing up. Use the OTP below to verify your email address.
      </p>

      <div style="text-align:center; margin:25px 0;">
        <span style="
          display:inline-block;
          font-size:28px;
          letter-spacing:6px;
          font-weight:bold;
          color:#000;
          background:#f0f0f0;
          padding:12px 20px;
          border-radius:8px;
        ">
          ${otp}
        </span>
      </div>

      <p style="font-size:14px; color:#777;">
        ⏳ This OTP will expire in <b>10 minutes</b>.
      </p>

      <p style="font-size:14px; color:#777;">
        If you did not request this, you can safely ignore this email.
      </p>

      <hr style="border:none; border-top:1px solid #eee; margin:20px 0;" />

      <p style="font-size:13px; color:#999; text-align:center;">
        © ${new Date().getFullYear()} Task Manager. All rights reserved.
      </p>

    </div>
  </div>
  `;
};
