import { createGlobalStyle } from "styled-components";
import reset from "styled-reset";


const GlobalStyles = createGlobalStyle`
    ${reset}
    header{
        background-color: ${props=>props.theme.colors.secondary};
    };
    body{
        font-family: ${props=>props.theme.fonts.base};
        background-color: #333;
    };
`

export {GlobalStyles}