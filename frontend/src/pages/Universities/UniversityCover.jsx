import { useState } from "react";

export default function UniversityCover({ record, profile }) {
  const [attempt, setAttempt] = useState(0);
  const files = profile?.slug ? ["jpg", "jpeg", "png", "webp"].map(ext => `${import.meta.env.BASE_URL}uploads/universities/${profile.slug}.${ext}`) : [];
  const photo = files[attempt];
  const name = record?.name || "University";
  const location = [record?.city, record?.location].filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).join(" · ");
  return <div className={`rc-university-cover ${photo ? "has-photo" : "no-photo"}`}>
    {photo && <img key={photo} src={photo} alt={`${name} campus`} decoding="async" onError={() => setAttempt(i => i + 1)} />}
    <div className="rc-university-cover-copy">
      <span className="rc-university-cover-kicker">Higher Education Institution</span>
      <h1>{name}</h1>
      {location && <p>{location}</p>}
      {!photo && <small>Campus photo has not been added.</small>}
    </div>
  </div>;
}
