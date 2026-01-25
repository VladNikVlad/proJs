

export const SectionFour = () => {

    const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Щось натиснуто");
    };

    return (
        <section className="section section-friend">
        <div className="container friend-block">
            <h2>
                Tell your friends.
            </h2>
            <p>
                Want more unlimited storage? Refer more friends.
            </p>
           
            <button
                className="friend-button"
                type="button"
                onClick={handleSubmit}
            >...</button>
        </div>
    </section>
    )
}