import React, { useState, useEffect } from 'react';
import { useIsAuthenticated, useAuthUser } from 'react-auth-kit';
import { registerApi, verifyReferralCodeApi } from '../../../Api/Service';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import logo from '../../../assets/newlogo/logo.svg';
import styles from './Signup.module.css';

const PasswordToggle = ({ visible, onToggle, label }) => (
  <button
    type="button"
    className={styles.togglePassword}
    onClick={onToggle}
    aria-label={label}
  >
    {visible ? (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M9.75 12a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 0 1-4.5 0" />
        <path fillRule="evenodd" d="M2 12c0 1.64.425 2.191 1.275 3.296C4.972 17.5 7.818 20 12 20s7.028-2.5 8.725-4.704C21.575 14.192 22 13.639 22 12c0-1.64-.425-2.191-1.275-3.296C19.028 6.5 16.182 4 12 4S4.972 6.5 3.275 8.704C2.425 9.81 2 10.361 2 12m10-3.75a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5" clipRule="evenodd" />
      </svg>
    ) : (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M1.606 6.08a1 1 0 0 1 1.313.526L2 7l.92-.394v-.001l.003.009l.021.045l.094.194c.086.172.219.424.4.729a13.4 13.4 0 0 0 1.67 2.237a12 12 0 0 0 .59.592C7.18 11.8 9.251 13 12 13a8.7 8.7 0 0 0 3.22-.602c1.227-.483 2.254-1.21 3.096-1.998a13 13 0 0 0 2.733-3.725l.027-.058l.005-.011a1 1 0 0 1 1.838.788L22 7l.92.394l-.003.005l-.004.008l-.011.026l-.04.087a14 14 0 0 1-.741 1.348a15.4 15.4 0 0 1-1.711 2.256l.797.797a1 1 0 0 1-1.414 1.415l-.84-.84a12 12 0 0 1-1.897 1.256l.782 1.202a1 1 0 1 1-1.676 1.091l-.986-1.514c-.679.208-1.404.355-2.176.424V16.5a1 1 0 0 1-2 0v-1.544c-.775-.07-1.5-.217-2.177-.425l-.985 1.514a1 1 0 0 1-1.676-1.09l.782-1.203c-.7-.37-1.332-.8-1.897-1.257l-.84.84a1 1 0 0 1-1.414-1.414l.797-.797a15.4 15.4 0 0 1-1.87-2.519a14 14 0 0 1-.591-1.107l-.033-.072l-.01-.021l-.002-.007l-.001-.002v-.001C1.08 7.395 1.08 7.394 2 7l-.919.395a1 1 0 0 1 .525-1.314" clipRule="evenodd" />
      </svg>
    )}
  </button>
);

