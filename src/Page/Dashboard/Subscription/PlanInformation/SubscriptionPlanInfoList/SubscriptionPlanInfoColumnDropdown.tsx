import { Button, Checkbox, Menu, Tooltip } from '@mantine/core';
import { IoMdSettings } from 'react-icons/io';
import { ColumnKeys, NonFilterableColumn } from '../types';
import { FormControlLabel } from '@mui/material';
import { GridColDef } from '@mui/x-data-grid';
import { useAppSelector } from 'Lib/Store/hooks';

export default function SubscriptionPlanInfoColumnDropdown({
  visibleColumns,
  columns,
  handleToggle,
}: {
  visibleColumns: Record<ColumnKeys, boolean>;
  columns: GridColDef[];
  handleToggle: (columnField: ColumnKeys) => void;
}) {
  const filters = useAppSelector((state) => state.subscription.subscriptionPlanFilter);

  return (
    <div className=' relative'>
      <Menu
        shadow='md'
        width={200}>
        <Tooltip label='Column Editor'>
          <Menu.Target>
            <Button variant='subtle'>
              <IoMdSettings />
            </Button>
          </Menu.Target>
        </Tooltip>

        <Menu.Dropdown>
          {[...columns].map((column, index) => (
            <Menu.Item key={index}>
              <FormControlLabel
                key={column.field}
                control={
                  <Checkbox
                    disabled={
                      filters.fromStash
                        ? Object.values(NonFilterableColumn).includes(column.field as NonFilterableColumn)
                        : Object.values(NonFilterableColumn).includes(column.field as NonFilterableColumn) ||
                          column.field === 'deletedAt'
                    }
                    className='p-2'
                    onChange={() => handleToggle(column.field as ColumnKeys)}
                    onClick={(e) => e.stopPropagation()}
                    checked={visibleColumns[column.field as ColumnKeys]}
                  />
                }
                onClick={(e) => e.stopPropagation()}
                label={column.headerName}
              />
            </Menu.Item>
          ))}
        </Menu.Dropdown>
      </Menu>
    </div>
  );
}
