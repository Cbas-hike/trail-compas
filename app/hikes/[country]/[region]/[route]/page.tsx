import { getAllRoutes, getRouteBySlug, getGearByIds } from "@/data/index";
import { getAffiliateRecommendations } from "@/lib/affiliate-engine";
import { getRegionBySlug } from "@/data/index";
import DifficultyBadge from "@/components/DifficultyBadge";
import GearGrid from "@/components/GearGrid";
import RouteMap from "@/components/RouteMap";

export const dynamicParams = false;

export async function generateStaticParams() {
  const routes = getAllRoutes();
  return routes.map((r) => ({
    country: r.countrySlug,
    region: r.regionSlug,
    route: r.slug,
  }));
}

export default async function RoutePage(props: any) {
  const params = await props.params;
  const route = getRouteBySlug(params.country, params.region, params.route);

  if (!route) {
    return <div className="container-section py-16">Route not found</div>;
  }

  const region = getRegionBySlug(params.country, params.region);
  const gear = getGearByIds(route.gearIds);
  const affiliateRecs = region ? getAffiliateRecommendations(route, region) : [];

  return (
    <div>
      <section className="relative h-96 bg-cover bg-center">
        <img
          src={route.hero}
          alt={route.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-end">
          <div className="container-section pb-8">
            <p className="text-[#e8f0eb] text-sm mb-2">
              {route.regionName} • {route.country}
            </p>
            <h1 className="text-5xl font-bold text-white">{route.name}</h1>
          </div>
        </div>
      </section>

      <section className="container-section py-16">
        <div className="bg-white rounded-lg shadow-md p-6 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-[#6b7280] text-sm uppercase tracking-wide font-bold mb-1">Distance</div>
              <div className="text-3xl font-bold text-[#1b3a2d]">{route.distanceKm}km</div>
            </div>
            <div>
              <div className="text-[#6b7280] text-sm uppercase tracking-wide font-bold mb-1">Elevation</div>
              <div className="text-3xl font-bold text-[#1b3a2d]">↑ {route.elevationGain}m</div>
            </div>
            <div>
              <div className="text-[#6b7280] text-sm uppercase tracking-wide font-bold mb-1">Duration</div>
              <div className="text-3xl font-bold text-[#1b3a2d]">{route.durationHours}h</div>
            </div>
            <div>
              <div className="text-[#6b7280] text-sm uppercase tracking-wide font-bold mb-1">Difficulty</div>
              <div className="mt-1">
                <DifficultyBadge difficulty={route.difficulty} />
              </div>
            </div>
          </div>
        </div>

        {route.coordinates.start && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#1b3a2d] mb-6">Route Map</h2>
            <RouteMap
              center={route.coordinates.start}
              zoom={11}
              markers={[
                { position: route.coordinates.start, label: "Start", type: "start" },
                { position: route.coordinates.end, label: "End", type: "end" },
                ...(route.coordinates.waypoints?.map((w, i) => ({
                  position: w,
                  label: `Waypoint ${i + 1}`,
                  type: "waypoint" as const,
                })) || []),
              ]}
              height="400px"
            />
          </div>
        )}

        <div className="prose mb-12 max-w-none">
          <p className="text-lg leading-relaxed text-[#2c2c2c]">
            {route.description}
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#1b3a2d] mb-6">Route Highlights</h2>
          <ul className="space-y-3">
            {route.highlights.map((highlight, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-[#e8923a] font-bold mt-1">•</span>
                <span className="text-[#2c2c2c]">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#1b3a2d] mb-6">Route Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-[#1b3a2d] mb-3">Terrain Types</h3>
              <div className="flex gap-2 flex-wrap">
                {route.terrainTypes.map((type) => (
                  <span key={type} className="badge-landscape capitalize">
                    {type}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-bold text-[#1b3a2d] mb-3">Best Seasons</h3>
              <div className="flex gap-2 flex-wrap">
                {route.bestSeasons.map((s) => (
                  <span key={s} className="badge-landscape capitalize">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {affiliateRecs.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#1b3a2d] mb-8">Smart Gear Recommendations</h2>
            <div className="space-y-4 mb-6">
              {affiliateRecs.map((rec) => (
                <div key={rec.item.id} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-700 font-semibold">{rec.reason}</p>
                </div>
              ))}
            </div>
            <GearGrid products={affiliateRecs.map(r => r.item)} />
          </div>
        )}

        {gear.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#1b3a2d] mb-8">Essential Gear</h2>
            <GearGrid products={gear} />
          </div>
        )}

        <div className="bg-[#f0f0f0] rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-[#1b3a2d] mb-4">More Information</h2>
          <p className="text-[#2c2c2c] mb-4">
            For detailed turn-by-turn navigation and interactive maps, check out these resources:
          </p>
          <ul className="space-y-2 text-[#2c2c2c]">
            <li>
              <a href="https://www.komoot.com" rel="nofollow" target="_blank" className="text-[#1b3a2d] underline hover:text-[#e8923a]">
                Komoot.com
              </a>
              {" "} - Interactive route planning
            </li>
            <li>
              <a href="https://www.alltrails.com" rel="nofollow" target="_blank" className="text-[#1b3a2d] underline hover:text-[#e8923a]">
                AllTrails.com
              </a>
              {" "} - Community-reviewed routes
            </li>
            <li>
              <a href="https://www.wandelnet.nl" rel="nofollow" target="_blank" className="text-[#1b3a2d] underline hover:text-[#e8923a]">
                WandelNet.nl
              </a>
              {" "} - Dutch hiking routes
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
