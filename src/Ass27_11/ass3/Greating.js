

const Greatingmsg=()=>{

    let curtime=new Date(2026,12,1, 10)

let curhourse=    curtime.getHours()
var result


     if(curhourse>=1 && curhourse<=12)
        {
           return <h1 id="gm" >Good Morning</h1>

            
        }
        else if(curhourse>=13 && curhourse<=19){
         return<h1>Good afternoon</h1>
                 
        }
        else{
           return <h1>Good night</h1>
        }
    }
    


   

export default Greatingmsg