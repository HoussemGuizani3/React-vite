import { useState } from "react";
import styled from "styled-components";
import { Title } from "../shared/title/Title";
import { DataContent } from "../shared/data/DataContent";
import { OptionButton } from "../shared/button/OptionButton";
import { LuFlame } from "react-icons/lu";

const NavBarContent = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 4px 8px;
    width: 800px;
`;

const NavBarLeft = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
`;

const ItemsHabits = DataContent.initialHabits || [];

export const NavBar = () => {
    const [itemsHabits] = useState(ItemsHabits);
    let todayIndex = (new Date().getDay() + 6) % 7;



    return (
        <NavBarContent>
            <NavBarLeft>
                <LuFlame size={20} color="#f97316" />
                <Title text="Habit Tracker" size="24px" />
            </NavBarLeft>
            <OptionButton
                text={`Today: ${todayIndex} of ${itemsHabits.length} habits done`}
                bgcolor="#bbdcf1"
                radius="16px"
                fontweight="900"
                color="#571cb4"
                height="32px"
                width="200px"
            />
        </NavBarContent>
    );
};