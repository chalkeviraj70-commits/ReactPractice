const PropsWithArrayMap=(props)=>{
  
  
 

    return(
        <>
          {props.arr.map((val)=>{
            return(
                 <div>
                    <h1>{val}</h1>
                    {/* <h1>{item.sname}</h1> */}
                  

                    
                 </div>
            )


          })}
        
        
        </>
    )
}
export  default PropsWithArrayMap