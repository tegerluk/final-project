import React from "react";
import styles from "./Footer.module.css"
import Link from "next/link";

const date = new Date().getFullYear()

const Footer = ({navigationData}) => {
    return (
        <footer className={styles.footer}>©All Right Reserved | {date}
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
        </footer>
    )
}

export default Footer

