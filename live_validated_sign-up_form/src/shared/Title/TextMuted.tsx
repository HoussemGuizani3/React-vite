import styled from "styled-components"
import type { Props } from "../Type"

const Text = styled.span<{
    $color?: string;
    $size?: string;
    $fontweight?: string;


}>`
    color: ${props => props.$color || '#242424'};
    font-size: ${props => props.$size || '24px'};
    font-weight: ${props => props.$fontweight || '400'};
   
`;

export const TextMuted: React.FunctionComponent<Props> = ({ text, color, size, fontweight }) => {
    return (
        <Text
            $color={color}
            $size={size}
            $fontweight={fontweight}
            >
            {text}
        </Text>
    )
}

