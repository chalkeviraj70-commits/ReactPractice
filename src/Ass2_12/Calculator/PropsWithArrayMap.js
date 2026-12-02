const PropsWithArrayMap=(val)=>{

let arr=[
    {
        id:1,
        sname:val.pname
    },

    {
        id:2,
        sname:val.pname

    },
    {
        id:3,
        sname:val.pname
    },

    {
        id:4,
        sname:val.pname
    }

]


    return(
        <>
        {arr.map((val,index)=>{
            return(
            <div key={index}>
            <h2>id  {val.id}</h2>
             <h2>name  {val.sname}</h2>
     </div>
            )

        })
    }

        
        
        </>
    )
}
export  default PropsWithArrayMap