import { DataGrid, GridColDef, GridSlotsComponent } from '@mui/x-data-grid';
import { CSSProperties, useEffect, useState } from 'react';
import { DataGridPropsWithoutDefaultValue } from '@mui/x-data-grid/internals';
import CustomPagination from 'Components/CustomPagination/CustomPagination';
import { useMantineThemeValues } from 'Lib/useMantineThemeValues';

interface TableComponentProps extends DataGridPropsWithoutDefaultValue {
  columns: GridColDef<any>[];
  rows: Array<any>;
  rowCount: number;
  page: number;
  maxPage: any;
  updatePageParams: (page: number) => void;
  limit: number;
  loading: boolean;
  slots?: Partial<GridSlotsComponent>;
  style?: CSSProperties;
  rowHeight?: number;
}

export default function TableComponent({
  columns,
  rows,
  rowCount,
  maxPage,
  page,
  updatePageParams,
  loading,
  limit,
  style,
  slots,
  rowHeight,
  ...tableProps
}: TableComponentProps) {
  const [key, setKey] = useState(0);
  const themeValues = useMantineThemeValues();

  useEffect(() => {
    setKey((prevKey) => prevKey + 1);
  }, [rows]);

  return (
    <div className={`flex justify-center items-center flex-col md:h-[calc(100vh-250px)] max-h-[calc(100vh-180px)] w-full ${themeValues.colorScheme === 'dark' ? 'bg-dark-7' : 'bg-white'}`}>
      <DataGrid
        data-testid='list-table'
        className='w-full'
        key={key}
        disableVirtualization={true}
        rows={rows}
        columns={columns}
        rowCount={rowCount ?? 0}
        paginationMode='server'
        isRowSelectable={() => false}
        rowHeight={rowHeight}
        sx={{
          borderRadius: '1.2rem',
          overflow: 'auto',
          fontFamily: themeValues.fontFamily,
          backgroundColor: themeValues.backgroundColor,
          color: themeValues.textColor,

          '.MuiDataGrid-columnHeader': {
            backgroundColor: themeValues.colorScheme === 'light' 
              ? '#f5f5f5' 
              : themeValues.backgroundColor,
            color: themeValues.textColor,
          },

          '.MuiDataGrid-scrollbarFiller.MuiDataGrid-scrollbarFiller--header': {
            display: 'none',
          },
          
          '.MuiDataGrid-columnHeader:focus': {
            outline: '0',
            border: 0,
          },

          '.MuiDataGrid-filler': {
            backgroundColor: themeValues.backgroundColor,
          },

          '.MuiDataGrid-row': {
            backgroundColor: themeValues.backgroundColor,
            color: themeValues.textColor,
            '&:hover': {
              backgroundColor: themeValues.hoverColor,
            },
          },
          
          '.MuiDataGrid-footerContainer': {
            background: 'transparent !important',
            color: themeValues.textColor,
          },
          
          ...style,
        }}
        initialState={{
          pagination: {
            paginationModel: { page },
          },
        }}
        loading={loading}
        slots={{
          pagination: () => (
            <CustomPagination
              rowCount={rowCount}
              total={maxPage ?? 0}
              page={page}
              updatePageParams={updatePageParams}
              limit={limit}
              currentPageDataCount={rows.length}
            />
          ),
          ...slots,
        }}
        pageSizeOptions={[10, 25]}
        {...tableProps}
      />
    </div>
  );
}
