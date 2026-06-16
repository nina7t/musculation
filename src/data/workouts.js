export const workouts = [
  {
    id: 1,
    name: "Séance A · Bas du corps",
    category: "Affinage",
    duration: 55,
    difficulty: "Intermédiaire",
    calories: 380,
    completed: false,
    user: "toi",
    image: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=400",
    objective: "Réduire le gras, galber le bas du corps",
    equipment: "Technogym, charges libres",
    exercises: [
      {
        id: 101,
        name: "Échauffement",
        type: "warmup",
        duration: 10,
        description: "8-10 min vélo/rameur + mobilité hanches",
        completed: false,
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300"
      },
      {
        id: 102,
        name: "Hip thrust",
        type: "strength",
        sets: 4,
        reps: "10-12",
        rest: 90,
        machine: "Banc de hip thrust / barre",
        tip: "Pousse avec les talons",
        image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=300",
        completed: false
      },
      {
        id: 103,
        name: "Presse à cuisses",
        type: "strength",
        sets: 4,
        reps: "12-15",
        rest: 90,
        machine: "Leg press",
        tip: "Pieds hauts/écartés = + fessiers",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300",
        completed: false
      },
      {
        id: 104,
        name: "Fentes marchées",
        type: "strength",
        sets: 3,
        reps: "12/jambe",
        rest: 60,
        machine: "Haltères",
        tip: "Top pour cibler la culotte de cheval",
        image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=300",
        completed: false
      },
      {
        id: 105,
        name: "Abduction hanches",
        type: "strength",
        sets: 3,
        reps: "15-20",
        rest: 45,
        machine: "Machine abducteurs",
        tip: "Moyen fessier - cuisses écartées",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300",
        completed: false
      },
      {
        id: 106,
        name: "Leg curl ischios",
        type: "strength",
        sets: 3,
        reps: "12-15",
        rest: 45,
        machine: "Leg curl",
        tip: "Contraction complète en haut",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300",
        completed: false
      },
      {
        id: 107,
        name: "Finisher cardio",
        type: "cardio",
        duration: 10,
        machine: "Tapis incliné / vélo",
        tip: "Marche rapide, allure modérée",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300",
        completed: false
      }
    ]
  },
  {
    id: 2,
    name: "Séance B · Haut + tronc",
    category: "Affinage",
    duration: 50,
    difficulty: "Intermédiaire",
    calories: 320,
    completed: false,
    user: "toi",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=400",
    objective: "Renforcement haut du corps et gainage",
    exercises: [
      {
        id: 201,
        name: "Tirage poitrine",
        type: "strength",
        sets: 3,
        reps: "12",
        rest: 60,
        machine: "Lat pulldown",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=300",
        completed: false
      },
      {
        id: 202,
        name: "Développé épaules",
        type: "strength",
        sets: 3,
        reps: "12",
        rest: 60,
        machine: "Shoulder press",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=300",
        completed: false
      },
      {
        id: 203,
        name: "Rowing assis",
        type: "strength",
        sets: 3,
        reps: "12",
        rest: 60,
        machine: "Seated row",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=300",
        completed: false
      },
      {
        id: 204,
        name: "Développé couché",
        type: "strength",
        sets: 3,
        reps: "12",
        rest: 60,
        machine: "Chest press",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=300",
        completed: false
      },
      {
        id: 205,
        name: "Gainage planche",
        type: "core",
        sets: 3,
        reps: "30-45s",
        rest: 45,
        machine: "Tapis",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300",
        completed: false
      }
    ]
  },
  {
    id: 8,
    name: "Séance Maison · Full Body",
    category: "Maison",
    duration: 45,
    difficulty: "Intermédiaire",
    calories: 350,
    completed: false,
    user: "toi",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400",
    objective: "Entretien musculaire à la maison",
    equipment: "Poids de corps, élastique, haltères",
    exercises: [
      {
        id: 801,
        name: "Échauffement dynamique",
        type: "warmup",
        duration: 5,
        description: "Jumping jacks, montées de genoux",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300",
        completed: false
      },
      {
        id: 802,
        name: "Squat avec haltères",
        type: "strength",
        sets: 4,
        reps: "12-15",
        rest: 60,
        machine: "Haltères",
        tip: "Poitrine ouverte, 90°",
        image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=300",
        completed: false
      },
      {
        id: 803,
        name: "Fentes avec élastique",
        type: "strength",
        sets: 3,
        reps: "10/jambe",
        rest: 60,
        machine: "Élastique",
        tip: "Résistance sur la descente",
        image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=300",
        completed: false
      },
      {
        id: 804,
        name: "Pompe classique",
        type: "strength",
        sets: 3,
        reps: "12-15",
        rest: 60,
        machine: "Poids de corps",
        tip: "Corps droit",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=300",
        completed: false
      },
      {
        id: 805,
        name: "Rowing avec élastique",
        type: "strength",
        sets: 3,
        reps: "15",
        rest: 60,
        machine: "Élastique",
        tip: "Coudes près du corps",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=300",
        completed: false
      },
      {
        id: 806,
        name: "Développé épaules haltères",
        type: "strength",
        sets: 3,
        reps: "12",
        rest: 60,
        machine: "Haltères",
        tip: "Ne pas bloquer les coudes",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=300",
        completed: false
      },
      {
        id: 807,
        name: "Glute bridge avec élastique",
        type: "strength",
        sets: 3,
        reps: "15-20",
        rest: 45,
        machine: "Élastique",
        tip: "Écarter les genoux",
        image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=300",
        completed: false
      },
      {
        id: 808,
        name: "Curl biceps haltères",
        type: "strength",
        sets: 3,
        reps: "12",
        rest: 45,
        machine: "Haltères",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=300",
        completed: false
      },
      {
        id: 809,
        name: "Extension triceps",
        type: "strength",
        sets: 3,
        reps: "12",
        rest: 45,
        machine: "Haltère",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=300",
        completed: false
      },
      {
        id: 810,
        name: "Planche + élévations",
        type: "core",
        sets: 3,
        reps: "30s + 10",
        rest: 60,
        machine: "Tapis",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300",
        completed: false
      }
    ]
  }
];
