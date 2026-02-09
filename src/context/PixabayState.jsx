import React, { useEffect, useState } from 'react'
import PixabayContext from './PixabayContext'

const PixabayState = (props) => {

    const [imageData, setImageData] = useState([]);
    const [query, setQuery] = useState("pakistan");
    const key_q = "51356336-8488097141371a18b69cea3bb"
    useEffect(() => {

        const fetchData = async () => {
            const api = await fetch(`https://pixabay.com/api/?key=${key_q}&q=${query}&image_type=photo&pretty=true&per_page=100`);
            const data = await api.json();
            setImageData(data.hits);
            console.log(data.hits);
        }
        fetchData()
    }, [query])

    const fetchDataByCategory = async (cat) => {
        const api = await fetch(`https://pixabay.com/api/?key=${key_q}&q=${cat}&image_type=photo&pretty=true&per_page=100`);
        const data = await api.json();
        setImageData(data.hits);
        console.log(data.hits);
    }

    return (
        <PixabayContext.Provider value={{ imageData,fetchDataByCategory,setQuery }}>
            {props.children}
        </PixabayContext.Provider>
    )
}

export default PixabayState