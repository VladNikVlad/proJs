import { useState } from "react";

export const SectionOne = () => {

    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email });
    };

    return (
        <section className="section section-email">
        <div className="container container-email">
            <h1>Get unlimited cloud storage space.<br/> No more worrying.</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    className="email-input" 
                    type="email" 
                    placeholder="Enter your email address" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <button className="email-button" type="submit">Get an invite</button>
            </form>
        </div>
    </section>
    )
}