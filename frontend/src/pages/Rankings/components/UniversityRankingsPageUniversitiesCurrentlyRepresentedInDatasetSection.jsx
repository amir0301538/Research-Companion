import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function UniversitiesCurrentlyRepresentedInDatasetSection() {
  const page = usePage();
  return (
    <section className="space-y-space-md">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
        <div>
          <span className="font-label-sm text-label-sm text-secondary uppercase font-semibold tracking-wider">
            {"Dataset Inventory"}
          </span>
          <h2 className="font-headline-md text-headline-md text-primary tracking-tight">
            {"Universities Currently Represented in Dataset"}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              "Institutional entities with indexed faculty profiles and active academic publication logs."
            }
          </p>
        </div>
        <div className="flex items-center gap-space-sm">
          <Link
            to="/analytics"
            className="px-3.5 py-2 rounded-lg bg-surface-container text-primary font-label-md text-label-md hover:bg-surface-container-high transition-colors"
          >
            {" View Research Analytics "}
          </Link>
          <button
            type="button"
            className="px-3.5 py-2 rounded-lg bg-secondary text-on-secondary font-label-md text-label-md hover:bg-secondary-container transition-colors shadow-sm"
            onClick={() =>
              page.act("demo", { label: "View Universities Directory" })
            }
          >
            {" View Universities Directory "}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
        <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group">
          <div className="h-32 w-full relative overflow-hidden bg-primary-container">
            <div
              data-alt="Hamdard University campus courtyard with neoclassical archways, lush botanical trees, and clean modern academic architecture illuminated under natural daylight with navy tones."
              className="bg-cover bg-center w-full h-full group-hover:scale-105 transition-transform duration-500"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBqVwem6bUJ33MVlaWhub8iii_RlpJUm-8Rxso_LAyomTI8MQRJvEx9Wp4lR9Bru56osyZyWEHPajbx1uWtSebyT7zaJtqQOJEt8JWVg2FkgjqRldojDzVonYIQoRFU-xX9arhrK0huirhRkityabi_DQmhkNTJ2YBVpg6v_GvtRl2UROy5dkGICBf1ZobjHwUdKaKUIUNQkcJVbskOjaZvfpsfp3paANFe3zhcJkE')",
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm font-label-sm text-label-sm text-primary font-bold">
              {" PK-HAM "}
            </div>
            <div className="absolute bottom-2.5 left-3 right-3 text-on-primary">
              <span className="font-label-sm text-label-sm text-secondary-fixed block">
                {"Karachi / Islamabad"}
              </span>
            </div>
          </div>
          <div className="p-space-md flex-1 flex flex-col justify-between">
            <div>
              <h4 className="font-title-md text-title-md text-primary font-semibold mb-2 group-hover:text-secondary transition-colors line-clamp-1">
                {" Hamdard University "}
              </h4>
              <div className="space-y-1.5 py-2">
                <div className="flex justify-between items-center font-body-sm text-body-sm">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Icon
                      name="person"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    {" Verified Scholars "}
                  </span>
                  <span className="font-semibold text-primary">
                    {"1 Scholar"}
                  </span>
                </div>
                <div className="flex justify-between items-center font-body-sm text-body-sm">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Icon
                      name="library_books"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    {" Linked Publications "}
                  </span>
                  <span className="font-semibold text-primary">
                    {"145 Pubs"}
                  </span>
                </div>
                <div className="flex justify-between items-center font-body-sm text-body-sm">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Icon
                      name="trending_up"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    {" Citation Aggregate "}
                  </span>
                  <span className="font-semibold text-secondary">
                    {"2,375"}
                  </span>
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-secondary font-label-sm text-label-sm">
              <span>{"View Institution Profile"}</span>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform"
              />
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group">
          <div className="h-32 w-full relative overflow-hidden bg-primary-container">
            <div
              data-alt="Riphah International University modern architectural medical sciences and engineering complex with reflective glass windows and manicured campus walkways in crisp architectural realism."
              className="bg-cover bg-center w-full h-full group-hover:scale-105 transition-transform duration-500"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBq47DQONT3Pw7PvFIHCcMF1i5n086mvxT0Y4JgLsbIPKSvCc5vlpvLLQbUInbquiWoKFNZEp0oAhBbCS7dD4ZTwGgQg45Aca0mcFs-Vu_GZSIIDXS6uBQ5fowzuQ8GKHRoDsskS3k7zAjImN4iq6VYDT17R1tOLiDrqCT_tQiMJD6ADJb1YJxAP6MPQR3UxzAV4riZxdxxf3CTwJya_ilVRjxS5o0wmn4woUfcAnw')",
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm font-label-sm text-label-sm text-primary font-bold">
              {" PK-RIP "}
            </div>
            <div className="absolute bottom-2.5 left-3 right-3 text-on-primary">
              <span className="font-label-sm text-label-sm text-secondary-fixed block">
                {"Rawalpindi / Islamabad"}
              </span>
            </div>
          </div>
          <div className="p-space-md flex-1 flex flex-col justify-between">
            <div>
              <h4 className="font-title-md text-title-md text-primary font-semibold mb-2 group-hover:text-secondary transition-colors line-clamp-1">
                {" Riphah International University "}
              </h4>
              <div className="space-y-1.5 py-2">
                <div className="flex justify-between items-center font-body-sm text-body-sm">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Icon
                      name="person"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    {" Verified Scholars "}
                  </span>
                  <span className="font-semibold text-primary">
                    {"1 Scholar"}
                  </span>
                </div>
                <div className="flex justify-between items-center font-body-sm text-body-sm">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Icon
                      name="library_books"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    {" Linked Publications "}
                  </span>
                  <span className="font-semibold text-primary">{"3 Pubs"}</span>
                </div>
                <div className="flex justify-between items-center font-body-sm text-body-sm">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Icon
                      name="trending_up"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    {" Citation Aggregate "}
                  </span>
                  <span className="font-semibold text-secondary">{"30"}</span>
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-secondary font-label-sm text-label-sm">
              <span>{"View Institution Profile"}</span>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform"
              />
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group">
          <div className="h-32 w-full relative overflow-hidden bg-primary-container">
            <div
              data-alt="National University of Sciences and Technology NUST Islamabad campus showing wide modernist concrete and brick academic buildings with mountain backdrops and clear blue skies."
              className="bg-cover bg-center w-full h-full group-hover:scale-105 transition-transform duration-500"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAwbjsslEEe8Rg-ibU5qReT_zK4bqPPAey4qpzmByU4GeThl_D9Xuzfxtg68dpN_Pg3HE4mOdYUTVEcD1_2y0YN8_QhuxSSyqAOL-TTWxHGHR0Qzigq2Hk7fSmdCvuCctTbx4kLAZb1WyJYUx8-52y_nefJpeu-ZQIDeC8lhUZ7iOTTHKvnzWKi_iVFoR_jrSDpjYtdwvY9GOSDHdBFd96apAQjZd0-JgqRDxEu1lE')",
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm font-label-sm text-label-sm text-primary font-bold">
              {" PK-NUST "}
            </div>
            <div className="absolute bottom-2.5 left-3 right-3 text-on-primary">
              <span className="font-label-sm text-label-sm text-secondary-fixed block">
                {"H-12 Islamabad"}
              </span>
            </div>
          </div>
          <div className="p-space-md flex-1 flex flex-col justify-between">
            <div>
              <h4 className="font-title-md text-title-md text-primary font-semibold mb-2 group-hover:text-secondary transition-colors line-clamp-1">
                {" National University of Sciences & Tech (NUST) "}
              </h4>
              <div className="space-y-1.5 py-2">
                <div className="flex justify-between items-center font-body-sm text-body-sm">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Icon
                      name="person"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    {" Verified Scholars "}
                  </span>
                  <span className="font-semibold text-primary">
                    {"1 Scholar"}
                  </span>
                </div>
                <div className="flex justify-between items-center font-body-sm text-body-sm">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Icon
                      name="library_books"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    {" Linked Publications "}
                  </span>
                  <span className="font-semibold text-primary">
                    {"17 Pubs"}
                  </span>
                </div>
                <div className="flex justify-between items-center font-body-sm text-body-sm">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Icon
                      name="trending_up"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    {" Citation Aggregate "}
                  </span>
                  <span className="font-semibold text-secondary">{"235"}</span>
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-secondary font-label-sm text-label-sm">
              <span>{"View Institution Profile"}</span>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform"
              />
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group">
          <div className="h-32 w-full relative overflow-hidden bg-primary-container">
            <div
              data-alt="Air University Islamabad campus exterior showing contemporary aviation aerospace and technology departments with student gathering spaces and crisp architectural lines."
              className="bg-cover bg-center w-full h-full group-hover:scale-105 transition-transform duration-500"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAFOJOjMGWDizFq005Zg5zUnGcoRYJ7OQ011l2p2OLWD_9b91yFZWBzCDyryjvaeAVHoxH_t7DRlmHDuw829bs9C0QiyibZ49_e3ZzDOKQAY1uOswDqTzv5BDK0tZZ5jLLphkvZA_cYLTnsdjfigvmwSwIgQGdcsCW04InxUXsiqKCEdbryrTVPDKRq3HKP4Ss2BYHVqnOuYwYycjEjjhjLp5G49QQLz75f6XR6NNY')",
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm font-label-sm text-label-sm text-primary font-bold">
              {" PK-AIR "}
            </div>
            <div className="absolute bottom-2.5 left-3 right-3 text-on-primary">
              <span className="font-label-sm text-label-sm text-secondary-fixed block">
                {"E-9 Islamabad"}
              </span>
            </div>
          </div>
          <div className="p-space-md flex-1 flex flex-col justify-between">
            <div>
              <h4 className="font-title-md text-title-md text-primary font-semibold mb-2 group-hover:text-secondary transition-colors line-clamp-1">
                {" Air University "}
              </h4>
              <div className="space-y-1.5 py-2">
                <div className="flex justify-between items-center font-body-sm text-body-sm">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Icon
                      name="person"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    {" Verified Scholars "}
                  </span>
                  <span className="font-semibold text-primary">
                    {"1 Scholar"}
                  </span>
                </div>
                <div className="flex justify-between items-center font-body-sm text-body-sm">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Icon
                      name="library_books"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    {" Linked Publications "}
                  </span>
                  <span className="font-semibold text-primary">
                    {"13 Pubs"}
                  </span>
                </div>
                <div className="flex justify-between items-center font-body-sm text-body-sm">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Icon
                      name="trending_up"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    {" Citation Aggregate "}
                  </span>
                  <span className="font-semibold text-secondary">{"221"}</span>
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-secondary font-label-sm text-label-sm">
              <span>{"View Institution Profile"}</span>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-sm text-on-surface-variant">
          <Icon
            name="verified_user"
            className="material-symbols-outlined text-secondary text-[22px] flex-shrink-0"
          />
          <p className="font-body-sm text-body-sm">
            <span className="font-semibold text-primary">
              {"4 universities"}
            </span>
            {
              " are currently represented in the Research Companion dataset. Being included in the dataset does not imply a university has a calculated ranking in the selected research area. "
            }
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            aria-label="Open In New"
            type="button"
            className="font-label-md text-label-md text-secondary hover:underline inline-flex items-center gap-1"
            onClick={() =>
              page.act("demo", {
                label: "Request Additional Institution open_in_new",
              })
            }
          >
            {" Request Additional Institution "}
            <Icon
              name="open_in_new"
              className="material-symbols-outlined text-[14px]"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
