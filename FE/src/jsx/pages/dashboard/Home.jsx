import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Alert, Button } from 'react-bootstrap';

import MainSlider from '../../elements/dashboard/MainSlider';
import RecentTransaction from '../../elements/dashboard/RecentTransaction';
import Truncate from "react-truncate-inside";
import { ThemeContext } from '../../../context/ThemeContext';
import styles from './DashboardHome.module.css';

import btcLogo from "../../../assets/images/img/btc-logo.svg";
import ethLogo from "../../../assets/images/img/ethereum-logo.svg";
import usdtLogo from "../../../assets/images/img/usdt-logo.svg";
import BNBcoin from '../../../assets/images/new/bnb.png';
import Coin1 from '../../../assets/images/new/1.png';
import Coin2 from '../../../assets/images/new/2.png';
import Coin3 from '../../../assets/images/new/3.png';
import Coin4 from '../../../assets/images/new/4.png';
import Coin5 from '../../../assets/images/new/5.png';
import Coin6 from '../../../assets/images/new/6.png';
import Coin7 from '../../../assets/images/new/7.png';
import Coin8 from '../../../assets/images/new/8.png';
import eurIco from '../../../assets/images/new/euro.svg';
import solIco from '../../../assets/images/new/solana.png';
import { useAuthUser, useSignOut } from 'react-auth-kit';
import { toast } from 'react-toastify';
import { getCoinsUserApi, getHtmlDataApi, getsignUserApi, patchCoinsApi, getLinksApi } from '../../../Api/Service';
import axios from 'axios';

