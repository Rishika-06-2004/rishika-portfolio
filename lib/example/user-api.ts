import { cache } from "react";

export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: { lat: string; lng: string };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

export const getUser = cache(async (id: number): Promise<User | null> => {
  const users: User[] | null = await getUsers();

  if (users == null || users[id - 1] == undefined) return null;
  else return users[id - 1];
});

export const getUsers = cache(async (): Promise<User[] | null> => {
  const users: User[] = await fetch(
    "https://jsonplaceholder.typicode.com/users",
  ).then((res) => res.json());
  if (!users) return null;
  else return users;
});
