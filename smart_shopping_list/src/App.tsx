import styled from "styled-components";
import { NavBar } from "./component/NavBar";
import { Section } from "./component/Section";



const PageWrapper = styled.div`
  height: 90vh;
  background-color: #eef1f8;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: flex-start;
  padding: 40px 16px;
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  background-color: #ffffff;
  border-radius: 20px;
  padding: 28px 32px;
  box-shadow: 
      0 10px 25px -5px rgba(15, 23, 42, 0.08),
      0 4px 10px -2px rgba(15, 23, 42, 0.04);
`;



export const App = () => {

  
  return (
    <PageWrapper>
      <Container>
        <NavBar />
        <Section />
      </Container>
    </PageWrapper>
  );
};