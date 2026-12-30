const mood = {
  action: [
    {
      name: 'Demon Slayer',
      image: 'https://a.storyblok.com/f/178900/1064x1596/08c0e10608/demon-slayer-kimetsu-no-yaiba-hashira-training-arc-kv.jpg/m/filters:quality(95)format(webp)',
      description: 'A young demon slayer fights to save his sister and avenge his family.'
    },
    {
      name: 'Chainsaw Man',
      image: 'https://i.pinimg.com/736x/eb/ec/a0/ebeca0b9acbc4e9193464faf680ecfa5.jpg',
      description: 'A devil hunter with a very unusual contract fights to protect the world.'
    }
  ],
  comedy: [
    {
      name: 'One Punch Man',
      image: 'https://doublesama.com/wp-content/uploads/2018/05/one-punch-man-cover.jpg',
      description: 'An overpowered hero looks for a worthy opponent.'
    }
  ],
  horror: [
    {
      name: 'Tokyo Ghoul',
      image: 'https://a.ltrbxd.com/resized/film-poster/6/2/4/8/5/1/624851-tokyo-ghoul-0-230-0-345-crop.jpg?v=cdd977fc1b',
      description: 'A college student becomes part-ghoul and struggles to survive.'
    },
    {
      name: 'Junji Ito Collection',
      image: 'https://m.media-amazon.com/images/M/MV5BYjQ5OGM0ODktNjA2MC00ZmYyLWI3M2MtYjljN2FjMTUzMmU4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      description: 'Short horror stories adapted from Junji Ito’s works.'
    },
    {
      name: 'Parasyte',
      image: 'https://m.media-amazon.com/images/M/MV5BMzg2YjA0NGYtYjQwMS00MDQyLWFlNWMtODVhNTBkYWIyNjE1XkEyXkFqcGc@._V1_.jpg',
      description: 'A teen fights a parasite that has invaded his body.'
    }
  ],
  heartwarming: [
    {
      name: 'My Neighbor Totoro',
      image: 'https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1563965972711-Z8Q4LSYRMFM5SSAC7PHY/image-asset.jpeg',
      description: 'A magical story of two sisters and a forest spirit.'
    },
    {
      name: 'Kiki’s Delivery Service',
      image: 'https://s3.amazonaws.com/nightjarprod/content/uploads/sites/344/2026/03/13163130/Aufa4YdZIv4AXpR9rznwVA5SEfd-1-scaled.jpg',
      description: 'A young witch starts a delivery business in a seaside town.'
    },
  ],
  nostalgic: [
    {
      name: 'Naruto',
      image: 'https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=cover,format=auto,quality=85,width=1920/keyart/GY9PJ5KWR-backdrop_wide',
      description: 'A ninja boy trains to become the leader of his village.'
    },
    {
      name: 'Inuyasha',
      image: 'https://m.media-amazon.com/images/M/MV5BZjQxYThmNGEtNzU2ZS00NjZmLWEzNTItMWM2NmU0ZTc5NjY3XkEyXkFqcGc@._V1_.jpg',
      description: 'A modern girl travels back in time to feudal Japan.'
    },
    {
      name: 'Yu Yu Hakusho',
      image: 'https://m.media-amazon.com/images/M/MV5BNWJmODlhODItZTZmYi00ZGNjLTk1NmYtMjE5M2IwYjI2MzI2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      description: 'A teen spirit detective fights demons and protects the living world.'
    }
  ],
  thriller: [
    {
      name: 'Death Note',
      image: 'https://m.media-amazon.com/images/M/MV5BYTgyZDhmMTEtZDFhNi00MTc4LTg3NjUtYWJlNGE5Mzk2NzMxXkEyXkFqcGc@._V1_.jpg',
      description: 'A high schooler uses a supernatural notebook to fight crime.'
    },
    {
      name: 'The Promised Neverland',
      image: 'https://m.media-amazon.com/images/M/MV5BMGQ4ZGJhZTUtZDQ5Mi00NTI1LWEyYjItMzIxM2VlNmY4MDEyXkEyXkFqcGc@._V1_.jpg',
      description: 'Children uncover a dark secret and attempt a daring escape.'
    }
  ]
};

const submitBtn = document.getElementById('submit-btn');
const optionsSelect = document.getElementById('options');
const resultEl = document.getElementById('result');

function renderAnimeCard(anime) {
  return `
    <div class="card mx-auto" style="max-width: 300px;">
      <img src="${anime.image}" class="card-img-top" alt="${anime.name}" />
      <div class="card-body">
        <h3 class="card-title">${anime.name}</h3>
        <p class="card-text">${anime.description}</p>
      </div>
    </div>
  `;
}

if (submitBtn && optionsSelect && resultEl) {
  submitBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const selectedMood = optionsSelect.value;

    if (mood[selectedMood]) {
      const animeList = mood[selectedMood];
      const randomAnime = animeList[Math.floor(Math.random() * animeList.length)];
      resultEl.innerHTML = renderAnimeCard(randomAnime);
    } else {
      resultEl.textContent = 'Please select a valid mood.';
    }
  });
}
