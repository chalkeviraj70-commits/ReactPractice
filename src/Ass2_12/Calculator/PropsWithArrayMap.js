const PropsWithArrayMap=(val)=>{
  
  let arr=[{
      
          id:val.pid,
          sname:val.pname
  },
  {
      
          id:val.pid,
          sname:val.pname
  }


  
]


    return(
        <>
          {arr.map((item,index)=>{
            return(
                 <div key={index}>
                    <h1>{item.id}</h1>
                    <h1>{item.sname}</h1>
                  

                    
                 </div>
            )


          })}
        
        
        </>
    )
}
export  default PropsWithArrayMap