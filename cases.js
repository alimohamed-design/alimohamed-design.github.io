/* Case-study content. Projects without a custom entry are laid out automatically from their images. */
const local = (folder, name, numbers) => numbers.map(n => `assets/${folder}/${name}-${n}.jpg`);

const CASES = {
  'The Magic Eye · Series Poster': {
    lead: 'Poster design for the series Ein Sehreya (The Magic Eye). The whole frame is treated as a surveillance recording: a hidden camera held up to the viewer, inside a green-lit server room.',
    hero: ['assets/eye/poster.jpg'],
    sections: [
      { kind: 'Key art', title: 'The poster', text: 'A direct stare and a tiny camera in the foreground pull the eye to the idea of being watched.', images: ['assets/eye/poster.jpg'] },
      { kind: 'Details', title: 'Up close', text: 'Green rim light on the face, the camera as the focal point, and a title locked up inside a lens.', images: ['assets/eye/face.jpg', 'assets/eye/camera.jpg', 'assets/eye/title.jpg'] },
      { kind: 'Applications', title: 'On the street', text: 'The poster shown on a lit wall and a digital screen.', images: ['assets/eye/wall.jpg', 'assets/eye/screen.jpg'] }
    ]
  },
  'Dr. Kareem Ali': {
    lead: 'Social media design for Dr. Kareem Ali: health awareness carousels, occasion campaigns, reel covers and stories.',
    hero: local('kareem', 'stress', [1]).concat(local('kareem', 'back', [1]), local('kareem', 'leg', [1])),
    sections: [
      { kind: 'Awareness carousel', title: 'Stress & the body', text: 'A calm lavender palette for a heavy subject, with one idea per slide.', rtl: true, images: local('kareem', 'stress', [1, 2, 3, 4, 5]) },
      { kind: 'Awareness carousel', title: 'Back pain that moves', text: 'Warm neutrals and a clear path: the symptom, the signs, then when to see a doctor.', rtl: true, images: local('kareem', 'back', [1, 2, 3, 4]) },
      { kind: 'Awareness carousel', title: 'One swollen leg', text: 'The visual carries the warning, with short labels around it.', rtl: true, images: local('kareem', 'leg', [1, 2, 3, 4]) },
      { kind: 'Occasion & offer', title: 'Birthday campaign', text: 'A celebration and a 50% offer, in gold, navy and white.', images: local('kareem', 'birthday', [1, 2, 3]) },
      { kind: 'Covers', title: 'Reel covers', text: 'Portrait-led covers with a short, readable title.', images: local('kareem', 'reel', [1, 2]) },
      { kind: 'Story', title: 'Moments of calm', text: 'A soft, airy story for an invitation to slow down.', images: local('kareem', 'calm', [1]) }
    ]
  },
  'Cure Line Dental Clinic': {
    lead: 'Social media design for Cure Line, a dental clinic in Saudi Arabia: doctor introductions, national and health day campaigns, services and reel covers.',
    where: 'Saudi Arabia',
    hero: local('cure', 'national', [1]).concat(local('cure', 'design', [1, 4])),
    sections: [
      { kind: 'Team', title: 'Meet the doctors', text: 'Clean portraits on a warm sand background that carries the clinic identity.', images: local('cure', 'design', [5, 1, 4]) },
      { kind: 'National campaign', title: 'Proud by nature', text: 'A Saudi National Day series: one value per post, shot inside the clinic.', images: local('cure', 'national', [1, 2, 3, 4, 5, 6]) },
      { kind: 'Awareness carousel', title: 'World Diabetes Day', text: 'How diabetes affects the gums, broken into easy steps.', rtl: true, images: local('cure', 'design', [6, 8, 7, 9]) },
      { kind: 'Services', title: 'Insurance, booking & reviews', text: 'Practical information, designed to be read at a glance.', images: local('cure', 'design', [2, 3, 10]) },
      { kind: 'Covers', title: 'Reel covers', text: 'One consistent cover system for the video content.', images: local('cure', 'reel', [1, 2, 3, 4, 5]) }
    ]
  }
};

const LEADS = {
  'BMW': 'BMW advertising design, built around a bright seascape and presented on outdoor placements.',
  'Mercedes-Maybach': 'Mercedes-Maybach advertising design with a warm, quiet, premium mood.',
  'Lotus · Ahmed Elwakil': 'Lotus ambassador artwork for Ahmed Elwakil.',
  'Netflix': 'Netflix advertising design in a deep red living-room scene.',
  'Provision · Dubai': 'Provision campaign visuals set in Dubai.',
  'Hyundai': 'Hyundai advertising design that gives the car a light, floating presence.',
  'Rich Cafe': 'Logo and brand guidelines for Rich Cafe.',
  'Provision · Egypt': 'Provision campaign visuals set in Egypt.',
  'Car Protection Films': 'Advertising design for car protection films.',
  'Skrimp Shack': 'Social media design for Skrimp Shack.',
  'Healthy Spread': 'Social media design for Healthy Spread.',
  'Initium': 'Social media design for Initium.',
  'Gharnata Contracting': 'Social media design for Gharnata, a contracting company.',
  'Logo Collection': 'A selection of logo designs.',
  'Woxoma Company Profile': 'Company profile design for Woxoma.',
  'United Family Profile': 'Company profile design for United Family.',
  'Provision · Manipulation': 'Photo manipulation artwork for Provision.',
  'Social Media Motion': 'Animated social media designs.'
};

function caseFor(project) {
  if (CASES[project.title]) return CASES[project.title];
  const [first, ...rest] = project.images;
  const ad = project.cat === 'Advertising';
  const sections = [{
    kind: ad ? 'Artwork' : 'Overview',
    title: ad ? 'The key visual' : 'The project',
    text: ad ? 'The main artwork.' : 'The opening presentation.',
    images: [first]
  }];
  if (rest.length) sections.push({
    kind: ad ? 'Applications' : 'Details',
    title: ad ? 'In context' : 'The designs',
    text: ad ? 'The campaign in its other placements and formats.' : 'A closer look at the work.',
    images: rest
  });
  return { lead: LEADS[project.title] || '', hero: [first], sections };
}
