import { Link, useLocation } from "react-router-dom"

const User = ()=>{
    const myparams = useLocation();
    const searchparams = new URLSearchParams(myparams.search);
    const name = searchparams.get("name");
    const  id = searchparams.get("id");
    console.log(name," ",id);
    return(
        <>
        <h1>User</h1>
        <ol>
            <li><Link to={`/use-details/${1}`}>User-1</Link></li>
            <li><Link to={`/use-details/${2}`}>User-2</Link></li>
            <li><Link to={`/use-details/${3}`}>User-3</Link></li>
            <li><Link to={`/use-details/${4}`}>User-4</Link></li>
        </ol>
        </>
    )
}
export default User