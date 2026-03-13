import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { getUsers } from "@/lib/example/user-api";
export default async function Page() {
  const users = await getUsers();
  if (!users) return <div>No user data found.</div>;
  return (
    <div>
      <Card
        className="mx-auto w-full max-w-lg mt-10 mb-10
        bg-linear-to-r from from-yellow-200 via-gray-200 to-pink-200 text-black
                      dark:bg-linear-to-r dark:from-purple-900 dark:via-gray-700 dark:to-violet-900 dark:text-white"
      >
        <CardHeader>
          <CardTitle>User's Details</CardTitle>
        </CardHeader>
        <CardContent className="gap-4 px-5 grid grid-cols-2">
          {users.map((user, index) => (
            <Card
              className="mx-auto w-full max-w-lg px-7 col-span-1"
              key={index}
            >
              <p>ID: {user.id}</p>
              <p>Name: {user.name}</p>
              <Link
                href={`/example/api-fetch-user/${user.id}`}
                className="text-violet-900 dark:text-center dark:text-orange-800  underline"
              >
                Read More
              </Link>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
