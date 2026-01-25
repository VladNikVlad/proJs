import phoneImg from "../../img/phon.png";

export const SectionThree = () => {

    return (
        <section className="section section-phone">
        <div className="container phone-block">
            <h2>
                Mobile Access.
            </h2>
            <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
            </p>
            <img className="phone-img" src={phoneImg} alt="phone" />
        </div>
    </section>
    )
}