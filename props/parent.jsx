import Child from './child'
const Parent = () => {
    const myname = "kalyani";
    const myarr = [{
        Name:"HP",cost:"30000",regno:"23456cvb7fgh"

    },
    {
        Name:"dell",cost:"50000",regno:"23vbn67fgh"

    },
    {
        Name:"vivo",cost:"40000",regno:"234567fgh"

    }
]

    return(
        <>
        <h1>parent</h1>
        <Child name="kalyani" clg="aditya" phone={12345678} Name={myname} mydata={myarr} />
        </>
    )
}
export default Parent;