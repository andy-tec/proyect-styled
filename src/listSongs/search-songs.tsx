import { useMemo, useState } from "react";
import useFetchAlbum from "../hooks/fetch-song"
import { useSearchParams } from "react-router-dom";
import SearchBar from "../searchBar/search";
import { SongsElements, SongsImg, SongsSingle, SongTittle, SongDetails, SongEmpty} from "./stylesSongs";
import imgNotFound from "../assets/27002.jpg";

const SongsList = () =>{

    const[navigateData]=useSearchParams()
    const artist = (navigateData.get("artist")??"").toString().toLowerCase().replace(" ","_").trim();
    const {songs, loading, error} = useFetchAlbum(artist);
    const [ready, setReady]=useState<boolean>(false);
    const [sort, setSorted] = useState<any[]>([]);

    useMemo(()=>{
        setSorted([])
        setReady(false)
        if (songs?.length>0&&error!==null){
            setReady(true);
            const sortedSongs=[...songs].sort((a,b)=>{
            const beforeSong = (a.strGenre??"").toLowerCase();
            const afterSong = (b.strGenre??"").toLowerCase();
            console.log(beforeSong)
            return beforeSong.localeCompare(afterSong)
        })
        setSorted(sortedSongs);
        }

    },[songs])

    return(
        <div>
        <SearchBar></SearchBar>
        <SongsElements>
        {ready&&!loading&&(
        sort?.map(song=>(
            <SongsSingle key={song.idAlbum}>
                <SongTittle>{song.strAlbum}</SongTittle>
                <SongsImg src={`${song.strAlbumThumb==null?imgNotFound:song.strAlbumThumb}`} />
                <SongDetails>GÉNERO: {song.strGenre==null||song.strGenre==""?"Sin datos":song.strGenre}</SongDetails>
                <SongDetails>ESTILO: {song.strStyle==null||song.strStyle==""?"Sin datos":song.strStyle}</SongDetails>
            </SongsSingle>
        )))}</SongsElements>
        {!ready&&!loading&& <SongEmpty>ARTISTA NO ENCONTRADO</SongEmpty>}
        
        </div>
    )
}

export default SongsList