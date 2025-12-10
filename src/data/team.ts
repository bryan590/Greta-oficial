import { TeamMember } from '../types';

import RenzoImage from '../assets/images/team/renzo.jpg';
import EnriqueImage from '../assets/images/team/enrique.jpg';
import KimberlyImage from '../assets/images/team/kimberly.jpg';
import LazaroImage from '../assets/images/team/lazaro.jpg';
import RodolfoImage from '../assets/images/team/rodolfo.jpg';

export const teamMembers: TeamMember[] = [
  { id: 1, name: 'Enrique Quispe', role: 'Founder', image: EnriqueImage, linkedin: '' },
  { id: 2, name: 'Lazaro Vargas', role: 'CCO', image: LazaroImage, linkedin: '' },
  { id: 3, name: 'Rodolfo Rebagliati', role: 'Project Manager', image: RodolfoImage, linkedin: '' },
  { id: 4, name: 'Kimberly Soto', role: 'Administración', image: KimberlyImage, linkedin: '' },
  { id: 5, name: 'Renzo Carrasco', role: 'Administración', image: RenzoImage, linkedin: '' },
];
