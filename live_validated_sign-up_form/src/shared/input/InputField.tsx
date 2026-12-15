import styled from "styled-components";
import type { PropsInput } from "../Type";

const Input = styled.input<{
    $color?: string;
    $fontweight?: string;
    $border?: string;

}>`
    color: ${props => props.$color || "#242424"};
    font-weight: ${props => props.$fontweight || "400"};
    width: 500px;
    height: 40px;
    border-radius: 8px;
    border: ${props => props.$border || "1px solid #242424"};
    padding-left: 8px;
    size:16px;
`;

export const InputField: React.FunctionComponent<PropsInput> = ({
    type,
    value,
    name,
    placeholder,
    onChange,
    color,
    fontweight,
    border,
    onBlur,
}) => {
    return (
        <Input
            value={value}
            placeholder={placeholder}
            type={type}
            name={name}
            onChange={onChange}
            $color={color}
            $fontweight={fontweight}
            $border={border}
            onBlur={onBlur}
        />
    );
};