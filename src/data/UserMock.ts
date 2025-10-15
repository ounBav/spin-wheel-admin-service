// mockData.ts
export const mockUsersResponse = {
  status: 200,
  message: "ok",
  meta: {
    limit: 10,
    offset: 0,
    total: 1,
  },
  data: [
    {
      id: 1,
      username: "admin",
      name: "System Admin",
      email: "admin@spinwheel.com",
      role: {
        id: 1,
        name: "ADMIN",
        description: "Administrator role",
        permissionGroups: [
          {
            id: 1,
            name: "PERMISSION",
            displayOrder: 1,
            permissions: [
              { id: 7, code: "UPDATE_PERMISSION", name: "UPDATE_PERMISSION", description: "" },
              { id: 8, code: "DELETE_PERMISSION", name: "DELETE_PERMISSION", description: "" },
              { id: 6, code: "VIEW_PERMISSION", name: "VIEW_PERMISSION", description: "" },
              { id: 5, code: "CREATE_PERMISSION", name: "CREATE_PERMISSION", description: "" }
            ]
          },
          // ... repeat other permission groups as needed
        ]
      }
    }
  ]
};
