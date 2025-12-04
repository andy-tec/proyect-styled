import { Route, Routes } from "react-router-dom"
import Access from "../access/acess"
import SongsList from "../listSongs/search-songs"
import SearchBar from "../searchBar/search"

const LinkNavigate = () =>{
    return(
        <Routes>
        <Route path="/" element={<Access/>}></Route>
        <Route path="/search" element={<SearchBar/>}></Route>
        <Route path="/songs" element={<SongsList/>}></Route>
    </Routes>
    )
}

export default LinkNavigate