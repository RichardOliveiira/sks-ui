export interface BaseConnection {
  id?: number;
  client_id: string;
  db_type: 'postgres' | 'mongodb';
  connection_string: string;
  target_table: string;
  pk_column: string;
  problem_column: string;
  solution_column: string;
  classification_column?: string;
  last_sync_pk?: string;
  status?: 'pending' | 'processing' | 'ready' | 'error';
}