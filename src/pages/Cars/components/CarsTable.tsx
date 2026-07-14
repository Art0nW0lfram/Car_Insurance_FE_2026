import { useState } from 'react';
import type { Car } from '../../../api/cars/types';
import { Button } from '../../../components/Button';
import { Modal } from '../../../components/Modal';
import { Table } from '../../../components/Table';
import type { TablePaginationState } from '../../../components/Table/types';
import type { SelectOption } from '../../../types/common';
import { deleteCar } from '../../../api/cars/deleteCar';

import {
  CAR_PAGE_SIZE_OPTIONS,
  carColumns,
} from '../constants';
import type {
  CarsFilters,
  CarsTableRow,
} from '../types';

interface CarsTableProps {
  cars: Car[];
  categoryOptions: SelectOption[];
  errorMessage: string;
  filters: CarsFilters;
  hasNextCarsPage: boolean;
  isLoading: boolean;
  makeOptions: SelectOption[];
  modelOptions: SelectOption[];
  pagination: TablePaginationState;
  onFilterChange: (
    filterName: keyof CarsFilters,
    value: string | string[]
  ) => void;
  onPaginationChange: (pagination: TablePaginationState) => void;
  onRetry: () => void;
  onViewCar: (car: Car) => void;
}

export const CarsTable = ({
  cars,
  categoryOptions,
  errorMessage,
  filters,
  hasNextCarsPage,
  isLoading,
  makeOptions,
  modelOptions,
  pagination,
  onFilterChange,
  onPaginationChange,
  onRetry,
  onViewCar,
}: CarsTableProps) => {

  // --- STĂRILE PENTRU MODALUL DE ȘTERGERE ---
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [carIdToDelete, setCarIdToDelete] = useState<string | null>(null);

  // Funcția pentru butonul Cancel din Modal
  const handleCancelDelete = () => {
    setIsDeleteModalOpen(false);
    setCarIdToDelete(null);
  };

  // Funcția pentru butonul Yes din Modal (Apelează Backend-ul)
  const handleConfirmDelete = async () => {
    if (!carIdToDelete) return;

    try {
      await deleteCar(carIdToDelete); 
      setIsDeleteModalOpen(false);
      setCarIdToDelete(null);
      
      // Reîncărcăm tabelul după ce mașina a fost ștearsă
      onRetry(); 
    } catch (error) {
      console.error("A apărut o eroare la ștergerea mașinii:", error);
    }
  };

  // --- CONSTRUIREA RÂNDURILOR DIN TABEL ---
  const tableData: CarsTableRow[] = cars.map((car) => ({
    ...car,
    ownerName: car.owner.name,
    actions: (
      <div style={{ display: 'flex', gap: '8px' }}>
        <Button
          type="button"
          variant="secondary"
          data-testid={`view-car-${car.id}`}
          onClick={(event) => {
            event.stopPropagation();
            onViewCar(car);
          }}
        >
          View
        </Button>
        
        {/* BUTONUL DE DELETE ADAUGAT AICI */}
        <Button
          type="button"
          variant="primary" // Poti folosi 'danger' daca ai configurat in tema ta
          data-testid={`delete-car-${car.id}`}
          onClick={(event) => {
            event.stopPropagation(); 
            setCarIdToDelete(car.id);
            setIsDeleteModalOpen(true);
          }}
        >
          Delete
        </Button>
      </div>
    ),
  }));

  return (
    <>
      <Table
        columns={carColumns}
        data-testid="cars-table"
        data={tableData}
        emptyMessage="No cars found."
        errorMessage={errorMessage}
        isLoading={isLoading}
        loadingMessage="Loading cars..."
        onRowClick={onViewCar}
        onRetry={onRetry}
        filters={[
          {
            columnKey: 'make',
            type: 'radio',
            name: 'make',
            label: 'Manufacturer/Brand',
            value: filters.make,
            options: makeOptions,
            showAllOption: true,
            onChange: (value) => onFilterChange('make', value),
          },
          {
            columnKey: 'model',
            type: 'radio',
            name: 'model',
            label: 'Model',
            value: filters.model,
            options: modelOptions,
            showAllOption: true,
            onChange: (value) => onFilterChange('model', value),
          },
          {
            columnKey: 'category',
            type: 'radio',
            name: 'category',
            label: 'Emission category',
            value: filters.category,
            options: categoryOptions,
            showAllOption: true,
            onChange: (value) =>
              onFilterChange('category', value),
          },
        ]}
        pagination={{
          ...pagination,
          hasNextPage: hasNextCarsPage,
          sizeOptions: CAR_PAGE_SIZE_OPTIONS,
          onChange: onPaginationChange,
        }}
      />

      {/* MODALUL PENTRU CONFIRMAREA ȘTERGERII */}
      <Modal 
        isOpen={isDeleteModalOpen}
        title="Confirm Delete"
        description="Are you sure you want to delete this car? This action cannot be undone."
        onClose={handleCancelDelete}
        secondaryCta={{
          label: 'Cancel',
          onClick: handleCancelDelete,
          variant: 'secondary'
        }}
        primaryCta={{
          label: 'Yes',
          onClick: handleConfirmDelete,
          variant: 'primary' 
        }}
      />
    </>
  );
};