import '../Ass2/Headerpart.css'
import logo from '../Chhatrapati Warrior Emblem.png'



function HeaderPart(){
    return (<>
    <div  className="Hnavbar">
        <img src={logo} id='navlogo'></img>

    
    <div className='Hnav'>
        <ul>
            <li>Home</li>
            <li>About</li>
            <li>History</li>
            <li>Details</li>
            <li>Fort</li>
            <li>Contact</li>
        </ul>

    </div>
    </div>

    <h1 id='diffh1'>Brave Maratha Warriors</h1>
    
    
    </>)
}


export default  HeaderPart