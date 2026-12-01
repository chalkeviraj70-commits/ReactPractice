import { Component } from "react";
import '../Ass1_12/StateProject.css'

class StateEx extends  Component
{
     state={
        Studid:1,
        StudName:"Viraj",
        StudCity:"Virar",
        Class:"SY-BSCIT"
     }

      Change=()=>{
        this.setState(
            {
              StudCity:"Dombivali",
        Class:"TY-BSCIT"
            }
        )
     }

     render(){
        return(
            <>
            <div className="StudState">
            <h2>Student ID is :  {this.state.Studid}</h2>
            <h2>Student Name is :   {this.state.StudName}</h2>
            <h2>Student City is :    {this.state.StudCity}</h2>
            <h2>Student Class is :  {this.state.Class}</h2>
            <button onClick={this.Change}>Updated</button>
            </div>
            </>
        )
     }
}

export default  StateEx 