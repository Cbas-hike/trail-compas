import Link from "next/link";
import { getAllCountries, getAllRegions, getAllRoutes, getAllGear } from "@/data/index";
import HikeFinder from "@/components/HikeFinder";
import DestinationCard from "@/components/DestinationCard";
import GearGrid from "@/components/GearGrid";

export default async function Home() {
  const countries = getAllCountries();
  const regions = getAllRegions();
  const routes = getAllRoutes();
  const gearItems = getAllGear();

  const featuredRegions = regions.slice(0, 6);
  const topGear = gearItems.slice(0, 3);

  return (
    <div className="bg-[#f7f5f0]">
      <section className="relative h-[500px] bg-gradient-to-r from-[#1b3a2d] to-[#4a7c59] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://picsum.photos/seed/hero-hiking/1600/800"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-section h-full flex items-center justify-center text-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold mb-4">Find Your Perfect Hike</h1>
            <p className="text-xl mb-8 text-[#e8f0eb]">
              Discover premium hiking routes across the Netherlands, Belgium, and Germany
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/destinations" className="btn-primary">
                Explore Destinations
              </Link>
              <Link href="/hike-finder" className="btn-outline !text-white !border-white hover:!bg-white hover:!text-[#1b3a2d]">
                Use Hike Finder
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-section py-16">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-[#1b3a2d] mb-2">Find Routes by Filters</h2>
          <p className="text-[#6b7280]">Search by difficulty, distance, landscape, season and more</p>
        </div>
        <HikeFinder routes={routes} regions={regions} />
      </section>

      <section className="container-section py-16">
        <h2 className="text-4xl font-bold text-[#1b3a2d] mb-12">Featured Regions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredRegions.map((region) => (
            <DestinationCard
              key={region.slug}
              title={region.name}
              slug={region.slug}
              description={region.description}
              hero={region.hero}
              labels={region.terrainTypes}
              href={`/destinations/${region.countrySlug}/${region.slug}`}
            />
          ))}
        </div>
      </section>

      <section className="container-section py-16">
        <h2 className="text-4xl font-bold text-[#1b3a2d] mb-12">Explore by Country</h2>
        <div className="space-y-16">
          {countries.map((country) => {
            const countryRegions = regions.filter(
              (r) => r.countrySlug === country.slug
            ).slice(0, 3);
            return (
              <div key={country.slug}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-3xl font-bold text-[#1b3a2d]">
                    {country.name}
                  </h3>
                  <Link
                    href={`/destinations/${country.slug}`}
                    className="text-[#e8923a] font-semibold hover:text-[#d47e2a]"
                  >
                    View all →
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {countryRegions.map((region) => (
                    <DestinationCard
                      key={region.slug}
                      title={region.name}
                      slug={region.slug}
                      description={region.description}
                      hero={region.hero}
                      labels={region.terrainTypes}
                      href={`/destinations/${region.countrySlug}/${region.slug}`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-section py-16">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl font-bold text-[#1b3a2d]">Essential Gear</h2>
          <Link
            href="/gear"
            className="text-[#e8923a] font-semibold hover:text-[#d47e2a]"
          >
            View all →
          </Link>
        </div>
        <GearGrid products={topGear} />
      </section>

      <section className="bg-[#1b3a2d] text-white py-16">
        <div className="container-section text-center">
          <h2 className="text-3xl font-bold mb-4">Planning Your Next Adventure?</h2>
          <p className="text-lg text-[#e8f0eb] mb-8 max-w-2xl mx-auto">
            Browse detailed route guides, gear recommendations, and expert hiking tips to prepare for your next trail.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/guides" className="btn-primary">
              Read Guides
            </Link>
            <Link href="/hike-finder" className="btn-outline !text-white !border-white hover:!bg-white hover:!text-[#1b3a2d]">
              Find Your Route
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