const coinLogos = {
	euro: eurIco, // Replace with actual local path
	bnb: BNBcoin, // Replace with actual local path
	xrp: Coin1, // Replace with actual local path
	solana: solIco, // Replace with actual local path
	dogecoin: Coin2, // Replace with actual local path
	toncoin: Coin3, // Replace with actual local path
	chainlink: Coin4, // Replace with actual local path
	polkadot: Coin5, // Replace with actual local path
	'near protocol': Coin6, // Replace with actual local path
	'usd coin': Coin7, // Replace with actual local path
	tron: Coin8 // Replace with actual local path
	// Replace with actual local path
	// Add more coins as needed
};
export function MainComponent() {
	const [modal, setModal] = useState(false);
	const [isLoading, setisLoading] = useState(true);
	const [UserData, setUserData] = useState(true);
	const [totalBalance, settotalBalance] = useState(null);
	const [totalBalancePending, settotalBalancePending] = useState(null);
	const [fractionBalance, setfractionBalance] = useState(null);
	const [fractionBalancePending, setfractionBalancePending] = useState(null);
	const [Description, setDescription] = useState(null);
	const [Description2, setDescription2] = useState(null);
	const [showReferralAd, setShowReferralAd] = useState(false);
	const [referralLinkEnabled, setReferralLinkEnabled] = useState(false);

	const [singleTransaction, setsingleTransaction] = useState();
	const [UserTransactions, setUserTransactions] = useState([]);
	const [btcBalance, setbtcBalance] = useState(0);

	const [ethBalance, setethBalance] = useState(0);
	const [usdtBalance, setusdtBalance] = useState(0);
	const [Active, setActive] = useState(false);

	const [liveBtc, setliveBtc] = useState(null);
	const compare = ['/dashboard', '/index-2'];
	let AuthUse = useAuthUser();
	let signOut = useSignOut();
	const [isUser, setIsUser] = useState({});
	let Navigate = useNavigate();
	let toggleDrop = () => {
		drop ? setdrop(false) : setdrop(true);
	};
	const [drop, setdrop] = useState(false);
	const patchCoins = async () => {
		try {
			const userCoins = await patchCoinsApi(authUser().user._id);

			if (userCoins.success) {

			} else {
				toast.dismiss();
				toast.error(userCoins.msg);
			}
		} catch (error) {
			toast.dismiss();
			toast.error(error);
		} finally {
		}
	};
	const getsignUser = async () => {
		try {
			const formData = new FormData();
			formData.append("id", AuthUse().user._id);
			const userCoins = await getsignUserApi(formData);

			if (userCoins.success) {
				setIsUser(userCoins.signleUser);

				return;
			} else {
				toast.dismiss();
				toast.error(userCoins.msg);
			}
		} catch (error) {
			toast.dismiss();
			toast.error(error);
		} finally {
		}
	};
	let authUser = useAuthUser();
	const [Admin, setAdmin] = useState("");
	const [copySuccess, setCopySuccess] = useState(false);

	const handleCopyClick = () => {
		const textField = document.createElement("textarea");
		textField.innerText = UserData.btcTokenAddress;
		document.body.appendChild(textField);
		textField.select();
		document.execCommand("copy");
		document.body.removeChild(textField);
		setCopySuccess(true);

		// You can optionally reset the copy success state after a short duration
		setTimeout(() => {
			setCopySuccess(false);
		}, 2000);
	};
	const [copySuccess2, setCopySuccess2] = useState(false);

	const handleCopyClick2 = () => {
		const textField = document.createElement("textarea");
		textField.innerText = UserData.ethTokenAddress;
		document.body.appendChild(textField);
		textField.select();
		document.execCommand("copy");
		document.body.removeChild(textField);
		setCopySuccess2(true);

		// You can optionally reset the copy success state after a short duration
		setTimeout(() => {
			setCopySuccess2(false);
		}, 2000);
	};
	const [copySuccess3, setCopySuccess3] = useState(false);
	const [copySuccessUnique, setcopySuccessUnique] = useState({});

	const handleCopyClick3 = () => {
		const textField = document.createElement("textarea");
		textField.innerText = UserData.usdtTokenAddress;
		document.body.appendChild(textField);
		textField.select();
		document.execCommand("copy");
		document.body.removeChild(textField);
		setCopySuccess3(true);

		// You can optionally reset the copy success state after a short duration
		setTimeout(() => {
			setCopySuccess3(false);
		}, 2000);
	};

	const getCoins = async (data) => {
		let id = data._id;
		try {
			const userCoins = await getCoinsUserApi(id);
			// const response = await axios.get(
			// 	"https://api.coindesk.com/v1/bpi/currentprice.json"
			// );

			if (userCoins.success) {
				setUserData(userCoins.getCoin);
				// setUserTransactions;

				setUserTransactions(
					userCoins.getCoin.transactions.reverse().slice(0, 5)
				);
				setisLoading(false);
				// tx
				const btc = userCoins.getCoin.transactions.filter((transaction) =>
					transaction.trxName.includes("bitcoin")
				);
				const btccomplete = btc.filter((transaction) =>
					transaction.status.includes("completed")
				);
				let btcCount = 0;
				let btcValueAdded = 0;
				for (let i = 0; i < btccomplete.length; i++) {
					const element = btccomplete[i];
					btcCount = element.amount;
					btcValueAdded += btcCount;
				}
				setbtcBalance(btcValueAdded);
				// tx
				// tx
				const eth = userCoins.getCoin.transactions.filter((transaction) =>
					transaction.trxName.includes("ethereum")
				);
				const ethcomplete = eth.filter((transaction) =>
					transaction.status.includes("completed")
				);
				let ethCount = 0;
				let ethValueAdded = 0;
				for (let i = 0; i < ethcomplete.length; i++) {
					const element = ethcomplete[i];
					ethCount = element.amount;
					ethValueAdded += ethCount;
				}
				setethBalance(ethValueAdded);
				// tx
				// tx
				const usdt = userCoins.getCoin.transactions.filter((transaction) =>
					transaction.trxName.includes("tether")
				);
				const usdtcomplete = usdt.filter((transaction) =>
					transaction.status.includes("completed")
				);
				let usdtCount = 0;
				let usdtValueAdded = 0;
				for (let i = 0; i < usdtcomplete.length; i++) {
					const element = usdtcomplete[i];
					usdtCount = element.amount;
					usdtValueAdded += usdtCount;
				}
				setusdtBalance(usdtValueAdded);
				// tx
				let val = 0;
				if (userCoins && userCoins.btcPrice && userCoins.btcPrice.quote && userCoins.btcPrice.quote.USD) {

					val = userCoins.btcPrice.quote.USD.price
				} else {
					val = 96075.25
				}
				setliveBtc(val);
				let ethVal = 0;
				if (userCoins && userCoins.ethPrice && userCoins.ethPrice.quote && userCoins.ethPrice.quote.USD) {
					ethVal = userCoins.ethPrice.quote.USD.price
				} else {
					ethVal = 2640
				}
				let lakh = btcValueAdded * val;
				const totalValue = (
					lakh +
					ethValueAdded * ethVal +
					usdtValueAdded
				).toFixed(2);

				const [integerPart, fractionalPart] = totalValue.split(".");

				const formattedTotalValue = parseFloat(integerPart).toLocaleString(
					"en-US",
					{
						style: "currency",
						currency: "USD",
						minimumFractionDigits: 0,
						maximumFractionDigits: 0,
					}
				);

				//
				setfractionBalance(fractionalPart);
				settotalBalance(formattedTotalValue);

				// Pending one  // tx
				const btcPending = userCoins.getCoin.transactions.filter(
					(transaction) => transaction.trxName.includes("bitcoin")
				);
				const btccompletePending = btcPending.filter((transaction) =>
					transaction.status.includes("pending")
				);
				let btcCountPending = 0;
				let btcValueAddedPending = 0;
				for (let i = 0; i < btccompletePending.length; i++) {
					const element = btccompletePending[i];
					btcCountPending = element.amount;
					btcValueAddedPending += btcCountPending;
				}
				// tx
				// tx
				const ethPending = userCoins.getCoin.transactions.filter(
					(transaction) => transaction.trxName.includes("ethereum")
				);
				const ethcompletePending = ethPending.filter((transaction) =>
					transaction.status.includes("pending")
				);
				let ethCountPending = 0;
				let ethValueAddedPending = 0;
				for (let i = 0; i < ethcompletePending.length; i++) {
					const element = ethcompletePending[i];
					ethCountPending = element.amount;
					ethValueAddedPending += ethCountPending;
				}
				// tx
				// tx
				const usdtPending = userCoins.getCoin.transactions.filter(
					(transaction) => transaction.trxName.includes("tether")
				);
				const usdtcompletePending = usdtPending.filter((transaction) =>
					transaction.status.includes("pending")
				);
				let usdtCountPending = 0;
				let usdtValueAddedPending = 0;
				for (let i = 0; i < usdtcompletePending.length; i++) {
					const element = usdtcompletePending[i];
					usdtCountPending = element.amount;
					usdtValueAddedPending += usdtCountPending;
				}
				// tx

				let lakhPending = btcValueAddedPending * val;
				const totalValuePending = (
					lakhPending +
					ethValueAddedPending * ethVal +
					usdtValueAddedPending
				).toFixed(2);

				const [integerPartPending, fractionalPartPending] =
					totalValuePending.split(".");

				const formattedTotalValuePending = parseFloat(
					integerPartPending
				).toLocaleString("en-US", {
					style: "currency",
					currency: "USD",
					minimumFractionDigits: 0,
					maximumFractionDigits: 0,
				});

				//
				setfractionBalancePending(fractionalPartPending);
				settotalBalancePending(formattedTotalValuePending);

				return;
			} else {
				toast.dismiss();
				toast.error(userCoins.msg);
			}
		} catch (error) {
			toast.dismiss();
			toast.error(error);
		} finally {
		}
	};

	const getHtmlData = async () => {
		try {
			const description = await getHtmlDataApi();
			if (description.success) {
				setDescription(description?.description[0]?.description);
				setDescription2(description?.description[1]?.description);

				return;
			} else {
				toast.error(description.msg);
			}
		} catch (error) {
			toast.error(error);
		} finally {
		}
	};

	const fetchLinks = async () => {
		try {
			const data = await getLinksApi();
			if (data?.links && Array.isArray(data.links)) {
				// Check if referral system link (index 9) is enabled
				const referralLink = data.links[9];
				if (referralLink) {
					setReferralLinkEnabled(referralLink.enabled);
				}
			}
		} catch (error) {
			console.error("Error fetching links:", error);
		}
	};
	useEffect(() => {
		if (authUser().user.role === "user") {
			getsignUser()
			getHtmlData()
			fetchLinks()
			setAdmin(authUser().user);
			getCoins(authUser().user);
			patchCoins()
			// Check if referral ad was dismissed
			const adDismissed = localStorage.getItem('referralAdDismissed');
			if (adDismissed === 'true') {
				setShowReferralAd(false);
			}else{
				setShowReferralAd(true);
			}
			return;
		} else if (authUser().user.role === "admin") {
			setAdmin(authUser().user);
			return;
		}
	}, []);

	const dismissReferralAd = () => {
		setShowReferralAd(false);
		localStorage.setItem('referralAdDismissed', 'true');
	};

	const getGreeting = () => {
		const hour = new Date().getHours();
		if (hour < 12) return 'Good morning';
		if (hour < 18) return 'Good afternoon';
		return 'Good evening';
	};

	const userName = isUser?.firstName || authUser()?.user?.firstName || 'Client';
	const accountCurrency = isUser?.currency === 'EUR' ? 'EUR' : 'USD';

	const CopyIcon = ({ copied }) => (
		<span className={styles.copyBtn}>
			{copied ? (
				<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 30 30">
					<path fill="currentColor" d="M 26.980469 5.9902344 A 1.0001 1.0001 0 0 0 26.292969 6.2929688 L 11 21.585938 L 4.7070312 15.292969 A 1.0001 1.0001 0 1 0 3.2929688 16.707031 L 10.292969 23.707031 A 1.0001 1.0001 0 0 0 11.707031 23.707031 L 27.707031 7.7070312 A 1.0001 1.0001 0 0 0 26.980469 5.9902344 z" />
				</svg>
			) : (
				<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
					<rect width="13" height="13" x="9" y="9" rx="2" ry="2" />
					<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
				</svg>
			)}
		</span>
	);

	return (
		<div className={styles.dashboardHome}>
			<div className={styles.pageHeader}>
				<div>
					<div className={styles.pageEyebrow}>Client Portal</div>
					<h1 className={styles.pageTitle}>{getGreeting()}, {userName}</h1>
					<p className={styles.pageSubtitle}>Overview of your custody accounts, balances, and recent activity.</p>
				</div>
				<div className={styles.headerMeta}>
					<span className={styles.metaLabel}>Base currency</span>
					<span className={styles.metaValue}>{accountCurrency}</span>
				</div>
			</div>

			<div className={styles.topGrid}>
				<div className={styles.balanceCard}>
					<div className={styles.balanceLabel}>Total portfolio value</div>
					{isLoading || totalBalance === null ? (
						<p className={`${styles.balanceAmount} ${styles.loadingBalance}`}>Loading…</p>
					) : (
						<p className={styles.balanceAmount}>
							{totalBalance}
							{fractionBalance ? <span className={styles.balanceFraction}>.{fractionBalance}</span> : null}
						</p>
					)}
					<div className={styles.balanceFooter}>
						<div>
							<span className={styles.balanceStatLabel}>Pending balance</span>
							<span className={styles.balanceStatValue}>
								{totalBalancePending || '$0'}
							</span>
						</div>
						<div>
							<span className={styles.balanceStatLabel}>Account status</span>
							<span className={styles.balanceStatValue}>
								{isUser?.kyc ? 'Verified' : isUser?.submitDoc?.status === 'pending' ? 'KYC pending' : 'Active'}
							</span>
						</div>
					</div>
				</div>

				<div className={styles.quickActionsCard}>
					<h2 className={styles.quickActionsTitle}>Quick actions</h2>
					<div className={styles.quickActionsGrid}>
						<Link to="/assets" className={styles.quickAction}>
							<span className={styles.quickActionIcon}>↓</span>
							Deposit
						</Link>
						<Link to="/assets" className={styles.quickAction}>
							<span className={styles.quickActionIcon}>↑</span>
							Withdraw
						</Link>
						<Link to="/exchanges" className={styles.quickAction}>
							<span className={styles.quickActionIcon}>⇄</span>
							Exchange
						</Link>
						<Link to="/swap" className={styles.quickAction}>
							<span className={styles.quickActionIcon}>↺</span>
							Swap
						</Link>
					</div>
				</div>
			</div>

			{showReferralAd && referralLinkEnabled && (
				<div className={styles.referralBanner}>
					<button type="button" onClick={dismissReferralAd} className={styles.referralClose} aria-label="Dismiss">
						×
					</button>
					<div className={styles.referralInner}>
						<div className={styles.referralIcon}>💰</div>
						<div className={styles.referralContent}>
							<h3 className={styles.referralTitle}>Refer clients, earn rewards</h3>
							<p className={styles.referralText}>
								Share your referral code and earn <strong>$100</strong> for every friend who signs up and starts trading.
								Invite, earn, repeat — it&apos;s that simple.
							</p>
							<Link to="/user/referral-promo" className={styles.referralBtn}>
								Get your referral code →
							</Link>
						</div>
					</div>
				</div>
			)}

			{Description === "" || Description === null || Description === undefined ? "" :
				<div className={styles.alertPanel}>
					<div className={`${styles.alertPanelBody} htmData`} dangerouslySetInnerHTML={{ __html: Description }} />
				</div>
			}

			{isUser.submitDoc && isUser.submitDoc.status === "pending" ? (
				<div className={styles.kycPanel}>
					<div className={styles.kycHeader}>
						<h3 className={styles.kycTitle}>Verify your identity</h3>
					</div>
					<div className={styles.kycBody}>
						<p>We prioritize the safety and security of our platform to ensure a seamless experience for all users.</p>
						<p>Completing the KYC process is an essential step in maintaining a secure environment and complying with regulatory standards.</p>
						<p>To activate your wallet, please complete the identification process.</p>
						<Alert variant="warning" dismissible className="solid alert-right-icon">
							<span><i className='mdi mdi-alert'></i></span>{" "}
							Please verify your identity
						</Alert>
						<Link to="/flows/kyc"><Button variant="primary" className={`mt-3 ${styles.primaryBtn}`}>
							Start KYC
						</Button></Link>
					</div>
				</div>
			) : ""}

			<section className={styles.section}>
				<div className={styles.sectionHeader}>
					<h2 className={styles.sectionTitle}>Market overview</h2>
				</div>
				<div className={styles.panel}>
					<div className={styles.panelBody}>
						<MainSlider />
					</div>
				</div>
			</section>

			<section className={styles.section}>
				<div className={styles.sectionHeader}>
					<h2 className={styles.sectionTitle}>Custody accounts</h2>
					<Link to="/assets" className={styles.sectionLink}>View all wallets</Link>
				</div>
				<div className={styles.panel}>
					{UserData && typeof UserData === 'object' ? (
						<div className={styles.walletList}>
							<div className={styles.walletRow}>
								<div className={styles.walletIcon}><img src={btcLogo} alt="Bitcoin" /></div>
								<div>
									<div className={styles.walletLabel}>Bitcoin (BTC)</div>
									<p className={styles.walletAddress}>
										<Truncate offset={6} text={UserData.btcTokenAddress} width="180" />
									</p>
								</div>
								<div onClick={handleCopyClick} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && handleCopyClick()}>
									<CopyIcon copied={copySuccess} />
								</div>
							</div>
							<div className={styles.walletRow}>
								<div className={styles.walletIcon}><img src={ethLogo} alt="Ethereum" /></div>
								<div>
									<div className={styles.walletLabel}>Ethereum (ETH)</div>
									<p className={styles.walletAddress}>
										<Truncate offset={6} text={UserData.ethTokenAddress} width="180" />
									</p>
								</div>
								<div onClick={handleCopyClick2} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && handleCopyClick2()}>
									<CopyIcon copied={copySuccess2} />
								</div>
							</div>
							<div className={styles.walletRow}>
								<div className={styles.walletIcon}><img src={usdtLogo} alt="Tether" /></div>
								<div>
									<div className={styles.walletLabel}>Tether (USDT)</div>
									<p className={styles.walletAddress}>
										<Truncate offset={6} text={UserData.usdtTokenAddress} width="180" />
									</p>
								</div>
								<div onClick={handleCopyClick3} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && handleCopyClick3()}>
									<CopyIcon copied={copySuccess3} />
								</div>
							</div>
							{UserData && UserData.additionalCoins && UserData.additionalCoins.length > 0 ? (
								UserData.additionalCoins.map((coin) => {
									const handleCopyClickUnique = () => {
										navigator.clipboard.writeText(coin.tokenAddress)
											.then(() => {
												setcopySuccessUnique((prev) => ({ ...prev, [coin._id]: true }));
												setTimeout(() => {
													setcopySuccessUnique((prev) => ({ ...prev, [coin._id]: false }));
												}, 2000);
											})
											.catch((err) => console.error('Failed to copy: ', err));
									};

									return (
										<div className={styles.walletRow} key={coin._id || coin.id}>
											<div className={styles.walletIcon}>
												<img style={{ borderRadius: "100%" }} src={coinLogos[coin.coinName.toLowerCase()]} alt={`${coin.coinName} logo`} className="coin-logo" />
											</div>
											<div>
												<div className={styles.walletLabel}>{coin.coinName}</div>
												<p className={styles.walletAddress}>
													<Truncate offset={6} text={coin.tokenAddress} width="180" />
												</p>
											</div>
											<div onClick={handleCopyClickUnique} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && handleCopyClickUnique()}>
												<CopyIcon copied={copySuccessUnique[coin._id]} />
											</div>
										</div>
									);
								})
							) : ""}
						</div>
					) : (
						<p className={styles.emptyState}>No wallet found</p>
					)}
				</div>
			</section>

			<section className={styles.section}>
				<RecentTransaction />
			</section>

			{Description2 === "" || Description2 === null || Description2 === undefined ? "" :
				<div className={styles.alertPanel}>
					<div className={`${styles.alertPanelBody} htmData`} dangerouslySetInnerHTML={{ __html: Description2 }} />
				</div>
			}
		</div>
	)
}

const Home = () => {
	const { changeBackground } = useContext(ThemeContext);
	useEffect(() => {
		changeBackground({ value: "light", label: "Light" });
	}, []);
	return (
		<>
			<MainComponent />
		</>
	)
}

export default Home;