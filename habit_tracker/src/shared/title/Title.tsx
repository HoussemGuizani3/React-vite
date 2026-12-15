import styled from "styled-components";
import type {Props} from "../Type"

const TitleSpan = styled.span<{
    $color?: string;
    $size?: string;
    $fontfamily?: string;
    $fontweight?: string;
}>`
    color : ${props => props.$color || '#242424'};
    font-size : ${props => props.$size || '16px'};
    font-family : ${props => props.$fontfamily || 'sans-serif'};
    font-weight : ${props => props.$fontweight || '900'};
    `;


export const Title: React.FunctionComponent<Props> = ({ text, color, size, fontfamily, fontweight }) => {
    return (
        <TitleSpan
            $color={color}
            $size={size}
            $fontfamily={fontfamily}
            $fontweight={fontweight}
        >
            {text}
        </TitleSpan>
    )
}