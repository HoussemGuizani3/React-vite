import styled from "styled-components";
import type { PropsInput } from "../Type";

const Input = styled.input<{
    $width?: string;
    $height?: string;
    $color?: string;
    $bgcolor?: string;
    $radius?: string;
    $cursor?: string;
}>`
    border: 2px solid #E7E9Eb;
    width: ${(props) => props.$width || "660px"};
    height: ${(props) => props.$height || "40px"};
    color: ${(props) => props.$color || "#1E293B"};
    background-color: ${(props) => props.$bgcolor || "#ffffff"};
    border-radius: ${(props) => props.$radius || "6px"};
    padding: 0 8px;
    cursor: ${(props) => props.$cursor || "pointer"};

    }
    ${(props) =>
        props.type === "checkbox" &&
        `
        appearance: none;
        -webkit-appearance: none;
        border: 2px solid #cbd5e1;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;

        &:checked {
            background-color: #571cb4;
            border-color: #571cb4;
        }

        &:checked::before {
            content: "✓";
            color: white;
            font-size: 14px;
            font-weight: bold;
        }
    `}
    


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