import {
  Card,
  Header,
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
}: StatisticCardProps) => {
  return (
    <Card data-testid={`statistic-card-${title}`}>
      <Header>
        <Title>{title}</Title>
        {icon}
      </Header>
      <Value>{value}</Value>
      {navigateTo && (
        <ActionLink to={navigateTo} data-testid={`link-${title}`}>
          View Details &rarr;
        </ActionLink>
      )}
    </Card>
  );
};