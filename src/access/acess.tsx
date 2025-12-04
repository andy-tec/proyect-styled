import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppButton } from "./stylesAccess";
import { FormSection, FormContent, FormDiv, Formlabel, FormInput, FormDenied} from "./stylesAccess";

const Access = () =>{
    type FormatInput={
        username:string,
        password: string,
    }

    const Credentials={
        username:"user",
        password:"123",
    }
    const navigate = useNavigate(); 
    const [incorrect, setIncorrect] = useState<boolean>(false)
    const [input, setInput] = useState<FormatInput>({
        username:"",
        password:"",
    });

    useEffect(()=>{
        setIncorrect(false)
        console.log(input)
    },[input])

    const handleSubmit = (e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if (input.username===Credentials.username&&input.password===Credentials.password){
            setIncorrect(false);
            navigate(`/search`);
        }   
        else{
            setIncorrect(true);
        }

    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
        setInput(prev=>({...prev,[e.target.name]:e.target.value}))
    }

    return(
        <FormContent>
        <FormSection onSubmit={handleSubmit}>
            <FormDiv>
                <Formlabel>USUARIO</Formlabel>
                <FormInput name="username" onChange={handleChange} type="text" placeholder="Ingresa tu usuario"></FormInput>
            </FormDiv>
            <FormDiv>
                <Formlabel>CONTRASEÑA</Formlabel>
                <FormInput name="password" onChange={handleChange} type="password" placeholder="Ingresa tu contraseña"></FormInput>
            </FormDiv>
            <AppButton>INGRESAR</AppButton>
        </FormSection>
        {incorrect&&
            <FormDenied>DATOS INCORRECTOS</FormDenied>}
        </FormContent>
    )
}

export default Access