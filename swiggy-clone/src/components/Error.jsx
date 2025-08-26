import { useRouteError } from "react-router-dom"

const Error = () =>{
    const err = useRouteError()
    console.log(err, "error")


    return(
        <div>
            <h1 className="font-bold">Error</h1>
            <h2>{err.data} </h2>
            <h2>{err.status} </h2>
            <h2>{err.statusText}</h2>
        </div>
    )
}

export default Error