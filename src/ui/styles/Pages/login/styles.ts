import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 24px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 400px;
  padding: 32px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.secondary};
  background-color: ${({ theme }) => theme.colors.backgrounds.tertiary};

  h1 {
    text-align: center;
    color: ${({ theme }) => theme.colors.text.tertiary};
  }
`;

export const ErrorMessage = styled.p`
  margin: 0;
  font-size: 0.875rem;
  color: #e74c3c;
`;

export const Hint = styled.p`
  margin: 0;
  font-size: 0.875rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.text.quaternary};
`;
