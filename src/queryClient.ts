import { QueryClient } from '@tanstack/react-query';
import { queryClientConfig } from './config/queryClientConfig';

export const queryClient = new QueryClient(queryClientConfig);
