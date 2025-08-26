import { useEffect, useState } from "react"

const Clock = ()=>{

    let [time, setTime] = useState(new Date().toLocaleTimeString())


    useEffect(()=>{
        let idd = setInterval(function(){
        setTime(new Date().toLocaleTimeString())
        }, 1000)
        return ()=> clearInterval(idd)
    }, [])
    


    return (
        <div>
            <h1>{time}</h1>


        </div>
    )
}

export default Clock