import logo from "../../images/logo.svg";
// import "./header.css"
import Nav from "./Nav/Nav";
export default function Header({login ,email,handleSignOut }) {
  return (
    <header className="header page__section">
      <img
        src={logo}
        alt="Logotipo Around The U.S."
        className="logo header__logo"
      />
      <Nav login={login} email={email} onSignOut ={handleSignOut} />
    </header>
  );
}