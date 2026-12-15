import styled from "styled-components"
import { TextMuted } from "../shared/title/TextMuted";
import { OptionButton } from "../shared/button/OptionButton";
import { InputField } from "../shared/input/InputField";
import { Selector } from "../shared/selector/Selector";
import { DataContent } from "../shared/data/DataContent";
import { useState } from "react";
import { MdOutlineDelete } from "react-icons/md";
import { FaExclamationTriangle } from "react-icons/fa";
import { LuPartyPopper } from "react-icons/lu";




const SectionContent = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 12px;    
`

const SectionContentTop = styled.form`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 12px;
`;

const SectionContentCenter = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    gap: 12px;
`;
const SectionCententFooter = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: space-between;
    gap: 4px;    
`;

const SectionFooterItems = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 800px;
    gap: 12px;
`;
const SectionFooterItem = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 12px; 
        
`;

const ItemRow = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
   
`;
const ErrorMessage = styled.span`
    color: red;
    font-size: 16px;
    font-weight: 500;
`;

const Success = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 800px;
    padding: 12px 16px;
    margin-top: 8px;
    background-color: #ecfdf5;
    border: 1px solid #a7f3d0;
    border-radius: 12px;
    color: #15803d;
    font-size: 14px;
    font-weight: 600;
    
`;
enum FilterStatus {
    All = "ALL",
    ToBuy = "TO_BUY",
    Bought = "BOUGHT",
}

export const Section = () => {

    const [selectedCategory, setSelectedCategory] = useState("");
    const [inputValue, setInputValue] = useState("");
    const [filter, setFilter] = useState<FilterStatus>(FilterStatus.All);
    const [items, setItems] = useState(DataContent.initialItems || []);
    const [nextId, setNextId] = useState(items.length + 1);
    const [erreur, setErreur] = useState("");


    const CountItems = items.length;
    const ToBuyCount = items.filter((item) => item.bought === false).length;
    const BoughtCount = items.filter((item) => item.bought === true).length;
    const AllBought = items.length > 0 && items.every((item) => item.bought);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
        if (erreur) {
            setErreur("");
        }
    }


    const addNewItem = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        const exists = items.find((item) => item.name.toLowerCase() === inputValue.toLowerCase());

        if (exists) {
            setErreur('"' + inputValue + '" ' + 'is already on your list');
        } else {
            setItems([
                ...items,
                {
                    id: nextId,
                    name: inputValue,
                    category: selectedCategory,
                    bought: false,
                },
            ]);
            setNextId(nextId + 1);
        }

        setInputValue("");

    };

    const handleDelete = (idDelete: number) => {
        setItems(items.filter((item) => item.id !== idDelete));
    };

    const filteredItems = items.filter((item) => {
        if (filter === FilterStatus.ToBuy) {
            return item.bought === false;
        }
        if (filter === FilterStatus.Bought) {
            return item.bought === true;
        }
        return true;
    })

    const handleToggle = (id: number) => {
        setItems(
            items.map((item) =>
                item.id === id ? { ...item, bought: !item.bought } : item
            )
        );
    };
    return (

        <SectionContent>
            <SectionContentTop onSubmit={addNewItem}>

                <InputField value={inputValue} type='text' name='text' onChange={handleChange} placeholder="Add an item ..." />
                <Selector
                    items={DataContent.categories}
                    text="All Categorie"
                    value={selectedCategory}
                    onChange={setSelectedCategory}
                />
                <OptionButton text=' + add' type='submit' color="white" disabled={inputValue.trim() === "" || selectedCategory === ""}
                    bgcolor='#571cb4' fontweight='900' width="100px" />
            </SectionContentTop>
            {erreur && <ErrorMessage>
                <FaExclamationTriangle color="red" size={18} />
                {erreur}
            </ErrorMessage>}
            <SectionContentCenter>

                <OptionButton text={`All (${CountItems})`} type="button"
                    color={filter === FilterStatus.All ? "#ffffff" : "#000000"}
                    radius="12px" cursor="pointer" height="40px"
                    bgcolor={filter === FilterStatus.All ? "#3b82f6" : "#e5eff3"}
                    onClick={() => setFilter(FilterStatus.All)} />

                <OptionButton text={`To Buy (${ToBuyCount})`} type="button"
                    color={filter === FilterStatus.ToBuy ? "#ffffff" : "#000000"}
                    radius="12px" cursor="pointer" height="40px"
                    bgcolor={filter === FilterStatus.ToBuy ? "#3b82f6" : "#e5eff3"}
                    onClick={() => setFilter(FilterStatus.ToBuy)} />

                <OptionButton text={`Bought (${BoughtCount})`} type="button"
                    color={filter === FilterStatus.Bought ? "#ffffff" : "#000000"}
                    radius="12px" cursor="pointer" height="40px"
                    bgcolor={filter === FilterStatus.Bought ? "#3b82f6" : "#e5eff3"}
                    onClick={() => setFilter(FilterStatus.Bought)} />
            </SectionContentCenter>

            <SectionCententFooter>

                <SectionFooterItems>
                    {filteredItems.length === 0 ? (
                        <TextMuted text="No items in this list." color="#6b7280" />
                    ) :
                        filteredItems.map((item) => (
                            <ItemRow key={item.id}>
                                <SectionFooterItem>
                                    <InputField type="checkbox" width="20px" border="#3b82f6" checked={item.bought} onChange={() => handleToggle(item.id)} />
                                    <TextMuted text={item.name} color="#000000" />
                                </SectionFooterItem>

                                <SectionFooterItem>
                                    <OptionButton text={item.category} bgcolor="#b5cdf0" radius="16px"
                                        fontweight='900' color="#571cb4" height="28px" width="80px" />
                                    <MdOutlineDelete color="red" size={18} cursor="pointer" onClick={() => handleDelete(item.id)} />
                                </SectionFooterItem>
                            </ItemRow>
                        ))
                    }

                </SectionFooterItems>
                {AllBought && (
                    <Success>
                        <LuPartyPopper size={18} color="#ea580c" />
                        All done!
                    </Success>
                )}


            </SectionCententFooter>

        </SectionContent>
    )
}