import styled from "styled-components"
import { Title } from "../Title/Title";
import { TextMuted } from "../Title/TextMuted";
import { InputField } from "../input/InputField";
import { ButtonSignup } from "../button/ButtonSignup";
import { DataContent } from "../data/DataContent";
import { useState } from "react";
import { PiEyeSlashLight } from "react-icons/pi";
import { IoEyeOutline } from "react-icons/io5";
import { MdRadioButtonUnchecked } from "react-icons/md";
import { IoCheckmarkOutline } from "react-icons/io5";
import { GiMuscleUp } from "react-icons/gi";


const Section = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: center;
    margin-top: 40px;
`;
const View = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    width: 500px;
    gap: 12px;
    box-shadow : 0 10px 25px rgba(0, 0, 0 ,0.2);
    padding: 24px;
    border-radius : 8px;
     

    
`;

const ViewTop = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 8px;    
`;

const ViewForm = styled.form`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
`;
const MsgCheck = styled.div`
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 12px;
`;
const MsgErreur = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    gap: 4px;
   
`;
const PasswordInput = styled.div`
    position: relative;
    display: flex;
    align-items: center;
    width:100%;
`
const EyeIcon = styled.span`
    position: absolute;
    right: 12px;
    display: flex;
    align-items: center;
    cursor: pointer;
    color: #6b7280;
`;


const DataRules = DataContent.rules || [];

interface FormState {
    email: string;
    password: string;
    confirmPassword: string;
}
interface TouchedState {
    email: boolean;
    password: boolean;
    confirmPassword: boolean;
}
export const Formulaire = () => {

    const [form, setForm] = useState<FormState>({
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [touched, setTouched] = useState<TouchedState>({
        email: false,
        password: false,
        confirmPassword: false,
    });

    const [show, setShow] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const isEmailValid = DataContent.emailOk(form.email);
    const passed = DataRules.filter(r => r.test(form.password)).length;
    const passwords = form.password === form.confirmPassword;
    const validPassword = DataRules.every((rule) => rule.test(form.password));

    const isValid = validPassword && isEmailValid && passwords;

    const showEmailError = touched.email && !isEmailValid;
    const showConfirmError = touched.confirmPassword && !passwords;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name } = e.target;
        setTouched((touched) => ({
            ...touched,
            [name]: true,
        }));
    };

    let msg = "";

    if (form.password.length === 0) {
        msg = "";
    } else if (passed <= 2) {
        msg = "Weak";
    } else if (passed === 3) {
        msg = "Okay";
    } else {
        msg = "Strong";
    }






    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isValid) {
        setSubmitted(true);
    }
       

    }

    const handleReset = () => {
        setForm({ email: "", password: "", confirmPassword: "" });
        setTouched({ email: false, password: false, confirmPassword: false });
        setShow(false);
        setSubmitted(false);
    };


    if (!submitted) {
        return (
            <Section>
                <View>
                    <ViewTop>
                        <TextMuted text={isValid ? "STATE B - everything valid" : "STATE A - typing / invalid"} />
                        <Title text="Create account" />
                    </ViewTop>

                    <ViewForm onSubmit={handleSubmit}>

                        <InputField value={form.email} type="email" name="email" placeholder="email@email.com" onChange={handleChange} onBlur={handleBlur} />
                        {showEmailError && (
                            <TextMuted text="Invalid email" color="red" size="8px" />
                        )}
                        <PasswordInput>
                            <InputField value={form.password} type={show ? "text" : "password"} name="password" placeholder="........" onChange={handleChange} onBlur={handleBlur} />

                            <EyeIcon>
                                {show ? (
                                    <PiEyeSlashLight size={22} cursor="pointer" onClick={() => setShow(false)} />
                                ) : (
                                    <IoEyeOutline size={22} cursor="pointer" onClick={() => setShow(true)} />
                                )}
                            </EyeIcon>


                        </PasswordInput>


                        {msg && (
                            <MsgErreur>
                                <TextMuted text={msg} />
                                {msg === "Strong" && <GiMuscleUp color="#f59f0bf1" size={18} />}
                            </MsgErreur>
                        )

                        }


                        {DataRules.map((item) => {
                            const isValid = item.test(form.password);
                            return (
                                <MsgCheck key={item.id}>
                                    {
                                        isValid ? <IoCheckmarkOutline size={18} color="green" /> : <MdRadioButtonUnchecked size={18} />
                                    }

                                    <TextMuted
                                        key={item.id}
                                        text={item.label}
                                        color={isValid ? "green" : "red"}
                                    />
                                </MsgCheck>

                            );

                        })}


                        <InputField value={form.confirmPassword} type="password" name="confirmPassword" onChange={handleChange}
                            border={!showConfirmError ? "1px solid red" : "1px solid #242424"} onBlur={handleBlur} />
                        {showConfirmError && (
                            <TextMuted text="Password do not match" color="red" size="8px" />
                        )}

                        <ButtonSignup type="submit" text="Sign up" disabled={!isValid} bgcolor={isValid ? "#2563eb" : "#9ca3af"} />

                    </ViewForm>

                </View>
            </Section>
        )
    } else {
        return (
            <Section>
                <View>
                    <Title text={`Welcome, ${form.email}`} />
                    <TextMuted text="Your account has been created successfully." color="green" />
                    <ButtonSignup   type="button" text="Start over" bgcolor="#2563eb" onClick={handleReset} />
                </View>
            </Section>
        )



    }

} 