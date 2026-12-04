import { Component } from "react";
import './StateWithIncDic.css'
class StateWithIncDic extends Component{
    state={
     x:0
    }
    
    Increment=()=>{
        
     this.setState({
        x:this.state.x+1
     })
    }

     Decrement=()=>{
        this.setState({
            x:this.state.x-1
        })
     }


    


    render(){
        return(<>
        <div id="statediv" >
         <h3 >{this.state.x}</h3>
        </div>
        <div className="classdiv">
        <button  id="inc" onClick={this.Increment} >Increment</button>
        <button id="dic" onClick={this.Decrement}>Decrement</button>
        </div>
        
        
        
        </>)
    }
}
export  default StateWithIncDic