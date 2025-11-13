import { useTranslation } from "react-i18next";
import Navigation from "./Components/Navigation/Navigation";
import Logo from "@assets/General/LogoGenetiq.svg?react";
import styles from "./Navbar.module.scss";
import NotificationHub from "./Components/NotificationsHub/NotificationsHub";
import Profile from "./Components/Profile/Profile";
import ManageData from "./Components/ManageData/ManageData";

const Navbar = () => {

	const { i18n } = useTranslation();

	const switchLanguage = (lng: string) => {
		i18n.changeLanguage(lng);
	};

	return (
		<div className={styles["navbar-container"]}>
			<div className={styles["logo-wrapper"]}>
				<Logo />
			</div>
			<Navigation />
			<div style={{ marginTop: "1rem" }}>
				<button style={{ color: "white" }} onClick={() => switchLanguage("en")}>
					English
				</button>
				<button style={{ color: "white" }} onClick={() => switchLanguage("fr")}>
					Français
				</button>
			</div>
			<div className={styles["actions-container"]}>
				<ManageData />
				<NotificationHub IsBadge={true} />
				<Profile />
			</div>
		</div>
	);
};

export default Navbar;
