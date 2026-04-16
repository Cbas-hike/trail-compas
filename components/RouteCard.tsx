import Link from "next/link";
import type { Route } from "@/lib/content";
import type { Route as NewRoute } from "@/data/types";
import DifficultyBadge from "./DifficultyBadge";

interface Props {
  route: Route | NewRoute;
}

export default function RouteCard({ route }: Props) {
  const isNewRoute = "distanceKm" in route;
  const title = isNewRoute ? route.name : route.title;
  const description = route.description;
  const difficulty = route.difficulty;
  const regionName = isNewRoute ? route.regionName : route.region;
  const country = route.country;
  const distance = isNewRoute ? route.distanceKm : route.distance;
  const duration = isNewRoute ? `${route.durationHours}h` : route.duration;
  const elevation = isNewRoute ? route.elevationGain : route.elevation;
  const routeType = route.routeType;
  const terrainTypes = isNewRoute ? route.terrainTypes : (route as any).landscape || [];
  const countrySlug = route.countrySlug;
  const regionSlug = isNewRoute ? route.regionSlug : (route as any).regionSlug;
  const slug = route.slug;

  return (
    <Link href={`/hikes/${countrySlug}/${regionSlug}/${slug}`}>
      <div className="card p-6 cursor-pointer h-full">
        <div className="flex items-start justify-between mb-3">
          <div className="flex gap-2 flex-wrap">
            {terrainTypes.length > 0 && (
              <span className="badge-landscape capitalize">{terrainTypes[0]}</span>
            )}
            <span className="badge-landscape capitalize">{routeType}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-[#1b3a2d] mb-2">{title}</h3>
        <p className="text-sm text-[#6b7280] mb-4">
          {regionName}, {country}
        </p>

        <div className="space-y-2 mb-4 text-sm text-[#2c2c2c]">
          <div className="flex items-center justify-between">
            <span className="font-semibold">{distance}km</span>
            <span>·</span>
            <span>{duration}</span>
            <span>·</span>
            <DifficultyBadge difficulty={difficulty} />
          </div>
          {elevation > 0 && (
            <div className="text-[#6b7280]">↑ {elevation}m elevation</div>
          )}
        </div>

        <p className="text-[#2c2c2c] line-clamp-2 text-sm">
          {description}
        </p>
      </div>
    </Link>
  );
}
