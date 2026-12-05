import * as migration_20261205_122414_initial from './20261205_122414_initial';
import * as migration_20261205_132339_blob_object_key from './20261205_132339_blob_object_key';

export const migrations = [
  {
    up: migration_20261205_122414_initial.up,
    down: migration_20261205_122414_initial.down,
    name: '20261205_122414_initial',
  },
  {
    up: migration_20261205_132339_blob_object_key.up,
    down: migration_20261205_132339_blob_object_key.down,
    name: '20261205_132339_blob_object_key'
  },
];
