import styled  from "styled-components";

const FormContent = styled.section`
    height:80vh;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: center;
    gap: 5em;
`

const FormSection = styled.form`
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top:2em;
    border: solid 0.3em ${props=>props.theme.colors.secondary};
    border-radius: 0.5em;
    width: 30em;
    overflow: hidden;
`
const FormDiv = styled.div`
    display: flex;
    justify-content:space-between;
    margin:0 2em;
    margin-top:1em;
`
const AppButton = styled.button`
    background-color:blue;
    color:${props=>props.theme.colors.tertiary};
    font-size: 1rem;
    margin-top:1em;
    cursor: pointer;
`;

const Formlabel = styled.label`
    color: ${props=>props.theme.colors.tertiary};
`

const FormInput = styled.input`
    width:23em;
`

const FormDenied = styled.h2`
    color: #b51f1f;
    font-size: 2em;
`

export{FormSection, FormContent, FormDiv, AppButton, Formlabel, FormInput, FormDenied}