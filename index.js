const sendEmail = require("./email");


sendEmail(process.env.EMAIL_USER2, "Test Subject", "This is a test email", "<b>This is a test email</b>");