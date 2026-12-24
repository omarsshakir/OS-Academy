import type { VocabItem } from '@/TurkishPath/types/content';

/* APPEND new imports below this line, in batch order. */
import { LEX_B01_HOME } from './b01-home';
import { LEX_B01_FOOD } from './b01-food';
import { LEX_B01_PEOPLE } from './b01-people';
import { LEX_B01_TOWN } from './b01-town';
import { LEX_B01_WORK_NATURE } from './b01-work-nature';
import { LEX_B01_ANIMALS } from './b01-animals';
import { LEX_B01_VERBS_1 } from './b01-verbs-1';
import { LEX_B01_DESCRIBE } from './b01-describe';
import { LEX_B01_PRODUCE } from './b01-produce';
import { LEX_B02_CORE } from './b02-core';
import { LEX_B02_LIFE } from './b02-life';
import { LEX_B02_LEISURE } from './b02-leisure';
import { LEX_B02_THINGS } from './b02-things';
import { LEX_B02_WORLD } from './b02-world';
import { LEX_B03_WORK_ARTS } from './b03-work-arts';
import { LEX_B03_HEALTH_SCHOOL } from './b03-health-school';
import { LEX_B03_SOCIETY_TRAVEL } from './b03-society-travel';
import { LEX_B03_VERBS } from './b03-verbs';
import { LEX_B03_QUALITIES } from './b03-qualities';
import { LEX_B04_CIVIC } from './b04-civic';
import { LEX_B04_MODERN } from './b04-modern';
import { LEX_B04_REASONING } from './b04-reasoning';
import { LEX_B05_BODY_HOME } from './b05-body-home';
import { LEX_B05_ACTION_SENSES } from './b05-action-senses';
import { LEX_B06_ANIMALS } from './b06-animals';
import { LEX_B06_PLANTS_FOOD } from './b06-plants-food';
import { LEX_B06_JOBS_LEISURE } from './b06-jobs-leisure';
import { LEX_B06_LAND_BODY } from './b06-land-body';
import { LEX_B07_CHARACTER_CHANGE } from './b07-character-change';
import { LEX_B07_ADMIN_DIGITAL } from './b07-admin-digital';
import { LEX_B08_FEELINGS_VERBS } from './b08-feelings-verbs';
import { LEX_B08_DESCRIBE_CITY } from './b08-describe-city';
import { LEX_B08_TIME_FOOD } from './b08-time-food';
import { LEX_B09_MEDIA_HOME } from './b09-media-home';
import { LEX_B09_HEALTH_LAW } from './b09-health-law';
import { LEX_B09_CLOTHES_FARM } from './b09-clothes-farm';
import { LEX_B10_CORE_VERBS_NOUNS } from './b10-core-verbs-nouns';
import { LEX_B10_CORE_DESCRIBE_FUNCTION } from './b10-core-describe-function';
import { LEX_B11_STANCE_JUDGEMENT } from './b11-stance-judgement';
import { LEX_B12_ACADEMIC_NOUNS } from './b12-academic-nouns';
import { LEX_B12_ACADEMIC_DESCRIBE } from './b12-academic-describe';
import { LEX_B13_FORMULAS } from './b13-formulas';
import { LEX_B13_IDIOMS } from './b13-idioms';
import { LEX_B14_VERBS_PEOPLE } from './b14-verbs-people';
import { LEX_B14_VERBS_THINGS } from './b14-verbs-things';
import { LEX_B15_LOOKS_SOUNDS } from './b15-looks-sounds';
import { LEX_B15_KITCHEN_MEASURES } from './b15-kitchen-measures';
import { LEX_B16_LITERATURE_SCIENCE } from './b16-literature-science';
import { LEX_B16_ECONOMY_PSYCHOLOGY } from './b16-economy-psychology';
import { LEX_B17_POLITICS } from './b17-politics';
import { LEX_B17_PHILOSOPHY_FORMAL } from './b17-philosophy-formal';
import { LEX_B18_HOBBIES_GAMES } from './b18-hobbies-games';
import { LEX_B18_SPORT } from './b18-sport';
import { LEX_B18_VEHICLES_OUTDOORS } from './b18-vehicles-outdoors';
import { LEX_B19_CARE_CLEANING } from './b19-care-cleaning';
import { LEX_B19_STATIONERY_DEVICES } from './b19-stationery-devices';
import { LEX_B19_SHOPS } from './b19-shops';
import { LEX_B20_FAMILY } from './b20-family';
import { LEX_B20_CHILDHOOD } from './b20-childhood';
import { LEX_B20_RELATIONSHIPS_EVENTS } from './b20-relationships-events';
import { LEX_B21_FAITH } from './b21-faith';
import { LEX_B21_MUSIC } from './b21-music';
import { LEX_B21_CRAFT } from './b21-craft';
import { LEX_B22_SITE } from './b22-site';
import { LEX_B22_REPAIR } from './b22-repair';
import { LEX_B22_MATERIALS } from './b22-materials';
import { LEX_B23_GRAMMAR } from './b23-grammar';
import { LEX_B23_WRITING } from './b23-writing';
import { LEX_B23_MATH } from './b23-math';
import { LEX_B24_SEA } from './b24-sea';
import { LEX_B24_ARMY } from './b24-army';
import { LEX_B24_OTTOMAN } from './b24-ottoman';
import { LEX_B25_FLIGHT } from './b25-flight';
import { LEX_B25_STAGE } from './b25-stage';
import { LEX_B25_FARM } from './b25-farm';
import { LEX_B26_FOLKLORE } from './b26-folklore';
import { LEX_B26_CAR } from './b26-car';
import { LEX_B26_PAPERWORK } from './b26-paperwork';
import { LEX_B27_CHARACTER } from './b27-character';
import { LEX_B27_WARDROBE } from './b27-wardrobe';
import { LEX_B27_BATHROOM } from './b27-bathroom';
import { LEX_B28_VERBS } from './b28-verbs';
import { LEX_B28_ADVERBS } from './b28-adverbs';
import { LEX_B28_MEASURE } from './b28-measure';
import { LEX_B29_KITCHEN } from './b29-kitchen';
import { LEX_B29_FOOD } from './b29-food';
import { LEX_B29_LAND_WEATHER } from './b29-land-weather';
import { LEX_B30_MACHINES } from './b30-machines';
import { LEX_B30_SPORT } from './b30-sport';
import { LEX_B30_BODY } from './b30-body';
import { LEX_B31_BUSINESS } from './b31-business';
import { LEX_B31_ONLINE } from './b31-online';
import { LEX_B31_FEELINGS } from './b31-feelings';
import { LEX_B32_ADDRESS } from './b32-address';
import { LEX_B32_MARKERS } from './b32-markers';
import { LEX_B33_PROGRAMMING, LEX_B33_SECURITY } from './b33-programming';

