import logo from "../../img/logo.png";
import fbIcon from "../../img/fb.png";
import instaIcon from "../../img/instaicon.png";
import mail from "../../img/mail.png";

export const Footer = () => {

    const socialLinks = [
        {src: instaIcon, alt: "instagram", className: "footer-social"},
        {src: fbIcon, alt: "facebook", className: "footer-social"},
        {src: mail, alt: "mail", className: "footer-social"}
    ]

    return (
        <footer className="section footer">
            <div className="container footer-container">
            <div className="footer-logo">
                <img src={logo} alt="logo" />
            </div>


            <div className="footer-social">
                {socialLinks.map((item) => (
                    <img key={item.alt} src={item.src} alt={item.alt} />
                ))}
            </div>
        </div>
        </footer>
    )
}