import { Link } from "react-router-dom";
import { screenManifest } from "../../constants/screenManifest";

const defaults = {
  areaId: "artificial-intelligence",
  researcherId: "umar-khan",
  publicationId: "pub-1042",
  universityId: "hamdard",
};
export default function ScreenDirectoryPage() {
  return (
    <main className="max-w-6xl mx-auto p-6 md:p-10">
      <Link className="text-secondary hover:underline" to="/">
        ← Public website
      </Link>
      <h1 className="text-headline-lg font-semibold text-primary mt-6 mb-3">
        Research Companion screen directory
      </h1>
      <p className="text-on-surface-variant mb-6">
        All 32 converted source screens. Scholar screens are open for
        demonstration; administrator screens offer a local demo-role entry. All
        content is sample data.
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
                const to = screen.route.replace(
                  /:(\w+)/g,
                  (_, key) => defaults[key],
                );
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
