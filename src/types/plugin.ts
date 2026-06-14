export interface RuntimePlugin {
  id: string;

  connect(): Promise<any>;

  read(input: any): Promise<any>;

  write(actions: any[]): Promise<any>;

  health(): Promise<any>;

  billing(): {
    costPerCall: number;
    currency: string;
  };
}
