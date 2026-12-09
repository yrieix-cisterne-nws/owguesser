export default function Home() {
    return(
        <div>
            <div className="flex flex-row">
                <div className="flex justify-center">
                    <img src="/overwatch.png" alt="OWGuesser Logo" className="w-1/4 pt-10"/>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center">
                <p>
                OWGuesser is a guessing game where you guesses the Overwatch hero with their images, with 3 level of difficulties.
                </p>
                <p>
                OWGuesser is not affiliated and not endorsed by Blizzard Entertainment. All images are property of Blizzard Entertainment.
                </p>
                <p>
                Inspired by Wordle and games like "Who's that Pokémon".
                </p>
            </div>
        </div>
    )
}