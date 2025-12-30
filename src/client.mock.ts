import { Client } from './client.entity';

export const mockClient: Partial<Client> = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  balance: 1000.50,
  card_number: '1234567890',
  isActive: true,
  additional_info: JSON.stringify({
    phone: '+1234567890',
    address: '123 Main St',
    city: 'New York',
  }),
  family_members: ['Jane Doe', 'Bob Doe'],
};

export const createMockClient = (overrides?: Partial<Client>): Partial<Client> => {
  return {
    ...mockClient,
    ...overrides,
  };
};

