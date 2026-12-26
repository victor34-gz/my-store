import { useDocumentTitle } from "../hooks/useDocumentTitle";

function AboutPage() {

    useDocumentTitle("About");

    return (
        <div className="panel about">
            <h1>About My Store</h1>
            <p>
                My Store is a small online shop for computer accessories.
                Our goal is to make shopping simple and pleasant.
            </p>

            <div className="about-grid">
                <div><h3>Fast delivery</h3><p>Your order is packed quickly.</p></div>
                <div><h3>Guarantee</h3><p>Every product is checked before sending.</p></div>
                <div><h3>Support</h3><p>We are happy to answer your questions.</p></div>
            </div>
        </div>
    );
}

export default AboutPage;
