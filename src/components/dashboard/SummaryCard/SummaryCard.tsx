import { ArrowRight } from 'lucide-react';
import {
  Card,
  Header,
  HeaderText,
  Title,
  Subtitle,
  IconWrapper,
  List,
  ListItem,
  ItemValue,
  Footer,
  ActionLink,
} from './SummaryCard.styles';
import type { SummaryCardProps } from './SummaryCard.types';

export const SummaryCard = ({
  title,
  subtitle,
  icon,
  items,
  navigateTo,
  linkText,
}: SummaryCardProps) => {
  return (
    <Card data-testid={`summary-card-${title}`}>
      <Header>
        <HeaderText>
          <Title>{title}</Title>
          {subtitle && <Subtitle>{subtitle}</Subtitle>}
        </HeaderText>
        <IconWrapper>{icon}</IconWrapper>
      </Header>
      
      <List>
        {items.map((item) => (
          <ListItem key={item.label}>
            <span>{item.label}</span>
            <ItemValue>{item.value}</ItemValue>
          </ListItem>
        ))}
      </List>

      {navigateTo && linkText && (
        <Footer>
          <ActionLink to={navigateTo} data-testid={`link-${title}`}>
            {linkText} <ArrowRight size={16} />
          </ActionLink>
        </Footer>
      )}
    </Card>
  );
};