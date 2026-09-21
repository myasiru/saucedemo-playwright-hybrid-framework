import { test, expect } from '../../src/fixtures/page.fixtures';
import { apiEndpoints } from '../../src/api/endpoints';
import { apiData } from '../../src/test-data/user.data';

interface LoginSuccessResponse {
  token: string;
}

interface RegisterSuccessResponse {
  id: number;
  token: string;
}

interface ApiErrorResponse {
  error: string;
}

test.describe('ReqRes - Authentication & Registration API Suite', () => {
  test(
    'TC-AUTH-01: Successful user login returns status 200 with JWT authentication token @smoke @api @positive',
    async ({ apiClient }) => {
      const response = await apiClient.post<LoginSuccessResponse>(apiEndpoints.login, {
        data: apiData.validLogin,
      });

      expect(response.status).toBe(200);
      expect(response.ok).toBe(true);
      expect(response.body).toBeDefined();
      expect(response.body.token).toBeTruthy();
      expect(typeof response.body.token).toBe('string');
      expect(response.body.token.length).toBeGreaterThan(10);
    }
  );

  test(
    'TC-AUTH-02: User login without password fails with status 400 Bad Request @regression @api @negative',
    async ({ apiClient }) => {
      const response = await apiClient.post<ApiErrorResponse>(apiEndpoints.login, {
        data: apiData.missingPasswordLogin,
      });

      expect(response.status).toBe(400);
      expect(response.ok).toBe(false);
      expect(response.body).toBeDefined();
      expect(response.body.error).toBe('Missing password');
    }
  );

  test(
    'TC-AUTH-03: User login with unregistered credentials fails with status 400 Bad Request @regression @api @negative',
    async ({ apiClient }) => {
      const response = await apiClient.post<ApiErrorResponse>(apiEndpoints.login, {
        data: apiData.invalidCredentialsLogin,
      });

      expect(response.status).toBe(400);
      expect(response.ok).toBe(false);
      expect(response.body).toBeDefined();
      expect(response.body.error).toContain('user not found');
    }
  );

  test(
    'TC-AUTH-04: Successful user registration returns status 200 with user ID and token @regression @api @positive',
    async ({ apiClient }) => {
      const response = await apiClient.post<RegisterSuccessResponse>(apiEndpoints.register, {
        data: apiData.validRegister,
      });

      expect(response.status).toBe(200);
      expect(response.ok).toBe(true);
      expect(response.body).toBeDefined();
      expect(response.body.id).toBeGreaterThan(0);
      expect(response.body.token).toBeTruthy();
    }
  );
});
