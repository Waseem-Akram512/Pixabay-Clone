import React, { useContext } from 'react'
import PixabayContext from '../context/PixabayContext'

const Navbar = () => {

    const { fetchDataByCategory,setQuery} = useContext(PixabayContext);

    return (
        <>
            <div className='container my-3 text-center'>
                <button onClick={() => fetchDataByCategory("fashion")} type="button" class="btn btn-outline-primary mx-3">Fashion</button>
                <button onClick={() => fetchDataByCategory("nature")} type="button" class="btn btn-outline-secondary mx-3">Nature</button>
                <button onClick={() => fetchDataByCategory("science")} type="button" class="btn btn-outline-success mx-3">Science</button>
                <button onClick={() => fetchDataByCategory("religion")} type="button" class="btn btn-outline-danger mx-3">Religion</button>
                <button onClick={() => fetchDataByCategory("animals")} type="button" class="btn btn-outline-warning mx-3">Animals</button>
                <button onClick={() => fetchDataByCategory("business")} type="button" class="btn btn-outline-info mx-3">Business</button>
                <button onClick={() => fetchDataByCategory("industry")} type="button" class="btn btn-outline-success mx-3">Industry</button>
                <button onClick={() => fetchDataByCategory("education")} type="button" class="btn btn-outline-warning mx-3">Education</button>
            </div>
            <div className="container" style={{width:"800px"}}>
                <input onChange={(e)=>setQuery(e.target.value)} type="text" class="form-control" style={{backgroundColor:"black",color:"white"}}></input>
            </div>
        </>
    )
}

export default Navbar