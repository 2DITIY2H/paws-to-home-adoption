import {describe,it,expect} from 'vitest';
import {initialPets,filterPets,mayApply} from '@/lib/pets';
describe('AdoptMe demo rules',()=>{
 it('filters animals by category',()=>{expect(filterPets(initialPets,'','Kucing').map(p=>p.name)).toEqual(['Snowy','Milo','Luna']);});
 it('searches animal names without case sensitivity',()=>{expect(filterPets(initialPets,'BUDDY').map(p=>p.id)).toEqual(['buddy']);});
 it('combines location and gender filters',()=>{expect(filterPets(initialPets,'','Semua','Bandung','Betina').map(p=>p.name)).toEqual(['Snowy','Luna']);});
 it('prevents duplicate pending applications',()=>{const pet=initialPets[0];if(!pet)throw new Error('missing sample');expect(mayApply(pet,[{id:'1',petId:pet.id,name:'Client',status:'Menunggu',date:'27 Des 2026'}])).toBe(false);});
 it('prevents applying for adopted animals',()=>{const pet=initialPets[0];if(!pet)throw new Error('missing sample');expect(mayApply({...pet,available:false},[])).toBe(false);});
 it('permits a new application after rejection',()=>{const pet=initialPets[0];if(!pet)throw new Error('missing sample');expect(mayApply(pet,[{id:'1',petId:pet.id,name:'Client',status:'Ditolak',date:'27 Des 2026'}])).toBe(true);});
});