/**
 * The lexicon expansion.
 *
 * Everything here is ordinary vocabulary: the same `VocabItem`s, built with the
 * same `pack()` helper, reaching SRS, search, audio, exercises and all five
 * overlays exactly as the level files do. It lives in its own directory for a
 * reason that is a constraint rather than a preference.
 *
 * ---------------------------------------------------------------------------
 * APPEND-ONLY
 * ---------------------------------------------------------------------------
 *
 * A vocabulary id carries a counter assigned in module-evaluation order, and a
 * student's review history is stored against that id. New vocabulary must
 * therefore be EVALUATED after every existing vocabulary module, or every id
 * after the insertion point moves and SRS progress silently re-attaches to the
 * wrong words.
 *
 * So this module is imported last in `content/index.ts`, and the imports below
 * are append-only: a new file goes at the END, never between two existing
 * ones, because import order — not the order of the array — is what decides
 * the counter. `scripts/vocab-id-snapshot.json` and the validator enforce it.
 */
export const LEXICON_VOCABULARY: VocabItem[] = [
  ...LEX_B01_HOME,
  ...LEX_B01_FOOD,
  ...LEX_B01_PEOPLE,
  ...LEX_B01_TOWN,
  ...LEX_B01_WORK_NATURE,
  ...LEX_B01_ANIMALS,
  ...LEX_B01_VERBS_1,
  ...LEX_B01_DESCRIBE,
  ...LEX_B01_PRODUCE,
  ...LEX_B02_CORE,
  ...LEX_B02_LIFE,
  ...LEX_B02_LEISURE,
  ...LEX_B02_THINGS,
  ...LEX_B02_WORLD,
  ...LEX_B03_WORK_ARTS,
  ...LEX_B03_HEALTH_SCHOOL,
  ...LEX_B03_SOCIETY_TRAVEL,
  ...LEX_B03_VERBS,
  ...LEX_B03_QUALITIES,
  ...LEX_B04_CIVIC,
  ...LEX_B04_MODERN,
  ...LEX_B04_REASONING,
  ...LEX_B05_BODY_HOME,
  ...LEX_B05_ACTION_SENSES,
  ...LEX_B06_ANIMALS,
  ...LEX_B06_PLANTS_FOOD,
  ...LEX_B06_JOBS_LEISURE,
  ...LEX_B06_LAND_BODY,
  ...LEX_B07_CHARACTER_CHANGE,
  ...LEX_B07_ADMIN_DIGITAL,
  ...LEX_B08_FEELINGS_VERBS,
  ...LEX_B08_DESCRIBE_CITY,
  ...LEX_B08_TIME_FOOD,
  ...LEX_B09_MEDIA_HOME,
  ...LEX_B09_HEALTH_LAW,
  ...LEX_B09_CLOTHES_FARM,
  ...LEX_B10_CORE_VERBS_NOUNS,
  ...LEX_B10_CORE_DESCRIBE_FUNCTION,
  ...LEX_B11_STANCE_JUDGEMENT,
  ...LEX_B12_ACADEMIC_NOUNS,
  ...LEX_B12_ACADEMIC_DESCRIBE,
  ...LEX_B13_FORMULAS,
  ...LEX_B13_IDIOMS,
  ...LEX_B14_VERBS_PEOPLE,
  ...LEX_B14_VERBS_THINGS,
  ...LEX_B15_LOOKS_SOUNDS,
  ...LEX_B15_KITCHEN_MEASURES,
  ...LEX_B16_LITERATURE_SCIENCE,
  ...LEX_B16_ECONOMY_PSYCHOLOGY,
  ...LEX_B17_POLITICS,
  ...LEX_B17_PHILOSOPHY_FORMAL,
  ...LEX_B18_HOBBIES_GAMES,
  ...LEX_B18_SPORT,
  ...LEX_B18_VEHICLES_OUTDOORS,
  ...LEX_B19_CARE_CLEANING,
  ...LEX_B19_STATIONERY_DEVICES,
  ...LEX_B19_SHOPS,
  ...LEX_B20_FAMILY,
  ...LEX_B20_CHILDHOOD,
  ...LEX_B20_RELATIONSHIPS_EVENTS,
  ...LEX_B21_FAITH,
  ...LEX_B21_MUSIC,
  ...LEX_B21_CRAFT,
  ...LEX_B22_SITE,
  ...LEX_B22_REPAIR,
  ...LEX_B22_MATERIALS,
  ...LEX_B23_GRAMMAR,
  ...LEX_B23_WRITING,
  ...LEX_B23_MATH,
  ...LEX_B24_SEA,
  ...LEX_B24_ARMY,
  ...LEX_B24_OTTOMAN,
  ...LEX_B25_FLIGHT,
  ...LEX_B25_STAGE,
  ...LEX_B25_FARM,
  ...LEX_B26_FOLKLORE,
  ...LEX_B26_CAR,
  ...LEX_B26_PAPERWORK,
  ...LEX_B27_CHARACTER,
  ...LEX_B27_WARDROBE,
  ...LEX_B27_BATHROOM,
  ...LEX_B28_VERBS,
  ...LEX_B28_ADVERBS,
  ...LEX_B28_MEASURE,
  ...LEX_B29_KITCHEN,
  ...LEX_B29_FOOD,
  ...LEX_B29_LAND_WEATHER,
  ...LEX_B30_MACHINES,
  ...LEX_B30_SPORT,
  ...LEX_B30_BODY,
  ...LEX_B31_BUSINESS,
  ...LEX_B31_ONLINE,
  ...LEX_B31_FEELINGS,
  ...LEX_B32_ADDRESS,
  ...LEX_B32_MARKERS,
  ...LEX_B33_PROGRAMMING,
  ...LEX_B33_SECURITY,
];
