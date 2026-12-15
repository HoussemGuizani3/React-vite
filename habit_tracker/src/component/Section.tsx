import styled from "styled-components";
import { TextMuted } from "../shared/title/TextMuted";
import { OptionButton } from "../shared/button/OptionButton";
import { InputField } from "../shared/input/InputField";
import { DataContent } from "../shared/data/DataContent";
import { useState } from "react";
import { LuFlame } from "react-icons/lu";
import { MdOutlineDelete } from "react-icons/md";
import { FaExclamationTriangle } from "react-icons/fa";




const SectionContent = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
`;

const SectionContentTop = styled.form`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 12px;
`;

const SectionCenter = styled.div`
    display: flex;
    flex-direction: column;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    background-color: #ffffff;
`;

const TableRow = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 14px 20px;
    border-bottom: 1px solid #e2e8f0;
`;

const NameHabit = styled.div`
    width: 180px;
    font-weight: 600;
    color: #334155;
`;

const DaysHabit = styled.div`
    width: 55px;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    font-weight: 600;
    font-size: 14px;
    color: #475569;
`;
const ErrorMessage = styled.span`
    color: red;
    font-size: 16px;
    font-weight: 500;
    padding-left: 4px;
`;
const Days = DataContent.DAYS || [];
const ItemsHabits = DataContent.initialHabits || [];

export const Section = () => {
    const [inputValue, setInputValue] = useState("");
    const [itemsHabits, setItemsHabits] = useState(ItemsHabits);
    const [erreur, setErreur] = useState("");
   
    




    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    const handleToggleDay = (habitId: number, dayIndex: number) => {
        setItemsHabits(
            itemsHabits.map((h) =>
                h.id !== habitId
                    ? h
                    : {
                        ...h,
                        days: h.days.map((done, i) => (i === dayIndex ? !done : done)),
                    }
            )
        );
        
    };


    const handleDelete = (idDelete: number) => {
        setItemsHabits(itemsHabits.filter((item) => item.id !== idDelete));
    };

    const addNewItem = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const exists = itemsHabits.find((item) => item.name.toLowerCase() === inputValue.toLowerCase());


        if (exists) {
            setErreur('"' + inputValue + '" ' + 'is already on your list');
        } else {
            setItemsHabits([
                ...itemsHabits,
                {
                    id: itemsHabits.length + 1,
                    name: inputValue,
                    days: Array(Days.length).fill(false),
                },
            ]);
        }

        setInputValue("");
    };


    
    
    return (
        <SectionContent>
            <SectionContentTop onSubmit={addNewItem}>
                <InputField
                    value={inputValue}
                    type="text"
                    name="text"
                    onChange={handleChange}
                    placeholder="New habit..."
                />
                <OptionButton
                    text="+ add habit"
                    type="submit"
                    color="white"
                    disabled={inputValue.trim() === ""}
                    bgcolor="#571cb4"
                    fontweight="900"
                    width="100px"
                />
            </SectionContentTop>
            {erreur && <ErrorMessage>
                <FaExclamationTriangle color="red" size={18} />
                {erreur}
            </ErrorMessage>}


            <SectionCenter>
                <TableRow>
                    <NameHabit></NameHabit>
                    {Days.map((day) => (
                        <DaysHabit key={day}>{day}</DaysHabit>
                    ))}

                </TableRow>

                {itemsHabits.map((item) => (
                    <TableRow key={item.id}>
                        <NameHabit>
                            <TextMuted text={item.name} />
                        </NameHabit>

                        {item.days.map((d, index) => (
                            <DaysHabit key={index}>
                                <InputField
                                    type="checkbox"
                                    width="24px"
                                    radius="50%"
                                    checked={d}
                                    onChange={() => handleToggleDay(item.id, index)}
                                />
                            </DaysHabit>
                        ))}

                        <DaysHabit>
                            {item.days.every((d) => d === true) && (
                                <LuFlame size={20} color="#f97316" />
                            )}
                            <TextMuted text={`${item.days.filter((ok) => ok === true).length}/7`} />
                        </DaysHabit>
                        <DaysHabit>
                            <MdOutlineDelete color="red" size={18} cursor="pointer" onClick={() => handleDelete(item.id)} />
                        </DaysHabit>
                    </TableRow>
                ))}
            </SectionCenter>
        </SectionContent>
    );
};