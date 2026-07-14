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
  gap: 0.75rem;
  color: ${({ theme }) => theme.colors.text.primary}; //
  margin-bottom: 0.5rem;
`;

export const Title = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  margin: 0;
`;

export const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const ListItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.text.secondary}; //
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.default}; //
  padding-bottom: 0.5rem;
  
  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`;

export const ItemValue = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.primary}; //
`;

export const ActionLink = styled(Link)`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.primary[500]}; //
  text-decoration: none;
  font-weight: 500;
  margin-top: 0.5rem;
  
  &:hover {
    text-decoration: underline;
  }
`;