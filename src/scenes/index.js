import { receptionScene } from './receptionScene';
import { mapScene } from './mapScene';
import { yearsScene } from './yearsScene';
import { gradesScene } from './gradesScene';
import { typesScene } from './typesScene';
import { legibilityScene } from './legibilityScene';

/**
 * One scene per view (same keys as VIEWS in src/constants/views.js).
 *
 * computeLayout({ width, height })  returns the geometry of the scene, including
 *                                   `positions`: { [establishmentId]: { x, y, width, height } }
 * Scenery                           the SVG drawing behind the windows
 * Labels                            optional clickable labels on top of the drawing
 * stageClass                        optional class that changes how the windows look
 */
export const SCENES = {
  all: receptionScene,
  map: mapScene,
  years: yearsScene,
  grades: gradesScene,
  types: typesScene,
  scan: legibilityScene,
};
