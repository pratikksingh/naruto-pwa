
import logo from "../../assets/logo.png"
import "./header.css"

export const Header = () => {
  return (
    <header className="header">
      <img src={logo} alt="logo" className="logo"/>
    </header>
  );
};