import styled from "styled-components";

const SongsElements = styled.section`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(20em,1fr));
    gap: 2em;
    padding: 2em 0;
    padding-left: 2em;
`;

const SongsSingle = styled.section`
    background-color: ${props=>props.theme.colors.primary};
    width: 20em;
    box-sizing: border-box;
    border: solid 0.1em;
    border-radius: 0.5em;
    overflow: hidden;
`;

const SongsImg = styled.img`
    width:100%;
    height:auto;
`;

const SongTittle = styled.h2`
    font-size: 1.5em;
    color: ${props=>props.theme.colors.tertiary};
    background-color: ${props=>props.theme.colors.primary};
    height: 2.5em;
    display: flex;
    justify-content: center;
    align-items: center;
    
`;
const SongDetails = styled.p`
    margin: 1em;
    color: ${props=>props.theme.colors.tertiary};
`;

const SongEmpty = styled.h2`
    justify-self: center;
    align-self: center;
    color: #c33232;
    font-size:2em;
`

export {
    SongsElements,
    SongsSingle,
    SongsImg,
    SongTittle,
    SongDetails,
    SongEmpty,
}