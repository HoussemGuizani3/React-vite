import styled from "styled-components"
import { Title } from "../shared/title/Title";
import { OptionButton } from "../shared/button/OptionButton";
import { FiShoppingCart } from "react-icons/fi";
import { DataContent } from "../shared/data/DataContent";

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
    flex-direciton: row;
    align-items: center;
    gap: 8px;
 `;


 const Items = DataContent.initialItems || [];

export const NavBar = () => {
    const CountItems = Items.length;
    const BoughtCount = Items.filter((item) => item.bought === true).length;


    return (

        <NavBarContent>
            <NavBarLeft>
                <FiShoppingCart color="#571cb4" size={18}/>
                <Title text="Smart Shopping List" size="24px" />
            </NavBarLeft>
            <OptionButton  text={`${BoughtCount} of ${CountItems}  Bought`} bgcolor="#bbdcf1" radius="16px" 
            fontweight='900' color="#571cb4" height="32px"/>

        </NavBarContent>

    )
}