import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useSignIn, useIsAuthenticated, useAuthUser } from 'react-auth-kit';
import { loginApi } from '../../../Api/Service';
import { isBackendLocalhost, isElectronApp } from '../../../config/appConfig';
import logo from '../../../assets/newlogo/logo.svg';
import styles from './Login.module.css';

function Login(props) {
  const [isloading, setisloading] = useState(false);
  const signIn = useSignIn();
  const isAuthenticated = useIsAuthenticated();
  const authUser = useAuthUser();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [type1, settype1] = useState('password');

  const errorsObj = { email: '', password: '' };
  const [errors, setErrors] = useState(errorsObj);

  const handleTogglePassword = () => {
    settype1(type1 === 'password' ? 'text' : 'password');
  };

  const onLogin = async (e) => {
    e.preventDefault();
    let error = false;
    const nextErrors = { ...errorsObj };

    if (email.trim() === '') {
      nextErrors.email = 'Email is required';
      error = true;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        nextErrors.email = 'Please enter a valid email address';
        error = true;
      }
    }

    if (password === '') {
      nextErrors.password = 'Password is required';
      error = true;
    }

    setErrors(nextErrors);
    if (error) {
      return;
    }

    setisloading(true);

    try {
      const data = { email, password };
      const updateHeader = await loginApi(data);
      let newData = updateHeader;

      if (updateHeader.success === true && updateHeader.link === false) {
        newData = {
          success: updateHeader.success,
          token: updateHeader.token,
          user: {
            _id: updateHeader.user._id,
            address: updateHeader.user.address,
            city: updateHeader.user.city,
            country: updateHeader.user.country,
            email: updateHeader.user.email,
            kyc: updateHeader.user.kyc,
            firstName: updateHeader.user.firstName,
            lastName: updateHeader.user.lastName,
            note: updateHeader.user.note,
            phone: updateHeader.user.phone,
            postalCode: updateHeader.user.postalCode,
            role: updateHeader.user.role,
            status: updateHeader.user.status,
            verified: updateHeader.user.verified,
            permissions: updateHeader.user.permissions || {},
            adminPermissions: updateHeader.user.adminPermissions || {},
          },
        };
      }

      const tokenValue =
        typeof updateHeader.token === 'string'
          ? updateHeader.token
          : updateHeader.token?.token || updateHeader.token;

      if (
        updateHeader.success &&
        updateHeader.link === false &&
        tokenValue &&
        signIn({
          token: tokenValue,
          expiresIn: 4317,
          tokenType: 'Bearer',
          authState: newData,
          sameSite: false,
        })
      ) {
        if (isElectronApp() || isBackendLocalhost()) {
          localStorage.setItem('jwttoken', tokenValue);
          const envType = isElectronApp() ? 'Electron' : 'localhost backend';
          console.log(`🔐 [Login] Token stored in localStorage for ${envType}:`, tokenValue.substring(0, 20) + '...');
          const stored = localStorage.getItem('jwttoken');
          if (!stored || stored !== tokenValue) {
            console.error('❌ [Login] Failed to store token in localStorage!');
          }
        }

        toast.dismiss();
        toast.success(updateHeader.msg);

        setTimeout(() => {
          if (updateHeader.user.role === 'user') {
            const redirectTo = location.state?.from || '/dashboard';
            navigate(redirectTo);
            return;
          }

          if (
            updateHeader.user.role === 'admin' ||
            updateHeader.user.role === 'subadmin' ||
            updateHeader.user.role === 'superadmin'
          ) {
            const redirectTo = location.state?.from || '/admin/dashboard';
            navigate(redirectTo);
          }
        }, 100);
      } else if (updateHeader.success === true && updateHeader.link === true) {
        toast.dismiss();
        toast.info(updateHeader.msg);
        setPassword('');
      } else {
        toast.dismiss();
        toast.error(updateHeader.msg);
      }
    } catch (error) {
      toast.dismiss();
      toast.error(error?.data?.msg || 'Something went wrong');
    } finally {
      setisloading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated() && authUser().user.role === 'user') {
      navigate('/dashboard');
      return;
    }

    if (isAuthenticated() && authUser().user.role === 'admin') {
      navigate('/admin/dashboard');
    } else if (isAuthenticated() && authUser().user.role === 'subadmin') {
      navigate('/admin/dashboard');
    } else if (isAuthenticated() && authUser().user.role === 'superadmin') {
      navigate('/admin/dashboard');
    }
  }, []);

  return (
    <div className={styles.custodiaLogin}>
      <div className={styles.authTop}>
        <Link to="/" className={styles.logoBlock}>
          <img src={logo} alt="Santander Custodia Logo" className={styles.logoImage} />
          <div className={styles.logo}>Santander Custodia</div>
        </Link>
      </div>

      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div>
            <h1>Access your custody portal</h1>
            <p className={styles.heroText}>
              Sign in to manage balances, review approvals, and oversee crypto and
              fiat custody operations from one secure environment.
            </p>
            <div className={styles.heroLinks}>
              <Link to="/" className={styles.btnSecondary}>
                Back to home
              </Link>
              <Link to="/auth/signup" className={styles.btnSecondary}>
                Open custody account
              </Link>
            </div>
          </div>

          <div className={styles.heroCard}>
            <form className={styles.loginForm} onSubmit={onLogin} noValidate>
              <div className={styles.loginFormHeader}>
                <h2>Sign in</h2>
                <p>Enter your credentials to access the portal.</p>
              </div>

              <div className={styles.signupPrompt}>
                <span>Don&apos;t have an account?</span>
                <Link to="/auth/signup" className={styles.signupLink}>
                  Get started
                </Link>
              </div>

              {props.errorMessage && (
                <div className={styles.errorText}>{props.errorMessage}</div>
              )}
              {props.successMessage && (
                <div className={styles.errorText}>{props.successMessage}</div>
              )}

              <div className={styles.formGroup}>
                <label htmlFor="login-email">Email address</label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  autoComplete="email"
                />
                {errors.email && <div className={styles.errorText}>{errors.email}</div>}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="login-password">Password</label>
                <div className={styles.passwordWrap}>
                  <input
                    id="login-password"
                    type={type1}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className={styles.togglePassword}
                    onClick={handleTogglePassword}
                    aria-label={type1 === 'password' ? 'Show password' : 'Hide password'}
                  >
                    {type1 === 'password' ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M1.606 6.08a1 1 0 0 1 1.313.526L2 7l.92-.394v-.001l.003.009l.021.045l.094.194c.086.172.219.424.4.729a13.4 13.4 0 0 0 1.67 2.237a12 12 0 0 0 .59.592C7.18 11.8 9.251 13 12 13a8.7 8.7 0 0 0 3.22-.602c1.227-.483 2.254-1.21 3.096-1.998a13 13 0 0 0 2.733-3.725l.027-.058l.005-.011a1 1 0 0 1 1.838.788L22 7l.92.394l-.003.005l-.004.008l-.011.026l-.04.087a14 14 0 0 1-.741 1.348a15.4 15.4 0 0 1-1.711 2.256l.797.797a1 1 0 0 1-1.414 1.415l-.84-.84a12 12 0 0 1-1.897 1.256l.782 1.202a1 1 0 1 1-1.676 1.091l-.986-1.514c-.679.208-1.404.355-2.176.424V16.5a1 1 0 0 1-2 0v-1.544c-.775-.07-1.5-.217-2.177-.425l-.985 1.514a1 1 0 0 1-1.676-1.09l.782-1.203c-.7-.37-1.332-.8-1.897-1.257l-.84.84a1 1 0 0 1-1.414-1.414l.797-.797a15.4 15.4 0 0 1-1.87-2.519a14 14 0 0 1-.591-1.107l-.033-.072l-.01-.021l-.002-.007l-.001-.002v-.001C1.08 7.395 1.08 7.394 2 7l-.919.395a1 1 0 0 1 .525-1.314" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M9.75 12a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 0 1-4.5 0" />
                        <path fillRule="evenodd" d="M2 12c0 1.64.425 2.191 1.275 3.296C4.972 17.5 7.818 20 12 20s7.028-2.5 8.725-4.704C21.575 14.192 22 13.639 22 12c0-1.64-.425-2.191-1.275-3.296C19.028 6.5 16.182 4 12 4S4.972 6.5 3.275 8.704C2.425 9.81 2 10.361 2 12m10-3.75a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                </div>
                {errors.password && <div className={styles.errorText}>{errors.password}</div>}
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={isloading}
              >
                {isloading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;
