import styles from "./Header.module.css"

function Header({ navigationData }) {
  return (
    <header className={styles.headerCont}>
        <h1 className="title">Title</h1>
    </header>
  )
}

export default Header;