import logo from "../../img/logo.png";
import fbIcon from "../../img/fb.png";
import instaIcon from "../../img/instaicon.png";

export const Header = () => {
    
    const socialLinks = [
        {src: fbIcon, alt: "facebook", className: "fb-header"},
        {src: instaIcon, alt: "instagram", className: "inst-header"}
    ]
    
    return (
        <header className="header">
            <div className="header-inner">

                <div className="logo-header">
                    <img src={logo} alt="logo" />
                </div>

                {socialLinks.map((item) => (
                    <div key={item.alt} className={item.className}>
                        <img src={item.src} alt={item.alt} />
                    </div>
                ))}
            </div>
        </header>
    )
}