function MatchAssignment(props){
    // let arr1=["x",  "o",  "x"]
    let comparr1=["x","x","x"]
    // let arr2=props.arr1
    let comparr2=["o","o","o"]

//     if(arr2.length !== comparr1.length){
//        return <h1>number out of renge</h1>

//    }
     if( props.arr1.every((val,index)=>{
        return val  == comparr1[index]  })){ 

           return(<>
       <h1> {props.arr1}  </h1>
       <h1>  this is  match: </h1>
        </>) 
            
    
    }
    // else if(arr2.length !== comparr2.length){
    //    return <h1>number out of renge</h1>

//    }
   else if( props.arr1.every((val,index)=>{
        return val  == comparr2[index] })){
   return(<>
       <h1> {props.arr1}  </h1>
       <h1>  this is  match: </h1>
        </>) 
    
    }
    else{
        return(<>
       <h1> {props.arr1}  </h1>
       <h1>  this is not match: </h1>
        </>) 
    }
    return(<>
    
    <h1>{MatchAssignment}</h1>
    
    </>)
}

export default  MatchAssignment