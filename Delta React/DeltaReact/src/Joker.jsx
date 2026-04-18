import React, { useEffect, useState } from 'react';

export default function Joker() {
    const [joke, setJoke] = useState({});

    const URL = "https://official-joke-api.appspot.com/random_joke";

    const getNewJoke = async () => {
        const response = await fetch(URL);
        const jsonResponse = await response.json();
        setJoke({ setup: jsonResponse.setup, punchline: jsonResponse.punchline });
    };

    useEffect(() => {
        const getFirstJoke = async () => {
            const response = await fetch(URL);
            const jsonResponse = await response.json();
            setJoke({ setup: jsonResponse.setup, punchline: jsonResponse.punchline });
        };

        getFirstJoke();
    }, []);

    return (
        <div>
            <h3>Joker!</h3>
            <h2>{joke.setup}</h2>
            <h2>{joke.punchline}</h2>
            <button type='button' onClick={getNewJoke}>Get New Joke</button>
        </div>
    );
}
