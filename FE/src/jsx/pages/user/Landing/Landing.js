import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { submitLandingContactApi } from '../../../../Api/Service';
import styles from './Landing.module.css';
import logo from '../../../../assets/newlogo/logo.svg';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  company: '',
  message: '',
};

const Landing = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, phone, company, message } = form;
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone || !trimmedMessage) {
      toast.error('Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await submitLandingContactApi({
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        company: company.trim(),
        message: trimmedMessage,
        _hp: '',
      });

      if (response?.success) {
        toast.success(response.msg || 'Message sent. Our team will be in touch shortly.');
        setForm(INITIAL_FORM);
      } else {
        toast.error(response?.msg || response?.message || 'Unable to send message. Please try again.');
      }
    } catch (error) {
      const errorMessage =
        error?.response?.data?.msg ||
        error?.response?.data?.message ||
        error?.message ||
        'Unable to send message. Please try again.';
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
  <div className={styles.custodiaLanding}>
    <div className={styles.topbar}>
      <div className={`${styles.container} ${styles.topbarInner}`}>
        <div>Institutional-grade crypto and fiat custody infrastructure</div>
        <div className={styles.topbarLinks}>
          <Link to="/auth/signup">Open Account</Link>
          <a href="#support">Contact Support</a>
        </div>
      </div>
    </div>

    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <div className={styles.logoBlock}>
          <img src={logo} alt="Santander Custodia Logo" className={styles.logoImage} />
          <div className={styles.logo}>Santander Custodia</div>
        </div>

        <nav className={styles.nav}>
          <a href="#products">Custody Accounts</a>
          <a href="#treasury">Treasury Services</a>
          <a href="#security">Security & Compliance</a>
          <a href="#support">Support</a>
          <Link to="/auth/login" className={styles.portalBtn}>
            Access Portal
          </Link>
        </nav>
      </div>
    </header>

    <section className={styles.hero}>
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div>
          <h1>Secure crypto and fiat custody for modern operators</h1>
          <p>
            Move assets with confidence using a platform built for protection,
            oversight, governance, and operational control.
          </p>
          <div className={styles.heroButtons}>
            <Link to="/auth/signup" className={`${styles.btnPrimary} ${styles.txtWhite}`}>
              Open Custody Account
            </Link>
            <a href="#support" className={styles.btnSecondary}>
              Contact Support
            </a>
          </div>
        </div>

        <div className={styles.heroCard}>
          <form className={styles.contactForm} onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              name="_hp"
              tabIndex={-1}
              autoComplete="off"
              className={styles.honeypot}
              aria-hidden="true"
            />
            <div className={styles.contactFormHeader}>
              <h3>Get in touch</h3>
              <p>Speak with our custody team about onboarding, treasury, or support.</p>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="contact-name">Full name *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Smith"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="contact-email">Email *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@company.com"
                  required
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="contact-phone">Phone *</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Your organization"
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="contact-message">How can we help? *</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your custody or treasury needs..."
                rows={4}
                required
              />
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send message'}
            </button>
          </form>
        </div>
      </div>
    </section>

    <section className={styles.section} id="products">
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Protect what matters</h2>
        <p className={styles.sectionSubtitle}>
          Store digital assets and fiat balances in one secure environment with
          layered permissions, monitoring tools, and transaction approvals.
        </p>

        <div className={styles.grid3}>
          <div className={styles.card}>
            <h3>Custody Accounts</h3>
            <p>
              Hold crypto and fiat assets in dedicated accounts with controlled
              access and transparent reporting.
            </p>
          </div>
          <div className={styles.card}>
            <h3>Treasury Accounts</h3>
            <p>
              Manage reserve balances, settlement funds, and operational capital
              from one unified platform.
            </p>
          </div>
          <div className={styles.card}>
            <h3>Fiat Wallets</h3>
            <p>
              Move traditional currency securely between approved counterparties
              and internal entities.
            </p>
          </div>
          <div className={styles.card}>
            <h3>Digital Asset Services</h3>
            <p>
              Support for secure storage, transfers, and operational workflows
              around digital assets.
            </p>
          </div>
          <div className={styles.card}>
            <h3>Security & Compliance</h3>
            <p>
              Identity checks, monitoring, and role-based permissions designed to
              support responsible custody operations.
            </p>
          </div>
          <div className={styles.card}>
            <h3>Liquidity Solutions</h3>
            <p>
              Tools to help clients manage funding, settlement timing, and
              available balances efficiently.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.highlight}`} id="treasury">
      <div className={`${styles.container} ${styles.twoColumn}`}>
        <div>
          <h2 className={styles.sectionTitleLeft}>Manage with clarity</h2>
          <p className={styles.sectionBodyText}>
            View balances, initiate transfers, and track activity from a single
            custody portal that helps your team move faster while maintaining
            operational oversight.
          </p>
          <Link to="/auth/login" className={`${styles.btnPrimary} ${styles.txtWhite}`}>
            Access Custody Portal
          </Link>
        </div>

        <div className={styles.featureList}>
          <div className={styles.featureItem}>
            <h4>Transaction Oversight</h4>
            <p>Review approvals, transfer activity, and account permissions from one interface.</p>
          </div>
          <div className={styles.featureItem}>
            <h4>Cross-Border Settlement</h4>
            <p>Coordinate treasury and settlement operations with reduced friction.</p>
          </div>
          <div className={styles.featureItem}>
            <h4>Operational Governance</h4>
            <p>Maintain structured controls around access, workflows, and asset movement.</p>
          </div>
        </div>
      </div>
    </section>

    <section className={styles.section} id="security">
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Built for serious operators</h2>
        <p className={styles.sectionSubtitle}>
          Whether you manage treasury, client funds, or digital settlement flows,
          Santander Custodia provides the infrastructure to organize operations,
          reduce risk, and strengthen governance.
        </p>

        <div className={styles.supportBox} id="support">
          <h2>Need help with a transaction?</h2>
          <p>
            Our support team can assist with deposits, withdrawals, onboarding,
            access permissions, and operational workflows.
          </p>
          <a href="#support" className={styles.btnPrimary}>
            Contact Support
          </a>
        </div>
      </div>
    </section>

    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          <div>
            <h4>Products</h4>
            <ul>
              <li>Custody Accounts</li>
              <li>Treasury Accounts</li>
              <li>Fiat Wallets</li>
              <li>Liquidity Solutions</li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li>Service Desk</li>
              <li>Contact Support</li>
              <li>Fiat Deposits</li>
              <li>Access Recovery</li>
            </ul>
          </div>
          <div>
            <h4>Security</h4>
            <ul>
              <li>Fraud Prevention</li>
              <li>Account Protection</li>
              <li>Identity Verification</li>
              <li>Transaction Monitoring</li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li>About Santander Custodia</li>
              <li>Operational Standards</li>
              <li>Service Quality</li>
              <li>Client Support</li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          Santander Custodia provides crypto and fiat custody services,
          operational tooling, and secure asset management support for qualified
          clients.
          <br />
          <br />
          Custody customers should always verify destination details, protect
          access credentials, and review approvals carefully before authorizing
          transfers.
        </div>
      </div>
    </footer>
  </div>
  );
};

export default Landing;
