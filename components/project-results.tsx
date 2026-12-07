import { BeforeAfter } from './before-after';
import { Photo } from './site';

export function ProjectResults() {
  return <BeforeAfter
    chimneyBefore={<Photo name="apex-project-2" alt="Stone chimney before exterior cleaning" />}
    chimneyAfter={<Photo name="apex-project-1" alt="Stone chimney after exterior cleaning" />}
    patioBefore={<Photo name="apex-project-4" alt="Fire-pit patio before cleaning with dark surface buildup" />}
    patioAfter={<Photo name="apex-project-3" alt="Fire-pit patio after cleaning" />}
  />;
}
