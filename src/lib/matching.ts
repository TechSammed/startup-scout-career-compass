import type { Profile } from "./store";
// Request body for POST /matches, built from the profile the user maintains.
export const matchPayload = (p: Profile) => ({
  name: p.name, email: p.email, headline: p.headline, summary: p.summary, location: p.location,
  skills: p.skills, interests: p.interests, preferred_roles: p.roles, preferred_industries: p.industries,
  experience: p.experience.map((e) => `${e.title} at ${e.org}`.trim()),
  education: p.education.map((e) => `${e.title}, ${e.org}`.trim()),
  projects: p.projects.map((e) => e.title),
});
