import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

/**
 * @typedef {object} Column
 * @property {string} key                 property to show, unless `render` is given
 * @property {import('react').ReactNode} header
 * @property {(row: object) => import('react').ReactNode} [render]
 * @property {'left'|'right'} [align]
 * @property {'sm'|'md'|'lg'} [hideBelow]   hide the column on screens narrower than this breakpoint
 * @property {import('@mui/material').SxProps} [sx]  extra styles for the body cells
 */

/** Responsive display for a column that only shows from `breakpoint` up. */
const showFrom = (breakpoint) =>
  breakpoint && { display: { xs: 'none', [breakpoint]: 'table-cell' } };

/**
 * Table driven by a column config, with a pager when there is more than one
 * page. Loading, empty and error states are the caller's (wrap it in
 * <QueryState>), so the table only ever renders rows.
 *
 * @param {object} props
 * @param {Column[]} props.columns
 * @param {object[]} props.rows
 * @param {string} props.label             accessible name of the table
 * @param {string} [props.rowKey='id']
 * @param {number} [props.page]
 * @param {number} [props.totalPages]
 * @param {(page: number) => void} [props.onPageChange]
 */
export function DataTable({
  columns,
  rows,
  label,
  rowKey = 'id',
  page,
  totalPages = 1,
  onPageChange,
}) {
  return (
    <Paper variant="outlined">
      <TableContainer>
        <Table aria-label={label}>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.key} align={column.align} sx={showFrom(column.hideBelow)}>
                  {column.header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row[rowKey]} hover>
                {columns.map((column) => (
                  <TableCell
                    key={column.key}
                    align={column.align}
                    sx={[showFrom(column.hideBelow), column.sx]}
                  >
                    {column.render ? column.render(row) : row[column.key]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {totalPages > 1 && (
        <Stack sx={{ alignItems: 'center', py: 1.5, borderTop: 1, borderColor: 'divider' }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_event, next) => onPageChange(next)}
            color="primary"
            shape="rounded"
          />
        </Stack>
      )}
    </Paper>
  );
}
