import {useContext} from 'react'
import { IoIosSunny } from "react-icons/io";
import { FaMoon } from "react-icons/fa";
import {useAppContext} from '../Context';

export default function ThemeToggle() {
  const { isThemeToggled, setIsThemeToggled } = useAppContext();

  const handleToggle = () => {
    setIsThemeToggled(!isThemeToggled);
  }
  return (
    <div className='toggle-container'>
        <button className="dark-toggle" onClick={handleToggle}>{isThemeToggled ? <IoIosSunny color='white'/> : <FaMoon />}</button>
    </div>
  )
}
