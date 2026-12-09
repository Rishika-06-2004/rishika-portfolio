"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import SectionBackground from "@/components/common/section-background";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type Artwork = {
  src: string;
  title: string;
  category: string;
  width: number;
  height: number;
};

const artworks: Artwork[] = [
  { src: "/art/charlie_chaplin.jpg", title: "Charlie Chaplin", category: "Characters", width: 481, height: 684 },
  { src: "/art/anime.jpeg", title: "Anime", category: "Characters", width: 1080, height: 1342 },
  { src: "/art/hanumanji.jpeg", title: "Hanuman Ji", category: "Characters", width: 1080, height: 1174 },
  { src: "/art/mahadev.jpeg", title: "Mahadev", category: "Characters", width: 1080, height: 1221 },
  { src: "/art/jungle.jpeg", title: "Jungle", category: "Nature & Places", width: 1080, height: 1404 },
  { src: "/art/nature.jpeg", title: "Nature", category: "Nature & Places", width: 1080, height: 1318 },
  { src: "/art/sunset.jpeg", title: "Sunset", category: "Nature & Places", width: 1055, height: 1397 },
  { src: "/art/town.jpeg", title: "Town", category: "Nature & Places", width: 1080, height: 914 },
  { src: "/art/waterfall.jpeg", title: "Waterfall", category: "Nature & Places", width: 1080, height: 1376 },
  { src: "/art/guiter.jpeg", title: "Guitar", category: "Creative & More", width: 1015, height: 1600 },
  { src: "/art/love.jpeg", title: "Love", category: "Creative & More", width: 1080, height: 1119 },
  { src: "/art/mandala_art.jpeg", title: "Mandala Art", category: "Creative & More", width: 1080, height: 1394 },
  { src: "/art/peaceful_mind.jpeg", title: "Peaceful Mind", category: "Creative & More", width: 1080, height: 1079 },
  { src: "/art/with_you.jpeg", title: "With You", category: "Creative & More", width: 1080, height: 1298 },
];

const categories = [
  "All",
  "Nature & Places",
  "Characters",
  "Creative & More",
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredArtworks =
    activeCategory === "All"
      ? artworks
      : artworks.filter((artwork) => artwork.category === activeCategory);

  const selectedArtwork =
    selectedIndex !== null ? filteredArtworks[selectedIndex] : null;

  const showPrevious = () => {
    if (selectedIndex === null) {
      return;
    }
    setSelectedIndex(
      (selectedIndex - 1 + filteredArtworks.length) %
        filteredArtworks.length,
    );
  };

  const showNext = () => {
    if (selectedIndex === null) {
      return;
    }
    setSelectedIndex((selectedIndex + 1) % filteredArtworks.length);
  };

  return (
    <div className="relative min-h-screen overflow-hidden pb-16">
      <SectionBackground />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-14">
        <h1 className="text-3xl font-bold text-white md:text-4xl">
          My Artwork Gallery
        </h1>
        <span className="mt-3 block h-1 w-16 rounded-full bg-linear-to-r from-purple-500 to-pink-500" />
        <p className="mt-4 max-w-xl leading-relaxed text-slate-400">
          My pencil sketches and drawings — {artworks.length} artworks to
          explore. Click any artwork to view it bigger.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
              className={
                activeCategory === category
                  ? "rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-1.5 text-sm font-medium text-white shadow-md transition"
                  : "rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-slate-300 transition hover:border-pink-400 hover:text-white"
              }
            >
              {category}
            </button>
          ))}
          <span className="ml-auto text-sm text-slate-500">
            Showing {filteredArtworks.length} of {artworks.length}
          </span>
        </div>

        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {filteredArtworks.map((artwork, index) => (
            <div key={artwork.src} className="mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${artwork.title} larger`}
                className="group relative block w-full cursor-pointer overflow-hidden rounded-xl text-left ring-1 ring-white/10 transition focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:outline-none hover:ring-pink-400/60"
              >
                <Image
                  src={artwork.src}
                  alt={artwork.title}
                  width={artwork.width}
                  height={artwork.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="block font-semibold text-white">
                    {artwork.title}
                  </span>
                  <span className="text-xs text-pink-300">
                    {artwork.category} · Click to view
                  </span>
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-black/50 p-2 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden />
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>

      <Dialog
        open={selectedIndex !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedIndex(null);
          }
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto border-white/10 bg-[#0b1026] text-white">
          <DialogHeader>
            <DialogTitle className="text-white">
              {selectedArtwork?.title}
              <span className="ml-3 text-sm font-normal text-slate-400">
                {selectedArtwork?.category}
                {selectedIndex !== null &&
                  ` · ${selectedIndex + 1} / ${filteredArtworks.length}`}
              </span>
            </DialogTitle>
          </DialogHeader>

          {selectedArtwork && (
            <div className="relative">
              <Image
                src={selectedArtwork.src}
                alt={selectedArtwork.title}
                width={selectedArtwork.width}
                height={selectedArtwork.height}
                sizes="(max-width: 768px) 100vw, 768px"
                className="mx-auto h-auto max-h-[75vh] w-auto rounded-lg object-contain"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Previous artwork"
                onClick={showPrevious}
                className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full border-white/20 bg-black/50 text-white hover:bg-black/70 hover:text-white"
              >
                <ChevronLeft />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Next artwork"
                onClick={showNext}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full border-white/20 bg-black/50 text-white hover:bg-black/70 hover:text-white"
              >
                <ChevronRight />
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
