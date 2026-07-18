import "./Testimonials.css";

function Testimonials() {
    return (
        <section className="testimonials">

            <h2>What Our Users Say</h2>

            <div className="testimonial-container">

                <div className="testimonial-card">
                    <h3>⭐⭐⭐⭐⭐</h3>
                    <p>
                        "This digital wallet is fast, secure and very easy to use.
                        The AI expense tracker is amazing!"
                    </p>

                    <h4>- Rahul</h4>
                </div>

                <div className="testimonial-card">
                    <h3>⭐⭐⭐⭐⭐</h3>
                    <p>
                        "I can easily manage my expenses and save money every month.
                        Highly recommended."
                    </p>

                    <h4>- Priya</h4>
                </div>

                <div className="testimonial-card">
                    <h3>⭐⭐⭐⭐⭐</h3>
                    <p>
                        "The interface is beautiful and the wallet works smoothly.
                        I love using it every day."
                    </p>

                    <h4>- Arjun</h4>
                </div>

            </div>

        </section>
    );
}

export default Testimonials;