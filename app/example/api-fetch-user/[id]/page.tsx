import type { Metadata, ResolvingMetadata } from "next";
import { getUser } from "@/lib/example/user-api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
type Props = { params: Promise<{ id: number }> };

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const id = (await params).id;
  const user = await getUser(id);
  if (user == null) {
    return {
      title: "User not found",
      description: `No user found with id ${id}. Please check the id and try again.`,
    };
  }
  return {
    title: `User: ${user.name}`,
    description: `${user.name} lives in ${user.address.street}, 
    ${user.address.city} and works at ${user.company.name}.`,
  };
}

export default async function UserPage({ params }: Props) {
  const user = await getUser((await params).id);
  if (user == null) {
    return <div>User not found</div>;
  }
  return (
    <div>
      <Card
        className="mx-auto w-full max-w-lg mt-30 
                      bg-linear-to-r from from-yellow-200 via-gray-200 to-pink-200 text-black
                      dark:bg-linear-to-r dark:from-purple-900 dark:via-gray-700 dark:to-violet-900 dark:text-white"
      >
        <CardHeader>
          <CardTitle>User: {user.name}</CardTitle>
          <CardDescription>User's Details show in below</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>ID: {user.id}</p>
          <p>Email:{user.email}</p>
          <p>
            Address: {user.address.street},{user.address.suite},
            {user.address.city},{user.address.zipcode},{user.address.geo.lat},
            {user.address.geo.lng}
          </p>
          <p>Contact: {user.phone}</p>
          <p>Website: {user.website}</p>
          <p>
            Company: {user.company.name},{user.company.catchPhrase},
            {user.company.bs}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
