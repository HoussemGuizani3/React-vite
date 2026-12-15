import styled from 'styled-components';
import type { Props} from '../Type';


const Text = styled.span<{
    
    $color?: string;
    $size?: string;
    $weight?: string;
    $cursor?: string;
    

}>`
    color: ${props => props.$color || '#242424'};
    size: ${props => props.$size || '16px'};
    weight: ${props => props.$weight || '400'};
    cursor: ${props => props.$cursor || 'none'}
    
    `

export const TextMuted : React.FunctionComponent<Props> = ({text, color, size, weight, cursor}) => {
    return (
        <Text
            $color={color}
            $size={size}
            $weight={weight}
            $cursor={cursor}
        >
            {text}
        </Text>
    )
}