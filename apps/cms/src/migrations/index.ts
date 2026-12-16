import * as migration_20261205_122414_initial from './20261205_122414_initial';
import * as migration_20261205_132339_blob_object_key from './20261205_132339_blob_object_key';
import * as migration_20261205_141445_team_online_dates from './20261205_141445_team_online_dates';
import * as migration_20261205_141457_team_drop_visible from './20261205_141457_team_drop_visible';
import * as migration_20261216_105919_art_direction_v3_blocks from './20261216_105919_art_direction_v3_blocks';
import * as migration_20261216_121357_story_and_hero_tags from './20261216_121357_story_and_hero_tags';
import * as migration_20261216_125255_support_contacts_nav from './20261216_125255_support_contacts_nav';
import * as migration_20261216_140940_content_inventory from './20261216_140940_content_inventory';

export const migrations = [
  {
    up: migration_20261205_122414_initial.up,
    down: migration_20261205_122414_initial.down,
    name: '20261205_122414_initial',
  },
  {
    up: migration_20261205_132339_blob_object_key.up,
    down: migration_20261205_132339_blob_object_key.down,
    name: '20261205_132339_blob_object_key',
  },
  {
    up: migration_20261205_141445_team_online_dates.up,
    down: migration_20261205_141445_team_online_dates.down,
    name: '20261205_141445_team_online_dates',
  },
  {
    up: migration_20261205_141457_team_drop_visible.up,
    down: migration_20261205_141457_team_drop_visible.down,
    name: '20261205_141457_team_drop_visible',
  },
  {
    up: migration_20261216_105919_art_direction_v3_blocks.up,
    down: migration_20261216_105919_art_direction_v3_blocks.down,
    name: '20261216_105919_art_direction_v3_blocks',
  },
  {
    up: migration_20261216_121357_story_and_hero_tags.up,
    down: migration_20261216_121357_story_and_hero_tags.down,
    name: '20261216_121357_story_and_hero_tags',
  },
  {
    up: migration_20261216_125255_support_contacts_nav.up,
    down: migration_20261216_125255_support_contacts_nav.down,
    name: '20261216_125255_support_contacts_nav',
  },
  {
    up: migration_20261216_140940_content_inventory.up,
    down: migration_20261216_140940_content_inventory.down,
    name: '20261216_140940_content_inventory'
  },
];
