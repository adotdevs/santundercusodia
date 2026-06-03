const catchAsyncErrors = require('../middlewares/catchAsyncErrors');
const ErrorHandler = require('../utils/errorHandler');
const sendEmail = require('../utils/sendEmail');
const { buildLandingContactEmail } = require('../utils/landingContactEmail');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME = 100;
const MAX_COMPANY = 150;
const MAX_MESSAGE = 2000;

function getLandingContactRecipient() {
  return (
    process.env.LANDING_CONTACT_EMAIL ||
    process.env.EMAILUSER ||
    process.env.USER
  );
}

exports.submitLandingContact = catchAsyncErrors(async (req, res, next) => {
  const name = req.body.name != null ? String(req.body.name).trim() : '';
  const email = req.body.email != null ? String(req.body.email).trim() : '';
  const phone = req.body.phone != null ? String(req.body.phone).trim() : '';
  const company = req.body.company != null ? String(req.body.company).trim() : '';
  const message = req.body.message != null ? String(req.body.message).trim() : '';

  if (!name || !email || !phone || !message) {
    return next(new ErrorHandler('Please fill in all required fields.', 400));
  }

  if (name.length > MAX_NAME) {
    return next(new ErrorHandler(`Name must be ${MAX_NAME} characters or fewer.`, 400));
  }

  if (company.length > MAX_COMPANY) {
    return next(new ErrorHandler(`Company must be ${MAX_COMPANY} characters or fewer.`, 400));
  }

  if (message.length > MAX_MESSAGE) {
    return next(new ErrorHandler(`Message must be ${MAX_MESSAGE} characters or fewer.`, 400));
  }

  if (!EMAIL_REGEX.test(email)) {
    return next(new ErrorHandler('Please provide a valid email address.', 400));
  }

  const recipient = getLandingContactRecipient();
  if (!recipient) {
    return next(new ErrorHandler('Contact form is not configured. Please try again later.', 503));
  }

  const { subject, text, html } = buildLandingContactEmail({
    name,
    email,
    phone,
    company: company || undefined,
    message,
  });

  try {
    await sendEmail(
      recipient,
      subject,
      text,
      process.env.WebName || 'Santander Custodia',
      html
    );
  } catch (error) {
    console.error('Landing contact email failed:', error);
    return next(new ErrorHandler('Unable to send your message. Please try again later.', 500));
  }

  res.status(201).json({
    success: true,
    msg: 'Message sent successfully. Our team will be in touch shortly.',
  });
});
