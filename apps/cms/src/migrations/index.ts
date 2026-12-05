import * as migration_20261205_122414_initial from './20261205_122414_initial';
import * as migration_20261205_132339_blob_object_key from './20261205_132339_blob_object_key';
import * as migration_20261205_141445_team_online_dates from './20261205_141445_team_online_dates';
import * as migration_20261205_141457_team_drop_visible from './20261205_141457_team_drop_visible';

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
    name: '20261205_141457_team_drop_visible'
  },
];
