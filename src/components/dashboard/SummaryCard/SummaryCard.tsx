import {
  Card,
  Header,
  Title,
  List,
  ListItem,
  ItemValue,
  ActionLink,
} from './SummaryCard.styles';
import type { SummaryCardProps } from './SummaryCard.types';

export const SummaryCard = ({
  title,
  icon,
  items,
  navigateTo,
}: SummaryCardProps) => {
  return (
    <Card data-testid={`summary-card-${title}`}>
      <Header>
        {icon}
        <Title>{title}</Title>
      </Header>
      
      <List>
        {items.map((item) => (
          <ListItem key={item.label}>
            <span>{item.label}</span>
            <ItemValue>{item.value}</ItemValue>
          </ListItem>
        ))}
      </List>

      {navigateTo && (
        <ActionLink to={navigateTo} data-testid={`link-${title}`}>
          View All &rarr;
        </ActionLink>
      )}
    </Card>
  );
};