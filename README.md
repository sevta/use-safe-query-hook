# use-safe-query

A type-safe React hook for data fetching with loading and error states.

## Installation

```bash
npm install use-safe-query-hook
```

## Usage

### Basic Data Fetching

```tsx
import { useSafeQuery } from "use-safe-query";

// Server function (bisa pake Prisma langsung)
async function getUsers() {
  const users = await prisma.user.findMany();
  return users;
}

// Client component
function UserList() {
  const {
    data: users,
    loading,
    error,
    refetch,
  } = useSafeQuery(
    getUsers,
    [] // dependencies
  );

  if (loading) return <div>Loading users...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {users?.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
      <button onClick={refetch}>Reload Users</button>
    </div>
  );
}
```

### With Parameters

```tsx
// Server function
async function getUserById(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });
  return user;
}

// Client component
function UserProfile({ userId }: { userId: string }) {
  const { data: user, loading } = useSafeQuery(
    () => getUserById(userId),
    [userId] // refetch ketika userId berubah
  );

  if (loading) return <div>Loading user...</div>;

  return (
    <div>
      <h1>{user?.name}</h1>
      <p>{user?.email}</p>
    </div>
  );
}
```

### With Search

```tsx
// Server function
async function searchProducts(query: string) {
  const products = await prisma.product.findMany({
    where: {
      name: { contains: query, mode: "insensitive" },
    },
  });
  return products;
}

// Client component
function ProductSearch({ searchQuery }: { searchQuery: string }) {
  const { data: products, loading } = useSafeQuery(
    () => searchProducts(searchQuery),
    [searchQuery], // refetch ketika search berubah
    {
      enabled: searchQuery.length > 2, // hanya fetch jika query > 2 karakter
    }
  );

  return (
    <div>
      {loading && <div>Searching...</div>}
      {products?.map((product) => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}
```
