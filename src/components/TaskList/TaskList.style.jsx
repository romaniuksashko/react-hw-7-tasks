import styled from "styled-components";

export const Adding = styled.div`
  display: flex;
  gap: 5px;
  margin-bottom: 15px;
`;

export const Input = styled.input`
  padding: 10px 5px;
  flex-grow: 3;
  border: green 3px solid;
  border-radius: 10px;
  background-color: #005300;
`;

export const Button = styled.button`
  flex-grow: 1;
  border: none;
  border-radius: 10px;
  background-color: #003b6f;
  font-weight: 900;
  color: #d6d6d6;
`;

export const HeadCell = styled.th`
  outline: #934adc 3px solid;
  background-color: #4f2974;
  color: #d6d6d6;
`;

export const Cell = styled.td`
  outline: #bebebe 3px solid;
  padding: 5px 10px;
  background-color: #413e26;
`;
