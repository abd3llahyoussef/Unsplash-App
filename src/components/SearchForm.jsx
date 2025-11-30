import React from 'react'
import {useAppContext} from '../Context';
export default function SearchForm() {
  const {isThemeToggled,searchText,setSearchText} = useAppContext();
  return (
    <div>
      <form className="search-form">
        <h1 className='title'>Unsplash Images</h1>
        <input className={isThemeToggled ? 'form-input search-input dark-mode' : 'form-input search-input'} type='text' placeholder='cat' value={searchText} onChange={(e)=>setSearchText(e.target.value)}/>
        <button className="search-form btn" type='submit'>Search</button>
      </form>
    </div>
  )
}
