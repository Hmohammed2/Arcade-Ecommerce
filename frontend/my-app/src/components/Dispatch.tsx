import Image from "next/image";

const photos = [
  {
    src: "/dispatch/dispatch-01-box.webp",
    alt: "Arcade gaming components packed for dispatch",
    caption: "Carefully packed arcade components",
  },
  {
    src: "/dispatch/dispatch-02-fragile.webp",
    alt: "Fightstick parts prepared for shipping",
    caption: "Parts prepared for shipping",
  },
  {
    src: "/dispatch/dispatch-05-posted.webp",
    alt: "Arcade controller parts in protective packaging",
    caption: "Orders ready for dispatch",
  },
];

export default function DispatchGallery() {
  return (
    <section aria-labelledby="dispatch-title" className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-pink-600 dark:text-pink-400 text-sm font-semibold uppercase tracking-wider">
            Behind the scenes
          </span>

          <h2
            id="dispatch-title"
            className="text-3xl font-bold mt-3 text-gray-900 dark:text-white"
          >
            Real Orders. Packed With Care.
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
            A look at genuine ArcadeStickLabs orders, carefully prepared and
            packed for dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className="group overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <figcaption className="p-4 text-sm text-gray-600 dark:text-gray-300">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-7 text-center text-sm text-gray-500 dark:text-gray-400">
          Packed and dispatched by ArcadeStickLabs in the UK.
        </p>
      </div>
    </section>
  );
}
