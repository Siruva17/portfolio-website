import { useEffect, useState } from "react"

//is going to have for the stars id, size, x, y, opacity, animationDuration

export const StarBackground = () => {
    
    const [stars, setStars] = useState([]) //so is going to be a list of objects that contains those properties
    const [meteors, setMeteors] = useState([]) //going to have the same as stars except opacity for delay

    useEffect(() => {
        generateStars();
        generateMeteors();

        const handleResize = () => {
            generateStars()
        }

        window.addEventListener('resize', handleResize)

        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const generateStars = () => {
        const numberOfStars = Math.floor((window.innerWidth * window.innerHeight) / 10000)

        const newStars = []

//going to loop through the stars depending on the size of the screen
        for (let i = 0; i < numberOfStars; i++ ) {
            newStars.push({
                id: i,
                size: Math.random() * 3 + 1,
                x: Math.random() * 100, //position of the stars and the numbers mean percentage from 0-100
                y: Math.random() * 100, //position of the stars
                opacity: Math.random() * 0.5 + 0.5, //this is for some stars to look faint while others looks bright
                animationDuration: Math.random() * 4 + 2, //set the animation duration between 2 and 6 seconds. some will pulsate faster while others slower
            })
        }
        setStars(newStars)
    }

    const generateMeteors = () => {
        const numberOfMeteors = 4

        const newMeteors = []

//going to loop through the meteors depending on the size of the screen
        for (let i = 0; i < numberOfMeteors; i++ ) {
            newMeteors.push({
                id: i,
                size: Math.random() * 2 + 1,
                x: Math.random() * 100, //position of the meteors and the numbers mean percentage from 0-100
                y: Math.random() * 20, //position of the meteors
                delay: Math.random() * 15,
                animationDuration: Math.random() * 3 + 3, //set the animation duration between 2 and 6 seconds. some will pulsate faster while others slower
            })
        }
        setMeteors(newMeteors)
    }

    return (

        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {stars.map((star) => (
                <div key={star.id} className="star animate-pulse-subtle" style={{
                    width: star.size + 'px',
                    height: star.size + 'px',
                    left: star.x + '%',
                    top: star.y + '%',
                    opacity: star.opacity,
                    animationDuration: star.animationDuration + 's',
                }}/>
            ))}

             {meteors.map((meteor) => (
                <div key={meteor.id} className="meteor animate-meteor" style={{
                    width: meteor.size * 50 + 'px',
                    height: meteor.size * 2 + 'px',
                    left: meteor.x + '%',
                    top: meteor.y + '%',
                    animationDelay: meteor.delay,
                    animationDuration: meteor.animationDuration + 's',
                }}/>
            ))}
        </div>
    )
}