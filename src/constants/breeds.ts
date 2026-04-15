/**
 * PawTrack — Breed database
 * Common dog (50+) and cat (20+) breeds for the breed picker.
 */

export const DOG_BREEDS = [
  'Labrador Retriever',
  'German Shepherd',
  'Golden Retriever',
  'French Bulldog',
  'Bulldog',
  'Poodle',
  'Beagle',
  'Rottweiler',
  'German Shorthaired Pointer',
  'Dachshund',
  'Pembroke Welsh Corgi',
  'Australian Shepherd',
  'Yorkshire Terrier',
  'Boxer',
  'Cavalier King Charles Spaniel',
  'Doberman Pinscher',
  'Miniature Schnauzer',
  'Cane Corso',
  'Great Dane',
  'Shih Tzu',
  'Siberian Husky',
  'Bernese Mountain Dog',
  'Pomeranian',
  'Boston Terrier',
  'Havanese',
  'English Springer Spaniel',
  'Shetland Sheepdog',
  'Brittany',
  'Cocker Spaniel',
  'Border Collie',
  'Miniature American Shepherd',
  'Belgian Malinois',
  'Vizsla',
  'Chihuahua',
  'Pug',
  'Maltese',
  'Weimaraner',
  'Collie',
  'Rhodesian Ridgeback',
  'Newfoundland',
  'Basset Hound',
  'Bichon Frise',
  'West Highland White Terrier',
  'Akita',
  'Bloodhound',
  'Portuguese Water Dog',
  'Chesapeake Bay Retriever',
  'Dalmatian',
  'Saint Bernard',
  'Bull Terrier',
  'Papillon',
  'Whippet',
  'Airedale Terrier',
  'Australian Cattle Dog',
  'Samoyed',
  'Scottish Terrier',
  'Staffordshire Bull Terrier',
  'Alaskan Malamute',
  'Irish Setter',
  'Jack Russell Terrier',
  'Mixed Breed',
] as const;

export const CAT_BREEDS = [
  'Domestic Shorthair',
  'Domestic Longhair',
  'Persian',
  'Maine Coon',
  'Ragdoll',
  'British Shorthair',
  'Abyssinian',
  'Siamese',
  'Bengal',
  'Russian Blue',
  'Scottish Fold',
  'Sphynx',
  'Burmese',
  'Birman',
  'Oriental Shorthair',
  'Norwegian Forest Cat',
  'Devon Rex',
  'Exotic Shorthair',
  'American Shorthair',
  'Tonkinese',
  'Savannah',
  'Ragamuffin',
  'Turkish Angora',
  'Himalayan',
  'Mixed Breed',
] as const;

export type DogBreed = (typeof DOG_BREEDS)[number];
export type CatBreed = (typeof CAT_BREEDS)[number];

/** Returns breed list for a given species. */
export function getBreedsForSpecies(species: string): readonly string[] {
  switch (species) {
    case 'dog':
      return DOG_BREEDS;
    case 'cat':
      return CAT_BREEDS;
    default:
      return [];
  }
}

/** Filter breeds by search query (case-insensitive prefix + substring). */
export function filterBreeds(breeds: readonly string[], query: string): string[] {
  if (!query.trim()) return [...breeds];
  const q = query.toLowerCase().trim();
  const prefixMatches: string[] = [];
  const substringMatches: string[] = [];
  for (const breed of breeds) {
    const lower = breed.toLowerCase();
    if (lower.startsWith(q)) {
      prefixMatches.push(breed);
    } else if (lower.includes(q)) {
      substringMatches.push(breed);
    }
  }
  return [...prefixMatches, ...substringMatches];
}
