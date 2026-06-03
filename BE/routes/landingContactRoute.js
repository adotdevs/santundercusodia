const express = require('express');
const { submitLandingContact } = require('../controllers/landingContactController');
const { rateLimitPublicLead, honeypotPublicLead } = require('../middlewares/publicLeadForm');

const router = express.Router();

router.route('/landing/contact').post(
  rateLimitPublicLead,
  honeypotPublicLead,
  submitLandingContact
);

module.exports = router;
