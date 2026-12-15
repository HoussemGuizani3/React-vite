import styled from "styled-components";

const Select = styled.select`
    padding: 8px 12px;
    height: 40px;
    width: 160px;
    background-color: #ffffff;
    padding-right:8px;
    color: #1E293B;
    border-radius: 6px;
    border: 1px solid #E7E9Eb;
    font-size: 14px;
`;

const Option = styled.option`
    background-color: #ffffff;
    
    
`;

interface ListProps {
    items: string[];
    text: string;
    value: string;
    onChange: (value: string) => void;
}

export const Selector: React.FunctionComponent<ListProps> = ({
    items,
    text,
    value,
    onChange,
}) => {
    return (
        <Select value={value} onChange={(e) => onChange(e.target.value)}>
            <Option value="">
                {text}
                </Option>
            {items.map((item, index) => (
                <Option key={index} value={item}>
                    {item}
                </Option>
            ))}
        </Select>
    );
};