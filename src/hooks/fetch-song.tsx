import axios from "axios"
import { useEffect, useState } from "react";

const useFetchAlbum = (nameArtist:string) =>{

    type Song={
        idAlbum:string,
        strArtistStripped:string,
        strAlbum: string,
        strAlbumBack:string,
        strAlbumThumb:string,
        strStyle:string,
        strGenre:string,
    }

    type TypeData={
        songs:Song[],
        loading:boolean,
        error:string,
    }

    const url = "https://www.theaudiodb.com/api/v1/json/123/searchalbum.php?s=";
    const [resolveData, setResolveData]=useState<TypeData>({
        songs:[],
        loading:true,
        error:"",
    });

    useEffect(()=>{
        const fetching = async() =>{
        try{
            const resolve = await axios.get(`${url}${nameArtist}`);
            const albumData = resolve.data.album;
            setResolveData({songs:albumData, loading:false,error:""});
        }catch(error){ setResolveData({songs:[],loading:false,error:"Error al cargar Datos"})}
    }
    fetching();
    },[nameArtist])
    return(resolveData)
}

export default useFetchAlbum