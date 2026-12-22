import Contact from "./components/Contact.jsx";
import Experience from "./components/Experience.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Projects from "./components/Projects.jsx";
import Stack from "./components/Stack.jsx";

export default function App() {
    return (
        <>
            <Navbar />
            <main id="top">
                <Hero />
                <Projects />
                <Experience />
                <Stack />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
