import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { describe, it, expect } from 'vitest';

describe('API calls', () => {
  it('should mock external API', async () => {
    const mock = new MockAdapter(axios);
    mock.onGet('/api/some-endpoint').reply(200, { success: true });

    const response = await axios.get('/api/some-endpoint');
    expect(response.data).toEqual({ success: true });
  });
});