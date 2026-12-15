/* The photograph keys tools/build-trips.mjs may name, resolved to the site's image paths. */
import { IMAGES, NEW_IMAGES, BATCH3_IMAGES } from './images-paths'

export const PHOTOS = { ...IMAGES, ...NEW_IMAGES, ...BATCH3_IMAGES }
