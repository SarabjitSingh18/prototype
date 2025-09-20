import internships from "../data/internships.js";

// basic test route
export const getInternships = (req, res) => {
  res.json(internships);
};

// filter + recommend internships
export const recommendInternships = (req, res) => {
  const { education, skills = [], interests = [], preferred_locations = [] } = req.body;

  const normalize = str => str.toLowerCase().replace(/\./g, "").trim();

  const scored = internships.map(job => {
    let score = 0;

    // 1. Education match gives small points
    if (job.min_education && normalize(education).includes(normalize(job.min_education))) {
      score += 2;
    } else {
      score += 1; // still allow jobs with slightly different education
    }

    // 2. Skills match
    job.skills?.forEach(s => {
      if (skills.map(x => x.toLowerCase()).includes(s.toLowerCase())) score += 2;
    });

    // 3. Interests/tags match
    job.tags?.forEach(t => {
      if (interests.some(i => t.toLowerCase().includes(i.toLowerCase()))) score += 1;
    });

    // 4. Location preference
    if (preferred_locations.length > 0) {
      if (job.location.remote) score += 2;
      else if (preferred_locations.some(loc =>
        job.location.state.toLowerCase() === loc.toLowerCase() ||
        job.location.district.toLowerCase() === loc.toLowerCase()
      )) {
        score += 2;
      } else {
        score += 1; // still include other locations
      }
    }

    return { ...job, score };
  });

  // sort by score & take top 5
  scored.sort((a, b) => b.score - a.score);
  const recommendations = scored.slice(0, 5);

  res.json({ recommendations });
};