function Register(props) {
  const [isloading, setisloading] = useState(false);
  const [type2, settype2] = useState('password');
  const [type1, settype1] = useState('password');
  const isAuthenticated = useIsAuthenticated();
  const authUser = useAuthUser();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const errorsObj = {};
  const [errors, setErrors] = useState(errorsObj);

  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
    cpassword: '',
    referralCode: '',
  });

  const [referrerInfo, setReferrerInfo] = useState(null);
  const [verifyingCode, setVerifyingCode] = useState(false);
  const [referralCodeError, setReferralCodeError] = useState('');

  const handleInput = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const onSignUp = async (e) => {
    e.preventDefault();
    let error = false;
    const errorObj = { ...errorsObj };

    if (!userData.firstName.trim()) {
      errorObj.firstName = 'First name is required';
      error = true;
      Swal.fire({ icon: 'error', title: 'Oops', text: errorObj.firstName });
    }
    if (!userData.lastName.trim()) {
      errorObj.lastName = 'Last name is required';
      error = true;
      Swal.fire({ icon: 'error', title: 'Oops', text: errorObj.lastName });
    }
    if (!userData.phone.trim()) {
      errorObj.phone = 'Phone is required';
      error = true;
      Swal.fire({ icon: 'error', title: 'Oops', text: errorObj.phone });
    }
    if (!userData.country.trim()) {
      errorObj.country = 'Country is required';
      error = true;
      Swal.fire({ icon: 'error', title: 'Oops', text: errorObj.country });
    }
    if (!userData.postalCode.trim()) {
      errorObj.postalCode = 'Postal code is required';
      error = true;
      Swal.fire({ icon: 'error', title: 'Oops', text: errorObj.postalCode });
    }
    if (!userData.city.trim()) {
      errorObj.city = 'City is required';
      error = true;
      Swal.fire({ icon: 'error', title: 'Oops', text: errorObj.city });
    }
    if (!userData.address.trim()) {
      errorObj.address = 'Address is required';
      error = true;
      Swal.fire({ icon: 'error', title: 'Oops', text: errorObj.address });
    }
    if (!userData.email.trim()) {
      errorObj.email = 'Email is required';
      error = true;
      Swal.fire({ icon: 'error', title: 'Oops', text: errorObj.email });
    }
    if (userData.password === '') {
      errorObj.password = 'Password is required';
      error = true;
      Swal.fire({ icon: 'error', title: 'Oops', text: errorObj.password });
    } else if (userData.password.length < 8) {
      errorObj.password = 'Password must be at least 8 characters long';
      error = true;
      Swal.fire({ icon: 'error', title: 'Oops', text: errorObj.password });
    }
    if (userData.password !== userData.cpassword) {
      errorObj.cpassword = "Password and confirm password don't match";
      error = true;
      Swal.fire({ icon: 'error', title: 'Oops', text: errorObj.cpassword });
    }

    if (userData.referralCode && userData.referralCode.trim()) {
      if (referralCodeError || !referrerInfo) {
        Swal.fire({
          icon: 'error',
          title: 'Invalid Referral Code',
          text: 'Please remove the referral code or enter a valid one to continue registration.',
        });
        error = true;
      }
    }

    setErrors(errorObj);
    if (error) return;

    setisloading(true);

    try {
      const data = {
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        password: userData.password,
        phone: userData.phone,
        address: userData.address,
        city: userData.city,
        country: userData.country,
        postalCode: userData.postalCode,
      };

      if (userData.referralCode && userData.referralCode.trim() && referrerInfo) {
        data.referralCode = userData.referralCode.trim().toUpperCase();
      }

      const updateHeader = await registerApi(data);

      if (updateHeader.success) {
        toast.dismiss();
        toast.info(updateHeader.msg);
        navigate('/auth/login');
      } else {
        toast.dismiss();
        toast.error(updateHeader.msg);
      }
    } catch (err) {
      toast.dismiss();
      toast.error(err?.data?.msg || err?.message || 'Something went wrong');
    } finally {
      setisloading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated() && authUser().user.role === 'user') {
      navigate('/dashboard');
    } else if (isAuthenticated() && authUser().user.role === 'admin') {
      navigate('/admin/dashboard');
    }
  }, []);

  const verifyReferralCode = async (code, isFromURL = false) => {
    if (!code || code.trim().length === 0) {
      setReferrerInfo(null);
      setReferralCodeError('');
      return;
    }

    if (code.trim().length < 8) {
      setReferrerInfo(null);
      setReferralCodeError('Referral code must be at least 8 characters');
      return;
    }

    try {
      setVerifyingCode(true);
      setReferralCodeError('');
      const response = await verifyReferralCodeApi(code.toUpperCase());

      if (response.success && response.valid) {
        setReferrerInfo(response.referrer);
        setReferralCodeError('');
      } else {
        setReferrerInfo(null);
        setReferralCodeError('Invalid referral code. Please check and try again.');
      }
    } catch (err) {
      setReferrerInfo(null);
      setReferralCodeError('Invalid referral code. Please check and try again.');
      console.error('Referral code verification error:', err);
    } finally {
      setVerifyingCode(false);
      if (isFromURL) {
        // auto-verify from URL complete
      }
    }
  };

  useEffect(() => {
    const refCode = searchParams.get('ref');
    if (refCode) {
      setUserData((prev) => ({ ...prev, referralCode: refCode.toUpperCase() }));
      verifyReferralCode(refCode.toUpperCase(), true);
    }
  }, [searchParams]);

  const referralHelperClass = referralCodeError
    ? styles.helperError
    : referrerInfo
      ? styles.helperSuccess
      : styles.helperText;

  const referralHelperText = referralCodeError
    ? `${referralCodeError} Remove it or correct it to continue.`
    : referrerInfo
      ? `Referred by: ${referrerInfo.name}`
      : "Optional: enter a referral code if you have one.";

  return (
    <div className={styles.custodiaSignup}>
      <div className={styles.authTop}>
        <Link to="/" className={styles.logoBlock}>
          <img src={logo} alt="Santander Custodia Logo" className={styles.logoImage} />
          <div className={styles.logo}>Santander Custodia</div>
        </Link>
      </div>

      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroIntro}>
            <h1>Open your custody account</h1>
            <p className={styles.heroText}>
              Create an account to access secure crypto and fiat custody, treasury
              tools, and operational controls built for qualified clients.
            </p>
            <div className={styles.heroLinks}>
              <Link to="/" className={styles.btnSecondary}>
                Back to home
              </Link>
              <Link to="/auth/login" className={styles.btnSecondary}>
                Sign in instead
              </Link>
            </div>
          </div>

          <div className={styles.heroCard}>
            <form className={styles.signupForm} onSubmit={onSignUp} noValidate>
              <div className={styles.signupFormHeader}>
                <h2>Create account</h2>
                <p>Complete the form below to get started.</p>
              </div>

              <div className={styles.authPrompt}>
                <span>Already have an account?</span>
                <Link to="/auth/login" className={styles.authLink}>
                  Sign in
                </Link>
              </div>

              {props.errorMessage && (
                <div className={styles.errorText}>{props.errorMessage}</div>
              )}
              {props.successMessage && (
                <div className={styles.helperSuccess}>{props.successMessage}</div>
              )}

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="signup-firstName">First name</label>
                  <input
                    id="signup-firstName"
                    name="firstName"
                    value={userData.firstName}
                    onChange={handleInput}
                    placeholder="Jane"
                    autoComplete="given-name"
                  />
                  {errors.firstName && <div className={styles.errorText}>{errors.firstName}</div>}
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="signup-lastName">Last name</label>
                  <input
                    id="signup-lastName"
                    name="lastName"
                    value={userData.lastName}
                    onChange={handleInput}
                    placeholder="Smith"
                    autoComplete="family-name"
                  />
                  {errors.lastName && <div className={styles.errorText}>{errors.lastName}</div>}
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="signup-email">Email address</label>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  value={userData.email}
                  onChange={handleInput}
                  placeholder="you@company.com"
                  autoComplete="email"
                />
                {errors.email && <div className={styles.errorText}>{errors.email}</div>}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="signup-phone">Phone number</label>
                <input
                  id="signup-phone"
                  name="phone"
                  type="tel"
                  value={userData.phone}
                  onChange={handleInput}
                  placeholder="+1 (555) 000-0000"
                  autoComplete="tel"
                  onKeyDown={(e) =>
                    ['e', 'E', '+', '-', '*'].includes(e.key) && e.preventDefault()
                  }
                />
                {errors.phone && <div className={styles.errorText}>{errors.phone}</div>}
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="signup-password">Password</label>
                  <div className={styles.passwordWrap}>
                    <input
                      id="signup-password"
                      name="password"
                      type={type1}
                      value={userData.password}
                      onChange={handleInput}
                      placeholder="At least 8 characters"
                      autoComplete="new-password"
                    />
                    <PasswordToggle
                      visible={type1 !== 'password'}
                      onToggle={() => settype1(type1 === 'password' ? 'text' : 'password')}
                      label={type1 === 'password' ? 'Show password' : 'Hide password'}
                    />
                  </div>
                  {errors.password && <div className={styles.errorText}>{errors.password}</div>}
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="signup-cpassword">Confirm password</label>
                  <div className={styles.passwordWrap}>
                    <input
                      id="signup-cpassword"
                      name="cpassword"
                      type={type2}
                      value={userData.cpassword}
                      onChange={handleInput}
                      placeholder="Repeat password"
                      autoComplete="new-password"
                    />
                    <PasswordToggle
                      visible={type2 !== 'password'}
                      onToggle={() => settype2(type2 === 'password' ? 'text' : 'password')}
                      label={type2 === 'password' ? 'Show password' : 'Hide password'}
                    />
                  </div>
                  {errors.cpassword && <div className={styles.errorText}>{errors.cpassword}</div>}
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="signup-country">Country</label>
                  <input
                    id="signup-country"
                    name="country"
                    value={userData.country}
                    onChange={handleInput}
                    placeholder="Country"
                    autoComplete="country-name"
                  />
                  {errors.country && <div className={styles.errorText}>{errors.country}</div>}
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="signup-postalCode">Postal code</label>
                  <input
                    id="signup-postalCode"
                    name="postalCode"
                    value={userData.postalCode}
                    onChange={handleInput}
                    placeholder="Postal code"
                    autoComplete="postal-code"
                  />
                  {errors.postalCode && <div className={styles.errorText}>{errors.postalCode}</div>}
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="signup-city">City</label>
                  <input
                    id="signup-city"
                    name="city"
                    value={userData.city}
                    onChange={handleInput}
                    placeholder="City"
                    autoComplete="address-level2"
                  />
                  {errors.city && <div className={styles.errorText}>{errors.city}</div>}
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="signup-address">Address</label>
                  <input
                    id="signup-address"
                    name="address"
                    value={userData.address}
                    onChange={handleInput}
                    placeholder="Street address"
                    autoComplete="street-address"
                  />
                  {errors.address && <div className={styles.errorText}>{errors.address}</div>}
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="signup-referralCode">Referral code (optional)</label>
                <div className={styles.referralWrap}>
                  <input
                    id="signup-referralCode"
                    name="referralCode"
                    value={userData.referralCode}
                    onChange={(e) => {
                      const code = e.target.value.toUpperCase();
                      setUserData({ ...userData, referralCode: code });

                      if (code.length === 0) {
                        setReferrerInfo(null);
                        setReferralCodeError('');
                      } else if (code.length >= 8) {
                        verifyReferralCode(code, false);
                      } else {
                        setReferrerInfo(null);
                        setReferralCodeError('');
                      }
                    }}
                    placeholder="Enter referral code if you have one"
                  />
                  {referrerInfo && !verifyingCode && (
                    <span className={styles.referralValid}>Valid</span>
                  )}
                </div>
                <div className={referralHelperClass}>{referralHelperText}</div>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={isloading}>
                {isloading ? 'Creating account...' : 'Create account'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Register;
