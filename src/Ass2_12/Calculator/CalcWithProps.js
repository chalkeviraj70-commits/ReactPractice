const CalcWithProps =(val) =>{
  
    const add=()=>{
        return val.a + val.b
    }

    const sub =()=>{
        return val.a - val.b
    }

    const multy =()=>{
        return val.a * val.b
    }

    const Div =()=>{
        return  val.a /val.b
    }


    return(
        <>
        <h2>Calculator with Props</h2>
        <h2>Addition is :  {add()}</h2>
        <h2>subtraction is : {sub()}</h2>
        <h2>Multyplication is : {multy()}</h2>
        <h2>Division is :  {Div()}</h2>
        
        </>
    )
}
export default CalcWithProps