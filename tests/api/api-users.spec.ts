import { test, expect } from '../../src/fixtures/page.fixtures';
import { apiEndpoints } from '../../src/api/endpoints';
import { apiData } from '../../src/test-data/user.data';

interface UserRecord {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

interface UserListResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: UserRecord[];
}

interface SingleUserResponse {
  data: UserRecord;
}

interface CreateUserResponse {
  name: string;
  job: string;
  id: string;
  createdAt: string;
}

interface UpdateUserResponse {
  name: string;
  job: string;
  updatedAt: string;
}

test.describe('ReqRes - User CRUD Operations API Suite', () => {
  test(
    'TC-USER-01: GET users list returns 200 OK with pagination and valid user items @smoke @api',
    async ({ apiClient }) => {
      const response = await apiClient.get<UserListResponse>(apiEndpoints.users, {
        params: { page: 2 },
      });

      expect(response.status).toBe(200);
      expect(response.ok).toBe(true);
      expect(response.body.page).toBe(2);
      expect(response.body.data.length).toBeGreaterThan(0);

      const firstUser = response.body.data[0];
      expect(firstUser).toHaveProperty('id');
      expect(firstUser).toHaveProperty('email');
      expect(firstUser).toHaveProperty('first_name');
      expect(firstUser).toHaveProperty('last_name');
      expect(firstUser.email).toContain('@');
    }
  );

  test(
    'TC-USER-02: GET single user by ID returns 200 OK with target profile details @smoke @api',
    async ({ apiClient }) => {
      const targetUserId = 2;
      const response = await apiClient.get<SingleUserResponse>(apiEndpoints.userById(targetUserId));

      expect(response.status).toBe(200);
      expect(response.ok).toBe(true);
      expect(response.body.data.id).toBe(targetUserId);
      expect(response.body.data.first_name).toBe('Janet');
      expect(response.body.data.last_name).toBe('Weaver');
      expect(response.body.data.email).toBe('janet.weaver@reqres.in');
    }
  );

  test(
    'TC-USER-03: GET non-existing user returns 404 Not Found edge case @regression @api @negative',
    async ({ apiClient }) => {
      const nonExistingId = 99999;
      const response = await apiClient.get<Record<string, unknown>>(apiEndpoints.userById(nonExistingId));

      expect(response.status).toBe(404);
      expect(response.ok).toBe(false);
      expect(response.body).toEqual({});
    }
  );

  test(
    'TC-USER-04: POST create user returns 201 Created with generated identifier and timestamp @smoke @api @positive',
    async ({ apiClient }) => {
      const payload = apiData.createUser;
      const response = await apiClient.post<CreateUserResponse>(apiEndpoints.users, {
        data: payload,
      });

      expect(response.status).toBe(201);
      expect(response.ok).toBe(true);
      expect(response.body.name).toBe(payload.name);
      expect(response.body.job).toBe(payload.job);
      expect(response.body.id).toBeTruthy();
      expect(response.body.createdAt).toBeTruthy();
    }
  );

  test(
    'TC-USER-05: PUT update user modifies details and returns 200 OK with updated timestamp @regression @api',
    async ({ apiClient }) => {
      const userId = 2;
      const payload = apiData.updateUser;
      const response = await apiClient.put<UpdateUserResponse>(apiEndpoints.userById(userId), {
        data: payload,
      });

      expect(response.status).toBe(200);
      expect(response.ok).toBe(true);
      expect(response.body.name).toBe(payload.name);
      expect(response.body.job).toBe(payload.job);
      expect(response.body.updatedAt).toBeTruthy();
    }
  );

  test(
    'TC-USER-06: DELETE user returns 204 No Content status code @regression @api',
    async ({ apiClient }) => {
      const userId = 2;
      const response = await apiClient.delete<string>(apiEndpoints.userById(userId));

      expect(response.status).toBe(204);
      expect(response.ok).toBe(true);
    }
  );
});
