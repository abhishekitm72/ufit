import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CircularProgress from '@mui/material/CircularProgress';
import ErrorOutlinedIcon from '@mui/icons-material/ErrorOutlined';
import { EmptyState } from './EmptyState';

/**
 * The loading → error → empty → content sequence every data screen needs.
 *
 * @param {object} props
 * @param {import('@tanstack/react-query').UseQueryResult} props.query
 * @param {boolean} [props.isEmpty]
 * @param {import('react').ReactNode} [props.empty]  shown when isEmpty
 * @param {import('react').ReactNode} props.children
 */
export function QueryState({ query, isEmpty = false, empty = null, children }) {
  if (query.isPending) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress aria-label="Loading" />
      </Box>
    );
  }

  if (query.isError) {
    return (
      <Card>
        <EmptyState
          icon={ErrorOutlinedIcon}
          title="We couldn't load this"
          description={query.error.message}
          action={
            <Button variant="outlined" onClick={() => query.refetch()}>
              Try again
            </Button>
          }
        />
      </Card>
    );
  }

  return isEmpty ? empty : children;
}
