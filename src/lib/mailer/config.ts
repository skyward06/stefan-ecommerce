const emailConfig = {
  host: process.env.EMAIL_SERVER_HOST,
  port: Number(process.env.EMAIL_SERVER_PORT),
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD
  },
  // Use secure:true for port 465, false for port 587
  secure: Number(process.env.EMAIL_SERVER_PORT) === 465,
  // For port 587, use STARTTLS
  ...(Number(process.env.EMAIL_SERVER_PORT) === 587 && {
    requireTLS: true,
    tls: {
      ciphers: "SSLv3"
    }
  }),
  from: process.env.EMAIL_FROM
};

export default emailConfig;
