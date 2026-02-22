import './App.css'
function Nav(){

    return(
        <>
        <div className='bg-white h-11 w-full flex justify-between fixed z-50'>
            <div>
                <h1 className='text-2xl text-amber-800 relative top-1.5 left-2.5'>Job Openings</h1>
            </div>
            <nav className='w-sm h-11  text-center'>
                <ul className='flex justify-evenly text-black h-11 w-sm bg-amber-60 relative top-2.5'>
                    <li className=''>Home</li>
                    <li>Services</li>
                    <li>Contact</li>
                    <li>Help</li>
                </ul>
            </nav>
        </div>
        </>
    )
}
export default Nav;