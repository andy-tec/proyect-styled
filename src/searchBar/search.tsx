import type React from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { SearchSection, SearchInput, SearchButton} from "./stylesSearch"

const SearchBar = () =>{

    const navigate = useNavigate();
    const [data, setData]=useState<string>("")

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
        setData(e.target.value)
    }

    const handleSubmit = () =>{
        navigate(`/songs?artist=${data}`)
    }

    return(
        <SearchSection>
            <SearchInput placeholder="Ingresa el nombre del artista" onChange={handleChange}></SearchInput>
            <SearchButton onClick={handleSubmit}>BUSCAR</SearchButton>
        </SearchSection>
    )
}

export default SearchBar