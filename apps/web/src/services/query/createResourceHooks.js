import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

/**
 * React Query hooks for one resource, with consistent cache keys and cache
 * invalidation after every change.
 *
 * @param {string} resource  cache-key root, e.g. 'exercises'
 * @param {ReturnType<import('../http/createResourceApi').createResourceApi>} api
 */
export function createResourceHooks(resource, api) {
  function useList(params) {
    return useQuery({
      queryKey: [resource, 'list', params],
      queryFn: () => api.list(params),
      placeholderData: keepPreviousData, // keep rows on screen while the next page loads
    });
  }

  function useInvalidatingMutation(mutationFn, options = {}) {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn,
      ...options,
      onSuccess: async (...args) => {
        await queryClient.invalidateQueries({ queryKey: [resource] });
        return options.onSuccess?.(...args);
      },
    });
  }

  const useCreate = (options) => useInvalidatingMutation((body) => api.create(body), options);
  const useUpdate = (options) =>
    useInvalidatingMutation(({ id, data }) => api.update(id, data), options);
  const useRemove = (options) => useInvalidatingMutation((id) => api.remove(id), options);

  return { useList, useCreate, useUpdate, useRemove };
}
