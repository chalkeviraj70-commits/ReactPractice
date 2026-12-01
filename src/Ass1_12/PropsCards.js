// import img1 from './Scam.jpg'
import '../Ass1_12/PropsCard.css'
const PropsSample=(val)=>{
    return(
        <div className="propsdiv"> 
            <h1 id='ph1'>{val.sname}  </h1>
              <h1>id is :  {val.sid}</h1>
              <img src={val.img} id='pimg'></img>
              <p id='disp'>Discription : {val.discription}</p>
             <button id='pbut'><a href={val.link}>click</a></button> 

        </div>
    )
}
export default PropsSample