import { useEffect, useState } from "react"
import {Moon, Sun} from 'lucide-react'
import {cn} from '@/lib/utils'

export const ThemeToggle = () => {

    const [isDarkMode, setIsDarkMode] = useState(false)

//This is for when you refresh your page u stay either dark or light mode depending on the last mode u left
    useEffect(() => {
        const storedTheme = localStorage.getItem('theme')

        if (storedTheme === 'dark') {
            setIsDarkMode(true)
            document.documentElement.classList.add('dark')
        } else {
            localStorage.setItem('theme', 'light')
            setIsDarkMode(false)
        }
    }, [])

//this is to toggle either light mode or dark mode and then goes to button onclick
    const toggleTheme = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove('dark')
            localStorage.setItem('theme', 'light')
            setIsDarkMode(false)
        }else{
            document.documentElement.classList.add('dark')
            localStorage.setItem('theme', 'dark')
            setIsDarkMode(true)
        }
    }

    return (
        <button onClick={toggleTheme} className={cn(
            'fixed max-sm:hidden right-5 top-5 z-50 p-2 rounded-full transition-colors duration-300',
            'focus:outline-hidden'
            )}>
            {isDarkMode ? <Sun className="h-6 w-6 text-yellow-300"/> 
            : 
            <Moon className="h-6 w-6 text-blue-900"/>}
        </button>
    )
}

