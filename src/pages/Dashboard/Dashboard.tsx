import { useEffect, useState } from 'react';
import { Users, Car, ShieldCheck, AlertCircle, User } from 'lucide-react';
import { StatisticCard, SummaryCard } from '../../components/dashboard';
import { getCars } from '../../api/cars/getCars'; 
import { getOwners } from '../../api/owners/getOwners';
import { ROUTE_PATHS } from '../../constants/routes';

import { 
  Container, 
  PageHeader, 
  PageTitle, 
  PageSubtitle, 
  Grid, 
  SummaryGrid 
} from './Dashboard.styles';

export const Dashboard = () => {
  const [stats, setStats] = useState({ 
    owners: 0, 
    cars: 0,
    carsByCategory: { EURO3: 0, EURO4: 0, EURO5: 0, EURO6: 0, HYBRID: 0, ELECTRIC: 0 },
    ownersByLicense: { A: 0, B: 0, C: 0, D: 0, E: 0, NONE: 0 }
  });

  useEffect(() => {
    Promise.all([getCars(), getOwners()])
      .then(([carsResponse, ownersResponse]) => {
        const carsList = carsResponse.items;
        const ownersList = ownersResponse.items;

        // 1. Calculăm mașinile pe categorii
        const carsCategoryCount = { EURO3: 0, EURO4: 0, EURO5: 0, EURO6: 0, HYBRID: 0, ELECTRIC: 0 };
        carsList.forEach(car => {
          if (car.category && carsCategoryCount[car.category] !== undefined) {
            carsCategoryCount[car.category]++;
          }
        });

        // 2. Calculăm proprietarii pe categorii de permis
        const ownersCategoryCount = { A: 0, B: 0, C: 0, D: 0, E: 0, NONE: 0 };
        ownersList.forEach(owner => {
          const cat = owner.driver_license_cat;
          // Dacă este null sau explicit 'NONE', îl încadrăm la NONE
          if (!cat || cat === 'NONE') {
            ownersCategoryCount.NONE++;
          } else if (ownersCategoryCount[cat] !== undefined) {
            ownersCategoryCount[cat]++;
          }
        });

        // 3. Actualizăm starea generală
        setStats({
          cars: carsList.length,
          owners: ownersList.length,
          carsByCategory: carsCategoryCount,
          ownersByLicense: ownersCategoryCount,
        });
      })
      .catch((err) => console.error("Error loading dashboard data:", err));
  }, []);

  return (
    <Container>
      <PageHeader>
        <PageTitle>Dashboard</PageTitle>
        <PageSubtitle>Overview of your car insurance application</PageSubtitle>
      </PageHeader>

      <Grid>
        <StatisticCard
          title="Total Owners"
          value={stats.owners}
          icon={<Users size={28} strokeWidth={1.5} />}
          variant="primary"
          navigateTo={ROUTE_PATHS.OWNERS}
          linkText="View all owners"
        />
        <StatisticCard
          title="Total Cars"
          value={stats.cars}
          icon={<Car size={28} strokeWidth={1.5} />}
          variant="primary"
          navigateTo={ROUTE_PATHS.CARS}
          linkText="View all cars"
        />
        <StatisticCard
          title="Insured Cars"
          value="-" 
          icon={<ShieldCheck size={28} strokeWidth={1.5} />}
          variant="success"
          linkText="View policies"
        />
        <StatisticCard
          title="Uninsured Cars"
          value="-"
          icon={<AlertCircle size={28} strokeWidth={1.5} />}
          variant="warning"
          linkText="View cars"
        />
      </Grid>

      <SummaryGrid>
        <SummaryCard
          title="Cars by Category"
          subtitle="Number of cars"
          icon={<Car size={20} />}
          navigateTo={ROUTE_PATHS.CARS}
          linkText="View all cars"
          items={[
            { label: 'EURO3', value: stats.carsByCategory.EURO3 },
            { label: 'EURO4', value: stats.carsByCategory.EURO4 },
            { label: 'EURO5', value: stats.carsByCategory.EURO5 },
            { label: 'EURO6', value: stats.carsByCategory.EURO6 },
            { label: 'Hybrid', value: stats.carsByCategory.HYBRID },
            { label: 'Electric', value: stats.carsByCategory.ELECTRIC },
          ]}
        />
        <SummaryCard
          title="Owners by Driver's Licence Category"
          subtitle="Number of owners"
          icon={<User size={20} />}
          navigateTo={ROUTE_PATHS.OWNERS}
          linkText="View all owners"
          items={[
            { label: 'A', value: stats.ownersByLicense.A },
            { label: 'B', value: stats.ownersByLicense.B },
            { label: 'C', value: stats.ownersByLicense.C },
            { label: 'D', value: stats.ownersByLicense.D },
            { label: 'E', value: stats.ownersByLicense.E },
            { label: 'None', value: stats.ownersByLicense.NONE },
          ]}
        />
      </SummaryGrid>
    </Container>
  );
};