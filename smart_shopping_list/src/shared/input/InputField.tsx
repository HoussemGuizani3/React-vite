import styled from "styled-components";
import type { PropsInput } from "../type";

const Input = styled.input<{
    $width?: string;
    $height?: string;
    $color?: string;
    $bgcolor?: string;
    $radius?: string;
    $cursor?: string;
}>`
    border: 2px solid #E7E9Eb;
    width: ${(props) => props.$width || "500px"};
    height: ${(props) => props.$height || "40px"};
    color: ${(props) => props.$color || "#1E293B"};
    background-color: ${(props) => props.$bgcolor || "#ffffff"};
    border-radius: ${(props) => props.$radius || "6px"};
    padding: 0 8px;
    
    cursor: ${(props) => props.$cursor || "pointer"};

    &[type="checkbox"] {
        appearance: none;
        -webkit-appearance: none;
        width: 20px;
        height: 20px;
        padding: 0;

        background-color: #ffffff;
        border: 2px solid #571cb4;
        border-radius: 5px;
        cursor: pointer;
        display: inline-grid;
        place-content: center;

        &:hover {
            border-color: #571cb4;
            background-color: #f5f3ff;
        }

        &:checked {
            background-color: #571cb4;
            border-color: #571cb4;
        }

        &:checked::before {
            content: "";
            width: 9px;
            height: 5px;
            border-left: 2.5px solid #ffffff;
            border-bottom: 2.5px solid #ffffff;
            transform: rotate(-45deg);
            margin-bottom: 2px;
        }
    }
`;

export const InputField: React.FunctionComponent<PropsInput> = ({
    value,
    type,
    name,
    placeholder,
    width,
    color,
    radius,
    bgcolor,
    id,
    disabled,
    checked,
    onChange,
}) => {
    return (
        <Input
            id={id}
            value={value}
            type={type}
            name={name}
            placeholder={placeholder}
            disabled={disabled}
            $width={width}
            $color={color}
            $radius={radius}
            $bgcolor={bgcolor}
            checked={checked}
            onChange={onChange}
        />
    );
};