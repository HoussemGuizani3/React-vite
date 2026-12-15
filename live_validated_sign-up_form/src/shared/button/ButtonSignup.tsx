import styled from "styled-components";
import type { Props } from "../Type";

const Button = styled.button<{
    $bgcolor?: string;
}>`
    color: #ffffff;
    background-color: ${props => props.$bgcolor || '#9ca3af'};
    width: 500px;
    height: 40px;
    border-radius: 16px;
    border: none;
    cursor: pointer;

    &:disabled {
        cursor: not-allowed;
    }
`;

export const ButtonSignup: React.FunctionComponent<Props> = ({
    text,
    type,
    disabled,
    bgcolor,
    onClick,
}) => {
    return (
        <Button
            type={type}
            disabled={disabled}
            onClick={onClick}
            $bgcolor={bgcolor}
        >
            {text}
        </Button>
    );
};