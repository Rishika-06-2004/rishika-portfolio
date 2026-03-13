"use client";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const artworks: string[] = [
  "/art/charlie_chaplin.jpg",
  "/art/anime.jpeg",
  "/art/guiter.jpeg",
  "/art/hanumanji.jpeg",
  "/art/jungle.jpeg",
  "/art/love.jpeg",
  "/art/mahadev.jpeg",
  "/art/mandala_art.jpeg",
  "/art/nature.jpeg",
  "/art/peaceful_mind.jpeg",
  "/art/sunset.jpeg",
  "/art/town.jpeg",
  "/art/waterfall.jpeg",
  "/art/with_you.jpeg",
];

export default function Gallery() {
  return (
    <div className="container mx-auto py-10 min-h-screen dark:bg-linear-to-r dark:from-violet-800 dark:to-pink-800 bg-linear-to-r from-violet-400 to-pink-300">
      <h1 className="text-3xl font-bold text-center mb-10 text-pink-950 dark:text-white">
        My Artwork Gallery
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-1 gap-y-6">
        {artworks.map((img, index) => (
          <Dialog key={index}>
            <DialogTrigger asChild>
              <Card className="cursor-pointer overflow-hidden hover:scale-105 transition-transform duration-300 bg-blue-900 dark:bg-cyan-400 ml-10 mr-10 ">
                <Image
                  src={img}
                  alt="artwork"
                  width={400}
                  height={400}
                  className="w-full h-50 object-cover "
                />
              </Card>
            </DialogTrigger>

            <DialogContent className="max-w-3xl dark:bg-linear-to-r dark:from-violet-800 dark:to-pink-800 bg-linear-to-r from-yellow-100 to-green-100">
              <DialogHeader>
                <DialogTitle className="text-orange-900">
                  Artwork Preview
                </DialogTitle>
              </DialogHeader>

              <Image
                src={img}
                alt="preview"
                width={800}
                height={800}
                className="w-full h-auto rounded-lg"
              />
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  );
}
