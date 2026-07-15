import { ArrowRight } from 'lucide-react';
import {
  Card,
  IconWrapper,
  Content,
  Title,
  Value,
  ActionLink,
} from './StatisticCard.styles';
import type { StatisticCardProps } from './StatisticCard.types';

export const StatisticCard = ({
  title,
  value,
  icon,
  navigateTo,
  linkText,
  variant = 'primary',
}: StatisticCardProps) => {
  return (
    <Card data-testid={`statistic-card-${title}`}>
      <IconWrapper $variant={variant}>
        {icon}
      </IconWrapper>
      <Content>
        <Title>{title}</Title>
        <Value>{value}</Value>
        {navigateTo && linkText && (
          <ActionLink to={navigateTo} data-testid={`link-${title}`}>
            {linkText} <ArrowRight size={14} />
          </ActionLink>
        )}
      </Content>
    </Card>
  );
};