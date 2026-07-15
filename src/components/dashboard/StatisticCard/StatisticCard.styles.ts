import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Card = styled.div`
  background-color: ${({ theme }) => theme.colors.background.card};
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
`;

export const IconWrapper = styled.div<{ $variant?: 'primary' | 'success' | 'warning' }>`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme, $variant }) => {
    if ($variant === 'success') return '#F0FDF4'; 
    if ($variant === 'warning') return '#FFFBEB';
    return theme.colors.primary[50];
  }};
  color: ${({ theme, $variant }) => {
    if ($variant === 'success') return theme.colors.success;
    if ($variant === 'warning') return theme.colors.warning;
    return theme.colors.primary[600];
  }};
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
`;

export const Title = styled.h3`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text.secondary};
  margin: 0 0 0.5rem 0;
`;

export const Value = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0 0 0.75rem 0;
`;

export const ActionLink = styled(Link)`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text.secondary};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary[600]};
  }
`;