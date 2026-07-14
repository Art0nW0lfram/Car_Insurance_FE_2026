import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Card = styled.div`
  background-color: ${({ theme }) => theme.colors.background.card}; //
  border-radius: 8px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: ${({ theme }) => theme.colors.text.secondary}; //
`;

export const Title = styled.h3`
  font-size: 1rem;
  font-weight: 500;
  margin: 0;
`;

export const Value = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary}; //
`;

export const ActionLink = styled(Link)`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.primary[500]}; //
  text-decoration: none;
  font-weight: 500;
  margin-top: auto;
  
  &:hover {
    text-decoration: underline;
  }
`;