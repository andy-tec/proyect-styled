import styled from "styled-components";

const SearchSection = styled.section`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content:center;
    margin-top:2em;
`

const SearchInput= styled.input`
    width:20em;
    height:2em;
    border-radius:0.8em 0 0 0.8em ;
    border-color: none;
`
const SearchButton = styled.button`
    height:2.5em;
    cursor: pointer;
    border-radius:0 0.8em 0.8em 0;
    color:${props=>props.theme.colors.tertiary};
    background-color:${props=>props.theme.colors.primary};
`

export {SearchSection, SearchInput, SearchButton}