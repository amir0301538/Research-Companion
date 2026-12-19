import { Link } from "react-router-dom";
import { screenManifest } from "../../constants/screenManifest";
import { useCatalog } from "../../hooks/useCatalog";

const defaults = {
  areaId: "/research-areas",
  researcherId: "/researchers",
  publicationId: "/publications",
  universityId: "/universities",
};
export default function ScreenDirectoryPage() {
  const areas = useCatalog("researchAreas", true, 1);
  const researchers = useCatalog("researchers", true, 1);
  const publications = useCatalog("publications", true, 1);
  const universities = useCatalog("universities", true, 1);
  const records = { areaId:areas[0], researcherId:researchers[0], publicationId:publications[0], universityId:universities[0] };
  return (
    <main className="max-w-6xl mx-auto p-6 md:p-10">
      <Link className="text-secondary hover:underline" to="/">
        ← Public website
      </Link>
      <h1 className="text-headline-lg font-semibold text-primary mt-6 mb-3">
        Research Companion screen directory
      </h1>
      <p className="text-on-surface-variant mb-6">
        Browse public discovery, scholar account and administrator screens.
      </p>
      {["Main", "Auth", "Dashboard", "Admin"].map((layout) => (
        <section key={layout} className="mb-8">
          <h2 className="text-headline-md font-semibold mb-3">
            {layout === "Main" ? "Public" : layout} screens
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {screenManifest
              .filter((screen) => screen.layout === layout)
              .map((screen) => {
                const parameter = /:(\w+)/.exec(screen.route)?.[1];
                const record = records[parameter];
                const to = parameter
                  ? record ? screen.route.replace(`:${parameter}`, encodeURIComponent(record.id)) : defaults[parameter]
                  : screen.route;
                return (
                  <Link
                    key={screen.name}
                    to={to}
                    className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-semibold capitalize text-primary">
                      {screen.name.replaceAll("_", " ")}
                    </h3>
                    <p className="text-body-sm text-secondary mt-2">{to}</p>
                  </Link>
                );
              })}
          </div>
        </section>
      ))}
    </main>
  );
}
