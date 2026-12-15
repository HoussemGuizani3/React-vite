
import styled from "styled-components"
import type { Props } from "../Type";

const TitleSpan = styled.h1`
    color: #242424;
    weight: 700;

`;


export const Title: React.FunctionComponent<Props> = ({text}) => {
    return(
        <TitleSpan>
            {text}
        </TitleSpan>
    )
}