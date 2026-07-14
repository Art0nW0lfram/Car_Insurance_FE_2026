import { useEffect, useState } from 'react';
import { User, Car, ShieldCheck, AlertCircle, List, IdCard } from 'lucide-react';
import { StatisticCard, SummaryCard } from '../../components/dashboard';

// Atenție: Verifică dacă aceste fișiere există la această cale. 
// Dacă API-ul este direct în 'src/api/cars.ts', șterge '/index' sau '/types' din cale.
import { getCars } from '../../api/cars/getCars'; 
import { getOwners } from '../../api/owners/getOwners';

import { Container, Grid, SummaryGrid } from './Dashboard.styles';

export const Dashboard = () => {
  const [stats, setStats] = useState({ owners: 0, cars: 0 });

  useEffect(() => {
    Promise.all([getCars(), getOwners()])
      .then(([carsResponse, ownersResponse]) => {
        setStats({
          cars: carsResponse.items.length,
          owners: ownersResponse.items.length,
        });
      })
      .catch((err) => console.error("Error loading dashboard data:", err));
  }, []);

  return (
    <Container>
      <Grid>
        <StatisticCard
          title="Total Owners"
          value={stats.owners}
          icon={<User size={24} />}
        />
        <StatisticCard
          title="Total Cars"
          value={stats.cars}
          icon={<Car size={24} />}
        />
        <StatisticCard
          title="Insured Cars"
          value="-" 
          icon={<ShieldCheck size={24} />}
        />
        <StatisticCard
          title="Uninsured Cars"
          value="-"
          icon={<AlertCircle size={24} />}
        />
      </Grid>

      <SummaryGrid>
        <SummaryCard
          title="Cars by Category"
          icon={<List size={24} />}
          items={[
            { label: 'EURO3', value: 0 },
            { label: 'EURO4', value: 0 },
            { label: 'EURO5', value: 0 },
            { label: 'EURO6', value: 0 },
            { label: 'Hybrid', value: 0 },
            { label: 'Electric', value: 0 },
          ]}
        />
        <SummaryCard
          title="Owners by Licence Category"
          icon={<IdCard size={24} />}
          items={[
            { label: 'A', value: 0 },
            { label: 'B', value: 0 },
            { label: 'C', value: 0 },
            { label: 'D', value: 0 },
            { label: 'E', value: 0 },
            { label: 'None', value: 0 },
          ]}
        />
      </SummaryGrid>
    </Container>
  );
};