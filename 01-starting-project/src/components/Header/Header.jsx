// Header.jsx
import { useState, useEffect } from "react";
import './Header.css'

export default function Header() {
    return (
        <header>
            <img src="src/assets/react-core-concepts.png" alt="Stylized atom" />
            <h2>React Essentials</h2>
            <p>
                {<RandomTitle />} React concepts you will need for almost any app you are
                going to build!
            </p>
        </header>);
}

function RandomTitle() {
    const [title, settitle] = useState("Fundamental");
    useEffect(() => {
        const randomTitles = ["Cool", "Modern", "Fundamental"];
        const randomIndex = Math.floor(Math.random() * randomTitles.length);
        settitle(randomTitles[randomIndex]);
    }, [])
    return (
        <>{title}</>
    )
}