import ClassB from "./ClassB"

const ClassA=(Props)=>{
    return(<>
    <h1>ClassA</h1>
    <ClassB name={Props.name}/>
    {/* <h1>{name}</h1> */}
    
    
    
    
    </>)
}
export default ClassA