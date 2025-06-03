
-- Seed data for muas table
insert into muas (name, city, services, bio, portfolio, rating, reviews, price)
values
  (
    'Ayu Makeup',
    'Jakarta',
    ARRAY['Wedding', 'Party'],
    'MUA profesional dengan pengalaman 5+ tahun. Spesialis wedding & party.',
    ARRAY[
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=400&h=400',
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=facearea&w=400&h=400'
    ],
    4.8,
    32,
    750000
  ),
  (
    'Rias Cantik',
    'Bandung',
    ARRAY['Graduation', 'Daily'],
    'Riasan natural & flawless untuk segala acara.',
    ARRAY[
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=facearea&w=400&h=400'
    ],
    4.6,
    18,
    500000
  ),
  (
    'Glam by Sari',
    'Surabaya',
    ARRAY['Photoshoot', 'Engagement', 'Wedding'],
    'Makeup artist Surabaya, glam & bold look.',
    ARRAY[
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&w=400&h=400'
    ],
    4.9,
    41,
    900000
  ),
  (
    'Beauty by Nia',
    'Yogyakarta',
    ARRAY['Party', 'Graduation'],
    'Makeup artist Yogyakarta, spesialis party & graduation look.',
    ARRAY[
      'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=400&h=400'
    ],
    4.7,
    25,
    600000
  ),
  (
    'Dewi Rias',
    'Semarang',
    ARRAY['Wedding', 'Engagement'],
    'Rias pengantin tradisional & modern, pengalaman 10 tahun.',
    ARRAY[
      'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=400&h=400'
    ],
    4.5,
    20,
    850000
  ),
  (
    'Makeup by Lala',
    'Medan',
    ARRAY['Daily', 'Party'],
    'Makeup natural & bold, sesuai request client.',
    ARRAY[
      'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=facearea&w=400&h=400'
    ],
    4.3,
    12,
    400000
  ),
  (
    'Rias Flawless',
    'Denpasar',
    ARRAY['Wedding', 'Photoshoot'],
    'MUA Bali, spesialis flawless & glowing look.',
    ARRAY[
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&w=400&h=400'
    ],
    4.9,
    28,
    950000
  ),
  (
    'Sari Makeup',
    'Jakarta',
    ARRAY['Graduation', 'Engagement'],
    'Makeup artist Jakarta, harga terjangkau, hasil maksimal.',
    ARRAY[
      'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=facearea&w=400&h=400'
    ],
    4.4,
    15,
    550000
  ),
  (
    'Gita Artistry',
    'Bandung',
    ARRAY['Party', 'Photoshoot'],
    'Makeup artist Bandung, spesialis photoshoot & party.',
    ARRAY[
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=400&h=400'
    ],
    4.6,
    19,
    700000
  ),
  (
    'Rani Rias',
    'Surabaya',
    ARRAY['Wedding', 'Daily'],
    'MUA Surabaya, makeup tahan lama & anti luntur.',
    ARRAY[
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=facearea&w=400&h=400'
    ],
    4.7,
    22,
    800000
  );

