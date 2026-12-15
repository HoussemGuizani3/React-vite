import styled from 'styled-components';
import type {Props} from '../type'

const Button = styled.button<{
    $bgcolor?: string;
    $color?: string;
    $width?: string;
    $height?: string;
    $radius?: string;
    $border?: string;
    $fontweight?: string;

}>`
    background-color: ${props => props.$bgcolor || '#bbdcf1'};
    color: ${props => props.$color || '#000000'};
    width: ${props => props.$width || '120px'};
    height: ${props => props.$height || '40px'};
    border-radius: ${props => props.$radius || '6px'};
    border: none;
    font-weight: ${props => props.$fontweight || '400'};

    cursor: pointer;
    
    &:disabled {
        cursor : not-allowed;
        }
    
    `
export const OptionButton: React.FunctionComponent<Props> = ({
    id,
    text,
    type,
    disabled,
    bgcolor,
    color,
    width,
    height,
    radius,
    border,
    fontweight,
   
    onClick
}) => {
    return(
        <Button
            id={id}
            type={type}
            onClick={onClick} 
            disabled={disabled}
            $bgcolor={bgcolor}
            $color={color}
            $width={width}
            $height={height}
            $radius={radius}
            $border={border}
            $fontweight={fontweight}

        >
            {text}
        </Button>
    )
}