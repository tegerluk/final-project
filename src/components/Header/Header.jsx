import styles from "./Header.module.css"
import Link from "next/link";

function Header({ navigationData }) {
  return (
    <header className={styles.headerCont}>
        <h1 className="title">Indie Land</h1>
        <nav className={styles.navCont}>
            <ul className={styles.navList}>
                {navigationData.map((navObj, index, array) => {
                    return (
                    <li key={navObj.title + index}>
                        <Link href={navObj.path} className={styles.navItem}>
                        {navObj.title}
                        </Link>
                    </li>
                    );
                })}
            </ul>
        </nav>
    </header>
  )
}

export default Header;